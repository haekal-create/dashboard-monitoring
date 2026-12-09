'use strict';
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const {spawnSync} = require('node:child_process');
for (const file of ['HASIL_REGRESI_AWAL.txt', 'HASIL_INTEGRASI_AWAL.txt']) {
  const text = fs.readFileSync(path.join(__dirname, file), 'utf8');
  assert.match(text, /(?:#|ℹ) fail 0/); assert.match(text, /(?:#|ℹ) pass [1-9]/);
}
const records = [], notRun = [];
// Local process controls. Pilot acceptance requires measured Google results and owner-defined targets.
const limits = {childTimeoutMs: 30000, childHeapMiB: 512};
const reportPath = path.join(__dirname, 'HASIL_KAPASITAS_TERKINI.json');
const pilotAcceptance = {status: 'NOT_EVALUATED', requirementsDefined: false, googleTested: false};
function run(mode, count) {
  const child = spawnSync(process.execPath, ['--max-old-space-size=' + limits.childHeapMiB, path.join(__dirname, 'capacity-worker.cjs'), mode, String(count)],
    {encoding: 'utf8', timeout: limits.childTimeoutMs, maxBuffer: 2 * 1024 * 1024});
  let r;
  if (child.status === 0) r = JSON.parse(child.stdout.trim());
  else r = {mode, count, status: child.error?.code === 'ETIMEDOUT' ? 'STOP_TIMEOUT' : 'FAILED',
    exitCode: child.status, signal: child.signal, safeFailure: 'See local benchmark log; no provider payload persisted'};
  records.push(r);
  fs.writeFileSync(reportPath, JSON.stringify({data: 'DATA DUMMY', limits, records, notRun, pilotAcceptance,
    limitPurpose: 'LOCAL_EXECUTION_BUDGET', memoryMetric: 'PEAK_NODE_PROCESS_RSS',
    simultaneousUsersTested: false, googleTested: false}, null, 2) + '\n');
  console.log(JSON.stringify({mode, count, status: r.status, p95ms: r.p95ms, maxMs: r.maxMs, peakRssMiB: r.peakRssMiB}));
  return r;
}
const volumes = [100, 1000, 10000, 100000];
for (let i = 0; i < volumes.length; i++) {
  const r = run('volume', volumes[i]);
  if (r.status !== 'PASS_LOCAL') {
    notRun.push(...volumes.slice(i + 1).map(count => ({mode: 'volume', count, reason: 'PREVIOUS_STEP_INCOMPLETE'}))); break;
  }
}
for (const count of [100, 200, 201, 1000, 1001]) if (run('export', count).status !== 'PASS_LOCAL') break;
for (const count of [1, 5, 10, 25]) if (run('sessions', count).status !== 'PASS_LOCAL') break;
const output = JSON.parse(fs.readFileSync(reportPath));
output.notRun = notRun;
fs.writeFileSync(reportPath, JSON.stringify(output, null, 2) + '\n');
if (records.some(r => r.status === 'FAILED')) process.exitCode = 1;

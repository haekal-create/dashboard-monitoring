'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto'), assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(path.join(root, p))).digest('hex');
const json = p => JSON.parse(read(p));
const output = (name, value) => fs.writeFileSync(path.join(__dirname, name), JSON.stringify(value, null, 2) + '\n');
const build = json('uji-coba/tahap-9/build/BUILD_CHECK.json');
const prior = json('uji-coba/tahap-8/build/BUILD_CHECK.json');
for (const f of build.files) {
  assert.equal(sha('uji-coba/tahap-9/build/app/' + f.name), f.sha256);
  assert.equal(prior.files.find(v => v.name === f.name).sha256, f.sha256);
}
const manifest = json('uji-coba/tahap-9/build/app/appsscript.json');
assert.equal(manifest.webapp.access, 'MYSELF');
assert.equal(sha('src/appsscript.json'), sha('uji-coba/tahap-9/build/app/appsscript.json'));
const regression = read('uji-coba/tahap-9/HASIL_REGRESI.txt');
assert.match(regression, /(?:#|ℹ) fail 0/);
const passed = Number(regression.match(/(?:#|ℹ) pass (\d+)/)[1]);
assert.equal(passed, 134);
const browsers = [6, 7, 8].map(stage => {
  const r = json('uji-coba/tahap-9/bukti-browser/suite-' + stage + '/HASIL.json');
  assert.equal(r.pageErrors.length, 0);
  assert.equal(r.results.length, stage === 6 ? 9 : stage === 7 ? 10 : 8);
  assert.ok(r.results.every(c => (c.status || c.result) === 'PASS'));
  return {suite: stage, passed: r.results.length, pageErrors: 0, cases: r.results.map(c => c.case)};
});
const capacity = json('uji-coba/tahap-9/HASIL_KAPASITAS.json');
const benchDetails = capacity.records.map(r => {
  const grouped = {};
  for (const s of r.samples || []) (grouped[s.label] ||= []).push(s.ms);
  return {mode: r.mode, count: r.count, status: r.status, perOperation: Object.fromEntries(Object.entries(grouped).map(([key, values]) => {
    values.sort((a, b) => a - b);
    return [key, {samples: values.length, p50ms: values[Math.ceil(values.length * .5) - 1], p95ms: values[Math.ceil(values.length * .95) - 1]}];
  }))};
});
output('STATISTIK_PER_OPERASI.json', {note: 'Milliseconds local Node; small samples, not Google SLO or concurrent-user capacity', measurements: benchDetails});
const fingerprints = ['PRD_Dashboard_Monitoring_AlatBerat_v2_8.md', 'AGENTS.md', 'PANDUAN_PENGEMBANGAN.md',
  ...fs.readdirSync(path.join(root, 'src/server')).filter(n => n.endsWith('.gs')).map(n => 'src/server/' + n),
  ...fs.readdirSync(path.join(root, 'src/client')).filter(n => /\.(js|css)$/.test(n)).map(n => 'src/client/' + n),
  'ui/index.html', 'ui/styles.css', 'ui/js/domain.js', 'ui/js/components.js',
  'tools/build-stage8.cjs', 'tools/build-stage9.cjs', ...[6, 7, 8].map(n => 'uji-coba/tahap-' + n + '/browser.cjs'),
  ...fs.readdirSync(__dirname).filter(n => n.endsWith('.cjs')).map(n => 'uji-coba/tahap-9/' + n)];
output('VERSI_SUMBER.json', {date: '2026-11-10', runtime: process.version, platform: process.platform, arch: process.arch,
  build, sameAsStage8: true, files: fingerprints.map(file => ({file, sha256: sha(file)}))});
const refs = {
  'AUTH-13': ['integration.test.cjs:T9-02'], 'AUTH-11': ['integration.test.cjs:T9-02', 'bukti-browser/suite-6/HASIL.json'],
  'AUTH-12': ['../perbaikan-respons-logout-t5/runtime/runtime.test.cjs', 'HASIL_REGRESI.txt'],
  'SEC-06': ['integration.test.cjs:T9-03'], 'SEC-07': ['integration.test.cjs:T9-09'], 'SEC-08': ['integration.test.cjs:T9-09'],
  'AUDIT-05': ['integration.test.cjs:T9-09'], 'AUDIT-03': ['integration.test.cjs:T9-01,T9-06'],
  'MASTER-03': ['integration.test.cjs:T9-04'], 'MASTER-06': ['integration.test.cjs:T9-04'],
  'MASTER-09': ['integration.test.cjs:T9-05'], 'VIEW-11': ['integration.test.cjs:T9-01,T9-04'],
  'VIEW-14': ['integration.test.cjs:T9-08'], 'RESULT-02': ['integration.test.cjs:T9-08'],
  'RESULT-03': ['integration.test.cjs:T9-08'], 'RESULT-07': ['integration.test.cjs:T9-05'],
  'RESULT-08': ['integration.test.cjs:T9-04'], 'TX-09': ['integration.test.cjs:T9-06,T9-07'],
  'CAP-01': ['HASIL_KAPASITAS.json'], 'CAP-02': ['HASIL_KAPASITAS.json'],
  'CAP-04': ['HASIL_KAPASITAS.json'], 'CAP-05': ['bukti-browser/suite-6/HASIL.json', 'bukti-browser/suite-7/HASIL.json']
};
const cp1 = read('docs/CHECKLIST_PENGUJIAN.md').split('## Lampiran')[0].split('\n')
  .filter(line => /^\| (?:BOOT|AUTH|SEC|FORM|TX|MASTER|VIEW|RESULT|EXPORT|AUDIT|CAP)-\d+ \|/.test(line))
  .map(line => {const cells = line.split('|').slice(1, -1).map(s => s.trim());return {
    id: cells[0], prd: cells[1], steps: cells[2], expected: cells[3],
    fullScenarioStatusThisRun: 'Belum diuji', localSubsetEvidence: refs[cells[0]] || [],
    note: 'Local subset/regression does not close every variation or replace historical evidence. See acceptance matrix; Google not run.'};});
assert.equal(cp1.length, 120);
output('CAKUPAN_CP1.json', {note: 'Inventory of 120 CP-1 IDs, not 134 tests mapped one-to-one. Full scenario statuses not promoted by this run.', cases: cp1});
output('STATUS.json', {date: '2026-11-10', checkedAtUTC: new Date().toISOString(), stage: 9,
  status: 'LOCAL_EXECUTED_GOOGLE_BLOCKED_CAPACITY_OPEN', sourceMatchesBuild: true, sourceChangedThisStage: false,
  regression: {passed, failed: 0, newIntegrationTests: 10, includesHistoricalInstrumentationRegressions: true},
  browser: {groupsPassed: 27, pageErrors: 0, suites: browsers, provider: 'LOCAL_SYNTHETIC_SHEETS_REAL_SERVICES', googleTested: false},
  capacity: {queryRowsCompleted: [100, 1000], workload10000: 'STOP_TIMEOUT_30_SECONDS_WHOLE_WORKER', rows100000: 'NOT_RUN_SAFETY_GATE',
    xlsxBoundaryTested: [1000, 1001], printBoundaryTested: [200, 201], pdfBoundaryProvider: 'STUB_CONTRACT_ONLY',
    distinctUserSessionsSequential: [1, 5, 10, 25], simultaneousUsersTested: false,
    metadataGrowthSeparateBenchmark: false, googleQuotasMeasured: false},
  google: {status: 'BROWSER_ACCESS_HOST_UNAVAILABLE', observedDuringThisRun: true, sourceInstalled: false,
    newResources: 0, newSessions: 0, mutationsThisRun: 0, currentSourceVerified: false, privateAccessVerifiedThisRun: false, pendingCommit: null},
  negativeFenceTest: 'UNRESOLVED_FENCE_RETAINED_IN_DISCARDED_IN_MEMORY_FIXTURE_ONLY',
  limitations: ['Google runtime stages 6-9 pending', 'Native Excel and Google PDF pending', 'Real simultaneous lock/quotas pending',
    '10000-row benchmark timed out; 100000 not run', 'CAP-03 separate growth and full CAP-05 compatibility not run'],
  cp1AllPassed: false, stage9Closed: false, stage10Started: false, build});
output('HASIL_KONTROL_GOOGLE.json', {date: '2026-11-10', source: 'Observed mcp__cua_repl getState during this run',
  browsers: [], error: 'Browsers: Error: The browser access host is unavailable',
  googleActionsAttemptedAfterFailure: 0, newGoogleSessions: 0, googleSourceReadbackVerified: false,
  googlePendingCommit: null, note: 'Local headless Chrome success does not establish Google browser control or runtime verification'});
console.log(JSON.stringify({regressionPassed: passed, browserPassed: 27, cp1Inventory: cp1.length, sameAsStage8: true, stage9Closed: false}));

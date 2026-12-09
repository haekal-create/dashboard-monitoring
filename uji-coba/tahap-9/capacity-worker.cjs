'use strict';
const assert = require('node:assert/strict'), {performance} = require('node:perf_hooks');
const {h, fixture, load, ok, bulk, prepare, bytes, request, send, audits} = require('./harness.cjs');
const mode = process.argv[2], count = Number(process.argv[3]);
const x = fixture(), samples = [], checks = [];
let reads = 0, batches = 0, readRows = 0, lockMs = 0;
const read = x.f.p.read, batch = x.f.p.batch, lock = x.f.p.lock;
x.f.p.read = names => { const value = read(names); reads++; readRows += Object.values(value).reduce((n, r) => n + r.length, 0); return value; };
x.f.p.batch = r => { batches++; return batch(r); };
x.f.p.lock = fn => { const start = performance.now(); try { return lock(fn); } finally { lockMs += performance.now() - start; } };
function measure(label, fn) {
  const start = performance.now(); const result = fn();
  samples.push({label, ms: +(performance.now() - start).toFixed(3)}); return result;
}
if (mode === 'volume') {
  const oracle = bulk(x, count);
  for (let iteration = 0; iteration < 3; iteration++) {
    for (const view of ['EXECUTIVE', 'ALAT_DASHBOARD', 'ALAT_DATA', 'ALAT_REKAP', 'BBM_DASHBOARD', 'BBM_REKAP']) {
      const result = measure(view, () => ok(load(x, view, {}, x.admin, 100)));
      if (['EXECUTIVE', 'BBM_DASHBOARD', 'BBM_REKAP'].includes(view)) assert.equal(result.summary.totalLiter, oracle.totalLiter);
      if (['ALAT_DATA', 'ALAT_REKAP'].includes(view)) assert.equal(result.totalCount, count);
      if (view === 'ALAT_DASHBOARD') assert.equal(result.summary.total, count);
      if (view === 'ALAT_DATA') {
        assert.equal(result.rows[0].recordId, oracle.firstId);
        const page = Math.ceil(count / 100);
        const last = measure('LAST_PAGE', () => ok(h.call(x.f, 'apiPage', {resultId: result.resultId, page}, {sessionToken: x.admin})));
        assert.equal(last.rows.at(-1).recordId, 't9-volume-' + String(count - 1).padStart(8, '0'));
      }
    }
    // Real CacheService has eviction; this run only measures one iteration's packets.
    x.f.cache.clear();
  }
  checks.push({expectedRows: count, expectedLiter: oracle.totalLiter, actualMatches: true, sourceConstructedDirectly: true});
} else if (mode === 'export') {
  bulk(x, count); const r = ok(load(x, 'ALAT_DATA', {}, x.admin, 25));
  for (const format of ['XLSX', 'PRINT', 'PDF']) {
    const id = 't9-cap-' + count + '-' + format;
    const result = measure(format, () => prepare(x, r.resultId, format, id));
    if (count > (format === 'XLSX' ? 1000 : 200)) {
      assert.equal(result.error.code, 'EXPORT_TOO_LARGE');
      assert.equal(prepare(x, r.resultId, format, id).error.code, 'EXPORT_TOO_LARGE');
      assert.equal(audits(x, id).length, 1);
      checks.push({format, rows: count, actual: 'EXPORT_TOO_LARGE', auditCount: 1});
    } else {
      const m = ok(result), b = bytes(x, m);
      assert.equal(m.rows, count);
      checks.push({format, rows: count, bytes: b.length, chunks: m.chunkCount, checksumVerified: true,
        pdfProvider: format === 'PDF' ? 'STUB_CONTRACT_ONLY_NOT_VALID_PDF' : null});
    }
  }
} else if (mode === 'sessions') {
  // Multiple distinct sessions, sequential dispatch only. Not simultaneous load.
  const users = Array.from({length: count}, () => measure('LOGIN', () => ok(h.userLogin(x.f))));
  const before = x.f.rows('DATA_MONITORING_ALAT_BERAT').length;
  users.forEach((user, index) => {
    const id = 't9-session-write-' + count + '-' + index;
    const e = request({...x, user}, 'REPORT_CREATE', {}, null, null, id);
    measure('WRITE', () => ok(send(x, e)));
    assert.equal(ok(send(x, e)).replayed, true); assert.equal(audits(x, id).length, 1);
    const r = measure('USER_READ', () => ok(h.call(x.f, 'apiLoadView', {view: 'USER_MONITORING',
      filters: {month: '2026-06', date: '', status: 'Semua'}, pageSize: 25}, {sessionToken: user.sessionToken})));
    assert.equal(r.totalCount, 8 + index); // F1 Kebun A 7 plus each new row
  });
  assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length, before + count);
  users.forEach(user => ok(h.call(x.f, 'apiCompleteLogout', {logoutCapability: user.logoutCapability})));
  users.forEach(user => assert.equal(h.call(x.f, 'apiSession', {}, {sessionToken: user.sessionToken}).error.code, 'SESSION_EXPIRED'));
  ok(h.call(x.f, 'apiSession', {}, {sessionToken: x.other.sessionToken}));
  checks.push({sessions: count, dispatch: 'SEQUENTIAL_NOT_CONCURRENT', writes: count, duplicateAudits: 0, testSessionsRevoked: true});
} else throw Error('UNKNOWN_BENCHMARK');
assert.equal(x.f.props.get('WRITE_FENCE_JSON'), undefined);
const values = samples.map(s => s.ms).sort((a, b) => a - b);
const percentile = p => values[Math.max(0, Math.ceil(values.length * p) - 1)];
console.log(JSON.stringify({mode, count, status: 'PASS_LOCAL', samples, p50ms: percentile(.5), p95ms: percentile(.95),
  maxMs: values.at(-1), peakRssMiB: +(process.resourceUsage().maxRSS / 1024).toFixed(2),
  reads, readRows, batches, totalLockHeldMs: +lockMs.toFixed(3), lockWaitMeasured: false, googleQuotasMeasured: false,
  checks, pendingCommit: false, provider: 'IN_MEMORY_SYNTHETIC_SHEETS_REAL_SERVICES'}));

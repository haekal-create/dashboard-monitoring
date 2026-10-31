'use strict';
// Independent PRD assertions, using the existing in-memory provider only.
// The fixture credentials remain in the existing test harness and are never printed.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const root = path.resolve(__dirname, '../../..');
const baselineFile = path.join(root, 'uji-coba/tahap-5/tests/backend.test.cjs');
const baseline = fs.readFileSync(baselineFile, 'utf8');
const marker = "test('BOOT-01";
assert.ok(baseline.includes(marker), 'Existing test fixture layout changed');
const harness = new Function('require', '__dirname', baseline.split(marker)[0] +
  '\nreturn {boot, admin, addK, addA, userLogin, mutate, request, call, ok, fail, other};')
  (createRequire(baselineFile), path.dirname(baselineFile));
const { boot, admin, addK, addA, userLogin, mutate, request, call, ok, fail, other } = harness;
function auditRows(f) {
  const [headers, ...rows] = f.rows('ACTIVITY_LOG');
  return rows.map(row => Object.fromEntries(headers.map((h, i) => [h, row[i]])));
}
function event(f, requestId) {
  const rows = auditRows(f).filter(r => r.REQUEST_ID === requestId);
  assert.equal(rows.length, 1, 'One audit event per request, including retry');
  return rows[0];
}

test('PRD 11.2: rejected Master validation has Ditolak outcome and no business change', () => {
  const f = boot(), t = admin(f), before = JSON.stringify(f.rows('MASTER_RINCIAN_ALAT'));
  const r = request(f, t, 'RINCIAN_CREATE', { name: 'AUDIT DUMMY', kind: 'UNKNOWN', color: '#123abc' }, null, null, 'audit-reject');
  fail(f.app.call('apiMasterMutate', r), 'INVALID_KIND');
  fail(f.app.call('apiMasterMutate', r), 'INVALID_KIND');
  assert.equal(JSON.stringify(f.rows('MASTER_RINCIAN_ALAT')), before);
  const log = event(f, 'audit-reject');
  assert.equal(log.ROLE, 'Admin');
  assert.equal(log.OUTCOME, 'Ditolak');
});

test('PRD 11.1: Admin reset records the verified target Kebun, once on retry', () => {
  const f = boot(), t = admin(f), k = addK(f, t);
  const r = request(f, t, 'KEBUN_RESET_PASSWORD', { password: other, confirmation: other }, k.accessId, 1, 'audit-reset');
  ok(f.app.call('apiMasterMutate', r));
  assert.equal(ok(f.app.call('apiMasterMutate', r)).replayed, true);
  const log = event(f, 'audit-reset');
  assert.equal(log.ROLE, 'Admin');
  assert.equal(log.OUTCOME, 'Berhasil');
  assert.equal(log.TARGET_KEBUN, 'DUMMY-K1');
});

test('PRD 6.2 and 11: capability logout retains verified actor and logs once', () => {
  const f = boot(), t = admin(f); addK(f, t);
  const u = ok(userLogin(f));
  const logout = { logoutCapability: u.logoutCapability };
  const before = auditRows(f).length;
  ok(call(f, 'apiCompleteLogout', logout));
  assert.equal(ok(call(f, 'apiCompleteLogout', logout)).replayed, true);
  const logs = auditRows(f);
  assert.equal(logs.length, before + 1);
  fail(call(f, 'apiSession', {}, { sessionToken: u.sessionToken }));
  ok(call(f, 'apiSession', {}, { sessionToken: t }));
  const log = logs.at(-1);
  assert.equal(log.ACTIVITY, 'LOGOUT');
  assert.equal(log.ACTOR_VERIFIED, true);
  assert.equal(log.ROLE, 'User Kebun');
  assert.equal(log.TARGET_KEBUN, 'DUMMY-K1');
});

test('PRD 10.2.9: asset correction audit records verified context and before/after', () => {
  const f = boot(), t = admin(f); addK(f, t); const asset = addA(f, t);
  const r = request(f, t, 'ASSET_CORRECT', { type: 'GNS-CORRECTED', start: '2026-05-31' }, asset.targetId, 1, 'audit-asset');
  ok(f.app.call('apiMasterMutate', r));
  assert.equal(ok(f.app.call('apiMasterMutate', r)).replayed, true);
  const log = event(f, 'audit-asset'), detail = JSON.parse(log.DETAIL_JSON);
  assert.equal(log.TARGET_ID, asset.targetId);
  assert.ok(Object.keys(detail).length > 0, 'Before/after asset details present');
  assert.ok(JSON.stringify(detail).includes('GNS-001'), 'Original Type present in detail');
  assert.ok(JSON.stringify(detail).includes('GNS-CORRECTED'), 'New Type present in detail');
  for (const date of ['2026-06-01','2026-05-31']) {
    const serial = String(Date.parse(date + 'T00:00:00Z') / 86400000 + 25569);
    assert.ok(JSON.stringify(detail).includes(date) || JSON.stringify(detail).includes(serial), 'Before/after date present');
  }
  assert.equal(log.TARGET_KEBUN, 'DUMMY-K1');
});

test('security control: response and audit of a successful Master action exclude fixture credentials', () => {
  const f = boot(), t = admin(f), k = addK(f, t);
  const result = mutate(f, t, 'KEBUN_RESET_PASSWORD', { password: other, confirmation: other }, k.accessId, 1, 'secret-control');
  assert.equal(result.ok, true);
  const safe = JSON.stringify(result) + JSON.stringify(auditRows(f));
  assert.equal(safe.includes(other), false);
  assert.equal(safe.includes(t), false);
});

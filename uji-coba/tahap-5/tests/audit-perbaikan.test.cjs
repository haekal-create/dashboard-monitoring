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

test('Audit jadwal: before/after, versi usang, retry lama tidak mengembalikan jadwal', () => {
  const f = boot(), t = admin(f); addK(f,t); const a = addA(f,t);
  const actions = [
    ['ASSET_SCHEDULE_DELETE', {end:'2026-06-10'}, 1, null, '2026-06-10'],
    ['ASSET_RESCHEDULE_DELETE', {end:'2026-06-16'}, 2, '2026-06-10', '2026-06-16'],
    ['ASSET_CANCEL_DELETE', {}, 3, '2026-06-16', null]
  ];
  let first;
  for (const [action,payload,version,before,after] of actions) {
    const r = request(f,t,action,payload,a.targetId,version,'schedule-'+version);
    if (!first) first = r;
    ok(f.app.call('apiMasterMutate',r)); ok(f.app.call('apiMasterMutate',r));
    const log = event(f,r.requestId), d = JSON.parse(log.DETAIL_JSON);
    assert.equal(log.TARGET_KEBUN,'DUMMY-K1');
    assert.equal(d.before.end,before); assert.equal(d.after.end,after);
    assert.equal(d.after.id,a.targetId); assert.equal(d.after.rincian,'GENSET');
  }
  assert.equal(ok(f.app.call('apiMasterMutate',first)).replayed,true);
  const headers=f.rows('MASTER_ALAT_KEBUN')[0], row=f.rows('MASTER_ALAT_KEBUN')[1];
  assert.equal(row[headers.indexOf('TANGGAL_PENGHAPUSAN')],null);
  fail(mutate(f,t,'ASSET_CORRECT',{type:'STALE',start:'2026-06-01'},a.targetId,1),'VERSION_CONFLICT');
  assert.equal(row[headers.indexOf('TYPE_UNIT')],'GNS-001');
});

test('Sasaran client palsu ditolak tanpa mengubah akses atau audit keberhasilan', () => {
  const f=boot(),t=admin(f),k=addK(f,t);
  const before=JSON.stringify(f.rows('ACCESS_KEBUN'));
  const r=request(f,t,'KEBUN_RESET_PASSWORD',{password:other,confirmation:other,kebun:'DUMMY-FOREIGN'},k.accessId,1,'forged-target');
  fail(f.app.call('apiMasterMutate',r),'INVALID_REQUEST');
  assert.equal(JSON.stringify(f.rows('ACCESS_KEBUN')),before);
  assert.equal(auditRows(f).some(x=>x.REQUEST_ID===r.requestId && x.OUTCOME==='Berhasil'),false);
});

test('Capability setelah idle/reset tetap mencatat pemilik tanpa membuka sesi', () => {
  const f=boot(),t=admin(f),k=addK(f,t),u=ok(userLogin(f));
  f.advance(1800000);
  // Reset revokes User session; Admin is refreshed independently.
  const fresh=admin(f);
  ok(mutate(f,fresh,'KEBUN_RESET_PASSWORD',{password:other,confirmation:other},k.accessId,1));
  const before=auditRows(f).length;
  fail(call(f,'apiCompleteLogout',{logoutCapability:u.logoutCapability+'x'}),'SESSION_INVALID');
  ok(call(f,'apiCompleteLogout',{logoutCapability:u.logoutCapability}));
  ok(call(f,'apiCompleteLogout',{logoutCapability:u.logoutCapability}));
  const log=auditRows(f).at(-1);
  assert.equal(auditRows(f).length,before+1);
  assert.equal(log.ACTOR_VERIFIED,true); assert.equal(log.ROLE,'User Kebun');
  assert.equal(log.TARGET_KEBUN,'DUMMY-K1');
  fail(call(f,'apiSession',{}, {sessionToken:u.sessionToken}));
  ok(call(f,'apiSession',{}, {sessionToken:fresh}));
  assert.equal(JSON.stringify(auditRows(f)).includes(u.logoutCapability),false);
});

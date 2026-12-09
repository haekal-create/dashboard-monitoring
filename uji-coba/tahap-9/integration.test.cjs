'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const {h, fixture, load, ok, request, send, prepare, bytes, audits, bulk} = require('./harness.cjs');

test('T9-01 F1 delete/status/date transitions propagate to dashboards, history and frozen export', () => {
  const x = fixture(), old = ok(load(x, 'BBM_REKAP'));
  assert.equal(old.summary.totalLiter, 41);
  const del = request(x, 'REPORT_DELETE', {}, x.ids[1], 1, 't9-delete-r2');
  ok(send(x, del));
  const fresh = ok(load(x, 'BBM_REKAP'));
  assert.equal(fresh.summary.totalLiter, 35);
  assert.equal(fresh.rows[0].cells[5].value, 10);
  assert.equal(fresh.rows[0].cells[1], 'Kebun Uji Lama');
  const html = bytes(x, ok(prepare(x, old.resultId, 'PRINT'))).toString();
  assert.ok(html.includes('16,00') && html.includes('Kebun Uji Baru'));
  const update = request(x, 'REPORT_UPDATE', {tanggal: '2026-06-08',
    statusPenginput: 'Selesai', nilaiMeter: '4', faktorKonsumsi: '1'}, x.ids[3], 1, 't9-finish-r4');
  ok(send(x, update));
  assert.equal(ok(load(x, 'EXECUTIVE')).summary.totalLiter, 39);
  assert.equal(ok(load(x, 'EXECUTIVE')).summary.assetsByKind.reduce((n, r) => n + r.value, 0), 3);
  ok(send(x, request(x, 'REPORT_UPDATE', {tanggal: '2026-06-09',
    statusPenginput: 'Progres', nilaiMeter: '4', faktorKonsumsi: '1'}, x.ids[3], 2, 't9-draft-r4')));
  assert.equal(ok(load(x, 'EXECUTIVE')).summary.totalLiter, 35);
  assert.equal(ok(load(x, 'EXECUTIVE', {date: ''})).summary.totalLiter, 45);
  assert.equal(ok(send(x, del)).replayed, true);
  assert.equal(audits(x, del.requestId).length, 1);
  assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length, 8);
  assert.equal(x.f.rows('RELASI_LAPORAN_ASET').length, 8);
  assert.equal(x.f.rows('META_LAPORAN').length, 8);
  assert.equal(x.f.props.get('WRITE_FENCE_JSON'), undefined);
});

for (const saveFirst of [true, false]) test('T9-02 save/logout ordered commits saveFirst=' + saveFirst, () => {
  const x = fixture(), e = request(x, 'REPORT_CREATE', {}, null, null, 't9-save-logout');
  const initial = x.f.rows('DATA_MONITORING_ALAT_BERAT').length;
  if (saveFirst) ok(send(x, e));
  ok(h.call(x.f, 'apiCompleteLogout', {logoutCapability: x.user.logoutCapability}));
  assert.equal(send(x, e).error.code, 'SESSION_EXPIRED');
  assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length, initial + Number(saveFirst));
  assert.equal(audits(x, e.requestId).length, Number(saveFirst));
  assert.equal(ok(h.call(x.f, 'apiCompleteLogout', {logoutCapability: x.user.logoutCapability})).replayed, true);
  ok(h.call(x.f, 'apiSession', {}, {sessionToken: x.other.sessionToken}));
  ok(h.call(x.f, 'apiSession', {}, {sessionToken: x.admin}));
});

test('T9-03 revocation blocks remaining chunks and pages; other sessions survive', () => {
  const x = fixture(), token = x.viewer.sessionToken;
  const result = ok(load(x, 'ALAT_REKAP', {}, token, 2));
  const artifact = ok(prepare(x, result.resultId, 'XLSX', 't9-revoke-export', token));
  ok(h.call(x.f, 'apiExportChunk', {artifactId: artifact.artifactId, index: 0}, {sessionToken: token}));
  const otherViewer = ok(h.login(x.f, h.password, 'Viewer'));
  ok(h.call(x.f, 'apiCompleteLogout', {logoutCapability: x.viewer.logoutCapability}));
  for (const [name, payload] of [['apiExportChunk', {artifactId: artifact.artifactId, index: 0}],
    ['apiPage', {resultId: result.resultId, page: 2}]]) {
    assert.equal(h.call(x.f, name, payload, {sessionToken: token}).error.code, 'SESSION_EXPIRED');
    assert.equal(h.call(x.f, name, payload, {sessionToken: otherViewer.sessionToken}).error.code, 'FORBIDDEN');
  }
  assert.equal(ok(load(x, 'EXECUTIVE', {}, otherViewer.sessionToken)).summary.totalLiter, 41);
  ok(h.call(x.f, 'apiSession', {}, {sessionToken: x.user.sessionToken}));
  assert.equal(audits(x, 't9-revoke-export').length, 1);
});

test('T9-04 master palette/name changes invalidate pagination, preserve frozen output and report history', () => {
  const x = fixture(), r = ok(load(x, 'ALAT_DASHBOARD', {}, x.admin, 2));
  const source = JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT'));
  const table = x.f.rows('MASTER_RINCIAN_ALAT'), index = table[0].indexOf('VERSION');
  const detail = table.find(r => r[0] === 'GENSET');
  ok(h.mutate(x.f, x.admin, 'RINCIAN_SET_COLOR', {color: '#123987'}, 'GENSET', detail[index]));
  ok(h.mutate(x.f, x.admin, 'KEBUN_RENAME', {name: 'Nama terbaru T9'}, 'DUMMY-K1', 3));
  assert.equal(JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT')), source);
  assert.equal(h.call(x.f, 'apiPage', {resultId: r.resultId, page: 2}, {sessionToken: x.admin}).error.code, 'RESULT_STALE');
  const html = bytes(x, ok(prepare(x, r.resultId, 'PRINT'))).toString();
  assert.ok(!html.includes('#123987'));
  assert.equal(ok(load(x, 'ALAT_DASHBOARD')).references.details.find(d => d.name === 'GENSET').color, '#123987');
  assert.equal(ok(load(x, 'BBM_REKAP')).rows[0].cells[1], 'Kebun Uji Baru');
});

test('T9-05 midnight expires asset-dependent result, activates scheduled deletion, preserves backdate', () => {
  const x = fixture();
  ok(h.mutate(x.f, x.admin, 'ASSET_SCHEDULE_DELETE', {end: '2026-06-13'}, x.a, 1));
  x.f.now(Date.parse('2026-06-12T23:59:50+07:00'));
  x.admin = ok(h.login(x.f)).sessionToken;
  x.user = ok(h.userLogin(x.f));
  const r = ok(load(x, 'EXECUTIVE'));
  assert.equal(r.summary.assetsByKind.reduce((n, a) => n + a.value, 0), 3);
  x.f.advance(20000);
  assert.equal(prepare(x, r.resultId).error.code, 'RESULT_EXPIRED');
  assert.equal(ok(load(x, 'EXECUTIVE')).summary.assetsByKind.reduce((n, a) => n + a.value, 0), 2);
  ok(send(x, request(x, 'REPORT_CREATE', {tanggal: '2026-06-12'})));
  assert.equal(send(x, request(x, 'REPORT_CREATE', {tanggal: '2026-06-13'})).error.code, 'ASSET_OUT_OF_RANGE');
});

test('T9-06 unknown export commit stops other writes; same action verified and replayed once', () => {
  const x = fixture(), r = ok(load(x, 'EXECUTIVE')), id = 't9-unknown-export';
  x.f.inject('BATCH_WITNESS_LOST');
  const failed = prepare(x, r.resultId, 'XLSX', id);
  assert.equal(failed.error.outcome, 'UNKNOWN');
  assert.equal(failed.error.retryMode, 'VERIFY_ONLY');
  assert.ok(x.f.props.get('WRITE_FENCE_JSON'));
  const status = ok(h.call(x.f, 'apiMutationStatus', {requestId: id}, {sessionToken: x.admin}));
  assert.equal(status.outcome, 'COMMITTED');
  const replay = ok(prepare(x, r.resultId, 'XLSX', id));
  assert.equal(replay.replayed, true); bytes(x, replay);
  assert.equal(audits(x, id).length, 1);
  assert.equal(x.f.props.get('WRITE_FENCE_JSON'), undefined);
});

test('T9-07 no-witness fence stays unresolved, blocks replacement; original rows never partially change', () => {
  const x = fixture(), e = request(x, 'REPORT_CREATE', {}, null, null, 't9-no-witness');
  const before = JSON.stringify([...x.f.sheets]); x.f.inject('BATCH_BEFORE');
  assert.equal(send(x, e).error.outcome, 'UNKNOWN');
  assert.equal(send(x, e).error.code, 'COMMIT_UNKNOWN');
  assert.equal(h.call(x.f, 'apiMutationStatus', {requestId: e.requestId}, {sessionToken: x.user.sessionToken}).error.code, 'COMMIT_UNKNOWN');
  assert.equal(JSON.stringify([...x.f.sheets]), before);
  assert.ok(x.f.props.get('WRITE_FENCE_JSON'));
  // Do not clear the fence: isolated fixture is discarded after this negative case.
});

test('T9-08 101 tied timestamps paginate uniquely, frozen101 export vs fresh100 after delete', () => {
  const x = fixture(); bulk(x, 101);
  const r = ok(load(x, 'ALAT_DATA', {}, x.admin, 25));
  const ids = Array.from(r.rows, row => row.recordId);
  for (let page = 2; page <= 5; page++) ids.push(...ok(h.call(x.f, 'apiPage',
    {resultId: r.resultId, page}, {sessionToken: x.admin})).rows.map(row => row.recordId));
  assert.equal(new Set(ids).size, 101);
  assert.deepEqual(ids, [...ids].sort());
  ok(send(x, request(x, 'REPORT_DELETE', {}, ids[100], 1, 't9-delete-unseen')));
  assert.equal(h.call(x.f, 'apiPage', {resultId: r.resultId, page: 2}, {sessionToken: x.admin}).error.code, 'RESULT_STALE');
  assert.equal(ok(prepare(x, r.resultId)).rows, 101);
  assert.equal(ok(load(x, 'ALAT_DATA')).totalCount, 100);
  assert.equal(ok(load(x, 'BBM_DASHBOARD')).summary.totalLiter, 250);
});

test('T9-09 hostile text stays escaped; safe errors, receipts and Log expose no authentication material', () => {
  const x = fixture(), text = '<script>globalThis.T9_ATTACK=1</script>';
  const e = request(x, 'REPORT_CREATE', {tanggal: '2026-06-08', statusPenginput: 'Selesai',
    operatorInti: text, noMesin: '=HYPERLINK("https://example.invalid")'}, null, null, 't9-safe-text');
  ok(send(x, e));
  const r = ok(load(x, 'ALAT_REKAP'));
  const html = bytes(x, ok(prepare(x, r.resultId, 'PRINT'))).toString();
  assert.ok(html.includes('&lt;script&gt;globalThis.T9_ATTACK=1&lt;/script&gt;'));
  assert.ok(!html.includes(text));
  const log = x.f.rows('ACTIVITY_LOG'), event = audits(x, e.requestId)[0];
  const detail = ok(h.call(x.f, 'apiLogDetail', {eventId: event[0]}, {sessionToken: x.admin}));
  const read = x.f.p.read;
  x.f.p.read = () => {throw Error('PRIVATE_PROVIDER_SENTINEL');};
  const failed = load(x, 'EXECUTIVE'); x.f.p.read = read;
  assert.equal(failed.error.code, 'INTERNAL_ERROR');
  const output = JSON.stringify({log, receipts: x.f.rows('HASIL_KIRIMAN'), detail, failed, html});
  for (const secret of [h.password, x.user.sessionToken, x.user.logoutCapability,
    x.f.p.config.sessionKey, x.f.p.config.requestKey, 'PRIVATE_PROVIDER_SENTINEL']) assert.ok(!output.includes(secret));
  const source = JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT'));
  assert.equal(h.call(x.f, 'apiLoadView', {view: 'ALAT_DATA', filters: {}, pageSize: 25, range: 'A1:Z'},
    {sessionToken: x.admin}).error.code, 'INVALID_REQUEST');
  assert.equal(JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT')), source);
});

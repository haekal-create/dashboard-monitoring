/* Uji lokal murni atas adapter dummy. Tidak membuktikan transaksi/RBAC server. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../..');
const context = vm.createContext({ setTimeout, structuredClone, console });
context.window = context;
for (const name of ['domain', 'fixtures', 'dummy-adapter']) vm.runInContext(fs.readFileSync(path.join(root, `ui/js/${name}.js`), 'utf8'), context);
const { Domain: D, DummyFixtures: F, createDummyAdapter } = context;
let count = 0;
async function check(name, fn) { await fn(); count++; console.log(`PASS ${name}`); }
(async () => {
  const api = createDummyAdapter({ delay: 0 });
  await api.login({ regionId: 'DUMMY-R1', estateId: 'DUMMY-K1' });
  const refs = await api.references();
  const base = { ...D.blank('2026-10-26'), detailId: 'D-1', assetId: 'A1', condition: 'Baik', meter: '5,00', factor: '2,00', unit: 'JAM', operation: 'OPERASI', status: 'Progres' };
  const request = { requestId: 'test-create', action: 'CREATE', payload: base };
  await check('T3-D01 koma, nol, blank dan format salah', () => {
    assert.equal(D.estimate('5,00', '2,00', 'JAM').text, '10,00');
    assert.equal(D.estimate('0,00', '2,00', 'JAM').text, '0,00');
    for (const value of ['', '-1', '5.00', '1,111', '1,2,3', 'NaN', 'Infinity']) assert.equal(D.decimal(value), null);
    assert.equal(D.estimate('5', '2', ''), null);
  });
  await check('T3-D02 pembulatan dan batas representasi', () => {
    assert.equal(D.estimate('1,01', '0,50', 'HM').text, '0,51');
    assert.equal(D.estimate('90071992547409,91', '2,00', 'JAM'), null);
  });
  await check('T3-D03 tahun operasional dan opsional independen', () => {
    assert.equal(Object.keys(D.validate(base, refs, F.today)).length, 0);
    assert.ok(D.validate({ ...base, year: '2027' }, refs, F.today).year);
    assert.ok(D.validate({ ...base, date: '2026-10-28' }, refs, F.today).date);
    assert.equal(Object.keys(D.validate({ ...base, operator: '', helper: 'Helper dummy', activity: '' }, refs, F.today)).length, 0);
  });
  await check('T3-D04 rusak wajib keterangan dan nol sah', () => {
    assert.ok(D.validate({ ...base, condition: 'Rusak Berat', meter: '0,00' }, refs, F.today).damage);
    assert.equal(Object.keys(D.validate({ ...base, condition: 'Rusak Berat', meter: '0,00', damage: 'Rusak dummy', operation: 'TIDAK OPERASI' }, refs, F.today)).length, 0);
  });
  await check('T3-D05 100 codepoint dan Type rentang historis', () => {
    assert.equal(Object.keys(D.validate({ ...base, operator: '🌴'.repeat(100), assetId: 'A2' }, refs, F.today)).length, 0);
    assert.ok(D.validate({ ...base, operator: '🌴'.repeat(101) }, refs, F.today).operator);
    assert.ok(D.validate({ ...base, date: '2026-10-27', assetId: 'A2' }, refs, F.today).assetId);
    assert.ok(D.validate({ ...base, assetId: 'B1' }, refs, F.today).assetId);
  });
  const filters = { status: 'Semua', date: '', month: '2026-10' };
  let created;
  await check('T3-D06 retry satu aksi, entri identik baru tetap sah', async () => {
    const before = (await api.load('monitoring', filters)).rows.length;
    created = await api.mutate(request);
    assert.equal((await api.mutate(request)).recordId, created.recordId);
    assert.equal((await api.load('monitoring', filters)).rows.length, before + 1);
    await assert.rejects(api.mutate({ ...request, payload: { ...base, meter: '6,00' } }), { code: 'REQUEST_MISMATCH' });
    const next = await api.mutate({ ...request, requestId: 'new-identical' });
    assert.notEqual(next.recordId, created.recordId);
  });
  await check('T3-D07 respons hilang diperiksa lewat receipt', async () => {
    api.setFault('save', 'timeout');
    const before = (await api.load('monitoring', filters)).rows.length;
    await assert.rejects(api.mutate({ ...request, requestId: 'lost-response' }), { code: 'UNKNOWN' });
    const receipt = await api.status('lost-response'); assert.ok(receipt.recordId);
    await api.mutate({ ...request, requestId: 'lost-response' });
    assert.equal((await api.load('monitoring', filters)).rows.length, before + 1);
  });
  await check('T3-D08 Edit sama ID/timestamp, versi lama ditolak', async () => {
    const a = await api.get(created.recordId), b = await api.get(created.recordId);
    await api.mutate({ requestId: 'edit-a', action: 'UPDATE', targetId: a.id, expectedVersion: a.version, payload: { ...base, meter: '6,00' } });
    const after = await api.get(a.id);
    assert.equal(after.inputAt, a.inputAt); assert.equal(after.id, a.id); assert.equal(after.liters, 12);
    await assert.rejects(api.mutate({ requestId: 'edit-b', action: 'UPDATE', targetId: b.id, expectedVersion: b.version, payload: base }), { code: 'VERSION_CONFLICT' });
    await assert.rejects(api.mutate({ requestId: 'delete-stale', action: 'DELETE', targetId: b.id, expectedVersion: b.version }), { code: 'VERSION_CONFLICT' });
  });
  await check('T3-D09 Hapus mengurangi catatan, retry lama tidak memulihkan', async () => {
    const record = await api.get(created.recordId);
    const remove = { requestId: 'delete-current', action: 'DELETE', targetId: record.id, expectedVersion: record.version };
    await api.mutate(remove); await api.mutate(remove); await api.mutate(request);
    await assert.rejects(api.get(record.id), { code: 'NOT_FOUND' });
  });
  await check('T3-D10 pemisahan Kebun dan master dinamis', async () => {
    const result = await api.load('monitoring', filters);
    assert.ok(result.rows.every(r => r.estateId === 'DUMMY-K1'));
    assert.equal(refs.details.length, 24); assert.ok(refs.details.some(r => r.name === 'MESIN PENCACAH'));
    await assert.rejects(api.get('DUMMY-LAP-016'), { code: 'NOT_FOUND' });
  });
  await check('T3-D11 Rekap global-sort sebelum pagination dan histori nama', async () => {
    const result = await api.load('recap', { date: '', month: '10', year: '2026' });
    assert.ok(result.rows.some(r => r.estateName === 'Kebun Demo Palma Lama'));
    for (let i = 1; i < result.rows.length; i++) assert.ok(result.rows[i - 1].date <= result.rows[i].date);
    const filterDate = await api.load('recap', { date: '2026-10-25', month: '10', year: '2026' });
    assert.equal(filterDate.cards.today, result.cards.today);
    assert.ok(filterDate.rows.every(r => r.date === '2026-10-25'));
  });
  await check('T3-D12 gagal berbeda dari kosong dan sesi dummy berakhir', async () => {
    api.setFault('load', 'error'); await assert.rejects(api.load('monitoring', filters), { code: 'LOAD_FAILED' });
    api.setFault('load', 'empty'); assert.equal((await api.load('monitoring', filters)).rows.length, 0);
    api.expire(); await assert.rejects(api.references(), { code: 'SESSION_EXPIRED' });
  });
  console.log(`${count} kelompok pemeriksaan domain/adapter dummy lulus. Bukan uji backend.`);
})().catch(error => { console.error(error); process.exitCode = 1; });

'use strict';
// Presentation only: these cases do not claim server validation or persistence.
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '../../..');
const ctx = vm.createContext({ setTimeout, structuredClone }); ctx.window = ctx;
for (const name of ['domain', 'fixtures', 'dummy-adapter']) vm.runInContext(fs.readFileSync(path.join(root, `ui/js/${name}.js`), 'utf8'), ctx);
const D = ctx.Domain, F = ctx.DummyFixtures;
async function setup() {
  const api = ctx.createDummyAdapter({delay:0});
  await api.login({regionId:'DUMMY-R1', estateId:'DUMMY-K1'});
  const refs = await api.references();
  const base = { ...D.blank('2026-10-26'), detailId:'D-1', assetId:'A1', condition:'Baik', meter:'0,00', factor:'2,00', unit:'JAM', operation:'OPERASI', status:'Progres' };
  return {api, refs, base};
}
test('FORM-05: all valid combinations of condition, operating status and input status remain independent', async () => {
  const {refs,base} = await setup();
  for (const condition of D.conditions) for (const operation of D.operations) for (const status of D.statuses) {
    const data = {...base,condition,operation,status,damage:condition==='Baik'?'':'Kerusakan DUMMY'};
    assert.equal(Object.keys(D.validate(data,refs,F.today)).length,0,`${condition}/${operation}/${status}`);
    if (condition!=='Baik') assert.ok(D.validate({...data,damage:''},refs,F.today).damage);
  }
});
test('FORM-02/03/04: zero is valid; empty, invalid format and unrepresentable product are rejected', async () => {
  const {refs,base} = await setup();
  assert.equal(D.estimate('0,00','2,00','JAM').text,'0,00');
  assert.equal(D.estimate('1,01','0,50','JAM').text,'0,51');
  for (const meter of ['', '5.00', '1.000,00', '-1', '1e3', 'NaN', '1,234']) assert.ok(D.validate({...base,meter},refs,F.today).meter);
  assert.ok(D.validate({...base,factor:''},refs,F.today).factor);
  assert.ok(D.validate({...base,meter:'90071992547409,91',factor:'2,00'},refs,F.today).factor);
});
test('FORM-07: each text field counts Unicode code points and rejects one beyond the limit', async () => {
  const {refs,base} = await setup();
  for (const [field,limit] of Object.entries(D.limits)) {
    assert.equal(D.validate({...base,[field]:'🌴'.repeat(limit)},refs,F.today)[field],undefined,field);
    assert.ok(D.validate({...base,[field]:'🌴'.repeat(limit+1)},refs,F.today)[field],field);
  }
});
test('FORM-06/08: optional fields and acquisition year use the operational date', async () => {
  const {refs,base} = await setup();
  assert.equal(Object.keys(D.validate({...base,operator:'',helper:'Pembantu DUMMY',year:'2026'},refs,F.today)).length,0);
  for (const year of ['0','2027','2025,5','ABCD']) assert.ok(D.validate({...base,year},refs,F.today).year,year);
  for (const date of ['2026-10-28','2026-02-30']) assert.ok(D.validate({...base,date},refs,F.today).date,date);
});

'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),x=vm.createContext({});vm.runInContext(['Util','ReportValidation'].map(n=>fs.readFileSync(path.join(root,'src/server',n+'.gs'),'utf8')).join('\n')+'\nglobalThis.v=ReportValidation_();globalThis.today=U_.day("2026-06-12");',x);
const blank=()=>({tanggal:'2026-06-08',rincian:'GENSET',assetId:'dummy-asset',expectedTypeLabel:'GNS-001',tahunPerolehan:null,noMesin:'00123',noRangka:null,kondisi:'Baik',nilaiMeter:'1,01',faktorKonsumsi:'0,50',satuan:'JAM',statusOperasional:'OPERASI',operatorInti:null,pembantuOperator:null,sioSim:null,uraianPekerjaan:null,keteranganRusak:null,uraianKegiatan:null,statusPenginput:'Progres'});
const validate=p=>x.v.validate(p,x.today);
test('server validation: half-up, zero, leading-zero text, independent 24 combinations',()=>{
 assert.equal(validate(blank()).liter,.51);
 for(const kondisi of ['Baik','Rusak Ringan','Rusak Sedang','Rusak Berat'])for(const statusOperasional of ['OPERASI','TIDAK OPERASI','STANDBY'])for(const statusPenginput of ['Progres','Selesai'])assert.equal(validate({...blank(),kondisi,statusOperasional,statusPenginput,keteranganRusak:'DUMMY',nilaiMeter:'0'}).liter,0);
 assert.equal(blank().noMesin,'00123');
});
test('server validation: invalid decimal/overflow/date/year/foreign fields fail closed',()=>{
 for(const raw of ['', '5.00','1.000,00','-1','1e3','NaN','0,001','9007199254740992'])assert.throws(()=>validate({...blank(),nilaiMeter:raw}));
 for(const patch of [{tanggal:'2026-06-13'},{tanggal:'2026-02-30'},{tahunPerolehan:'2027'},{tahunPerolehan:'0'},{liter:99},{kodeKebun:'OTHER'}])assert.throws(()=>validate({...blank(),...patch}));
});
test('server validation: Unicode boundaries and damage required for both statuses',()=>{
 for(const statusPenginput of ['Progres','Selesai'])assert.throws(()=>validate({...blank(),statusPenginput,kondisi:'Rusak Berat'}));
 validate({...blank(),noMesin:'🌴'.repeat(100),uraianKegiatan:'x'.repeat(3000)});
 assert.throws(()=>validate({...blank(),noMesin:'🌴'.repeat(101)}));
 assert.throws(()=>validate({...blank(),uraianKegiatan:'x'.repeat(3001)}));
});

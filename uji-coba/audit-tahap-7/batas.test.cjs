'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {h,fixture,load}=require('../tahap-8/harness.cjs');
const {request,send}=require('../tahap-6/harness.cjs'),ok=h.ok;
const page=(x,r)=>h.call(x.f,'apiPage',{resultId:r.resultId,page:1},{sessionToken:x.admin});
function update(x,id,patch){const d=ok(h.call(x.f,'apiReportForEdit',{recordId:id},{sessionToken:x.user.sessionToken}));return ok(send(x,request(x,'REPORT_UPDATE',{...d.payload,...patch},id,d.version)));}
function remove(x,id){const d=ok(h.call(x.f,'apiReportForDelete',{recordId:id},{sessionToken:x.user.sessionToken}));return ok(send(x,request(x,'REPORT_DELETE',{},id,d.version)));}
test('RESULT-07: midnight expires result; asset start/deletion change stocks without reports',()=>{
 const x=fixture();x.f.now(Date.parse('2026-06-12T23:59:00+07:00'));x.admin=h.admin(x.f);
 ok(h.mutate(x.f,x.admin,'ASSET_SCHEDULE_DELETE',{end:'2026-06-13'},x.a,1));
 ok(h.mutate(x.f,x.admin,'ASSET_CREATE',{kebun:'DUMMY-K1',rincian:'DUMP TRUCK',type:'MIDNIGHT-DUMMY',start:'2026-06-13'}));
 const before=ok(load(x,'EXECUTIVE')),reports=x.f.rows('DATA_MONITORING_ALAT_BERAT').length;
 x.f.advance(60000);assert.equal(page(x,before).error.code,'RESULT_EXPIRED');
 const after=ok(load(x,'EXECUTIVE'));const count=(r,k)=>r.summary.assetsByKind.find(d=>d.label===k).value;
 assert.equal(count(after,'MESIN'),count(before,'MESIN')-1);assert.equal(count(after,'ALAT ANGKUT'),count(before,'ALAT ANGKUT')+1);
 assert.equal(after.summary.totalLiter,before.summary.totalLiter);assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,reports);
});
test('VIEW-11: delete newest member reselects historic name and total, old page stale',()=>{
 const x=fixture(),old=ok(load(x,'BBM_REKAP'));remove(x,x.ids[1]);assert.equal(page(x,old).error.code,'RESULT_STALE');
 const r=ok(load(x,'BBM_REKAP')),g=r.rows.find(g=>g.cells[4]==='GNS-001'&&g.cells[1]==='Kebun Uji Lama');assert.ok(g);assert.equal(g.cells[5].value,10);assert.equal(r.summary.totalLiter,35);
});
test('VIEW-11: newest becomes Progres; moving date creates separate group and recomputes totals',()=>{
 const x=fixture();update(x,x.ids[1],{statusPenginput:'Progres'});let r=ok(load(x,'BBM_REKAP'));assert.equal(r.summary.totalLiter,35);assert.equal(r.rows[0].cells[1],'Kebun Uji Lama');
 update(x,x.ids[1],{statusPenginput:'Selesai',tanggal:'2026-06-09'});
 assert.equal(ok(load(x,'BBM_REKAP')).summary.totalLiter,35);
 r=ok(load(x,'BBM_REKAP',{date:''}));assert.equal(r.summary.totalLiter,51);assert.equal(r.totalCount,6);
});
test('VIEW-09: detail returns new version, deleted record returns NOT_FOUND',()=>{
 const x=fixture();const r=ok(load(x,'ALAT_DATA')),row=r.rows.find(r=>r.recordId===x.ids[0]);update(x,x.ids[0],{nilaiMeter:'12'});
 const d=ok(h.call(x.f,'apiReportDetail',{recordId:x.ids[0]},{sessionToken:x.viewer.sessionToken}));assert.ok(d.version>row.version);assert.equal(d.fields.find(f=>f.label==='LITER').value,12);
 remove(x,x.ids[0]);assert.equal(h.call(x.f,'apiReportDetail',{recordId:x.ids[0]},{sessionToken:x.viewer.sessionToken}).error.code,'NOT_FOUND');
});
test('RESULT-08: palette changed between pages is stale; reload uses new color',()=>{
 const x=fixture(),r=ok(load(x,'ALAT_DASHBOARD'));ok(h.mutate(x.f,x.admin,'RINCIAN_SET_COLOR',{color:'#010203'},'GENSET',1));
 assert.equal(page(x,r).error.code,'RESULT_STALE');assert.equal(ok(load(x,'ALAT_DASHBOARD')).references.details.find(d=>d.name==='GENSET').color,'#010203');
});
test('RESULT-06: logged out descriptor cannot be reused after new login, even same role',()=>{
 const x=fixture(),r=ok(load(x,'EXECUTIVE'));ok(h.call(x.f,'apiLogout',{confirmed:true},{sessionToken:x.admin}));
 assert.equal(page(x,r).ok,false);x.admin=h.admin(x.f);assert.equal(page(x,r).error.code,'FORBIDDEN');
});

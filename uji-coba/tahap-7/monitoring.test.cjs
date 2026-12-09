'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),{h,fixture,filters,load}=require('./harness.cjs'),ok=h.ok;
const views=['EXECUTIVE','ALAT_DASHBOARD','ALAT_DATA','ALAT_REKAP','BBM_DASHBOARD','BBM_REKAP'];
test('F1 Executive: national 3 assets / 41 Liter / 5 Selesai; Kebun A 2 assets / 36 Liter / conditions 2,1,0,1',()=>{
 const x=fixture();for(const token of [x.admin,x.viewer.sessionToken]){const r=ok(load(x,'EXECUTIVE',{},token));assert.equal(r.summary.totalLiter,41);assert.equal(r.summary.assetsByKind.reduce((n,r)=>n+r.value,0),3);assert.equal(r.summary.conditions.reduce((n,r)=>n+r.value,0),5);assert.equal(r.charts.length,2);
 const a=ok(load(x,'EXECUTIVE',{kebun:'DUMMY-K1'},token));assert.equal(a.summary.totalLiter,36);assert.deepEqual(Array.from(a.summary.conditions,v=>v.value),[2,1,0,1]);assert.equal(a.summary.assetsByKind.reduce((n,r)=>n+r.value,0),2);}
 const month=ok(load(x,'EXECUTIVE',{date:''}));assert.equal(month.summary.totalLiter,51);assert.equal(month.summary.assetsByKind.reduce((n,r)=>n+r.value,0),3);
});
test('F1 matrix has all 23 details, zero categories, matching stacked segments and separate asset subtotal',()=>{
 const x=fixture(),r=ok(load(x,'ALAT_DASHBOARD',{kebun:'DUMMY-K1'}));assert.equal(r.totalCount,23);const g=r.rows.find(r=>r.rincian==='GENSET');assert.deepEqual(Array.from(g.cells.slice(1,6)),[3,1,1,0,1]);
 assert.equal(r.summary.assetsByDetail.find(r=>r.label==='GENSET').value,1);const stack=r.charts[0].data.find(r=>r.label==='GENSET');assert.deepEqual(Array.from(stack.values),[1,1,0,1]);
 const detail=ok(load(x,'ALAT_DATA',{kebun:'DUMMY-K1',kind:'MESIN',rincian:'GENSET',condition:'Rusak Ringan',operation:'',status:'Selesai'}));assert.equal(detail.totalCount,1);
});
test('Data 11 columns both statuses, Detail 29 fields read-only, Rekap 23 columns Selesai and full damage',()=>{
 const x=fixture(),d=ok(load(x,'ALAT_DATA'));assert.equal(d.totalCount,6);assert.equal(d.columns.length,11);assert.equal(d.summary.progres,1);assert.equal(d.summary.selesai,5);
 const detail=ok(h.call(x.f,'apiReportDetail',{recordId:x.ids[2]},{sessionToken:x.viewer.sessionToken}));assert.equal(detail.fields.length,29);assert.equal(detail.fields.find(v=>v.label==='KETERANGAN RUSAK').value,'Kerusakan DUMMY');
 const r=ok(load(x,'ALAT_REKAP'));assert.equal(r.totalCount,5);assert.equal(r.columns.length,23);assert.ok(r.rows.every(row=>row.cells.length===23));assert.equal(r.rows.find(row=>row.recordId===x.ids[2]).cells[10],'Kerusakan DUMMY');
});
test('F1 BBM groups 16/0/20/5, historic name from R2 not Progres/master/update; dashboard contribution and trends',()=>{
 const x=fixture(),r=ok(load(x,'BBM_REKAP'));assert.equal(r.totalCount,4);assert.equal(r.columns.length,6);assert.equal(r.summary.totalLiter,41);assert.deepEqual(Array.from(r.rows,v=>v.cells[5].value),[16,0,20,5]);assert.equal(r.rows[0].cells[1],'Kebun Uji Baru');
 const a=ok(load(x,'BBM_DASHBOARD'));assert.equal(a.summary.totalLiter,41);assert.equal(a.summary.contributingReports,4);assert.equal(a.charts.length,2);for(const c of a.charts)assert.equal(c.data.reduce((n,r)=>n+r.value,0),41);
 const all=ok(load(x,'BBM_DASHBOARD',{date:''}));assert.equal(all.summary.totalLiter,51);assert.equal(all.summary.contributingReports,6);
 const q=ok(load(x,'BBM_DASHBOARD',{date:'',month:'',quarter:'2'}));assert.equal(q.charts[2].data.length,3);assert.equal(q.charts[2].data.reduce((n,r)=>n+r.value,0),51);
 const year=ok(load(x,'BBM_DASHBOARD',{date:'',month:''}));assert.equal(year.charts[2].data.length,12);
});
test('User denied all national views/detail/references; Viewer report mutation and master access denied; reads do not write source',()=>{
 const x=fixture(),before=JSON.stringify([...x.f.sheets]);for(const view of views)assert.equal(load(x,view,{},x.user.sessionToken).error.code,'FORBIDDEN');
 for(const name of ['apiReportDetail','apiMonitoringReferences'])assert.equal(h.call(x.f,name,name==='apiReportDetail'?{recordId:x.ids[0]}:{},{sessionToken:x.user.sessionToken}).error.code,'FORBIDDEN');
 for(const v of views)ok(load(x,v,{},x.viewer.sessionToken));assert.equal(JSON.stringify([...x.f.sheets]),before);
 assert.equal(h.call(x.f,'apiMasterRead',{domain:'ASSET',regional:null,kebun:null,rincian:null,page:1,pageSize:25},{sessionToken:x.viewer.sessionToken}).error.code,'FORBIDDEN');
});
test('invalid hierarchy, period conflicts, unsupported filters and BBM Rincian rejected',()=>{
 const x=fixture();for(const patch of [{cro:'CRO 2',regional:'DUMMY-R01'},{regional:'DUMMY-R01',kebun:'DUMMY-K2'},{month:'06',quarter:'2'},{date:'2026-05-08'},{date:'2026-02-30'},{year:'bad'},{cro:'missing'}])assert.equal(load(x,'EXECUTIVE',patch).ok,false);
 assert.equal(load(x,'BBM_DASHBOARD',{rincian:'GENSET'}).error.code,'INVALID_REQUEST');assert.equal(load(x,'ALAT_DATA',{kind:'MESIN',rincian:'DUMP TRUCK'}).error.code,'INVALID_FILTER');
});
test('pagination same descriptor, global number continues, cross-session/stale/cache/expiry denied',()=>{
 const x=fixture(),r=ok(load(x,'ALAT_REKAP',{},x.admin,2));assert.equal(r.rows[0].cells[0],1);const p=ok(h.call(x.f,'apiPage',{resultId:r.resultId,page:2},{sessionToken:x.admin}));assert.equal(p.rows[0].cells[0],3);
 assert.equal(h.call(x.f,'apiPage',{resultId:r.resultId,page:2},{sessionToken:x.viewer.sessionToken}).error.code,'FORBIDDEN');
 const rev=x.f.rows('VERSI_SUMBER').find(r=>r[0]==='LAPORAN');rev[1]++;assert.equal(h.call(x.f,'apiPage',{resultId:r.resultId,page:2},{sessionToken:x.admin}).error.code,'RESULT_STALE');
 x.f.cache.clear();assert.equal(h.call(x.f,'apiPage',{resultId:r.resultId,page:1},{sessionToken:x.admin}).error.code,'RESULT_UNAVAILABLE');x.f.advance(1800000);assert.equal(load(x,'EXECUTIVE').error.code,'SESSION_EXPIRED');
});
test('Nonaktif does not remove stock/history; valid empty source is zero and read failure is error',()=>{
 const x=fixture();ok(h.mutate(x.f,x.admin,'KEBUN_SET_STATUS',{status:'Nonaktif'},'DUMMY-K1',3));
 assert.equal(ok(load(x,'EXECUTIVE')).summary.assetsByKind.reduce((n,r)=>n+r.value,0),3);assert.equal(ok(load(x,'EXECUTIVE')).summary.totalLiter,41);
 const empty=ok(load(x,'EXECUTIVE',{year:'2030',month:'',date:''}));assert.equal(empty.summary.totalLiter,0);assert.equal(empty.summary.assetsByKind.reduce((n,r)=>n+r.value,0),3);
 const read=x.f.p.read;x.f.p.read=()=>{throw Error('private fixture');};const r=load(x,'EXECUTIVE');assert.equal(r.ok,false);assert.equal(r.error.code,'INTERNAL_ERROR');x.f.p.read=read;
});
test('24th Rincian appears in correct kind order, BBM zeros remain, safe errors on overflow/corruption',()=>{
 const x=fixture();ok(h.mutate(x.f,x.admin,'RINCIAN_CREATE',{name:'MESIN PENCACAH',kind:'MESIN',color:'#102938'}));const d=ok(load(x,'ALAT_DASHBOARD'));assert.equal(d.totalCount,24);assert.equal(d.rows[5].rincian,'MESIN PENCACAH');assert.equal(d.rows[6].kind,'ALAT BERAT');
 const bbm=ok(load(x,'BBM_DASHBOARD',{kind:'MESIN'}));assert.equal(bbm.charts[1].data.find(d=>d.label==='MESIN PENCACAH').value,0);
 const rows=x.f.rows('DATA_MONITORING_ALAT_BERAT'),r=rows.find(r=>r[0]===x.ids[0]);r[12]=Number.MAX_VALUE;assert.equal(load(x,'EXECUTIVE').ok,false);
});
test('BBM name tie uses Record ID ascending and ignores timestamp update/master rename',()=>{
 const x=fixture(),rows=x.f.rows('DATA_MONITORING_ALAT_BERAT'),a=rows.find(r=>r[0]===x.ids[0]),b=rows.find(r=>r[0]===x.ids[1]);a[27]=b[27];a[28]=b[28]+10;
 ok(h.mutate(x.f,x.admin,'KEBUN_RENAME',{name:'Master terbaru tidak boleh mengganti histori'},'DUMMY-K1',3));
 const g=ok(load(x,'BBM_REKAP')).rows[0];assert.equal(g.cells[1],a[0]<b[0]?a[3]:b[3]);assert.equal(g.cells[5].value,16);
});
test('CRO numerical order places CRO 2 before CRO 10 in report and fuel recap',()=>{
 const x=fixture(),{request,send}=require('../tahap-6/harness.cjs');
 for(const number of [10,2]){
  const regional='DUMMY-CRO-R'+number,kebun='DUMMY-CRO-K'+number;
  ok(h.mutate(x.f,x.admin,'REGIONAL_CREATE',{code:regional,name:'Regional Dummy '+number,cro:'CRO '+number}));
  ok(h.mutate(x.f,x.admin,'KEBUN_CREATE',{code:kebun,name:kebun,regional,password:h.password,confirmation:h.password}));
  const asset=ok(h.mutate(x.f,x.admin,'ASSET_CREATE',{kebun,rincian:'GENSET',type:'GNS-CRO',start:'2026-06-01'}));
  const user=ok(h.call(x.f,'apiLogin',{path:'KEBUN',role:null,regional,kebun,password:h.password,remember:false,loginAttemptId:'login-cro-'+number}));
  ok(send(x,request({...x,user},'REPORT_CREATE',{tanggal:'2026-06-08',assetId:asset.targetId,expectedTypeLabel:'GNS-CRO',statusPenginput:'Selesai'},null,null,'report-cro-'+number)));
 }
 const rows=ok(load(x,'ALAT_REKAP')).rows;assert.deepEqual(Array.from(rows.slice(-2),r=>r.cells[22]),['CRO 2','CRO 10']);
 const bbm=ok(load(x,'BBM_REKAP')).rows;assert.deepEqual(Array.from(bbm.slice(-2),r=>r.cells[1]),['DUMMY-CRO-K2','DUMMY-CRO-K10']);
});

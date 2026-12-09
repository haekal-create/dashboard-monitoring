'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {h,prepared,request,send,get,view,payload,ok}=require('./harness.cjs');
test('atomic 29/2 schema, server Liter/identity, zero, leading-zero text, intentional identical reports and replay',()=>{
 const x=prepared(),e=request(x),r=ok(send(x,e));assert.equal(r.liter,.51);assert.equal(ok(send(x,e)).replayed,true);
 assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,2);assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT')[1].length,29);assert.equal(x.f.rows('RELASI_LAPORAN_ASET')[1].length,2);assert.equal(x.f.rows('META_LAPORAN').length,2);
 const dto=ok(get(x,r.recordId));assert.equal(dto.payload.noMesin,'00123');assert.equal(dto.payload.nilaiMeter,'1,01');assert.equal(dto.kebunName,'Kebun DUMMY-K1');
 assert.equal(ok(send(x,request(x,'REPORT_CREATE',{nilaiMeter:'0',statusPenginput:'Selesai'}))).liter,0);
 ok(send(x,request(x)));assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,4);
 const logs=x.f.rows('ACTIVITY_LOG'),head=logs[0];assert.equal(logs.filter(r=>r[head.indexOf('REQUEST_ID')]===e.requestId).length,1);
});
test('scope guards User A/B/Admin/Viewer and injected scope fields',()=>{
 const x=prepared(),r=ok(send(x,request(x)));
 for(const token of [x.admin,x.viewer.sessionToken,x.other.sessionToken]){assert.equal(get(x,r.recordId,token).ok,false);assert.equal(h.call(x.f,'apiReportForDelete',{recordId:r.recordId},{sessionToken:token}).ok,false);for(const action of ['REPORT_UPDATE','REPORT_DELETE']){const e=request(x,action,{},r.recordId,1);e.sessionToken=token;assert.equal(send(x,e).ok,false);}}
 const foreign=ok(h.mutate(x.f,x.admin,'ASSET_CREATE',{kebun:'DUMMY-K2',rincian:'GENSET',type:'GNS-001',start:'2026-06-01'}));assert.equal(send(x,request(x,'REPORT_CREATE',{assetId:foreign.targetId})).error.code,'ASSET_OUT_OF_RANGE');
 for(const token of [x.admin,x.viewer.sessionToken])assert.equal(h.call(x.f,'apiLoadView',{view:'monitoring',filters:{status:'Semua',date:'',month:'2026-06'},pageSize:25},{sessionToken:token}).error.code,'FORBIDDEN');
 assert.equal(send(x,request(x,'REPORT_CREATE',{kodeKebun:'DUMMY-K2'})).ok,false);
});
test('UPDATE preserves input identity/history, two tabs conflict, DELETE atomic, old replay never restores',()=>{
 const x=prepared(),create=request(x),r=ok(send(x,create)),before=ok(get(x,r.recordId));
 ok(h.mutate(x.f,x.admin,'KEBUN_RENAME',{name:'New name'},'DUMMY-K1',1));
 const update=request(x,'REPORT_UPDATE',{nilaiMeter:'2'},r.recordId,1),changed=ok(send(x,update));assert.equal(changed.committedVersion,2);
 const after=ok(get(x,r.recordId));assert.equal(after.inputAt,before.inputAt);assert.equal(after.kebunName,before.kebunName);
 assert.equal(send(x,request(x,'REPORT_UPDATE',{},r.recordId,1)).error.code,'VERSION_CONFLICT');assert.equal(send(x,request(x,'REPORT_DELETE',{},r.recordId,1)).error.code,'VERSION_CONFLICT');
 const del=request(x,'REPORT_DELETE',{},r.recordId,2);ok(send(x,del));assert.equal(ok(send(x,del)).replayed,true);assert.equal(ok(send(x,create)).replayed,true);assert.equal(ok(send(x,update)).replayed,true);
 for(const n of ['DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN'])assert.equal(x.f.rows(n).length,1);
 assert.equal(get(x,r.recordId).error.code,'NOT_FOUND');assert.equal(x.f.rows('MASTER_ALAT_KEBUN').length,2);
});
test('confirmation binds form and version, request ID cannot be reused with other content',()=>{
 const x=prepared(),e=request(x,'REPORT_CREATE',{statusPenginput:'Selesai'});const absent={...e,requestId:'absent-confirmation'};delete absent.confirmation;assert.equal(send(x,absent).ok,false);
 const r=ok(send(x,e));e.payload.nilaiMeter='5';assert.equal(send(x,e).error.code,'REQUEST_REUSE_MISMATCH');
 const del=request(x,'REPORT_DELETE',{},r.recordId,1);del.confirmation.payloadDigest='tampered';assert.equal(send(x,del).error.code,'CONFIRMATION_REQUIRED');
});
test('operational backdate and asset start/end exclusive, label review, schedule/report collision',()=>{
 const x=prepared();ok(h.mutate(x.f,x.admin,'ASSET_SCHEDULE_DELETE',{end:'2026-06-10'},x.a,1));x.f.advance(12*86400000);const refreshed=h.ok(h.userLogin(x.f));x.user=refreshed;x.admin=h.admin(x.f);
 ok(send(x,request(x,'REPORT_CREATE',{tanggal:'2026-06-09'})));
 assert.equal(send(x,request(x,'REPORT_CREATE',{tanggal:'2026-06-10'})).error.code,'ASSET_OUT_OF_RANGE');
 assert.equal(send(x,request(x,'REPORT_CREATE',{tanggal:'2026-05-31'})).error.code,'ASSET_OUT_OF_RANGE');
 assert.equal(send(x,request(x,'REPORT_CREATE',{expectedTypeLabel:'OLD'})).error.code,'ASSET_SELECTION_CHANGED');
 assert.equal(h.mutate(x.f,x.admin,'ASSET_CORRECT',{type:'GNS-X',start:'2026-06-10'},x.a,2).ok,false);
});
for(const mode of ['BATCH_BEFORE','BATCH_AFTER','BATCH_WITNESS_LOST'])test('provider '+mode+' respects fence and never duplicates batch/audit',()=>{
 const x=prepared(),e=request(x);x.f.inject(mode);assert.equal(send(x,e).error.code,'COMMIT_UNKNOWN');assert.ok(x.f.props.get('WRITE_FENCE_JSON'));
 if(mode==='BATCH_BEFORE'){assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,1);assert.equal(send(x,e).error.code,'COMMIT_UNKNOWN');}
 else {assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,2);assert.equal(ok(send(x,e)).replayed,true);assert.equal(x.f.props.get('WRITE_FENCE_JSON'),undefined);}
});
test('lost response and lock-exit exception after commit: verify same receipt, no replacement',()=>{
 const x=prepared(),e=request(x),lock=x.f.p.lock;x.f.p.lock=fn=>{lock(fn);throw Error('private fixture');};const r=send(x,e);assert.equal(r.error.outcome,'UNKNOWN');x.f.p.lock=lock;
 assert.equal(ok(h.call(x.f,'apiMutationStatus',{requestId:e.requestId},{sessionToken:x.user.sessionToken})).outcome,'COMMITTED');assert.equal(ok(send(x,e)).replayed,true);assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,2);
});
test('verified pagination, deterministic ties, stale result/cache eviction/session expiry fail closed',()=>{
 const x=prepared();for(let i=0;i<5;i++)ok(send(x,request(x)));
 const first=ok(view(x,undefined,'monitoring',2)),ids=first.rows.map(r=>r.recordId);
 for(const page of [2,3])ids.push(...ok(h.call(x.f,'apiPage',{resultId:first.resultId,page},{sessionToken:x.user.sessionToken})).rows.map(r=>r.recordId));
 assert.equal(new Set(ids).size,5);assert.equal(first.columns.length,5);assert.equal(first.totalCount,5);
 ok(send(x,request(x)));assert.equal(h.call(x.f,'apiPage',{resultId:first.resultId,page:2},{sessionToken:x.user.sessionToken}).error.code,'RESULT_STALE');
 const next=ok(view(x));x.f.cache.clear();assert.equal(h.call(x.f,'apiPage',{resultId:next.resultId,page:1},{sessionToken:x.user.sessionToken}).error.code,'RESULT_UNAVAILABLE');
 x.f.advance(1800000);assert.equal(view(x).error.code,'SESSION_EXPIRED');
});
test('read corruption is failure, never empty result; logout before mutation denies writes',()=>{
 const x=prepared(),r=ok(send(x,request(x)));x.f.rows('META_LAPORAN').pop();assert.equal(view(x).error.code,'INTEGRITY_ERROR');
 x.f.rows('META_LAPORAN').push([r.recordId,1]);ok(h.call(x.f,'apiCompleteLogout',{logoutCapability:x.user.logoutCapability}));assert.equal(send(x,request(x)).error.code,'SESSION_EXPIRED');
});
test('rejected report validation audited Ditolak once; replay does not change business tables',()=>{
 const x=prepared(),e=request(x,'REPORT_CREATE',{nilaiMeter:''}),before=JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT'));
 assert.equal(send(x,e).error.code,'INVALID_FIELD');assert.equal(send(x,e).error.code,'INVALID_FIELD');assert.equal(JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT')),before);
 const logs=x.f.rows('ACTIVITY_LOG'),heads=logs[0],audit=logs.filter(r=>r[heads.indexOf('REQUEST_ID')]===e.requestId);assert.equal(audit.length,1);assert.equal(audit[0][heads.indexOf('OUTCOME')],'Ditolak');
});
test('F1 User A oracle: seven reports, status 7/1/6, date eight five, recap and submit cards, delete reduces cards',()=>{
 const x=prepared();x.f.advance(11*86400000);x.user=ok(h.userLogin(x.f));x.admin=h.admin(x.f);
 const data=[[8,'Selesai','10'],[8,'Selesai','6'],[8,'Selesai','0'],[8,'Progres','4'],[9,'Selesai','8'],[10,'Selesai','2'],[8,'Selesai','20']];let first;
 for(const [d,statusPenginput,nilaiMeter]of data){const r=ok(send(x,request(x,'REPORT_CREATE',{tanggal:'2026-06-'+String(d).padStart(2,'0'),statusPenginput,nilaiMeter,faktorKonsumsi:'1'})));if(!first)first=r; x.f.advance(1000);}
 assert.equal(ok(view(x)).totalCount,7);
 assert.equal(ok(view(x,{status:'Progres',date:'',month:'2026-06'})).totalCount,1);
 assert.equal(ok(view(x,{status:'Selesai',date:'',month:'2026-06'})).totalCount,6);
 assert.equal(ok(view(x,{status:'Semua',date:'2026-06-08',month:'2026-06'})).totalCount,5);
 const recap=ok(view(x,{date:'2026-06-08',month:'06',year:'2026'},'recap'));
 assert.equal(recap.totalCount,5);assert.equal(recap.columns.length,12);assert.equal(recap.summary.today,7);assert.equal(recap.summary.month,7);
 ok(send(x,request(x,'REPORT_DELETE',{},first.recordId,1)));assert.equal(ok(view(x,{date:'',month:'06',year:'2026'},'recap')).summary.today,6);
});
test('audit batch failure leaves report/relations/meta/receipt untouched and fence unresolved',()=>{
 const x=prepared(),e=request(x),batch=x.f.p.batch,before=JSON.stringify([...x.f.sheets]);
 x.f.p.batch=requests=>{assert.ok(requests.some(r=>r.appendCells?.sheetId===115));throw Error('private audit provider fixture');};
 assert.equal(send(x,e).error.outcome,'UNKNOWN');assert.equal(JSON.stringify([...x.f.sheets]),before);assert.ok(x.f.props.get('WRITE_FENCE_JSON'));x.f.p.batch=batch;
 assert.equal(send(x,e).error.code,'COMMIT_UNKNOWN');
});
test('101-row pagination and literal text projection preserve records exactly once',()=>{
 const x=prepared();for(let i=0;i<101;i++)ok(send(x,request(x,'REPORT_CREATE',{operatorInti:'<img src=x onerror=alert(1)>',noMesin:'=1+2'})));
 const first=ok(view(x,undefined,'monitoring',25)),ids=first.rows.map(r=>r.recordId);for(let page=2;page<=5;page++)ids.push(...ok(h.call(x.f,'apiPage',{resultId:first.resultId,page},{sessionToken:x.user.sessionToken})).rows.map(r=>r.recordId));
 assert.equal(ids.length,101);assert.equal(new Set(ids).size,101);assert.equal(first.rows[0].payload.noMesin,'=1+2');assert.equal(first.rows[0].payload.operatorInti,'<img src=x onerror=alert(1)>');
});

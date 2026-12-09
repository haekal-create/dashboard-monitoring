'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{h,fixture,filters,load}=require('./harness.cjs');
const ok=h.ok;
// Compare report text with the historical fixture; renderer geometry is tested separately.
const reportText=html=>html.replace(/<head>[\s\S]*?<\/head>/g,'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
function prepare(x,resultId,format='XLSX',requestId=crypto.randomUUID(),token=x.admin){return h.call(x.f,format==='PRINT'?'apiPrint':'apiExport',format==='PRINT'?{resultId}:{resultId,format},{sessionToken:token,requestId});}
function bytes(x,m,token=x.admin){const parts=[];for(let index=0;index<m.chunkCount;index++)parts.push(ok(h.call(x.f,'apiExportChunk',{artifactId:m.artifactId,index},{sessionToken:token})).data);const b=Buffer.from(parts.join(''),'base64');assert.equal(b.length,m.bytes);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),m.sha256);return b;}
function auditCount(x,id){const a=x.f.rows('ACTIVITY_LOG'),i=a[0].indexOf('REQUEST_ID');return a.filter(r=>r[i]===id).length;}
test('all six view XLSX/Print artifacts, typed columns and summary snapshot, audit once on replay',()=>{
 const x=fixture();for(const view of ['EXECUTIVE','ALAT_DASHBOARD','ALAT_DATA','ALAT_REKAP','BBM_DASHBOARD','BBM_REKAP']){const r=ok(load(x,view)),id=crypto.randomUUID(),m=ok(prepare(x,r.resultId,'XLSX',id));assert.equal(bytes(x,m).subarray(0,2).toString(),'PK');assert.equal(ok(prepare(x,r.resultId,'XLSX',id)).replayed,true);assert.equal(auditCount(x,id),1);const print=ok(prepare(x,r.resultId,'PRINT'));const html=bytes(x,print).toString();assert.ok(html.includes('Estimasi Kebutuhan BBM'));assert.ok(!html.includes('data-detail'));assert.equal(reportText(html),reportText(require('node:fs').readFileSync(require('node:path').join(__dirname,'artifacts',view+'.html'),'utf8')));if(view==='ALAT_DATA')assert.ok(!html.includes('<th>Detail</th>'));}
});
test('Rekap continuation keeps identity and prints each narrative once for Admin and Viewer', () => {
 const x = fixture();
 const {longText} = require('../print-google-akhir/FIXTURE_USULAN.json');
 const reports = x.f.rows('DATA_MONITORING_ALAT_BERAT');
 const original = reports.find(row => row[0] === x.ids[1]);
 const boundary = reports.find(row => row[0] === x.ids[2]);
 const exact = '😀'.repeat(900);
 const escaped = '😀'.repeat(899) + '&<';
 original[7] = null;
 original[8] = '00123-T10';
 original[19] = longText.uraianPekerjaan;
 original[20] = longText.keteranganRusak;
 original[21] = longText.uraianKegiatan;
 boundary[8] = '00456-T10';
 boundary[19] = exact;
 boundary[21] = escaped;

 for (const token of [x.admin, x.viewer.sessionToken]) {
   const {resultId} = ok(load(x, 'ALAT_REKAP', {}, token));
   const requestId = crypto.randomUUID();
   const artifact = ok(prepare(x, resultId, 'PRINT', requestId, token));
   const html = bytes(x, artifact, token).toString();
   const sections = Array.from(html.matchAll(/<section>(.*?)<\/section>/gs), ([, section]) => ({
     heading: section.match(/<h2>(.*?)<\/h2>/)?.[1],
     cells: Array.from(section.matchAll(/<td>(.*?)<\/td>/gs), ([, value]) => value),
   }));
   function report(machine) {
     const first = sections.find(section => section.cells[7] === machine && section.heading?.includes('blok 1/3'));
     return sections.filter(section => section.heading?.startsWith('Laporan No ' + first.cells[0] + ' —'));
   }
   const sample = report(original[8]);
   assert.equal(sample.length, 6);
   assert.equal(sample[0].cells[6], '');
   for (const page of sample.slice(1)) assert.deepEqual(page.cells.slice(0, 4), [
     ...sample[0].cells.slice(0, 3), sample[0].cells[5],
   ]);
   const damage = sample.filter(page => page.heading.includes('blok 2/3'));
   const activity = sample.filter(page => page.heading.includes('blok 3/3'));
   assert.equal(damage.map(page => page.cells[5]).join(''), longText.keteranganRusak);
   assert.equal(damage[1].cells[6], damage[0].cells[6], 'meter remains part of the report context');
   assert.deepEqual(activity.map(page => page.cells[7]), [longText.uraianPekerjaan, '', '']);
   assert.equal(activity.map(page => page.cells[8]).join(''), longText.uraianKegiatan);

   const unicode = report(boundary[8]).filter(page => page.heading.includes('blok 3/3'));
   assert.deepEqual(unicode.map(page => page.cells[7]), [exact, '']);
   assert.deepEqual(unicode.map(page => page.cells[8]), ['😀'.repeat(899) + '&amp;', '&lt;']);
   const replay = ok(prepare(x, resultId, 'PRINT', requestId, token));
   assert.equal(replay.replayed, true);
   assert.equal(replay.artifactId, artifact.artifactId);
   assert.equal(auditCount(x, requestId), 1);
 }
});
test('selected result survives source change, old BBM numbers/name retained; expired/lost chunks fail closed',()=>{
 const x=fixture(),r=ok(load(x,'BBM_REKAP'));const row=x.f.rows('DATA_MONITORING_ALAT_BERAT').find(r=>r[0]===x.ids[1]);row[12]=100;row[3]='MASTER MUST NOT REPLACE';x.f.rows('VERSI_SUMBER').find(r=>r[0]==='LAPORAN')[1]++;
 const m=ok(prepare(x,r.resultId,'PRINT')),html=bytes(x,m).toString();assert.ok(html.includes('16,00'));assert.ok(html.includes('Kebun Uji Baru'));assert.ok(!html.includes('MASTER MUST NOT REPLACE'));
 x.f.cache.delete('artifact:'+m.artifactId+':0');assert.equal(h.call(x.f,'apiExportChunk',{artifactId:m.artifactId,index:0},{sessionToken:x.admin}).error.code,'RESULT_UNAVAILABLE');
 const fresh=ok(load(x,'EXECUTIVE'));x.f.advance(600001);assert.equal(prepare(x,fresh.resultId).error.code,'RESULT_EXPIRED');
});
test('User forbidden; artifact ownership per session; invalid chunk and tampering rejected',()=>{
 const x=fixture(),r=ok(load(x,'EXECUTIVE')),m=ok(prepare(x,r.resultId));assert.equal(prepare(x,r.resultId,'XLSX',crypto.randomUUID(),x.user.sessionToken).error.code,'FORBIDDEN');
 for(const token of [x.viewer.sessionToken,x.user.sessionToken])assert.equal(h.call(x.f,'apiExportChunk',{artifactId:m.artifactId,index:0},{sessionToken:token}).error.code,'FORBIDDEN');
 assert.equal(h.call(x.f,'apiExportChunk',{artifactId:m.artifactId,index:99},{sessionToken:x.admin}).error.code,'INVALID_CHUNK');
 const own=ok(load(x,'EXECUTIVE',{},x.viewer.sessionToken)),viewerRequest=crypto.randomUUID(),viewerArtifact=ok(prepare(x,own.resultId,'XLSX',viewerRequest,x.viewer.sessionToken));bytes(x,viewerArtifact,x.viewer.sessionToken);const logs=x.f.rows('ACTIVITY_LOG'),header=logs[0];assert.equal(logs.find(r=>r[header.indexOf('REQUEST_ID')]===viewerRequest)[header.indexOf('ROLE')],'Viewer');
 const key='artifact:'+m.artifactId+':0';x.f.cache.set(key,'tampered');assert.equal(h.call(x.f,'apiExportChunk',{artifactId:m.artifactId,index:0},{sessionToken:x.admin}).error.code,'RESULT_UNAVAILABLE');
});
test('request reuse mismatch and audit response loss recover same artifact without duplicate audit',()=>{
 const x=fixture(),r=ok(load(x,'EXECUTIVE')),id=crypto.randomUUID();x.f.inject('BATCH_AFTER');assert.equal(prepare(x,r.resultId,'XLSX',id).error.code,'COMMIT_UNKNOWN');const m=ok(prepare(x,r.resultId,'XLSX',id));assert.equal(m.replayed,true);assert.equal(auditCount(x,id),1);bytes(x,m);
 assert.equal(prepare(x,r.resultId,'PRINT',id).error.code,'REQUEST_REUSE_MISMATCH');
 x.f.cache.clear();assert.equal(prepare(x,r.resultId,'XLSX',id).error.code,'RESULT_UNAVAILABLE');assert.equal(auditCount(x,id),1);
});
test('entire filtered list exported, not visible page; lost snapshot never reads newer source',()=>{
 const x=fixture(),a=x.f.rows('DATA_MONITORING_ALAT_BERAT'),rel=x.f.rows('RELASI_LAPORAN_ASET'),meta=x.f.rows('META_LAPORAN');for(let i=0;i<50;i++){const row=[...a[1]],id='bulk-'+i;row[0]=id;a.push(row);rel.push([id,rel[1][1]]);meta.push([id,1]);}
 const r=ok(load(x,'ALAT_DATA',{},x.admin,10));assert.equal(r.rows.length,10);assert.equal(r.totalCount,56);const m=ok(prepare(x,r.resultId));assert.equal(m.rows,56);const b=bytes(x,m);const out=require('node:child_process').spawnSync('python3',['-c',"import sys,io,zipfile,xml.etree.ElementTree as E;z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read()));r=E.fromstring(z.read('xl/worksheets/sheet1.xml'));ns={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}; rows=r.findall('.//s:row',ns);assert len(rows)==60;assert len(rows[4])==10;assert not r.findall('.//s:f',ns);print('56 rows / 10 columns / no formulas')"],{input:b,encoding:'buffer'});assert.equal(out.status,0,out.stderr.toString());
 const other=ok(load(x,'EXECUTIVE'));x.f.cache.delete('snapshot:'+other.resultId+':0');assert.equal(prepare(x,other.resultId).error.code,'RESULT_UNAVAILABLE');
});
test('Log Admin-only, failed login identity unverified, target Kebun filter, snapshot page and no exports',()=>{
 const x=fixture();h.login(x.f,'Wrong public fixture');
 const f={from:'2026-06-12',to:'2026-06-12',role:'',activity:'',kebun:''};const r=ok(h.call(x.f,'apiLogLoad',{filters:f,pageSize:2},{sessionToken:x.admin}));assert.ok(r.totalCount>2);const before=JSON.stringify(x.f.rows('ACTIVITY_LOG'));const page=ok(h.call(x.f,'apiLogPage',{resultId:r.resultId,page:2},{sessionToken:x.admin}));assert.equal(page.page,2);assert.equal(JSON.stringify(x.f.rows('ACTIVITY_LOG')),before);
 for(const token of [x.viewer.sessionToken,x.user.sessionToken]){assert.equal(h.call(x.f,'apiLogLoad',{filters:f,pageSize:25},{sessionToken:token}).error.code,'FORBIDDEN');assert.equal(h.call(x.f,'apiLogDetail',{eventId:r.rows[0].eventId},{sessionToken:token}).error.code,'FORBIDDEN');}
 const failed=ok(h.call(x.f,'apiLogLoad',{filters:{...f,activity:'LOGIN'},pageSize:100},{sessionToken:x.admin})).rows.find(r=>r.outcome==='Gagal');assert.equal(failed.actor,'Belum terverifikasi');assert.equal(failed.role,null);
 const detail=ok(h.call(x.f,'apiLogDetail',{eventId:failed.eventId},{sessionToken:x.admin}));assert.ok(!JSON.stringify(detail).includes(h.password));assert.equal(prepare(x,r.resultId).error.code,'RESULT_UNAVAILABLE');
});
test('known render failure and size refusal have one failure audit/receipt, never success',()=>{
 const x=fixture(),r=ok(load(x,'EXECUTIVE')),id=crypto.randomUUID();x.f.p.files.pdf=()=>{throw Error('private renderer fixture');};
 assert.equal(prepare(x,r.resultId,'PDF',id).error.code,'RENDER_FAILED');assert.equal(prepare(x,r.resultId,'PDF',id).error.code,'RENDER_FAILED');assert.equal(auditCount(x,id),1);
 const log=x.f.rows('ACTIVITY_LOG'),heads=log[0],row=log.find(r=>r[heads.indexOf('REQUEST_ID')]===id);assert.equal(row[heads.indexOf('OUTCOME')],'Gagal');assert.ok(!JSON.stringify(row).includes('private renderer fixture'));
 const too=crypto.randomUUID();x.f.p.files.xlsx=()=>new Uint8Array(1048577);assert.equal(prepare(x,r.resultId,'XLSX',too).error.code,'EXPORT_TOO_LARGE');assert.equal(auditCount(x,too),1);
});
test('Log detail exposes safe before/after report summary without restoring a deleted report',()=>{
 const x=fixture(),{request,send}=require('../tahap-6/harness.cjs'),id=x.ids[0];ok(send(x,request(x,'REPORT_DELETE',{},id,1,'t8-delete-summary')));
 const a=x.f.rows('ACTIVITY_LOG'),head=a[0],row=a.find(r=>r[head.indexOf('REQUEST_ID')]==='t8-delete-summary'),d=ok(h.call(x.f,'apiLogDetail',{eventId:row[0]},{sessionToken:x.admin}));assert.equal(d.detail.before.recordId,id);assert.equal(d.detail.after,null);assert.ok(!JSON.stringify(d.detail).includes('uraianKegiatan'));
 assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').some(r=>r[0]===id),false);
});

test('invalid XML controls are rejected rather than silently removed from report text',()=>{
 const x=fixture(),r=x.f.rows('DATA_MONITORING_ALAT_BERAT').find(r=>r[0]===x.ids[0]);r[8]='unchanged\u0001text';const result=ok(load(x,'ALAT_REKAP'));assert.equal(prepare(x,result.resultId).error.code,'DATA_UNAVAILABLE');assert.equal(r[8],'unchanged\u0001text');
});

test('corrupt log time is a failure, never silently filtered into an empty successful log',()=>{
 const x=fixture();x.f.rows('ACTIVITY_LOG')[1][1]=null;const r=h.call(x.f,'apiLogLoad',{filters:{from:'2026-06-12',to:'2026-06-12',role:'',activity:'',kebun:''},pageSize:25},{sessionToken:x.admin});assert.equal(r.ok,false);assert.equal(r.error.code,'INTEGRITY_ERROR');
});

test('render crossing server midnight cannot publish an artifact from the previous day result',()=>{
 const x=fixture();x.admin=ok(h.login(x.f,h.password,'Admin',true)).sessionToken;x.f.now(Date.parse('2026-06-12T23:59:50+07:00'));const r=ok(load(x,'EXECUTIVE')),zip=x.f.p.files.xlsx,id=crypto.randomUUID();x.f.p.files.xlsx=parts=>{const b=zip(parts);x.f.advance(20000);return b;};const result=prepare(x,r.resultId,'XLSX',id);assert.equal(result.error.code,'RESULT_EXPIRED');assert.equal(auditCount(x,id),0);
});

test('staged bytes cannot be fetched before the export audit/receipt commit',()=>{
 const x=fixture(),r=ok(load(x,'EXECUTIVE')),set=x.f.p.cache.set;let blocked=false;
 x.f.p.cache.set=(key,value,ttl)=>{set(key,value,ttl);if(key.startsWith('artifact:')&&key.endsWith(':manifest')){const id=key.split(':')[1],early=h.call(x.f,'apiExportChunk',{artifactId:id,index:0},{sessionToken:x.admin});assert.equal(early.ok,false);assert.equal(early.error.code,'RESULT_UNAVAILABLE');blocked=true;}};
 const m=ok(prepare(x,r.resultId));assert.equal(blocked,true);bytes(x,m);
});

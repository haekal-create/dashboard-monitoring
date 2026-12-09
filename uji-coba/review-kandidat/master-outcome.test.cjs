'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module');
const baselineFile=path.resolve(__dirname,'../tahap-5/tests/backend.test.cjs');
const source=fs.readFileSync(baselineFile,'utf8').split("test('BOOT-01")[0];
const h=new Function('require','__dirname',source+'\nreturn {boot,admin,request,ok};')(createRequire(baselineFile),path.dirname(baselineFile));
function setup(){const f=h.boot(),token=h.admin(f),request=h.request(f,token,'RINCIAN_CREATE',{name:'MASTER OUTCOME DUMMY',kind:'MESIN',color:'#010203'},null,null,'master-outcome');return {f,request};}
function count(f,name,key,value){const [header,...rows]=f.rows(name);return rows.filter(r=>r[header.indexOf(key)]===value).length;}
for(const phase of ['before callback','after committed callback'])test('Master '+phase+' exception reports UNKNOWN; same-request verification commits once',()=>{
 const {f,request}=setup(),lock=f.p.lock;let turns=0;
 f.p.lock=fn=>{turns++;if(phase==='before callback'&&turns===1)throw Error('private provider detail');const result=lock(fn);if(phase==='after committed callback'&&turns===2)throw Error('private provider detail');return result;};
 const r=f.app.call('apiMasterMutate',request);assert.equal(r.ok,false);assert.equal(r.error.code,'INTERNAL_ERROR');assert.equal(r.error.outcome,'UNKNOWN');assert.equal(r.error.retryMode,'VERIFY_ONLY');assert.ok(!JSON.stringify(r).includes('private provider detail'));
 assert.equal(count(f,'MASTER_RINCIAN_ALAT','NAMA_RINCIAN','MASTER OUTCOME DUMMY'),phase==='before callback'?0:1);
 f.p.lock=lock;
 const status=h.ok(f.app.call('apiMutationStatus',{protocolVersion:1,callId:'status',sessionToken:request.sessionToken,payload:{requestId:request.requestId}}));
 assert.equal(status.outcome,phase==='before callback'?'UNRESOLVED':'COMMITTED');
 const replay=h.ok(f.app.call('apiMasterMutate',request));assert.equal(replay.replayed,phase!=='before callback');
 assert.equal(count(f,'MASTER_RINCIAN_ALAT','NAMA_RINCIAN','MASTER OUTCOME DUMMY'),1);
 assert.equal(count(f,'HASIL_KIRIMAN','REQUEST_ID',request.requestId),1);assert.equal(count(f,'ACTIVITY_LOG','REQUEST_ID',request.requestId),1);
});
test('Definite Master validation rejection remains NOT_COMMITTED and data unchanged',()=>{
 const {f,request}=setup();request.payload.kind='INVALID';const r=f.app.call('apiMasterMutate',request);
 assert.equal(r.error.code,'INVALID_KIND');assert.equal(r.error.outcome,'NOT_COMMITTED');assert.equal(count(f,'MASTER_RINCIAN_ALAT','NAMA_RINCIAN','MASTER OUTCOME DUMMY'),0);
});

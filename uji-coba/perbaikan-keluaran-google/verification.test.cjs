'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {h,fixture}=require('../tahap-8/harness.cjs'),cases=require('./access-cases.js');
test('fixed direct endpoint probes reject all prohibited roles, without changing tables',()=>{
 const x=fixture(),tables=['DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN','MASTER_ALAT_KEBUN','HASIL_KIRIMAN','ACTIVITY_LOG'];
 const before=JSON.stringify(tables.map(n=>x.f.rows(n)));
 for(const [role,token] of [['Admin',x.admin],['Viewer',x.viewer.sessionToken],['User Kebun',x.user.sessionToken]])for(const c of cases(role,'2026-06-12')) {
  const r=h.call(x.f,c.name,c.payload,{sessionToken:token,requestId:crypto.randomUUID(),...c.extra});
  assert.equal(r.ok,false,role+' '+c.name);assert.equal(r.error.code,c.expected,role+' '+c.name+' '+(c.extra.action||''));
 }
 assert.equal(JSON.stringify(tables.map(n=>x.f.rows(n))),before);
});
test('foreign existing report cannot be read, edited or deleted by another Kebun',()=>{
 const x=fixture(),foreign=x.ids[6],before=JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT'));
 for(const name of ['apiReportForEdit','apiReportForDelete'])assert.equal(h.call(x.f,name,{recordId:foreign},{sessionToken:x.user.sessionToken}).error.code,'NOT_FOUND');
 for(const action of ['REPORT_UPDATE','REPORT_DELETE'])assert.equal(h.call(x.f,'apiMutateReport',{}, {sessionToken:x.user.sessionToken,requestId:crypto.randomUUID(),action,targetId:foreign,expectedVersion:1}).error.code,'NOT_FOUND');
 assert.equal(JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT')),before);
});
test('owner status is read-only even with a pending fence; wrong owner/environment fail closed',()=>{
 const x=fixture(),p={...x.f.p,config:{...x.f.p.config,owner:'owner@example.test',environment:'TEST_DUMMY'}};
 let active='owner@example.test';
 const ctx=vm.createContext({GooglePorts_:()=>p,Session:{getActiveUser:()=>({getEmail:()=>active}),getEffectiveUser:()=>({getEmail:()=>p.config.owner})}});
 for(const n of ['Util','Schema','Repo'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/server',n+'.gs'),'utf8'),ctx);
 vm.runInContext(fs.readFileSync(path.join(__dirname,'OwnerVerification.gs'),'utf8'),ctx);
 const inspect=()=>JSON.parse(ctx.ownerVerificationState());
 assert.equal(inspect().data.pending,false);
 const raw=JSON.stringify({txId:'unresolved-test',phase:'DISPATCH_POSSIBLE',at:1});p.props.set('WRITE_FENCE_JSON',raw);
 assert.equal(inspect().data.pending,true);assert.equal(p.props.get('WRITE_FENCE_JSON'),raw);
 active='other@example.test';assert.equal(inspect().error.code,'FORBIDDEN');active=p.config.owner;
 p.config.environment='TEST_OFFICIAL';assert.equal(inspect().error.code,'FORBIDDEN');
});

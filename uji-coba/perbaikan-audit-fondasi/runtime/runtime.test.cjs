'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),{createRequire}=require('node:module');
const root=path.resolve(__dirname,'../../..'),baselineFile=path.join(root,'uji-coba/tahap-5/tests/backend.test.cjs'),baseline=fs.readFileSync(baselineFile,'utf8');
const h=new Function('require','__dirname',baseline.split("test('BOOT-01")[0]+'\nreturn {boot,admin,addK,mutate,ok,password,other};')(createRequire(baselineFile),path.dirname(baselineFile));
const app=fs.readFileSync(path.join(__dirname,'../build/app/Code.gs'),'utf8'),probe=fs.readFileSync(path.join(__dirname,'OwnerProbeMain.gs'),'utf8');
function env(){const f=h.boot();let who=f.p.config.owner,calls=0;const elements=new Map();const element=id=>{if(!elements.has(id))elements.set(id,{value:'',textContent:'',disabled:false});return elements.get(id);};
 const x=vm.createContext({Uint8Array,Date,TextEncoder,crypto:crypto.webcrypto,document:{getElementById:element,querySelectorAll:()=>[]},setTimeout,Session:{getEffectiveUser:()=>({getEmail:()=>who}),getActiveUser:()=>({getEmail:()=>who})},PropertiesService:{getScriptProperties:()=>({getProperty:()=>JSON.stringify(f.p.config)})},HtmlService:{createHtmlOutputFromFile:n=>({setTitle:()=>n})}});
 vm.runInContext(app+'\n'+probe,x);x.GooglePorts_=()=>{calls++;return f.p;};x.window=x;x.confirm=()=>true;
 x.bridge=async(name,e)=>name.startsWith('api')?f.app.call(name,e):JSON.parse(x[name](e));
 vm.runInContext(fs.readFileSync(path.join(__dirname,'Client.js'),'utf8')+'\nrpc=bridge;',x);
 return {f,x,element,who:v=>who=v,calls:()=>calls,run:s=>vm.runInContext('(async()=>{'+s+'})()',x)};
}
test('Instrument owner/environment guard precedes provider access; sanitized errors only',()=>{
 const a=env();a.who('foreign@example.invalid');assert.equal(JSON.parse(a.x.ownerRuntimeState({})).error.code,'FORBIDDEN');assert.equal(JSON.parse(a.x.ownerAuditEvidence({action:'LOGOUT',sessionId:'fixture'})).error.code,'FORBIDDEN');assert.equal(a.calls(),0);
 assert.equal(JSON.parse(a.x.ownerRuntimeSummary({})).error.code,'FORBIDDEN');assert.equal(a.calls(),0);
 a.who(a.f.p.config.owner);a.f.p.config.environment='TEST_OFFICIAL';assert.equal(JSON.parse(a.x.ownerRuntimeState({})).error.code,'PROBE_NOT_AVAILABLE');assert.equal(a.calls(),0);
});
test('Diagnostic rejects arbitrary actions/fields and cannot write database',()=>{
 const a=env(),before=JSON.stringify([...a.f.sheets]);
 assert.equal(JSON.parse(a.x.ownerAuditEvidence({action:'READ_ALL'})).error.code,'ACTION_NOT_ALLOWED');
 assert.equal(JSON.parse(a.x.ownerAuditEvidence({action:'LOGOUT',sessionId:'fixture',table:'ACCESS_GLOBAL'})).error.code,'INVALID_REQUEST');
 assert.equal(JSON.parse(a.x.ownerRuntimeState({})).data.ready,true);
 assert.equal(JSON.parse(a.x.ownerRuntimeSummary({table:'SESSIONS'})).error.code,'INVALID_REQUEST');
 const summary=JSON.parse(a.x.ownerRuntimeSummary({}));assert.equal(summary.data.pending,false);assert.equal(summary.data.asset,null);assert.ok(!JSON.stringify(summary).includes(a.f.p.config.sessionKey));
 assert.equal(JSON.stringify([...a.f.sheets]),before);
});
test('Client reset then suite exercises all four audit regressions through production services locally',async()=>{
 const a=env(),t=h.admin(a.f);h.addK(a.f,t,'DUMMY-T5-K1');h.ok(h.mutate(a.f,t,'VIEWER_CREATE',{password:h.password,confirmation:h.password}));
 a.x.fixturePassword=h.password;
 await a.run("admin=await login('Admin',fixturePassword);actorId=checked(await raw('apiAccessSettings',{},admin.sessionToken)).accounts.find(a=>a.role==='Admin').id;user=await login('User Kebun',fixturePassword);viewer=await login('Viewer',fixturePassword);");
 a.element('resetPw').value=h.other;a.element('resetConfirm').value=h.other;
 a.element('resetForm').onsubmit({preventDefault(){}});
 for(let n=0;n<100&&vm.runInContext('busy',a.x);n++)await new Promise(r=>setTimeout(r,5));
 assert.equal(vm.runInContext('busy',a.x),false);
 assert.equal(a.element('resetPw').value,'');assert.equal(a.element('resetConfirm').value,'');
 let results=JSON.parse(a.element('results').textContent);assert.ok(results.some(r=>r.name.startsWith('F-02')&&r.status==='PASS'));
 a.x.fixturePassword=h.other;await a.run("user=await login('User Kebun',fixturePassword);await suite();");
 results=JSON.parse(a.element('results').textContent);
 for(const name of ['F-01','F-02','F-03','F-04'])assert.ok(results.some(r=>r.name.startsWith(name)&&r.status==='PASS'),name);
 const stateBefore=JSON.stringify([...a.f.sheets]),summary=JSON.parse(a.x.ownerRuntimeSummary({}));
 assert.equal(summary.data.asset.version,5);assert.equal(summary.data.asset.end,null);assert.equal(summary.data.audits.filter(r=>r.outcome==='Berhasil').length,5);assert.equal(summary.data.audits.filter(r=>r.outcome==='Ditolak').length,1);assert.equal(summary.data.pending,false);
 assert.equal(JSON.stringify([...a.f.sheets]),stateBefore);
 for(const secret of [h.password,h.other,a.f.p.config.sessionKey,a.f.p.config.requestKey])assert.equal(JSON.stringify(summary).includes(secret),false);
 const countBefore=a.f.rows('ACTIVITY_LOG').length;
 await a.run("await work(async()=>{throw Error('TRANSPORT_UNRESOLVED');});");
 assert.equal(vm.runInContext('uncertain',a.x),true);
 await a.run("await work(suite);");assert.equal(a.f.rows('ACTIVITY_LOG').length,countBefore);
 const safe=a.element('results').textContent;
 for(const secret of [h.password,h.other,a.f.p.config.sessionKey,a.f.p.config.requestKey])assert.equal(safe.includes(secret),false);
});
test('Builder points to corrected bundle; final app contains no temporary diagnostic',()=>{
 const report=JSON.parse(fs.readFileSync(path.join(__dirname,'../RUNTIME_BUILD_CHECK.json')));
 assert.equal(report.sourceAppSHA256,crypto.createHash('sha256').update(app).digest('hex'));
 assert.ok(!app.includes('function ownerAuditEvidence'));
 const code=fs.readFileSync(path.join(__dirname,'../build/audit-runtime/Code.gs'),'utf8');
 assert.ok(code.includes('function ownerAuditEvidence'));assert.ok(!/function Bootstrap_|ownerBootstrapSubmit/.test(code));
 assert.equal((code.match(/function doGet\(/g)||[]).length,1);
 assert.deepEqual(JSON.parse(fs.readFileSync(path.join(__dirname,'../build/audit-runtime/appsscript.json'))).webapp,{executeAs:'USER_DEPLOYING',access:'MYSELF'});
});

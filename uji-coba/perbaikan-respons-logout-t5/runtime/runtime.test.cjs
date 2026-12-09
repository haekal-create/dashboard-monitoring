'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),{createRequire}=require('node:module');
const root=path.resolve(__dirname,'../../..'),baselineFile=path.join(root,'uji-coba/tahap-5/tests/backend.test.cjs'),baseline=fs.readFileSync(baselineFile,'utf8');
const h=new Function('require','__dirname',baseline.split("test('BOOT-01")[0]+'\nreturn {boot,admin,addK,mutate,ok,password,other,call,userLogin,login};')(createRequire(baselineFile),path.dirname(baselineFile));
const app=fs.readFileSync(path.join(__dirname,'../build/audit-runtime/Code.gs'),'utf8'),probe='';
function env(f=h.boot()){let who=f.p.config.owner,calls=0;const elements=new Map();const element=id=>{if(!elements.has(id))elements.set(id,{value:'',textContent:'',disabled:false});return elements.get(id);};
 const x=vm.createContext({Uint8Array,Date,TextEncoder,crypto:crypto.webcrypto,document:{getElementById:element,querySelectorAll:()=>[]},setTimeout,Session:{getEffectiveUser:()=>({getEmail:()=>who}),getActiveUser:()=>({getEmail:()=>who})},PropertiesService:{getScriptProperties:()=>({getProperty:()=>JSON.stringify(f.p.config)})},HtmlService:{createHtmlOutputFromFile:n=>({setTitle:()=>n})}});
 vm.runInContext(app+'\n'+probe.replaceAll('67af5ba7-2360-434c-b4e9-01142f3c9fa0',f.assetId||'67af5ba7-2360-434c-b4e9-01142f3c9fa0'),x);x.GooglePorts_=()=>{calls++;return f.p;};x.window=x;x.confirm=()=>true;
 x.bridge=async(name,e)=>name.startsWith('api')?f.app.call(name,e):JSON.parse(x[name](e));
 vm.runInContext(fs.readFileSync(path.join(__dirname,'Client.js'),'utf8')+'\nrpc=bridge;',x);
 return {f,x,element,who:v=>who=v,calls:()=>calls,run:s=>vm.runInContext('(async()=>{'+s+'})()',x)};
}
function prepared(){const f=h.boot(),t=h.admin(f);h.addK(f,t,'DUMMY-T5-K1');h.ok(h.mutate(f,t,'VIEWER_CREATE',{password:h.password,confirmation:h.password}));return f;}
function user(f){return h.ok(h.userLogin(f,'DUMMY-T5-K1'));}
const trace=(a,s)=>JSON.parse(a.x.ownerLogoutDiagnostic({logoutCapability:s.logoutCapability}));
const evidence=(a,s)=>JSON.parse(a.x.ownerLogoutEvidence({sessionId:s.sessionToken.split('.')[0]}));
test('Owner/environment/envelope boundaries and pure verification expose no credentials',()=>{const a=env(prepared()),s=user(a.f);a.who('foreign@example.invalid');assert.equal(trace(a,s).error.code,'FORBIDDEN');assert.equal(a.calls(),0);a.who(a.f.p.config.owner);assert.equal(JSON.parse(a.x.ownerLogoutDiagnostic({logoutCapability:s.logoutCapability,force:true})).error.code,'INVALID_REQUEST');const state=JSON.stringify([...a.f.sheets]),props=JSON.stringify([...a.f.props]);assert.equal(evidence(a,s).data.revoked,false);assert.equal(JSON.stringify([...a.f.sheets]),state);assert.equal(JSON.stringify([...a.f.props]),props);a.f.p.config.environment='TEST_OFFICIAL';assert.equal(trace(a,s).ok,false);});
test('Normal Logout, identical retry, already revoked session and same-account isolation',()=>{const a=env(prepared()),s=user(a.f),peer=user(a.f);const r=trace(a,s);assert.equal(r.data.applicationOk,true);assert.equal(r.data.replayed,false);assert.ok(r.data.stages.some(x=>x.name==='PLAN_AUDIT'));assert.ok(r.data.stages.some(x=>x.name==='BATCH_DISPATCH'));assert.equal(trace(a,s).data.replayed,true);assert.equal(trace(a,s).data.replayed,true);const v=evidence(a,s).data;assert.equal(v.auditCount,1);assert.equal(v.actorMatches,true);assert.equal(v.targetMatches,true);assert.equal(h.call(a.f,'apiSession',{}, {sessionToken:s.sessionToken}).ok,false);h.ok(h.call(a.f,'apiSession',{}, {sessionToken:peer.sessionToken}));for(const secret of [h.password,s.sessionToken,s.logoutCapability,a.f.p.config.sessionKey])assert.equal(JSON.stringify(r).includes(secret),false);});
test('Read failure before commit is safely categorized with no revocation/audit',()=>{const a=env(prepared()),s=user(a.f),read=a.f.p.read;a.f.p.read=names=>{if(names.includes('META_SISTEM'))throw new TypeError('private fixture payload');return read(names);};const r=trace(a,s);assert.equal(r.data.code,'INTERNAL_ERROR');assert.equal(r.data.stage,'READ_STATE');assert.equal(r.data.category,'READ_ERROR');assert.equal(r.data.pending,false);assert.ok(!JSON.stringify(r).includes('private fixture payload'));a.f.p.read=read;assert.equal(evidence(a,s).data.auditCount,0);assert.equal(evidence(a,s).data.revoked,false);});
test('Before-dispatch provider failure remains fenced and is not retried as a replacement',()=>{const a=env(prepared()),s=user(a.f);a.f.inject('BATCH_BEFORE');const r=trace(a,s);assert.equal(r.data.code,'COMMIT_UNKNOWN');assert.equal(r.data.category,'BATCH_ERROR');assert.equal(r.data.pending,true);const v=evidence(a,s).data;assert.equal(v.revoked,false);assert.equal(v.auditCount,0);assert.equal(v.commitWitnessMatches,false);assert.equal(v.pending,true);});
test('After-commit response loss is verified without writes then same-capability retry logs once',()=>{const a=env(prepared()),s=user(a.f);a.f.inject('BATCH_AFTER');const r=trace(a,s);assert.equal(r.data.code,'COMMIT_UNKNOWN');assert.equal(r.data.pending,true);const before=JSON.stringify([...a.f.props]),v=evidence(a,s).data;assert.equal(v.revoked,true);assert.equal(v.auditCount,1);assert.equal(v.commitWitnessMatches,true);assert.equal(JSON.stringify([...a.f.props]),before);const retry=trace(a,s);assert.equal(retry.data.applicationOk,true);assert.equal(retry.data.replayed,true);assert.equal(retry.data.pending,false);assert.equal(evidence(a,s).data.auditCount,1);});
test('Discarded successful response and reset-revoked capability retain actor without granting access',()=>{const a=env(prepared()),s=user(a.f);trace(a,s);assert.equal(evidence(a,s).data.auditCount,1);assert.equal(trace(a,s).data.replayed,true);const old=user(a.f),t=h.admin(a.f),heads=a.f.rows('ACCESS_KEBUN')[0],row=a.f.rows('ACCESS_KEBUN')[1];h.ok(h.mutate(a.f,t,'KEBUN_RESET_PASSWORD',{password:h.other,confirmation:h.other},row[0],row[heads.indexOf('VERSION')]));assert.equal(trace(a,old).data.applicationOk,true);assert.equal(evidence(a,old).data.actorMatches,true);assert.equal(h.call(a.f,'apiSession',{}, {sessionToken:old.sessionToken}).ok,false);});
test('Client executes Google variants and blocks new work when transport outcome is uncertain',async()=>{const a=env(prepared());a.x.fixturePassword=h.password;await a.run("admin=await login('Admin',fixturePassword);viewer=await login('Viewer',fixturePassword);user=await login('User Kebun',fixturePassword);peer=await login('User Kebun',fixturePassword);await logoutSuite();");assert.ok(JSON.parse(a.element('results').textContent).some(r=>r.name==='GOOGLE_LOGOUT_VARIATIONS'&&r.status==='PASS'));await a.run("await work(async()=>{throw Error('TRANSPORT_UNRESOLVED');});");const before=JSON.stringify([...a.f.sheets]);await a.run('await work(logoutSuite);');assert.equal(JSON.stringify([...a.f.sheets]),before);});
test('Exception on lock exit after committed callback can return INTERNAL_ERROR although Logout is stored',()=>{
 const a=env(prepared()),s=user(a.f),original=a.f.p.lock;let count=0;
 a.f.p.lock=fn=>{const value=original(fn);if(++count===2)throw new Error('private lock exit fixture');return value;};
 const r=trace(a,s);assert.equal(r.data.code,'INTERNAL_ERROR');assert.equal(r.data.outcome,'UNKNOWN');assert.equal(r.data.retryMode,'VERIFY_ONLY');assert.equal(r.data.stage,'FENCE_CLEAR');assert.equal(r.data.pending,false);assert.equal(r.data.category,'APPLICATION_ERROR');assert.ok(!JSON.stringify(r).includes('private lock exit fixture'));
 const v=evidence(a,s).data;assert.equal(v.revoked,true);assert.equal(v.auditCount,1);assert.equal(v.pending,false);assert.equal(trace(a,s).data.replayed,true);assert.equal(evidence(a,s).data.auditCount,1);
});
test('Witness read failure after commit remains fenced until same-action verification and replay',()=>{const a=env(prepared()),s=user(a.f);a.f.inject('BATCH_WITNESS_LOST');const r=trace(a,s);assert.equal(r.data.code,'COMMIT_UNKNOWN');assert.equal(r.data.category,'READ_ERROR');assert.equal(r.data.stage,'READ_WITNESS');assert.equal(evidence(a,s).data.commitWitnessMatches,true);assert.equal(trace(a,s).data.replayed,true);assert.equal(evidence(a,s).data.auditCount,1);});

for (const name of ['apiLogout','apiCompleteLogout']) test(name+': lock-exit failure after commit is UNKNOWN, replay logs once and isolates peer',()=>{
 const f=prepared(),s=user(f),peer=user(f),original=f.p.lock,logs=f.rows('ACTIVITY_LOG').length;
 f.p.lock=fn=>{original(fn);throw Error('private lock exit');};
 const r=h.call(f,name,name==='apiLogout'?{confirmed:true}:{logoutCapability:s.logoutCapability},{sessionToken:s.sessionToken});
 assert.equal(r.error.code,'INTERNAL_ERROR');assert.equal(r.error.outcome,'UNKNOWN');assert.equal(r.error.retryMode,'VERIFY_ONLY');assert.ok(!JSON.stringify(r).includes('private lock exit'));
 f.p.lock=original;
 assert.equal(f.rows('ACTIVITY_LOG').length,logs+1);assert.equal(f.props.has('WRITE_FENCE_JSON'),false);
 assert.equal(h.call(f,'apiSession',{}, {sessionToken:s.sessionToken}).ok,false);
 h.ok(h.call(f,'apiSession',{}, {sessionToken:peer.sessionToken}));
 assert.equal(h.ok(h.call(f,'apiCompleteLogout',{logoutCapability:s.logoutCapability})).replayed,true);
 assert.equal(f.rows('ACTIVITY_LOG').length,logs+1);
});
test('Unexpected read failure is conservatively UNKNOWN; definite preconditions stay NOT_COMMITTED',()=>{
 const f=prepared(),s=user(f),read=f.p.read,before=JSON.stringify([...f.sheets]);
 f.p.read=()=>{throw Error('private read');};
 assert.equal(h.call(f,'apiCompleteLogout',{logoutCapability:s.logoutCapability}).error.outcome,'UNKNOWN');
 f.p.read=read;assert.equal(JSON.stringify([...f.sheets]),before);
 for(const [name,payload] of [['apiLogout',{confirmed:false}],['apiCompleteLogout',{logoutCapability:'invalid'}]])assert.equal(h.call(f,name,payload,{sessionToken:s.sessionToken}).error.outcome,'NOT_COMMITTED');
 f.advance(8*3600000);assert.equal(h.call(f,'apiCompleteLogout',{logoutCapability:s.logoutCapability}).error.code,'SESSION_EXPIRED');
 assert.equal(h.call(f,'apiCompleteLogout',{logoutCapability:s.logoutCapability}).error.outcome,'NOT_COMMITTED');
});
test('Private client clears auth and protected data, rejects old response, retries same capability after uncertain result',async()=>{
 for(const kind of ['internal','lost']){
 const f=prepared(),s=user(f),logs=f.rows('ACTIVITY_LOG').length,seen=[],storage=new Map([['sessionToken',s.sessionToken],['remember','fixture']]);let calls=0,visible='protected';
 const client=require('./private-client.cjs')(async(name,payload)=>{seen.push(payload.logoutCapability);const r=h.call(f,name,payload);if(++calls===1){if(kind==='lost')throw Error('transport');return {ok:false,error:{code:'INTERNAL_ERROR',outcome:'UNKNOWN',retryMode:'VERIFY_ONLY'}};}return r;},{removeItem:k=>storage.delete(k)},v=>visible=v);
 const old=client.generation();assert.equal(await client.logout(s),'REVOCATION_UNCONFIRMED');assert.equal(storage.size,0);assert.equal(visible,null);client.acceptProtected(old,'stale');assert.equal(visible,null);
 assert.equal(await client.verify(),'REVOKED');assert.deepEqual(seen,[s.logoutCapability,s.logoutCapability]);assert.equal(f.rows('ACTIVITY_LOG').length,logs+1);
 }
});

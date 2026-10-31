'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'../../..'), dir=path.join(root,'uji-coba/tahap-5');
const {fixture}=require(path.join(dir,'tests/fake-google.cjs'));
const app=fs.readFileSync(path.join(dir,'build/app/Code.gs'),'utf8');
const bootstrap=fs.readFileSync(path.join(root,'src/bootstrap/Bootstrap.gs'),'utf8');
const finalize=fs.readFileSync(path.join(dir,'finalize/OwnerFinalize.gs'),'utf8');
const seed=JSON.parse(fs.readFileSync(path.join(dir,'seed/SEED_DUMMY.json'),'utf8'));
function env(){
 const f=fixture();let who=f.p.config.owner,calls=0;
 const ctx={Uint8Array,Date,console,Session:{getEffectiveUser:()=>({getEmail:()=>who}),getActiveUser:()=>({getEmail:()=>who})},PropertiesService:{getScriptProperties:()=>({getProperty:k=>f.p.props.get(k)})}};
 vm.createContext(ctx);vm.runInContext(app+'\n'+bootstrap+'\n'+finalize,ctx);
 const b=ctx.Bootstrap_(f.p);b.setup(seed);b.createAdmin(seed,'Public synthetic test9!','Public synthetic test9!');
 f.p.props.set('APN_PRIVATE_CONFIG',JSON.stringify(f.p.config));
 ctx.GooglePorts_=()=>{calls++;return {...f.p,config:JSON.parse(f.p.props.get('APN_PRIVATE_CONFIG'))};};
 return {f,ctx,who:v=>who=v,calls:()=>calls};
}
test('non-owner and non-test environment rejected before adapter',()=>{const a=env();a.who('other@example.invalid');assert.equal(a.ctx.ownerT5FinalizationStatus().error.code,'FORBIDDEN');assert.equal(a.calls(),0);a.who(a.f.p.config.owner);const c=JSON.parse(a.f.props.get('APN_PRIVATE_CONFIG'));c.environment='PRODUCTION';a.f.props.set('APN_PRIVATE_CONFIG',JSON.stringify(c));assert.equal(a.ctx.ownerT5Finalize({confirmed:true}).error.code,'FINALIZER_NOT_AVAILABLE');assert.equal(a.calls(),0);});
test('guarded cleanup removes only initialization material and is idempotent',()=>{const a=env(),old=JSON.parse(a.f.props.get('APN_PRIVATE_CONFIG')),state=a.f.props.get('RNG_STATE'),head=a.f.props.get('RNG_HEAD'),sheets=JSON.stringify([...a.f.sheets]);const r=a.ctx.ownerT5Finalize({confirmed:true});assert.equal(r.ok,true);assert.equal(r.data.alreadyClean,false);const curr=JSON.parse(a.f.props.get('APN_PRIVATE_CONFIG'));delete old.entropy;delete old.nonce;assert.deepEqual(curr,old);assert.equal(a.f.props.get('RNG_STATE'),state);assert.equal(a.f.props.get('RNG_HEAD'),head);assert.equal(JSON.stringify([...a.f.sheets]),sheets);assert.equal(a.f.p.props.get('INIT_MATERIAL_CLEANUP_FENCE'),null);assert.ok(a.f.props.get('INIT_MATERIAL_CLEANUP_DONE'));const again=a.ctx.ownerT5Finalize({confirmed:true});assert.equal(again.ok,true);assert.equal(again.data.alreadyClean,true);const status=a.ctx.ownerT5FinalizationStatus();assert.equal(status.data.initialMaterialPresent,false);assert.equal(status.data.cleanupPending,false);const output=JSON.stringify([r,status]);for(const val of [curr.sessionKey,curr.requestKey,state])assert.ok(!output.includes(val));});
test('invalid RNG head and pending database or RNG writes fail closed',()=>{for(const key of ['RNG_HEAD','RNG_FENCE','WRITE_FENCE_JSON']){const a=env(),before=a.f.props.get('APN_PRIVATE_CONFIG');a.f.props.set(key,'invalid');const r=a.ctx.ownerT5Finalize({confirmed:true});assert.equal(r.ok,false);assert.equal(a.f.props.get('APN_PRIVATE_CONFIG'),before);assert.equal(a.f.p.props.get('INIT_MATERIAL_CLEANUP_FENCE'),null);}});
test('ambiguous property write retains fence and prevents retry',()=>{const a=env(),oldset=a.f.p.props.set;a.f.p.props.set=(k,v)=>{oldset(k,v);if(k==='APN_PRIVATE_CONFIG')throw Error('injected response loss');};const r=a.ctx.ownerT5Finalize({confirmed:true});assert.equal(r.error.code,'CLEANUP_UNCONFIRMED');assert.ok(a.f.p.props.get('INIT_MATERIAL_CLEANUP_FENCE'));assert.equal(a.ctx.ownerT5Finalize({confirmed:true}).error.code,'CLEANUP_PENDING');});
test('explicit confirmation required',()=>{const a=env(),before=a.f.props.get('APN_PRIVATE_CONFIG');assert.equal(a.ctx.ownerT5Finalize({confirmed:false}).error.code,'CONFIRMATION_REQUIRED');assert.equal(a.f.props.get('APN_PRIVATE_CONFIG'),before);});

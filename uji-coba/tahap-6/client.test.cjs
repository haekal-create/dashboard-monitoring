'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const {prepared,h}=require('./harness.cjs');
function env(x){let mode=null,release,history=[];const store=()=>{const m=new Map();return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),m};};
 const sessionStorage=store(),localStorage=store();
 const z=vm.createContext({crypto:crypto.webcrypto,TextEncoder,Date,sessionStorage,localStorage,addEventListener:()=>{}});z.window=z;
 z.google={script:{get run(){let success,failure;const proxy=new Proxy({},{get:(_,name)=>name==='withSuccessHandler'?fn=>{success=fn;return proxy;}:name==='withFailureHandler'?fn=>{failure=fn;return proxy;}:e=>{history.push({name,e});Promise.resolve().then(async()=>{const r=x.f.app.call(name,e);if(mode==='hold'&&name==='apiLoadView'){mode=null;await new Promise(resolve=>release=resolve);}if(mode==='discard'&&name==='apiMutateReport'){mode=null;throw Error('fixture transport');}if(mode==='logoutUnknown'&&name==='apiCompleteLogout'){mode=null;throw Error('fixture transport');}return JSON.stringify(r);}).then(success,failure);}});return proxy;}}};
 for(const p of ['gas-transport.js','google-adapter.js'])vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../../src/client',p),'utf8'),z);
 return {a:vm.runInContext('createGoogleAdapter()',z),sessionStorage,localStorage,history,mode:v=>mode=v,release:()=>release()};
}
const data={date:'2026-06-01',detailId:'GENSET',assetId:null,year:'',engine:'00123',frame:'',condition:'Baik',meter:'0',factor:'1,01',unit:'JAM',operation:'OPERASI',operator:'',helper:'',license:'',job:'',damage:'',activity:'',status:'Selesai'};
async function logged(){const x=prepared(),e=env(x);await e.a.login({regionId:'DUMMY-R01',estateId:'DUMMY-K1',password:h.password,remember:false});await e.a.references('2026-06-01','GENSET');return {x,e};}
test('production adapter JSON contract, confirmation digest, zero and response loss receipt verification',async()=>{
 const {x,e}=await logged();e.mode('discard');const id=crypto.randomUUID();await assert.rejects(e.a.mutate({requestId:id,action:'CREATE',targetId:null,expectedVersion:null,payload:{...data,assetId:x.a}}),err=>err.code==='UNKNOWN');
 const r=await e.a.status(id);assert.equal(r.outcome,'COMMITTED');assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,2);assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT')[1][12],0);
 const call=e.history.find(r=>r.name==='apiMutateReport');assert.equal(call.e.confirmation.kind,'SELESAI');assert.equal(call.e.payload.noMesin,'00123');
});
test('uncertain Logout cleans auth, persists capability only, same-capability retry and no old response',async()=>{
 const {x,e}=await logged();e.mode('hold');const old=e.a.load('monitoring',{status:'Semua',date:'',month:'2026-06'});await new Promise(resolve=>setImmediate(resolve));
 const before=e.history.find(r=>r.name==='apiLogin');assert.ok(!JSON.stringify([...e.sessionStorage.m]).includes(h.password));
 e.mode('logoutUnknown');assert.equal(await e.a.logout(),false);assert.equal(e.sessionStorage.getItem('APN28:user-session'),null);assert.equal(e.localStorage.getItem('APN28:user-session'),null);assert.ok(e.sessionStorage.getItem('APN28:logout-pending'));
 e.release();await assert.rejects(old,err=>err.code==='STALE_RESPONSE');
 assert.equal(await e.a.restore(),null);assert.equal(e.sessionStorage.getItem('APN28:logout-pending'),null);
 const calls=e.history.filter(r=>r.name==='apiCompleteLogout');assert.equal(calls.length,2);assert.equal(calls[0].e.payload.logoutCapability,calls[1].e.payload.logoutCapability);
});
test('session expiry clears stored authentication; no cached page restores it',async()=>{
 const {x,e}=await logged();x.f.advance(1800000);await assert.rejects(e.a.load('monitoring',{status:'Semua',date:'',month:'2026-06'}),err=>err.code==='SESSION_EXPIRED');assert.equal(e.sessionStorage.getItem('APN28:user-session'),null);
});
test('Logout normal session preserves a different remembered session stored by another tab',async()=>{
 const {x,e}=await logged();const peer=h.ok(h.userLogin(x.f));e.localStorage.setItem('APN28:user-session',JSON.stringify(peer));
 assert.equal(await e.a.logout(),true);assert.equal(JSON.parse(e.localStorage.getItem('APN28:user-session')).sessionToken,peer.sessionToken);
 h.ok(h.call(x.f,'apiSession',{}, {sessionToken:peer.sessionToken}));
});

const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
let guards=0,logs=[];
const ctx=vm.createContext({requireLabTarget_:()=>{guards++;},labAssert_:(ok,code)=>{if(!ok)throw Error(code);},Utilities:{computeHmacSha256Signature:(data,key)=>Array.from(crypto.createHmac('sha256',Buffer.from(key.map(x=>x&255))).update(Buffer.from(data.map(x=>x&255))).digest()).map(x=>x>127?x-256:x)},console:{log:s=>logs.push(JSON.parse(s))}});
vm.runInContext(fs.readFileSync(__dirname+'/RandomProbe.gs','utf8'),ctx);
vm.runInContext('runLabRandomProbe()',ctx);
assert.equal(guards,1);assert.equal(logs[0].status,'PASS');assert.equal(logs[0].generateCalls,2);
assert.throws(()=>vm.runInContext('labDrbgGenerateVector_(labDrbgVectorState_(),65)',ctx),/LAB_VECTOR_SIZE/);
console.log('PASS lokal: NIST instantiate K/V dan dua output berurutan cocok; hanya vector publik, belum sumber entropy/state produksi.');

const props=new Map();let locked=false;
ctx.Utilities.getUuid=()=> 'PUBLIC-TEST';
ctx.LockService={getScriptLock:()=>({waitLock:()=>{locked=true;},releaseLock:()=>{locked=false;}})};
ctx.PropertiesService={getScriptProperties:()=>({getProperty:k=>props.get(k)||null,setProperty:(k,v)=>{assert.ok(locked);props.set(k,v);},deleteProperty:k=>{assert.ok(locked);props.delete(k);}})};
ctx.labExpectError_=(fn,code)=>assert.throws(fn,new RegExp(code));
vm.runInContext('runLabRandomStateProbe()',ctx);assert.equal(logs[1].status,'PASS');assert.equal(props.size,0);assert.equal(locked,false);
console.log('PASS lokal: state publik dipersisten sebelum output, versi usang ditolak, respons hilang membakar output, state hilang tidak diinisialisasi diam-diam.');

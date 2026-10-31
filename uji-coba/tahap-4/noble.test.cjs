const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let guards=0,logs=[];
const ctx=vm.createContext({requireLabTarget_:()=>guards++,labAssert_:(v,s)=>{if(!v)throw Error(s);},Utilities:{newBlob:s=>({getBytes:()=>Array.from(Buffer.from(s,'utf8')).map(b=>b>127?b-256:b)})},console:{log:s=>logs.push(JSON.parse(s))}});
vm.runInContext(fs.readFileSync(__dirname+'/NobleBenchmark.gs','utf8'),ctx);vm.runInContext('runLabKdfMaintainedProbe()',ctx);
assert.equal(guards,1);assert.equal(logs.length,7);assert.ok(logs.every(l=>l.status==='PASS'));
assert.equal(vm.runInContext('typeof LAB_NOBLE.randomBytes',ctx),'undefined');
assert.throws(()=>vm.runInContext('LAB_NOBLE.pbkdf2(LAB_NOBLE.sha256,new Uint8Array(),new Uint8Array(),{c:0,dkLen:32})',ctx),/iterations/);
console.log(JSON.stringify({localMaintainedKdf:logs,externalRequire:false,textEncoder:false,webCrypto:false}));

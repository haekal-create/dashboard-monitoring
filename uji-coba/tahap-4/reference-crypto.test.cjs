const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const ctx=vm.createContext({});
for(const file of ['core.js','sha256.js','hmac.js','pbkdf2.js'])vm.runInContext(fs.readFileSync(__dirname+'/vendor/crypto-js-4.2.0/'+file,'utf8'),ctx);
const start=Date.now();
for(const text of ['', 'abc', 'a'.repeat(1000), 'teks uji publik 🚜']) {
  ctx.fixture=text;
  assert.equal(vm.runInContext('CryptoJS.SHA256(fixture).toString()',ctx),crypto.createHash('sha256').update(text).digest('hex'));
}
for(const n of [1,2,4096,600000]) {
  const actual=vm.runInContext('CryptoJS.PBKDF2("password","salt",{keySize:8,hasher:CryptoJS.algo.SHA256,iterations:'+n+'}).toString()',ctx);
  assert.equal(actual,crypto.pbkdf2Sync('password','salt',n,32,'sha256').toString('hex'));
}
assert.throws(()=>vm.runInContext('CryptoJS.lib.WordArray.random(16)',ctx),/secure random/);
console.log(JSON.stringify({test:'REFERENCE_CRYPTO_LOCAL',status:'PASS',durationMs:Date.now()-start,limits:'Benchmark reference only; no native CSPRNG in sandbox; not adopted for production.'}));

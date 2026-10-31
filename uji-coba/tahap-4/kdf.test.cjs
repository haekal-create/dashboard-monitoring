const fs=require('node:fs'),vm=require('node:vm'),c=require('node:crypto'),assert=require('node:assert/strict');
const ctx=vm.createContext({console,Utilities:{computeHmacSha256Signature:(data,key)=>Array.from(c.createHmac('sha256',Buffer.from(key.map(x=>x&255))).update(Buffer.from(data.map(x=>x&255))).digest(),x=>x>127?x-256:x)}});
vm.runInContext(fs.readFileSync(__dirname+'/KdfProbe.gs','utf8'),ctx);
for(const n of [1,2,4096,600000]) {
  const actual=vm.runInContext('labPbkdf2Probe_('+n+',180000,false)',ctx);
  assert.equal(actual.hex,c.pbkdf2Sync('password','salt',n,32,'sha256').toString('hex'));
}
const random=c.randomBytes(32);assert.equal(random.length,32);random.fill(0);
console.log('PASS lokal: PBKDF2 1/2/4096/600000 cocok node:crypto; sumber CSPRNG lokal tersedia. Kelayakan Apps Script belum dibuktikan.');

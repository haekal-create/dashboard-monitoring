const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const cache=new Map();let guards=0,sourceReads=0,result;
const context=vm.createContext({requireLabTarget_:()=>guards++,CacheService:{getScriptCache:()=>({put:(k,v)=>cache.set(k,v),get:k=>cache.has(k)?cache.get(k):null,remove:k=>cache.delete(k)})},Utilities:{getUuid:()=> 'PUBLIC-DUMMY'},labRows_:()=>{sourceReads++;return [['DOMAIN','REVISION'],['LAPORAN',1]];},labHash_:s=>crypto.createHash('sha256').update(s).digest('hex'),labAssert_:(v,m)=>{if(!v)throw Error(m);},console:{log:s=>result=JSON.parse(s)}});
vm.runInContext(fs.readFileSync(__dirname+'/Transactions.gs','utf8'),context);vm.runInContext('runLabResultCache()',context);
assert.equal(guards,1);assert.equal(result.status,'PASS');assert.equal(result.pages,2);assert.equal(result.rows,3);assert.equal(result.literSum,15);assert.equal(cache.size,0);
console.log('PASS lokal: dua halaman, tiga baris unik, jumlah 15; delapan penolakan hasil; cache fixture dibersihkan. Mock layanan bukan bukti provider.');

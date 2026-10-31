const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const ts=require('/Applications/Visual Studio Code.app/Contents/Resources/app/extensions/node_modules/typescript/lib/typescript.js');
const base=path.join(__dirname,'vendor/noble-hashes-2.4.0');
const manifest=JSON.parse(fs.readFileSync(path.join(base,'MANIFEST.json')));
for(const f of manifest.files){if(crypto.createHash('sha256').update(fs.readFileSync(path.join(base,f.path))).digest('hex')!==f.sha256)throw Error('SOURCE_HASH_MISMATCH');}
const order=['utils.ts','_u64.ts','_md.ts','sha2.ts','hmac.ts','pbkdf2.ts'];
let out='/* LAB maintained KDF candidate: noble-hashes 2.4.0; pinned source manifest.\n'+fs.readFileSync(path.join(base,'LICENSE'),'utf8')+'*/\nconst LAB_NOBLE = (function(){\nconst mods=Object.create(null);\nconst require=function(name){if(!Object.hasOwn(mods,name))throw Error("UNBUNDLED_MODULE");return mods[name];};\n';
for(const file of order){
 const compiled=ts.transpileModule(fs.readFileSync(path.join(base,'src',file),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.CommonJS,removeComments:true}}).outputText;
 out+='(function(exports,require){\n'+compiled+'\n})(mods["./'+file+'"]={},require);\n';
}
out+='return Object.freeze({sha256:mods["./sha2.ts"].sha256,hmac:mods["./hmac.ts"].hmac,pbkdf2:mods["./pbkdf2.ts"].pbkdf2});\n})();\n';
const vectors=[['password','salt',1],['password','salt',2],['password','salt',4096],['password','salt',600000],['Public-é-漢字-🌴','Public-salt-00',4096],['A'.repeat(100),'salt\u0000PUBLIC',4096]];
const fixtures=vectors.map(([p,s,c])=>[p,s,c,crypto.pbkdf2Sync(p,s,c,32,'sha256').toString('hex')]);
out+=`/** Vector publik saja. Adapter UTF-8 memakai Utilities, karena TextEncoder tidak diasumsikan ada. */
function labNobleUtf8_(text){return Uint8Array.from(Utilities.newBlob(text).getBytes(),function(b){return (b+256)%256;});}
function labNobleHex_(bytes){return Array.from(bytes,function(b){return ('0'+b.toString(16)).slice(-2);}).join('');}
function runLabKdfMaintainedProbe(){
 requireLabTarget_();
 const vectors=${JSON.stringify(fixtures)};
 vectors.forEach(function(v,index){const start=Date.now();const password=labNobleUtf8_(v[0]),salt=labNobleUtf8_(v[1]);
 const out=LAB_NOBLE.pbkdf2(LAB_NOBLE.sha256,password,salt,{c:v[2],dkLen:32});
 labAssert_(labNobleHex_(out)===v[3],'NOBLE_VECTOR_MISMATCH');out.fill(0);password.fill(0);salt.fill(0);
 console.log(JSON.stringify({test:'T4-08_KDF_MAINTAINED',library:'noble-hashes 2.4.0',vector:index+1,iterations:v[2],status:'PASS',durationMs:Date.now()-start,
 limits:'Public ASCII/Unicode/binary-salt fixtures; not application login, concurrent throughput or salt entropy proof.'}));});
 const mac=LAB_NOBLE.hmac(LAB_NOBLE.sha256,new Uint8Array(20).fill(11),labNobleUtf8_('Hi There'));
 labAssert_(labNobleHex_(mac)==='b0344c61d8db38535ca8afceaf0bf12b881dc200c9833da726e9376c2e32cff7','NOBLE_HMAC_VECTOR');mac.fill(0);
 console.log(JSON.stringify({test:'T4-08_HMAC_MAINTAINED',status:'PASS'}));
}
`;
fs.writeFileSync(path.join(__dirname,'NobleBenchmark.gs'),out);
console.log(JSON.stringify({generated:'NobleBenchmark.gs',bytes:Buffer.byteLength(out),sha256:crypto.createHash('sha256').update(out).digest('hex'),installedPackages:false}));

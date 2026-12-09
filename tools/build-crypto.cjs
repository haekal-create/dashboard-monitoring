/* Compile the pinned primitive from vendored source, never from historical builds. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
module.exports=function buildCrypto(root){
const vendor=path.join(root,'src/vendor/noble-hashes-2.4.0');
const ts=require(process.env.APN_TYPESCRIPT_PATH || '/Applications/Visual Studio Code.app/Contents/Resources/app/extensions/node_modules/typescript/lib/typescript.js');
const manifest=JSON.parse(fs.readFileSync(path.join(vendor,'MANIFEST.json')));
for(const f of manifest.files)if(crypto.createHash('sha256').update(fs.readFileSync(path.join(vendor,f.path))).digest('hex')!==f.sha256)throw Error('SOURCE_HASH_MISMATCH');
let noble='/* noble-hashes 2.4.0 — pinned MIT source.\n'+fs.readFileSync(path.join(vendor,'LICENSE'),'utf8')+'*/\nconst APN_NOBLE_ = (()=>{const mods=Object.create(null);const require=n=>{if(!Object.hasOwn(mods,n))throw Error("UNBUNDLED_MODULE");return mods[n];};\n';
for(const file of ['utils.ts','_u64.ts','_md.ts','sha2.ts','hmac.ts','pbkdf2.ts']){const compiled=ts.transpileModule(fs.readFileSync(path.join(vendor,'src',file),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.CommonJS,removeComments:true}}).outputText;noble+='(function(exports,require){\n'+compiled+'\n})(mods["./'+file+'"]={},require);\n';}
noble+='return Object.freeze({sha256:mods["./sha2.ts"].sha256,hmac:mods["./hmac.ts"].hmac,pbkdf2:mods["./pbkdf2.ts"].pbkdf2});})();\n';
return noble;
};

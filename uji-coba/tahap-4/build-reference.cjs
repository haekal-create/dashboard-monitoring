// Memakai compiler yang sudah disertakan VS Code; tidak memasang alat baru.
const fs=require('node:fs'),path=require('node:path');
const ts=require('/Applications/Visual Studio Code.app/Contents/Resources/app/extensions/node_modules/typescript/lib/typescript.js');
const base=path.join(__dirname,'vendor/crypto-js-4.2.0');
const license=fs.readFileSync(path.join(base,'LICENSE'),'utf8');
const code=['core.js','sha256.js','hmac.js','pbkdf2.js'].map(file=>ts.transpileModule(fs.readFileSync(path.join(base,file),'utf8'),{
  fileName:file,compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.None,removeComments:true}
}).outputText).join('\n');
const probe=`
function runLabKdfReference() {
  requireLabTarget_();
  const expected=[[1,'120fb6cffcf8b32c43e7225256c4f837a86548c92ccc35480805987cb70be17b'],[2,'ae4d0c95af6b46d32d0adff928f06dd02a303f8ef3c251dfd6e2d85a95474c43'],[4096,'c5e478d59288c841aa530db6845c4c8d962893a001ce4e11a4963873aa98134a'],[600000,'669cfe52482116fda1aa2cbe409b2f56c8e4563752b7a28f6eaab614ee005178']];
  expected.forEach(function(v){const start=Date.now();
    const actual=CryptoJS.PBKDF2('password','salt',{keySize:8,hasher:CryptoJS.algo.SHA256,iterations:v[0]}).toString();
    labAssert_(actual===v[1],'KDF_REFERENCE_MISMATCH');
    console.log(JSON.stringify({test:'T4-08_KDF_REFERENCE',iterations:v[0],status:'PASS',durationMs:Date.now()-start,
      limits:'Pinned benchmark reference; not adopted as production dependency; no credentials/random generator tested.'}));
  });
}
`;
fs.writeFileSync(path.join(__dirname,'ReferenceBenchmark.gs'),'/* Benchmark ONLY. Upstream maintenance stopped. Not selected for production.\n'+license+'\n*/\n'+code+probe);
console.log('ReferenceBenchmark.gs disusun dari sumber terpin dan LICENSE; belum diunggah.');

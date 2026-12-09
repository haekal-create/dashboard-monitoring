/* Separate T7 application; historical T5 build evidence remains unchanged. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),base=path.join(root,'uji-coba/tahap-7/build/app');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
// Reuse the hash-checked pinned crypto bundle prefix; do not reuse historical application code.
const previous=read('uji-coba/perbaikan-respons-logout-t5/build/app/Code.gs'),cut=previous.indexOf('/** PRD v2.8.');
if(cut<0)throw Error('CRYPTO_PREFIX_MISSING');
const expected=JSON.parse(read('uji-coba/perbaikan-respons-logout-t5/RUNTIME_BUILD_CHECK.json')).sourceAppSHA256;
if(crypto.createHash('sha256').update(previous).digest('hex')!==expected)throw Error('BASE_CRYPTO_BUILD_HASH_MISMATCH');
for(const f of JSON.parse(read('src/vendor/noble-hashes-2.4.0/MANIFEST.json')).files){if(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'src/vendor/noble-hashes-2.4.0',f.path))).digest('hex')!==f.sha256)throw Error('VENDOR_SOURCE_HASH_MISMATCH');}
let code=previous.slice(0,cut)+['Util','Schema','Repo','Crypto','Auth','Mutation','Masters','ReportValidation','Reports','Monitoring','App','GooglePorts','Main'].map(n=>read('src/server/'+n+'.gs')).join('\n');
new vm.Script(code);
let html=read('ui/index.html').replace('Monitoring Alat • Prototipe v2.8','APN — Monitoring Operasional').replace('<link rel="stylesheet" href="styles.css">','<style>'+read('ui/styles.css')+'\n'+read('src/client/monitoring.css')+'</style>');
html=html.replace(/  <script defer[^\n]+\n/g,'');
const logo='data:image/jpeg;base64,'+fs.readFileSync(path.join(root,'ui/assets/logo_agrinas_palma_nusantara.jpeg')).toString('base64');
const scripts=['src/client/gas-transport.js','ui/js/domain.js','ui/js/components.js','src/client/google-adapter.js','src/client/portal-init.js','src/client/user-app.js','src/client/monitoring-app.js','src/client/portal.js'].map(p=>{const s=read(p);new vm.Script(s);if(/<\/script/i.test(s))throw Error('SCRIPT_ESCAPE');return s;}).join('\n');
html=html.replace('</body>','<script>window.APN_LOGO='+JSON.stringify(logo)+';\n'+scripts+'</script>\n</body>').replace('Aktifkan JavaScript untuk meninjau prototipe dummy ini.','Aktifkan JavaScript untuk menggunakan aplikasi.');
if(/createDummyAdapter|DummyFixtures|lab-save|lab-load/i.test(html+code))throw Error('DUMMY_IN_PRODUCTION');
fs.mkdirSync(base,{recursive:true});fs.writeFileSync(path.join(base,'Code.gs'),code);fs.writeFileSync(path.join(base,'UserApp.html'),html);fs.copyFileSync(path.join(root,'src/appsscript.json'),path.join(base,'appsscript.json'));
const files=fs.readdirSync(base).sort().map(name=>({name,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(base,name))).digest('hex')}));
fs.writeFileSync(path.join(base,'../BUILD_CHECK.json'),JSON.stringify({stage:7,files},null,2)+'\n');console.log(JSON.stringify({stage:7,files}));

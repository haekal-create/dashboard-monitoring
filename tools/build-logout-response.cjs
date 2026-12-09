/* Build only the dedicated audit instrument, from the corrected source-verified app. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),base=path.join(root,'uji-coba/perbaikan-respons-logout-t5'),src=path.join(base,'runtime'),app=path.join(base,'build/app'),out=path.join(base,'build/audit-runtime');
const code=fs.readFileSync(app+'/Code.gs','utf8');
for(const n of ['Util','Schema','Repo','Crypto','Auth','Mutation','Masters','App','GooglePorts','Main'])assert.ok(code.includes(fs.readFileSync(path.join(root,'src/server',n+'.gs'),'utf8')),'Rebuild corrected AppBundle first: '+n);
const cut=code.lastIndexOf('\nfunction doGet()');assert.ok(cut>0);
const traced=require('./trace-logout.cjs')(code.slice(0,cut));
const probe=traced+'\n'+fs.readFileSync(src+'/OwnerProbeMain.gs','utf8');
assert.equal((probe.match(/function doGet\(/g)||[]).length,1);assert.ok(!/function Bootstrap_|ownerBootstrapSubmit/.test(probe));
const client=fs.readFileSync(src+'/Client.js','utf8'),transport=fs.readFileSync(path.join(root,'src/client/gas-transport.js'),'utf8');
for(const s of [probe,client,transport])new vm.Script(s);
assert.ok(!/<\/script/i.test(client+transport));
let html=fs.readFileSync(src+'/RuntimeProbe.html','utf8');
for(const [tag,source] of [['/*__T5_CLIENT__*/',client],['/*__T5_TRANSPORT__*/',transport]]){assert.equal(html.split(tag).length,2);html=html.replace(tag,()=>source);}
const manifest=JSON.parse(fs.readFileSync(app+'/appsscript.json'));assert.deepEqual(manifest.webapp,{executeAs:'USER_DEPLOYING',access:'MYSELF'});
fs.mkdirSync(out,{recursive:true});assert.ok(fs.readdirSync(out).every(n=>['Code.gs','RuntimeProbe.html','appsscript.json'].includes(n)));
for(const [name,body] of [['Code.gs',probe],['RuntimeProbe.html',html],['appsscript.json',JSON.stringify(manifest,null,2)+'\n']])fs.writeFileSync(path.join(out,name),body);
const report={kind:'APN28_AUDIT_RUNTIME_DUMMY',sourceAppSHA256:crypto.createHash('sha256').update(code).digest('hex'),files:fs.readdirSync(out).sort().map(name=>({name,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(out,name))).digest('hex')}))};
fs.writeFileSync(path.join(base,'RUNTIME_BUILD_CHECK.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));

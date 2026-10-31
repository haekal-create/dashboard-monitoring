/* Package an owner-only TEST_DUMMY instrument from the verified application bundle. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),t5=path.join(root,'uji-coba/tahap-5'),src=path.join(t5,'runtime'),out=path.join(t5,'build/runtime-probe');
const app=fs.readFileSync(path.join(t5,'build/app/Code.gs'),'utf8'),cut=app.lastIndexOf('\nfunction doGet()');assert.ok(cut>0);assert.equal((app.slice(cut).match(/function /g)||[]).length,1);
const code=app.slice(0,cut)+'\n'+fs.readFileSync(path.join(src,'OwnerProbeMain.gs'),'utf8');assert.ok(!code.includes('ownerBootstrapSubmit')&&!code.includes('function Bootstrap_'));
const client=fs.readFileSync(path.join(src,'Client.js'),'utf8'),transport=fs.readFileSync(path.join(root,'src/client/gas-transport.js'),'utf8');new vm.Script(client);new vm.Script(transport);new vm.Script(code);
const template=fs.readFileSync(path.join(src,'RuntimeProbe.html'),'utf8');assert.equal(template.split('/*__T5_CLIENT__*/').length,2);assert.equal(template.split('/*__T5_TRANSPORT__*/').length,2);assert.ok(!/<\/script/i.test(client)&&!/<\/script/i.test(transport));
const manifest=JSON.parse(fs.readFileSync(path.join(t5,'build/app/appsscript.json')));assert.deepEqual(manifest.webapp,{executeAs:'USER_DEPLOYING',access:'MYSELF'});
fs.mkdirSync(out,{recursive:true});assert.ok(fs.readdirSync(out).every(n=>['Code.gs','RuntimeProbe.html','appsscript.json'].includes(n)));
fs.writeFileSync(path.join(out,'Code.gs'),code);fs.writeFileSync(path.join(out,'RuntimeProbe.html'),template.replace('/*__T5_TRANSPORT__*/',()=>transport).replace('/*__T5_CLIENT__*/',()=>client));fs.writeFileSync(path.join(out,'appsscript.json'),JSON.stringify(manifest,null,2)+'\n');
const report={kind:'OWNER_ONLY_TEST_DUMMY_RUNTIME_INSTRUMENT',files:fs.readdirSync(out).sort().map(name=>({name,bytes:fs.statSync(path.join(out,name)).size,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(out,name))).digest('hex')}))};fs.writeFileSync(path.join(t5,'RUNTIME_BUILD_MANIFEST.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));

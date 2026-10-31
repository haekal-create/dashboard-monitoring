/* Package temporary finalization instrument for the approved owner-only T5. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),t5=path.join(root,'uji-coba/tahap-5'),src=path.join(t5,'finalize'),out=path.join(t5,'build/finalize');
const app=fs.readFileSync(path.join(t5,'build/app/Code.gs'),'utf8'),cut=app.lastIndexOf('\nfunction doGet()');assert.ok(cut>0);assert.equal((app.slice(cut).match(/function /g)||[]).length,1);
const code=app.slice(0,cut)+'\n'+fs.readFileSync(path.join(src,'OwnerFinalize.gs'),'utf8');new vm.Script(code);assert.ok(!/ownerBootstrapSubmit|function Bootstrap_/.test(code));
const m=JSON.parse(fs.readFileSync(path.join(t5,'build/app/appsscript.json')));assert.deepEqual(m.webapp,{executeAs:'USER_DEPLOYING',access:'MYSELF'});
fs.mkdirSync(out,{recursive:true});assert.ok(fs.readdirSync(out).every(n=>['Code.gs','Finalize.html','appsscript.json'].includes(n)));fs.writeFileSync(path.join(out,'Code.gs'),code);fs.copyFileSync(path.join(src,'Finalize.html'),path.join(out,'Finalize.html'));fs.writeFileSync(path.join(out,'appsscript.json'),JSON.stringify(m,null,2)+'\n');
const report={kind:'OWNER_ONLY_TEST_DUMMY_FINALIZER',files:fs.readdirSync(out).sort().map(name=>({name,bytes:fs.statSync(path.join(out,name)).size,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(out,name))).digest('hex')}))};fs.writeFileSync(path.join(t5,'FINALIZER_BUILD_MANIFEST.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));

'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..'),base=path.join(root,'build/app');
const out=path.join(__dirname,'candidate-verification'),clean=path.join(__dirname,'candidate-final');
fs.mkdirSync(out,{recursive:true});fs.mkdirSync(clean,{recursive:true});
for(const n of ['Code.gs','UserApp.html','appsscript.json']){fs.copyFileSync(path.join(base,n),path.join(clean,n));fs.copyFileSync(path.join(base,n),path.join(out,n));}
let code=fs.readFileSync(path.join(out,'Code.gs'),'utf8');
const entry="function doGet() { return HtmlService.createHtmlOutputFromFile('UserApp').setTitle('APN — Monitoring Kebun'); }";
assert.equal(code.split(entry).length,2);
code=code.replace(entry,"function doGet(e) { if(e && e.parameter && e.parameter.verify==='1'){ verificationPorts_(); return HtmlService.createHtmlOutputFromFile('Verification').setTitle('APN — Verifikasi Privat'); } return HtmlService.createHtmlOutputFromFile('UserApp').setTitle('APN — Monitoring Kebun'); }");
code+='\n'+fs.readFileSync(path.join(__dirname,'OwnerVerification.gs'),'utf8');new vm.Script(code);fs.writeFileSync(path.join(out,'Code.gs'),code);
const cases=fs.readFileSync(path.join(__dirname,'access-cases.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'Verification.html'),'utf8').replace('/*__CASES__*/',()=>cases);
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
fs.writeFileSync(path.join(out,'Verification.html'),html);
const manifest=JSON.parse(fs.readFileSync(path.join(base,'appsscript.json')));assert.deepEqual(manifest.webapp,{executeAs:'USER_DEPLOYING',access:'MYSELF'});
const files=folder=>fs.readdirSync(folder).sort().map(name=>({name,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(folder,name))).digest('hex')}));
const report={deployed:false,temporary:files(out),final:files(clean),manifestUnchanged:true};
fs.writeFileSync(path.join(__dirname,'CANDIDATES.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));

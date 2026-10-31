'use strict';
// No Google calls, no credential reads. Compare only public source artifacts.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),t5=path.join(root,'uji-coba/tahap-5'),target='1rfa2YHWkuXAzzs-PnrzEpxmBTjpv6zJzEvCfOcVkLI1zuQAhheoFU_Gq';
const config=JSON.parse(fs.readFileSync(path.join(t5,'clasp-bootstrap.json')));
assert.equal(config.scriptId,target,'TARGET_MISMATCH');
const build=path.resolve(t5,config.rootDir);assert.equal(build,path.join(t5,'build/bootstrap'),'UPLOAD_ROOT_MISMATCH');
const names=['Code.gs','OwnerSetup.html','appsscript.json'].sort();
function files(dir){const list=fs.readdirSync(dir).filter(n=>!n.startsWith('.')).sort();assert.deepEqual(list,names,'Unexpected source file list');list.forEach(n=>assert.ok(fs.lstatSync(path.join(dir,n)).isFile(),'No symlink/directory allowed'));return list;}
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
files(build);
const expected=fs.readFileSync(path.join(t5,'BUILD_MANIFEST.txt'),'utf8').trim().split('\n').map(JSON.parse).find(x=>x.build==='bootstrap');assert.equal(sha(fs.readFileSync(path.join(build,'Code.gs'))),expected.sha256,'BUILD_CODE_HASH_MISMATCH');
assert.equal(sha(fs.readFileSync(path.join(build,'OwnerSetup.html'))),sha(fs.readFileSync(path.join(root,'src/bootstrap/OwnerSetup.html'))),'HTML_SOURCE_MISMATCH');
const manifest=JSON.parse(fs.readFileSync(path.join(build,'appsscript.json')));assert.deepEqual(manifest.oauthScopes.slice().sort(),['https://www.googleapis.com/auth/spreadsheets','https://www.googleapis.com/auth/userinfo.email'].sort(),'RUNTIME_SCOPES_MISMATCH');
const report={targetScriptId:target,files:names.map(n=>({name:n,bytes:fs.statSync(path.join(build,n)).size,sha256:sha(fs.readFileSync(path.join(build,n)))})),mode:'PREFLIGHT_LOCAL'};
if(process.argv[2]){const dir=path.resolve(process.argv[2]);assert.notEqual(dir,build,'Cannot verify against itself');files(dir);for(const n of names){const remote=fs.readFileSync(path.join(dir,n)),local=fs.readFileSync(path.join(build,n));if(n==='appsscript.json')assert.deepEqual(canonical(JSON.parse(remote)),canonical(JSON.parse(local)),'REMOTE_MANIFEST_MISMATCH');else assert.equal(sha(remote),sha(local),'REMOTE_SOURCE_MISMATCH '+n);}report.mode='REMOTE_READBACK_MATCH';report.manifestComparedSemantically=true;}
console.log(JSON.stringify(report,null,2));

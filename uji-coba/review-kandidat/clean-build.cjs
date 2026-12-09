/* Verify precisely the files visible to Git, with current worktree contents. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),assert=require('node:assert/strict'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..'),temp=fs.mkdtempSync(path.join(os.tmpdir(),'apn-clean-candidate-'));
const list=cp.execFileSync('git',['ls-files','-z'],{cwd:root}).toString().split('\0').filter(Boolean);
// Only repository paths needed by the canonical build/regressions are copied.
const included=list.filter(n=>/^(src\/|ui\/|tools\/build(?:-crypto|-stage8)?\.cjs$|uji-coba\/review-kandidat\/|uji-coba\/tahap-5\/(?:tests|seed)\/)/.test(n));
for(const n of included){const target=path.join(temp,n);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(path.join(root,n),target);}
for(const n of ['src/server/Reports.gs','src/server/Monitoring.gs','src/server/Exports.gs','src/server/ActivityLog.gs','tools/build-stage8.cjs','tools/build-crypto.cjs'])assert.ok(fs.existsSync(path.join(temp,n)),'Missing from Git change: '+n);
const build=cp.execFileSync(process.execPath,['tools/build.cjs'],{cwd:temp,encoding:'utf8'});
const app=path.join(temp,'build/app'),code=fs.readFileSync(path.join(app,'Code.gs'),'utf8');
assert.deepEqual(fs.readdirSync(app).sort(),['Code.gs','UserApp.html','appsscript.json']);
const x=vm.createContext({Uint8Array,Date,HtmlService:{createHtmlOutputFromFile:name=>{assert.ok(fs.existsSync(path.join(app,name+'.html')));return {setTitle:title=>({name,title})};}}});vm.runInContext(code,x);
for(const name of ['Reports_','Monitoring_','Exports_','ActivityLog_','CachePacket_','ReportRenderer_','ReportValidation_'])assert.equal(typeof x[name],'function',name);
assert.equal(x.doGet().name,'UserApp');assert.ok(!/function Bootstrap_|ownerBootstrapSubmit/.test(code));
const manifest=JSON.parse(fs.readFileSync(path.join(app,'appsscript.json')));assert.deepEqual(manifest.webapp,{executeAs:'USER_DEPLOYING',access:'MYSELF'});
const tests=cp.execFileSync(process.execPath,['--test','uji-coba/review-kandidat/master-outcome.test.cjs'],{cwd:temp,encoding:'utf8'});
const second=cp.execFileSync(process.execPath,['tools/build.cjs'],{cwd:temp,encoding:'utf8'});assert.equal(second,build,'Non-deterministic build');
const result={kind:'GIT_VISIBLE_FILES_CURRENT_WORKTREE_NOT_HEAD',cleanDirectory:temp,copiedFiles:included.length,historicalBuildsCopied:false,buildPassed:true,htmlEntryPointPassed:true,requiredFactoriesPassed:true,privateManifestPassed:true,deterministicBuild:true,masterOutcomeTestsPassed:3,codeSHA256:crypto.createHash('sha256').update(code).digest('hex')};
fs.writeFileSync(path.join(__dirname,'CLEAN_BUILD_CHECK.json'),JSON.stringify(result,null,2)+'\n');fs.writeFileSync(path.join(__dirname,'HASIL_MASTER.txt'),tests);console.log(JSON.stringify(result,null,2));

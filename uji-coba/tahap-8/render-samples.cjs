/* Real XLSX ZIPs and locally rendered PDFs from the same authenticated export service. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {chromium}=require('/Users/haekal/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'),{h,fixture,load}=require('./harness.cjs');
const read=(cache,key)=>{const m=JSON.parse(cache.get(key+':manifest'));return JSON.parse(Array.from({length:m.count},(_,i)=>cache.get(key+':'+i)).join(''));};
function artifact(x,m){let b='';for(let index=0;index<m.chunkCount;index++)b+=h.ok(h.call(x.f,'apiExportChunk',{artifactId:m.artifactId,index},{sessionToken:x.admin})).data;const out=Buffer.from(b,'base64');assert.equal(out.length,m.bytes);assert.equal(crypto.createHash('sha256').update(out).digest('hex'),m.sha256);return out;}
(async()=>{const out=process.env.APN_ARTIFACT_DIR||path.join(__dirname,'artifacts');fs.mkdirSync(out,{recursive:true});let browser;const results=[];
 try{browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});const page=await browser.newPage();
 for(const name of ['EXECUTIVE','ALAT_DASHBOARD','ALAT_DATA','ALAT_REKAP','BBM_DASHBOARD','BBM_REKAP','ALAT_REKAP_LONG']){
  const x=fixture(),view=name.replace('_LONG','');if(name.endsWith('_LONG')){const rows=x.f.rows('DATA_MONITORING_ALAT_BERAT'),keep=rows.find(r=>r[0]===x.ids[2]);keep[20]='RUSAK DUMMY '.repeat(200).slice(0,1980)+' AKHIR_RUSAK';keep[19]='=TEKS DUMMY '.repeat(90).slice(0,980)+' AKHIR_PEKERJAAN';keep[21]='KEGIATAN DUMMY '.repeat(220).slice(0,2978)+' AKHIR_KEGIATAN';keep[8]='00123';}
  const r=h.ok(load(x,view,{},x.admin,2)),s=read(x.f.cache,'snapshot:'+r.resultId),model=h.renderer.model({...s.descriptor,...s.all,totalCount:s.all.rows.length});model.logo=x.f.p.reportLogo;model.title+=' — DATA DUMMY';const html=h.renderer.print(model);
  await page.setContent(html,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);const pdf=await page.pdf({printBackground:true,preferCSSPageSize:true});x.f.p.files.pdf=actual=>{assert.equal(actual,html);return Uint8Array.from(pdf);};
  for(const format of ['XLSX','PDF','PRINT']){const m=h.ok(h.call(x.f,format==='PRINT'?'apiPrint':'apiExport',format==='PRINT'?{resultId:r.resultId}:{resultId:r.resultId,format},{sessionToken:x.admin,requestId:crypto.randomUUID()}));const bytes=artifact(x,m),file=name+'.'+(format==='XLSX'?'xlsx':format==='PDF'?'pdf':'html');fs.writeFileSync(path.join(out,file),bytes);results.push({file,bytes:bytes.length,rows:m.rows,sha256:m.sha256,provider:format==='PDF'?'LOCAL_CHROMIUM_PRINT_ENGINE':'APP_RENDERER'});}
 }
 }finally{if(browser)await browser.close();fs.writeFileSync(path.join(out,'MANIFEST.json'),JSON.stringify({googlePdfTested:false,results},null,2)+'\n');}
 console.log(JSON.stringify(results));
})().catch(err=>{console.error(err);process.exitCode=1;});

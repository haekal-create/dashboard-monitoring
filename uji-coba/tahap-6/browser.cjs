/* Local browser -> JSON facade -> real AppCore -> in-memory Sheets provider. No Google access. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/Users/haekal/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const {prepared,h,request,send,ok}=require('./harness.cjs');
(async()=>{
 const x=prepared(),out=path.join(__dirname,'bukti-browser');fs.mkdirSync(out,{recursive:true});
 let browser,discard=false,discardStatus=false,errors=[];const results=[];
 try{
 browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const context=await browser.newContext({viewport:{width:1440,height:1000},locale:'id-ID'});const page=await context.newPage();
 page.on('pageerror',err=>errors.push(err.message));
 await page.context().exposeBinding('fixtureRpc',async(_,name,e)=>{const r=x.f.app.call(name,e);if(name==='apiMutationStatus'&&discardStatus){discardStatus=false;throw Error('SIMULATED_STATUS_LOSS');}if(name==='apiMutateReport'&&discard){discard=false;throw Error('SIMULATED_RESPONSE_LOSS');}return JSON.stringify(r);});
 await page.context().addInitScript(()=>{window.google={script:{get run(){let success,failure;const runner=new Proxy({}, {get:(_,name)=>name==='withSuccessHandler'?fn=>{success=fn;return runner;}:name==='withFailureHandler'?fn=>{failure=fn;return runner;}:request=>{window.fixtureRpc(name,request).then(success,failure);}});return runner;}}};});
 await page.goto(pathToFileURL(path.join(__dirname,'build/app/UserApp.html')).href);
 await page.selectOption('#f-region','DUMMY-R01');await page.selectOption('#f-estate','DUMMY-K1');await page.fill('#f-password',h.password);await page.locator('#login-form [type=submit]').click();await page.waitForSelector('.report-form');
 results.push({case:'LOGIN_REAL_SERVICE_LOCAL',result:'PASS'});
 const fill=async(status='Progres',meter='0')=>{await page.selectOption('#f-detailId','GENSET');await page.selectOption('#f-assetId',x.a);await page.fill('#f-meter',meter);await page.fill('#f-factor','0,50');await page.selectOption('#f-unit','JAM');await page.selectOption('#f-condition','Baik');await page.selectOption('#f-operation','OPERASI');await page.selectOption('#f-status',status);};
 await fill();await page.locator('.report-form [type=submit]').click();await page.waitForFunction(()=>document.querySelector('#f-meter')?.value==='');
 assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,2);results.push({case:'SAVE_ZERO_PROGRESS',result:'PASS'});
 await fill('Selesai','1,01');await page.locator('.report-form [type=submit]').click();await page.locator('#cancel-done').click();assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,2);
 await page.locator('.report-form [type=submit]').click();discard=true;discardStatus=true;await page.locator('#confirm-done').click();await page.waitForSelector('#verify-report');assert.equal(await page.locator('.report-form [type=submit]').isDisabled(),true);await page.locator('#verify-report').click();await page.waitForFunction(()=>document.querySelector('#f-meter')?.value==='');
 assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,3);assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').at(-1)[12],.51);results.push({case:'CONFIRM_DONE_COMMA_RESPONSE_LOSS_VERIFY',result:'PASS'});
 await page.locator('[data-nav=monitoring]:visible').click();await page.waitForSelector('#list-result table');assert.equal(await page.locator('thead th').count(),5);
 await page.screenshot({path:path.join(out,'monitoring-desktop.png')});
 await page.locator('[data-edit]').first().click();await page.waitForSelector('dialog .report-form');await page.fill('dialog #f-meter','2');await page.locator('dialog .report-form [type=submit]').click();
 if(await page.locator('#confirm-done').count())await page.locator('#confirm-done').click();
 await page.waitForSelector('dialog',{state:'detached'});await page.waitForSelector('#list-result table');results.push({case:'EDIT_SAME_RECORD',result:'PASS'});
 // Two independent User sessions load one version before either update commits.
 const peer=await page.context().newPage();await peer.goto(pathToFileURL(path.join(__dirname,'build/app/UserApp.html')).href);
 await peer.selectOption('#f-region','DUMMY-R01');await peer.selectOption('#f-estate','DUMMY-K1');await peer.fill('#f-password',h.password);await peer.locator('#login-form [type=submit]').click();await peer.waitForSelector('.report-form');
 await peer.locator('[data-nav=monitoring]:visible').click();await peer.waitForSelector('#list-result table');
 await page.locator('[data-edit]').first().click();await peer.locator('[data-edit]').first().click();await page.waitForSelector('dialog .report-form');await peer.waitForSelector('dialog .report-form');
 await peer.fill('dialog #f-meter','3');await peer.locator('dialog .report-form [type=submit]').click();if(await peer.locator('#confirm-done').count())await peer.locator('#confirm-done').click();await peer.waitForSelector('dialog',{state:'detached'});
 await page.fill('dialog #f-meter','4');await page.locator('dialog .report-form [type=submit]').click();if(await page.locator('#confirm-done').count())await page.locator('#confirm-done').click();await page.getByText('Laporan berubah di tab lain.',{exact:false}).waitFor();
 await page.locator('dialog #close-edit').click();await page.locator('#reload').click();await page.waitForSelector('#list-result table');
 await peer.locator('[data-logout]:visible').click();await peer.locator('#confirm-logout').click();await peer.waitForSelector('#login-form');await peer.close();
 results.push({case:'TWO_TABS_VERSION_CONFLICT_SESSION_ISOLATION',result:'PASS'});
 await page.locator('[data-delete]').first().click();await page.waitForSelector('#confirm-delete');await page.locator('#cancel-delete').click();assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,3);
 await page.locator('[data-delete]').first().click();await page.locator('#confirm-delete').click();await page.waitForSelector('dialog',{state:'detached'});assert.equal(x.f.rows('DATA_MONITORING_ALAT_BERAT').length,2);results.push({case:'DELETE_CONFIRM_ATOMIC',result:'PASS'});
 await page.locator('[data-nav=recap]:visible').click();await page.waitForSelector('#list-result table');assert.equal(await page.locator('thead th').count(),12);await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(out,'rekap-mobile.png')});results.push({case:'RECAP_12_COLUMNS_CARDS',result:'PASS'});
 await page.locator('[data-logout]:visible').click();await page.locator('#confirm-logout').click();await page.waitForSelector('#login-form');assert.equal(await page.locator('.table-scroll').count(),0);results.push({case:'LOGOUT_CLOSE_PROTECTED',result:'PASS'});
 await page.selectOption('#f-region','DUMMY-R01');await page.selectOption('#f-estate','DUMMY-K1');await page.fill('#f-password',h.password);await page.locator('#login-form [type=submit]').click();await page.waitForSelector('.report-form');
 x.f.advance(1800000);await page.locator('[data-nav=monitoring]:visible').click();await page.waitForSelector('#login-form');assert.equal(await page.locator('.table-scroll').count(),0);results.push({case:'SESSION_EXPIRED_CLEARS_PROTECTED',result:'PASS'});
 assert.deepEqual(errors,[]);
 }finally{if(browser)await browser.close();fs.writeFileSync(path.join(out,'HASIL.json'),JSON.stringify({provider:'LOCAL_FAKE_SHEETS_REAL_SERVICE',results,pageErrors:errors,googleTested:false},null,2)+'\n');}
 console.log(JSON.stringify(results));
})().catch(err=>{console.error(err);process.exitCode=1;});

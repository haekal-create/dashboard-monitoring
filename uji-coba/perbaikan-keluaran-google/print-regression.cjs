'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('/Users/haekal/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const out=__dirname, artifacts=path.join(out,'artifacts');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const results=[];
 try {
  const page=await browser.newPage();
  for(const name of ['EXECUTIVE','ALAT_DASHBOARD','BBM_DASHBOARD']) {
   await page.setContent(fs.readFileSync(path.join(artifacts,name+'.html'),'utf8'),{waitUntil:'networkidle'});
   await page.emulateMedia({media:'print'});
   const geometry=await page.locator('.bar-track').evaluateAll(nodes=>nodes.map(svg=>[...svg.querySelectorAll('rect')].map(r=>({x:+r.getAttribute('x'),width:+r.getAttribute('width'),fill:r.getAttribute('fill')}))));
   assert.ok(geometry.length>0);assert.ok(geometry.flat().some(r=>r.width>0));
   for(const segments of geometry){let end=0;for(const r of segments){assert.ok(Math.abs(r.x-end)<1e-7);assert.ok(r.width>=0);assert.match(r.fill,/^#[0-9a-f]{6}$/i);end=r.x+r.width;}assert.ok(end<=900+1e-7);}
   assert.equal(await page.locator('nav,button,input').count(),0);
   if(name==='EXECUTIVE')assert.equal(geometry.length,9);
   if(name==='BBM_DASHBOARD')assert.equal(await page.locator('.line-chart').count(),(fs.readFileSync(path.join(out,'../tahap-8/artifacts/BBM_DASHBOARD.html'),'utf8').match(/<polyline/g)||[]).length);
   // Disable both the print background option and color-adjust hints: SVG must survive independently.
   await page.addStyleTag({content:'*{-webkit-print-color-adjust:economy!important;print-color-adjust:economy!important}'});
   await page.pdf({path:path.join(out,name+'-no-background.pdf'),printBackground:false,preferCSSPageSize:true});
   results.push({name,tracks:geometry.length,geometry:'PASS',backgrounds:false,colorAdjust:'economy',appControls:0});
  }
  await page.setContent(fs.readFileSync(path.join(out,'../tahap-8/artifacts/EXECUTIVE.html'),'utf8'),{waitUntil:'networkidle'});
  await page.pdf({path:path.join(out,'EXECUTIVE-before-no-background.pdf'),printBackground:false,preferCSSPageSize:true});
 } finally {await browser.close();}
 fs.writeFileSync(path.join(out,'PRINT_LOCAL.json'),JSON.stringify({provider:'LOCAL_CHROMIUM',googleTested:false,results},null,2)+'\n');
 console.log(JSON.stringify(results));
})().catch(e=>{console.error(e);process.exitCode=1;});

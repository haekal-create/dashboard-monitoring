const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),cp=require('node:child_process');
const ctx=vm.createContext({Utilities:{formatDate:(d,t,fmt)=>fmt==='dd/MM/yyyy'?d.toISOString().slice(0,10).split('-').reverse().join('/'):'2026-10-28 13:00:00'}});
vm.runInContext(fs.readFileSync(__dirname+'/Artifacts.gs','utf8'),ctx);
const model=vm.runInContext('labExportModel_()',ctx);
assert.equal(model.headers.length,23);assert.ok(model.rows.every(r=>r.length===23));
assert.equal(model.rows[0][10].length,2000);assert.equal(model.rows[0][20].length,3000);
ctx.fixtureModel=model;
const parts=vm.runInContext('labXlsxParts_(fixtureModel)',ctx);
const html=vm.runInContext('labReportHtml_(fixtureModel)',ctx);
assert.equal((html.match(/<section>/g)||[]).length,9);
assert.ok(html.includes('AKHIR_RUSAK_DUMMY')&&html.includes('AKHIR_KEGIATAN_DUMMY'));
assert.equal(vm.runInContext('labXml_("<x>&\\\"\\\' ")',ctx),'&lt;x&gt;&amp;&quot;&apos; ');
const xmlCheck=cp.spawnSync('python3',['-c',String.raw`
import json,sys,xml.etree.ElementTree as E
p=json.load(sys.stdin)
for name,s in p.items(): E.fromstring(s)
ns={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
root=E.fromstring(p['xl/worksheets/sheet1.xml'])
cells={c.attrib['r']:c for c in root.findall('.//s:c',ns)}
assert cells['H5'].attrib['t']=='inlineStr'
assert cells['H5'].find('s:is/s:t',ns).text=='00123'
assert cells['T5'].find('s:is/s:t',ns).text.startswith('=TEKS DUMMY')
assert cells['M5'].find('s:v',ns).text=='0'
assert cells['M6'].find('s:v',ns).text=='10'
assert cells['B5'].attrib['s']=='3'
assert len(root.findall('.//s:row',ns)[3])==23
assert len(root.findall('.//s:f',ns))==0
assert len(cells['K5'].find('s:is/s:t',ns).text)==2000
assert len(cells['U5'].find('s:is/s:t',ns).text)==3000
print('PASS XML: 23 kolom, tanggal numerik berformat, 00123 literal, nol numerik, teks = literal, keterangan utuh, tanpa formula.')
`],{input:JSON.stringify(parts),encoding:'utf8'});
assert.equal(xmlCheck.status,0,xmlCheck.stderr);process.stdout.write(xmlCheck.stdout);
console.log('PASS HTML lokal: 9 bagian/2 laporan; penanda akhir teks panjang ada. Render PDF/Excel aktual masih perlu diperiksa.');
// Batas akses/chunk diuji dengan cache tiruan; bukan bukti akses deployment Google.
let allowed=true,reads=0;
const cached=new Map(),id='LAB-EXPORT-00000000-0000-0000-0000-000000000000';
ctx.requireLabTarget_=()=>{if(!allowed)throw Error('LAB_TARGET_MISMATCH');};
ctx.labAssert_=(x,s)=>{if(!x)throw Error(s);};
ctx.CacheService={getScriptCache:()=>({get:k=>{reads++;return cached.get(k)||null;}})};
cached.set(id,JSON.stringify({expiresAt:Date.now()+60000,files:[{chunkCount:1}]}));cached.set(id+':0:0','RFVNTVk=');
ctx.fixtureId=id;
assert.equal(vm.runInContext('labExportChunk(fixtureId,0,0)',ctx),'RFVNTVk=');
assert.throws(()=>vm.runInContext('labExportChunk(fixtureId,-1,0)',ctx),/INVALID_FILE/);
assert.throws(()=>vm.runInContext('labExportChunk(fixtureId,0,1)',ctx),/INVALID_CHUNK/);
cached.delete(id+':0:0');assert.throws(()=>vm.runInContext('labExportChunk(fixtureId,0,0)',ctx),/RESULT_UNAVAILABLE/);
cached.set(id,JSON.stringify({expiresAt:0,files:[{chunkCount:1}]}));
assert.throws(()=>vm.runInContext('labExportChunk(fixtureId,0,0)',ctx),/RESULT_EXPIRED/);
allowed=false;const priorReads=reads;
assert.throws(()=>vm.runInContext('labExportChunk(fixtureId,0,0)',ctx),/LAB_TARGET_MISMATCH/);assert.equal(reads,priorReads);
console.log('PASS RPC lokal: guard sebelum cache, batas file/chunk, expiry dan bagian hilang.');

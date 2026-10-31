const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const sources=['Preflight.gs','Schema.gs','Transactions.gs','Diagnostics.gs','KdfProbe.gs','RandomProbe.gs'];
if(process.argv.includes('--artifacts'))sources.push('Artifacts.gs','LabWeb.gs');
if(process.argv.includes('--reference'))sources.push('ReferenceBenchmark.gs');
if(process.argv.includes('--noble'))sources.push('NobleBenchmark.gs');
const bundle=sources.map(n=>fs.readFileSync(path.join(__dirname,n),'utf8')).join('\n');
for(const n of ['LabBundle.gs','LabBundle.txt'])fs.writeFileSync(path.join(__dirname,n),bundle);
// Halaman transfer lokal dengan konfirmasi jumlah karakter yang benar-benar disalin.
// Hanya memuat sumber LAB; tidak memuat token atau kredensial.
const sourceLiteral=JSON.stringify(bundle).replace(/</g,'\\u003c');
fs.writeFileSync(path.join(__dirname,'TRANSFER_BUNDLE.html'),
  '<!doctype html><html lang="id"><meta charset="utf-8"><title>Transfer kode LAB v2.8</title><h1>Transfer kode LAB v2.8 — DUMMY</h1><p>Ganti seluruh Kode.gs dengan sumber berikut. File ini hanya alat transfer lokal.</p><button id="copy">Salin seluruh bundle LAB</button><p id="status" role="status">Belum disalin</p><textarea id="source" rows="12" cols="100" readonly></textarea><script>const source='+sourceLiteral+';document.getElementById("source").value=source;document.getElementById("copy").onclick=async()=>{try{await navigator.clipboard.writeText(source);document.getElementById("status").textContent="Tersalin "+source.length+" karakter";}catch(e){document.getElementById("status").textContent="Gagal menyalin: "+e.message;}};</script></html>');
console.log(JSON.stringify({sources,sha256:crypto.createHash('sha256').update(bundle).digest('hex'),uploaded:false}));

/** Halaman instrumen LAB khusus pemilik Google, bukan halaman/role aplikasi. */
function doGet() {
  requireLabTarget_();
  return HtmlService.createHtmlOutput(labWebHtml_()).setTitle('APN v2.8 — LAB DUMMY');
}
function labWebHtml_() {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet"><style>*{box-sizing:border-box}body{font-family:Poppins,sans-serif;background:#F4F8F4;color:#1E293B;margin:0;padding:24px}main{max-width:880px;margin:auto;background:white;padding:24px;border:1px solid #E2E8F0;border-radius:12px}h1{color:#1B5E20;font-size:22px}button,a{font:inherit}button{background:#1B5E20;color:white;border:0;border-radius:6px;padding:12px 18px;cursor:pointer}button:disabled{opacity:.55}#status{white-space:pre-wrap;color:#475569}li{margin:14px 0}a{display:inline-block;margin-left:12px;color:#1B5E20}small{display:block}</style></head><body><main><h1>APN v2.8 — LAB DUMMY</h1><p>Instrumen privat pemilik untuk menguji HtmlService, RPC dan keluaran 23 kolom. Sumber: dua laporan sintetis berstatus Selesai.</p><p>Login aplikasi dan akun User/Admin/Viewer belum tersedia. Semua berkas di halaman ini memakai DATA DUMMY.</p><button id="prepare">Buat contoh Excel, PDF dan HTML Print</button><p id="status" role="status">Siap menguji. Tidak ada data operasional nyata.</p><ul id="files"></ul></main><script>
const status=document.getElementById('status'),prepare=document.getElementById('prepare'),files=document.getElementById('files');
const rpc=(name,...args)=>new Promise((resolve,reject)=>google.script.run.withSuccessHandler(resolve).withFailureHandler(reject)[name](...args));
prepare.onclick=async()=>{prepare.disabled=true;files.replaceChildren();status.textContent='Memuat dan mengonversi contoh DUMMY…';try{
 const manifest=await rpc('runLabExportProbe');status.textContent='Berkas disiapkan dari hasil yang sama: '+manifest.fetchedAt+'. Pilih Unduh; ukuran dan SHA-256 diperiksa sebelum file ditawarkan.';
 manifest.files.forEach(f=>{const li=document.createElement('li'),button=document.createElement('button'),note=document.createElement('small');button.textContent='Unduh '+f.name;note.textContent=f.bytes+' byte; '+f.chunkCount+' bagian';li.append(button,note);files.append(li);
 button.onclick=async()=>{button.disabled=true;try{status.textContent='Memuat semua bagian '+f.name+'…';let encoded='';for(let c=0;c<f.chunkCount;c++)encoded+=await rpc('labExportChunk',manifest.id,f.index,c);
 const bytes=Uint8Array.from(atob(encoded),x=>x.charCodeAt(0));if(bytes.length!==f.bytes)throw Error('Ukuran berkas tidak sesuai');const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');if(hash!==f.sha256)throw Error('Checksum tidak sesuai');
 const url=URL.createObjectURL(new Blob([bytes],{type:f.mime})),link=document.createElement('a');link.href=url;link.download=f.name;link.textContent='Simpan '+f.name;li.append(link);link.click();status.textContent=f.name+' lengkap; ukuran dan SHA-256 cocok.';
 if(f.mime==='text/html'){const view=document.createElement('a');view.href=url;view.target='_blank';view.rel='noopener';view.textContent='Buka HTML Print';li.append(view);}
 }catch(e){status.textContent='Gagal: '+e.message+'. Klik Buat contoh untuk memuat ulang; file parsial tidak ditawarkan.';}finally{button.disabled=false;}};});
 }catch(e){status.textContent='Gagal: '+e.message+'. Silakan muat ulang.';}finally{prepare.disabled=false;}};
</script></body></html>`;
}

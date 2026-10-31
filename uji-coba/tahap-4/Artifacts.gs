/** Renderer percobaan DUMMY; bukan endpoint ekspor aplikasi atau ReportModel nyata. */
function labExportModel_() {
  const damage=('KERUSAKAN DUMMY — pemeriksaan komponen. ').repeat(100).slice(0,1982)+' AKHIR_RUSAK_DUMMY';
  const activity=('KEGIATAN DUMMY — pencatatan terperinci. ').repeat(120).slice(0,2979)+' AKHIR_KEGIATAN_DUMMY';
  return {title:'Rekap Monitoring Alat Berat — DATA DUMMY',
    filters:'Kebun DUMMY; 24–25 Oktober 2026; sumber Selesai; bukan data operasional',
    fetchedAt:Utilities.formatDate(new Date(),'Asia/Jakarta','yyyy-MM-dd HH:mm:ss')+' WIB',
    headers:['No','Tanggal Input','Nama Kebun','Rincian','Jenis Alat','Type Unit','Tahun Perolehan','No Mesin','No Rangka','Kondisi','Keterangan Rusak','Nilai Meter','Liter','Faktor Konsumsi BBM','Satuan','Operasi/Tidak Operasi/Standby','Operator Inti','Pembantu Operator','SIO/SIM','Uraian Pekerjaan','Uraian Kegiatan','Regional','CRO'],
    rows:[[1,46319,'Kebun DUMMY','GENSET','MESIN','GNS-DUMMY-001',null,'00123','00045','Rusak Berat',damage,0,0,0,'JAM','TIDAK OPERASI',null,'Helper DUMMY',null,'=TEKS DUMMY BUKAN FORMULA',activity,'Regional DUMMY','CRO 1'],
      [2,46320,'Kebun DUMMY','GENSET','MESIN','GNS-DUMMY-002',2011,'00124',null,'Baik',null,5,10,2,'JAM','OPERASI','Operator DUMMY',null,'SIM DUMMY','Menyalakan lampu','Kegiatan singkat DUMMY','Regional DUMMY','CRO 1']]};
}
function labXml_(value) {
  return String(value==null?'':value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
}
function labColumn_(index) {let s='';for(let n=index+1;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;}
function labXlsxParts_(m) {
  const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  function cell(v,col,row,style) {
    const ref=labColumn_(col)+row;
    if(v===null||v===undefined)return '<c r="'+ref+'" s="'+style+'"/>';
    return typeof v==='number'?'<c r="'+ref+'" s="'+style+'"><v>'+v+'</v></c>':
      '<c r="'+ref+'" s="'+style+'" t="inlineStr"><is><t xml:space="preserve">'+labXml_(v)+'</t></is></c>';
  }
  const rows=[{r:1,v:[m.title],s:1},{r:2,v:[m.filters],s:0},
    {r:3,v:['Waktu hasil: '+m.fetchedAt+'; Liter = Estimasi Kebutuhan BBM, bukan konsumsi aktual.'],s:0},
    {r:4,v:m.headers,s:1}].map(function(r){return '<row r="'+r.r+'">'+r.v.map(function(v,c){return cell(v,c,r.r,r.s);}).join('')+'</row>';});
  m.rows.forEach(function(row,i){rows.push('<row r="'+(i+5)+'">'+row.map(function(v,c){return cell(v,c,i+5,c===1?3:[11,12,13].indexOf(c)>=0?2:0);}).join('')+'</row>');});
  return {
    '[Content_Types].xml':xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
    '_rels/.rels':xml+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/officeDocument" Target="xl/workbook.xml"/></Relationships>',
    'xl/workbook.xml':xml+'<workbook xmlns="'+ns+'" xmlns:r="'+rel+'"><sheets><sheet name="Rekap DUMMY" sheetId="1" r:id="rId1"/></sheets></workbook>',
    'xl/_rels/workbook.xml.rels':xml+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="'+rel+'/styles" Target="styles.xml"/></Relationships>',
    'xl/styles.xml':xml+'<styleSheet xmlns="'+ns+'"><numFmts count="2"><numFmt numFmtId="164" formatCode="0.00"/><numFmt numFmtId="165" formatCode="dd/mm/yyyy"/></numFmts><fonts count="2"><font><sz val="10"/><name val="Poppins"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Poppins"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1B5E20"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="top"/></xf><xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',
    'xl/worksheets/sheet1.xml':xml+'<worksheet xmlns="'+ns+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+m.headers.map(function(_,c){return '<col min="'+(c+1)+'" max="'+(c+1)+'" width="'+([10,19,20].indexOf(c)>=0?55:20)+'" customWidth="1"/>';}).join('')+'</cols><sheetData>'+rows.join('')+'</sheetData><autoFilter ref="A4:W'+(m.rows.length+4)+'"/><mergeCells count="3"><mergeCell ref="A1:W1"/><mergeCell ref="A2:W2"/><mergeCell ref="A3:W3"/></mergeCells><pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup orientation="landscape" paperSize="8"/></worksheet>'
  };
}
/** Tiga blok kolom, identitas diulang; teks panjang dipotong menjadi bagian
 * utuh yang semuanya ditampilkan, bukan dipangkas atau dihilangkan. */
function labReportHtml_(m) {
  const groups=[[0,1,2,3,4,5,6,7,8],[0,1,2,5,9,10,11,12,13,14,15],[0,1,2,5,16,17,18,19,20,21,22]];
  function display(v,c){if(v==null)return '';if(c===1)return Utilities.formatDate(new Date((v-25569)*86400000),'UTC','dd/MM/yyyy');return typeof v==='number'&&[11,12,13].indexOf(c)>=0?v.toFixed(2).replace('.',','):String(v);}
  let sections='';
  m.rows.forEach(function(row){groups.forEach(function(cols,g){
    const longColumn=g===1?10:g===2?20:null;
    const weights=cols.map(function(c){return c===longColumn?42:c===0?3:c===5?11:c===1?9:7;});
    const total=weights.reduce(function(a,b){return a+b;},0);
    // Tiap bagian memiliki judul/identitas dan halaman sendiri. Batas 1.200
    // karakter pada kolom lebar mencegah satu sel melampaui tinggi halaman.
    const limit=1200;
    const chunks=Math.max.apply(null,cols.map(function(c){return Math.ceil(display(row[c],c).length/limit)||1;}));
    for(let part=0;part<chunks;part++) {
      const body='<tr>'+cols.map(function(c){const value=display(row[c],c);return '<td>'+labXml_(value.length>limit?value.slice(part*limit,(part+1)*limit):value)+'</td>';}).join('')+'</tr>';
      sections+='<section><h1>'+labXml_(m.title)+'</h1><p>'+labXml_(m.filters)+'<br>Waktu hasil: '+labXml_(m.fetchedAt)+'<br>Liter: Estimasi Kebutuhan BBM. Blok '+(g+1)+'/3; laporan No '+row[0]+'; bagian '+(part+1)+'/'+chunks+'.</p><table><colgroup>'+weights.map(function(w){return '<col style="width:'+(100*w/total).toFixed(3)+'%">';}).join('')+'</colgroup><thead><tr>'+cols.map(function(c){return '<th>'+labXml_(m.headers[c])+'</th>';}).join('')+'</tr></thead><tbody>'+body+'</tbody></table></section>';
    }
  });});
  return '<!doctype html><html lang="id"><head><meta charset="utf-8"><style>@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap");@page{size:A3 landscape;margin:12mm}*{box-sizing:border-box}body{font-family:Poppins,sans-serif;font-size:10pt;line-height:1.35;color:#1E293B}h1{font-size:16pt;color:#1B5E20}p{font-size:9pt}section{page-break-after:always}section:last-child{page-break-after:auto}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #CBD5E1;padding:5px;vertical-align:top;overflow-wrap:anywhere;word-wrap:break-word;white-space:pre-wrap}th{background:#E8F5E9;color:#1B5E20;font-weight:600}thead{display:table-header-group}tr{page-break-inside:avoid}</style></head><body>'+sections+'</body></html>';
}
/** Jalur teknis privat; artifact di cache sementara, diunduh langsung pemilik.
 * Tidak menggunakan DriveApp atau menambah izin seluruh Drive.
 */
function runLabExportProbe() {
  requireLabTarget_();labVerifySchema_();
  labAssert_(!PropertiesService.getScriptProperties().getProperty('WRITE_FENCE_JSON'),'COMMIT_UNKNOWN');
  const start=Date.now(),model=labExportModel_(),parts=labXlsxParts_(model),html=labReportHtml_(model);
  labAssert_(model.headers.length===23 && model.rows.every(function(r){return r.length===23;}),'EXPORT_COLUMNS');
  const xlsx=Utilities.zip(Object.keys(parts).map(function(name){return Utilities.newBlob(parts[name],'application/xml',name);}), 'Rekap_DUMMY.xlsx')
    .setContentType('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  const pdf=HtmlService.createHtmlOutput(html).getAs('application/pdf').setName('Rekap_DUMMY.pdf');
  labAssert_(xlsx.getBytes().length<1048576 && pdf.getBytes().length<1048576,'EXPORT_TOO_LARGE');
  const blobs=[xlsx,pdf,Utilities.newBlob(html,'text/html','Rekap_DUMMY_print.html')];
  const cache=CacheService.getScriptCache(),id='LAB-EXPORT-'+Utilities.getUuid();
  const files=blobs.map(function(blob,index){
    const bytes=blob.getBytes(),encoded=Utilities.base64Encode(bytes),chunks=[];
    for(let pos=0;pos<encoded.length;pos+=48000)chunks.push(encoded.slice(pos,pos+48000));
    chunks.forEach(function(part,c){cache.put(id+':'+index+':'+c,part,600);labAssert_(cache.get(id+':'+index+':'+c)===part,'RESULT_UNAVAILABLE');});
    return {index:index,name:blob.getName(),mime:blob.getContentType(),bytes:bytes.length,chunkCount:chunks.length,
      sha256:Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,bytes).map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('')};
  });
  const manifest={id:id,files:files,fetchedAt:model.fetchedAt,expiresAt:Date.now()+600000,columns:23,rows:2};
  cache.put(id,JSON.stringify(manifest),600);
  labAssert_(!!cache.get(id),'RESULT_UNAVAILABLE');
  console.log(JSON.stringify({test:'T4-07_EXPORT_RENDER',status:'RENDERED_NOT_YET_VISUALLY_VERIFIED',columns:23,rows:2,
    files:files,durationMs:Date.now()-start,
    limits:'Synthetic fixed model; no application export/RBAC/audit integration; font and every PDF page require inspection.'}));
  return manifest;
}
function labExportChunk(id,fileIndex,chunkIndex) {
  requireLabTarget_();
  labAssert_(typeof id==='string' && /^LAB-EXPORT-[A-Za-z0-9-]{36}$/.test(id),'INVALID_RESULT');
  const cache=CacheService.getScriptCache(),raw=cache.get(id);
  labAssert_(!!raw,'RESULT_UNAVAILABLE');
  const manifest=JSON.parse(raw);
  labAssert_(Date.now()<manifest.expiresAt,'RESULT_EXPIRED');
  labAssert_(Number.isInteger(fileIndex)&&fileIndex>=0&&fileIndex<manifest.files.length,'INVALID_FILE');
  const file=manifest.files[fileIndex];
  labAssert_(Number.isInteger(chunkIndex)&&chunkIndex>=0&&chunkIndex<file.chunkCount,'INVALID_CHUNK');
  const part=cache.get(id+':'+fileIndex+':'+chunkIndex);
  labAssert_(part!==null,'RESULT_UNAVAILABLE');
  return part;
}

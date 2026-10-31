/**
 * Tahap 4: pemeriksaan awal privat melalui editor Apps Script.
 * Bukan backend aplikasi dan tidak menerbitkan sesi/akun atau endpoint web.
 * Konfigurasi nonrahasia ini hanya menunjuk resource uji yang dibuat 27-10-2026.
 */
const LAB_TARGET = Object.freeze({
  environment: 'APN_V28_UJI_T4',
  owner: 'fikrinurhaekal@gmail.com',
  spreadsheetId: '1yy5tDKWoaZykw2L09t3yMUnhrCygcMEo37FDzxJ25-4',
  scriptId: '1XbdePwepbQtwThyzAxFOJGQJgr8airG_js6lCO6SzJo4C3wZePOTGxUe'
});

/** Tolak eksekusi dari akun/project lain sebelum membaca data. */
function requireLabTarget_() {
  if (ScriptApp.getScriptId() !== LAB_TARGET.scriptId ||
      Session.getEffectiveUser().getEmail() !== LAB_TARGET.owner ||
      Session.getActiveUser().getEmail() !== LAB_TARGET.owner) {
    throw new Error('LAB_TARGET_MISMATCH');
  }
  // Konteks web app tidak menyediakan container aktif. Buka hanya target LAB
  // sesudah identitas project, pelaksana dan pengunjung lolos pemeriksaan.
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(LAB_TARGET.spreadsheetId);
  if (!spreadsheet || spreadsheet.getId() !== LAB_TARGET.spreadsheetId) {
    throw new Error('LAB_DATABASE_MISMATCH');
  }
  return spreadsheet;
}

/** Parse angka Indonesia; kosong/titik/negatif/eksponen ditolak. */
function labDecimalCents_(text) {
  if (typeof text !== 'string' || !/^[0-9]+(?:,[0-9]{1,2})?$/.test(text)) {
    throw new Error('INVALID_DECIMAL');
  }
  const parts = text.split(',');
  const cents = BigInt(parts[0]) * BigInt(100) + BigInt((parts[1] || '').padEnd(2, '0'));
  if (cents > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('UNSAFE_DECIMAL');
  const value = Number(cents) / 100;
  if (!Number.isFinite(value) || Math.round(value * 100) !== Number(cents)) {
    throw new Error('UNSAFE_DECIMAL');
  }
  return cents;
}

/** Perkalian presisi integer internal, half-up 2 desimal; keluar sebagai Number. */
function labEstimate_(meter, factor) {
  const cents = (labDecimalCents_(meter) * labDecimalCents_(factor) + BigInt(50)) / BigInt(100);
  if (cents > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('UNSAFE_RESULT');
  const value = Number(cents) / 100;
  if (!Number.isFinite(value) || Math.round(value * 100) !== Number(cents)) {
    throw new Error('UNSAFE_RESULT');
  }
  return value;
}

/**
 * Pemeriksaan baca-saja: tidak mengubah sheet, properti, akun atau konfigurasi.
 * Log hanya hasil boolean, pengaturan teknis dan hitungan; tanpa kredensial.
 * Keberhasilan ini belum membuktikan penyimpanan batch atau keamanan aplikasi.
 */
function runLabPreflight() {
  const start = Date.now();
  const spreadsheet = requireLabTarget_();
  const cases = [['5,00', '2,00', 10], ['0,00', '2,00', 0], ['1,01', '0,50', 0.51]];
  cases.forEach(function (test) {
    if (labEstimate_(test[0], test[1]) !== test[2]) throw new Error('NUMERIC_ASSERTION_FAILED');
  });
  ['', '5.00', '-1', '1e3', 'NaN', '1,234'].forEach(function (text) {
    let rejected = false;
    try { labDecimalCents_(text); } catch (error) { rejected = true; }
    if (!rejected) throw new Error('INVALID_INPUT_ACCEPTED');
  });
  console.log(JSON.stringify({
    test: 'T4-PREFLIGHT', environment: LAB_TARGET.environment, accountAndTargetVerified: true,
    numericCasesPassed: cases.length, invalidCasesRejected: 6,
    spreadsheetLocale: spreadsheet.getSpreadsheetLocale(),
    spreadsheetTimeZone: spreadsheet.getSpreadsheetTimeZone(),
    scriptTimeZone: Session.getScriptTimeZone(),
    sheets: spreadsheet.getSheets().map(function (sheet) { return sheet.getName(); }),
    durationMs: Date.now() - start,
    mutationPerformed: false
  }));
}

/** Manifest LAB saja. Referensi DT-1 §2; akun dan laporan nyata tidak dibuat. */
function labSchema_() {
  const m = 'VERSION|CREATED_AT|CREATED_BY|UPDATED_AT|UPDATED_BY';
  const defs = [
    ['DATA_MONITORING_ALAT_BERAT','RECORD ID|NO|TANGGAL|NAMA KEBUN|RINCIAN|JENIS ALAT|TYPE UNIT|TAHUN PEROLEHAN|NO. MESIN|NO. RANGKA|KONDISI|NILAI METER (KM/HM/JAM)|LITER|FAKTOR KONSUMSI BBM|SATUAN|OPERASI/TIDAK OPERASI|OPERATOR INTI|PEMBANTU OPERATOR|SIO/SIM|URAIAN PEKERJAAN|KETERANGAN RUSAK|URAIAN KEGIATAN UNIT|KODE KEBUN|KODE REGIONAL|KODE CRO|STATUS PENGINPUT ALAT BERAT|AKTOR INPUT|TIMESTAMP INPUT|TIMESTAMP UPDATE'],
    ['RELASI_LAPORAN_ASET','RECORD_ID|ID_MASTER_ALAT'],
    ['META_LAPORAN','RECORD_ID|VERSION'],
    ['HASIL_KIRIMAN','REQUEST_ID|ACTION|ACTOR_ACCESS_ID|SCOPE_KEY|TARGET_ID|BASE_VERSION|PAYLOAD_HASH|OUTCOME|RESULT_VERSION|RESULT_JSON|EVENT_ID|TX_ID|RESOLVED_AT_MS'],
    ['MASTER_CRO','KODE_CRO|NOMOR_CRO|'+m],
    ['MASTER_REGIONAL','KODE_REGIONAL|NAMA_REGIONAL|KODE_CRO|STATUS_WILAYAH|AUTH_EPOCH|'+m],
    ['MASTER_KEBUN','KODE_KEBUN|NAMA_KEBUN|KODE_REGIONAL|STATUS_WILAYAH|AUTH_EPOCH|'+m],
    ['MASTER_RINCIAN_ALAT','NAMA_RINCIAN|JENIS_ALAT|WARNA_HEX|URUTAN_DALAM_JENIS|'+m],
    ['MASTER_DROPDOWN','GRUP|NILAI|URUTAN'],
    ['MASTER_ALAT_KEBUN','ID_MASTER_ALAT|KODE_KEBUN|RINCIAN|TYPE_UNIT|TYPE_KEY|BERLAKU_MULAI|TANGGAL_PENGHAPUSAN|'+m],
    ['ACCESS_KEBUN','ACCESS_ID|KODE_KEBUN|STATUS_AKSES|PASSWORD_HASH|PASSWORD_SALT|KDF_ALGORITHM|KDF_PARAMS_JSON|CREDENTIAL_REV|AUTH_EPOCH|'+m],
    ['ACCESS_GLOBAL','ACCESS_ID|ROLE|STATUS_AKSES|PASSWORD_HASH|PASSWORD_SALT|KDF_ALGORITHM|KDF_PARAMS_JSON|CREDENTIAL_REV|AUTH_EPOCH|'+m],
    ['SESSIONS','SESSION_ID|ACCESS_ID|MODE|CREDENTIAL_REV_AT_ISSUE|ACCESS_EPOCH_AT_ISSUE|REGIONAL_EPOCH_AT_ISSUE|KEBUN_EPOCH_AT_ISSUE|ISSUED_AT_MS|LAST_ACTIVITY_AT_MS|ABSOLUTE_EXPIRES_AT_MS|IDLE_LIMIT_MS|REVOKED_AT_MS|TOKEN_DIGEST|LOGOUT_CAP_DIGEST|LOGOUT_EVENT_ID'],
    ['LOGIN_LIMIT','ACCESS_ID|FAILURE_COUNT|BLOCKED_UNTIL_MS|VERSION|UPDATED_AT_MS'],
    ['BUKTI_AKSES_PRIVAT','REQUEST_ID|ACTOR_ACCESS_ID|TARGET_ACCESS_ID|SECRET_REQUEST_MAC|CREATED_AT_MS'],
    ['ACTIVITY_LOG','EVENT_ID|EVENT_AT_MS|TANGGAL|JAM|ACTOR_ACCESS_ID|ACTOR_LABEL|ROLE|ACTOR_VERIFIED|TARGET_KEBUN|ACTIVITY|MODULE|TARGET_ID|REQUEST_ID|OUTCOME|DETAIL_JSON'],
    ['VERSI_SUMBER','DOMAIN|REVISION|UPDATED_AT_MS'],
    ['META_SISTEM','KEY|VALUE_JSON']
  ];
  return defs.map(function (d, i) { return {name:d[0], id:100+i, headers:d[1].split('|')}; });
}

function labHash_(text) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0'+((b+256)%256).toString(16)).slice(-2); }).join('');
}
function labAssert_(condition, code) { if (!condition) throw new Error(code); }
function labCell_(v) {
  if (v === null || v === undefined) return {};
  return {userEnteredValue:typeof v === 'number' ? {numberValue:v} :
    typeof v === 'boolean' ? {boolValue:v} : {stringValue:String(v)}};
}
function labWrite_(id, row, rows) {
  return {updateCells:{start:{sheetId:id,rowIndex:row,columnIndex:0},
    rows:rows.map(function (r) { return {values:r.map(labCell_)}; }),fields:'userEnteredValue'}};
}
function labAppend_(id, rows) {
  return {appendCells:{sheetId:id,rows:rows.map(function (r) { return {values:r.map(labCell_)}; }),fields:'userEnteredValue'}};
}
function labRows_(name) {
  return labReadTables_([name])[name];
}
/** Satu batchGet untuk beberapa tabel; tidak meng-cache sumber transaksi. */
function labReadTables_(names, headersOnly) {
  const result=Sheets.Spreadsheets.Values.batchGet(LAB_TARGET.spreadsheetId,{
    ranges:names.map(function(n){return "'"+n+"'!"+(headersOnly?'A1:AC1':'A:AC');}),
    valueRenderOption:'UNFORMATTED_VALUE',dateTimeRenderOption:'SERIAL_NUMBER'});
  labAssert_(result.valueRanges && result.valueRanges.length===names.length,'INCOMPLETE_READ');
  const tables={};
  names.forEach(function(n,i){tables[n]=result.valueRanges[i].values||[];});
  return tables;
}
function labWitness_() {
  const rows = labRows_('META_SISTEM');
  const row = rows.find(function (r) { return r[0] === 'LAST_COMMIT_TX_ID'; });
  return row ? JSON.parse(row[1]) : null;
}

/** Semua pemanggil berada dalam ScriptLock. Absence bukan bukti gagal. */
function labResolveFence_() {
  const p = PropertiesService.getScriptProperties();
  const raw = p.getProperty('WRITE_FENCE_JSON');
  if (!raw) return;
  const fence = JSON.parse(raw);
  if (labWitness_() !== fence.txId) throw new Error('COMMIT_UNKNOWN');
  p.deleteProperty('WRITE_FENCE_JSON');
}
function labDispatch_(requests, txId, loseResponse, invalidProbe) {
  const p = PropertiesService.getScriptProperties();
  labAssert_(!p.getProperty('WRITE_FENCE_JSON'),'COMMIT_UNKNOWN');
  const raw = JSON.stringify({txId:txId,phase:'DISPATCH_POSSIBLE',at:Date.now()});
  p.setProperty('WRITE_FENCE_JSON',raw);
  labAssert_(p.getProperty('WRITE_FENCE_JSON') === raw,'FENCE_NOT_PERSISTED');
  try {
    Sheets.Spreadsheets.batchUpdate({requests:requests},LAB_TARGET.spreadsheetId);
  } catch (error) {
    // Fixture LAB saja: pertahankan alasan provider agar inspeksi tidak kehilangan
    // bukti. Tidak mencatat request/payload atau data autentikasi.
    console.log(JSON.stringify({test:'T4-DISPATCH-ERROR',name:String(error.name),
      message:String(error.message).slice(0,1000),fenceRetained:true}));
    // Hanya respons validasi spesifik dari probe invalid yang pasti tidak diterapkan.
    if (invalidProbe && /Invalid requests\[[0-9]+\]\.updateCells: (?:No grid with id: -999|No sheet with id: -999)/i.test(String(error.message))) {
      p.deleteProperty('WRITE_FENCE_JSON');
      throw new Error('DEFINITE_REJECT');
    }
    throw new Error('COMMIT_UNKNOWN');
  }
  if (loseResponse) throw new Error('SIMULATED_RESPONSE_LOST');
  labAssert_(labWitness_() === txId,'COMMIT_UNKNOWN');
  p.deleteProperty('WRITE_FENCE_JSON');
}

/** Struktur percobaan idempoten, bukan bootstrap Admin atau aplikasi READY. */
function runLabSetup() {
  const ss = requireLabTarget_();
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const p = PropertiesService.getScriptProperties();
    const schema = labSchema_();
    const hash = labHash_(JSON.stringify(schema));
    if (ss.getSheetByName('META_SISTEM')) {
      labResolveFence_();
      labVerifySchema_();
      console.log(JSON.stringify({test:'T4-SETUP',status:'EXISTING_VERIFIED',sheets:18,applicationReady:false}));
      return;
    }
    labAssert_(!p.getProperty('WRITE_FENCE_JSON'),'COMMIT_UNKNOWN');
    labAssert_(ss.getSheets().length === 1 && ss.getSheets()[0].getLastRow() === 0,'LAB_NOT_EMPTY');
    p.setProperties({DB_ID:LAB_TARGET.spreadsheetId,ENVIRONMENT:'TEST',SCHEMA_VERSION_EXPECTED:'DT1-LAB',APP_VERSION:'2.8-T4'});
    const tx = Utilities.getUuid();
    const requests = [{updateSpreadsheetProperties:{properties:{locale:'in_ID',timeZone:'Asia/Jakarta'},fields:'locale,timeZone'}}];
    schema.forEach(function (s) {
      requests.push({addSheet:{properties:{sheetId:s.id,title:s.name,gridProperties:{rowCount:1000,columnCount:Math.max(29,s.headers.length),frozenRowCount:1}}}});
      requests.push(labWrite_(s.id,0,[s.headers]));
    });
    requests.push(labWrite_(117,1,[['SCHEMA_VERSION',JSON.stringify('DT1-LAB')],['SETUP_STATE',JSON.stringify('PREPARING')],
      ['SETUP_RUN_ID',JSON.stringify(LAB_TARGET.environment)],['SEED_MANIFEST_HASH',JSON.stringify(hash)],['LAST_COMMIT_TX_ID',JSON.stringify(tx)]]));
    requests.push(labWrite_(116,1,['LAPORAN','ASET','WILAYAH','RINCIAN','REFERENSI','LOG'].map(function (d) { return [d,0,Date.now()]; })));
    requests.push(labWrite_(109,1,[['DUMMY-A1','DUMMY-K1','GENSET','GNS-DUMMY-001','GNS-DUMMY-001',46023,null,1,46023,'LAB',46023,'LAB']]));
    // Hapus hanya tab kosong bawaan pada batch setup; tidak menghapus data pengguna.
    requests.push({deleteSheet:{sheetId:ss.getSheets()[0].getSheetId()}});
    labDispatch_(requests,tx,false,false);
    labVerifySchema_();
    console.log(JSON.stringify({test:'T4-SETUP',status:'PASS',sheets:18,reportColumns:29,relationColumns:2,applicationReady:false}));
  } finally { lock.releaseLock(); }
}
function labVerifySchema_() {
  requireLabTarget_();
  const p = PropertiesService.getScriptProperties();
  labAssert_(p.getProperty('DB_ID') === LAB_TARGET.spreadsheetId && p.getProperty('ENVIRONMENT') === 'TEST','LAB_CONFIG_MISMATCH');
  const metadata = Sheets.Spreadsheets.get(LAB_TARGET.spreadsheetId,{fields:'sheets.properties'}).sheets;
  const headers=labReadTables_(labSchema_().map(function(s){return s.name;}),true);
  labSchema_().forEach(function (s) {
    const actual = metadata.find(function (x) { return x.properties.sheetId === s.id; });
    labAssert_(actual && actual.properties.title === s.name,'SCHEMA_MISMATCH');
    labAssert_(JSON.stringify(headers[s.name][0]) === JSON.stringify(s.headers),'HEADER_MISMATCH');
  });
}

/** Harness transaksi DUMMY, tidak menerima payload dari web atau role aplikasi. */
function labReport_(id, meter, createdAt) {
  const now = Date.now()/86400000+25569+7/24;
  return [id,null,46320,'Kebun DUMMY','GENSET','MESIN','GNS-DUMMY-001',null,'00123',null,'Baik',
    Number(labDecimalCents_(meter))/100,labEstimate_(meter,'2,00'),2,'JAM','OPERASI',null,null,null,
    '=TEKS DUMMY BUKAN FORMULA',null,'Kegiatan DUMMY','DUMMY-K1','DUMMY-R1','DUMMY-C1','Selesai','LAB DUMMY',createdAt||now,now];
}
/** Canonical tuple tetap untuk fixture terkontrol; bukan serializer API produksi. */
function labMutate_(requestId, action, target, version, meter, loseResponse, invalidProbe) {
  requireLabTarget_();
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    labResolveFence_();
    const p = PropertiesService.getScriptProperties();
    labAssert_(p.getProperty('DB_ID')===LAB_TARGET.spreadsheetId && p.getProperty('ENVIRONMENT')==='TEST','LAB_CONFIG_MISMATCH');
    const hash = labHash_(JSON.stringify([1,'LAB_DUMMY','DUMMY-K1',action,target,version,meter]));
    const tables=labReadTables_(['HASIL_KIRIMAN','DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN','VERSI_SUMBER']);
    const receipts = tables.HASIL_KIRIMAN;
    const prior = receipts.slice(1).find(function(r){return r[0]===requestId;});
    if (prior) { labAssert_(prior[6]===hash,'REQUEST_REUSE_MISMATCH'); return JSON.parse(prior[9]); }
    const reports = tables.DATA_MONITORING_ALAT_BERAT;
    const relations = tables.RELASI_LAPORAN_ASET;
    const metas = tables.META_LAPORAN;
    const idx = reports.findIndex(function(r){return r[0]===target;});
    let next = 1;
    if (action!=='CREATE') {
      labAssert_(idx>0,'NOT_FOUND');
      const meta=metas.find(function(r){return r[0]===target;});
      labAssert_(meta && meta[1]===version,'VERSION_CONFLICT'); next=version+1;
    } else labAssert_(idx<0,'RECORD_EXISTS');
    const tx=Utilities.getUuid(), event=Utilities.getUuid(), now=Date.now();
    const result={recordId:target,version:next,action:action,outcome:'COMMITTED'};
    const req=[];
    if (action==='CREATE') {
      req.push(labAppend_(100,[labReport_(target,meter)]),labAppend_(101,[[target,'DUMMY-A1']]),labAppend_(102,[[target,next]]));
    } else if (action==='UPDATE') {
      req.push(labWrite_(100,idx,[labReport_(target,meter,reports[idx][27])]),
        labWrite_(102,metas.findIndex(function(r){return r[0]===target;}),[[target,next]]));
    } else if (action==='DELETE') {
      [[100,reports],[101,relations],[102,metas]].forEach(function(pair){
        const row=pair[1].findIndex(function(r){return r[0]===target;}); labAssert_(row>0,'RELATION_MISSING');
        req.push({deleteDimension:{range:{sheetId:pair[0],dimension:'ROWS',startIndex:row,endIndex:row+1}}});
      });
    } else throw new Error('INVALID_ACTION');
    req.push(labAppend_(103,[[requestId,action,'LAB_DUMMY','["DUMMY-K1"]',target,version,hash,'COMMITTED',next,JSON.stringify(result),event,tx,now]]));
    req.push(labAppend_(115,[[event,now,Math.floor(now/86400000+25569+7/24),Utilities.formatDate(new Date(now),'Asia/Jakarta','HH:mm:ss'),
      null,'Pengelola teknis — DUMMY',null,true,'DUMMY-K1',action,'LAB',target,requestId,'Berhasil',JSON.stringify({baseVersion:version,resultVersion:next})]]));
    const sources=tables.VERSI_SUMBER;
    ['LAPORAN','LOG'].forEach(function(domain){const i=sources.findIndex(function(r){return r[0]===domain;});req.push(labWrite_(116,i,[[domain,sources[i][1]+1,now]]));});
    req.push(labWrite_(117,5,[['LAST_COMMIT_TX_ID',JSON.stringify(tx)]]));
    if(invalidProbe) req.push(labWrite_(-999,0,[['INVALID DUMMY']]));
    labDispatch_(req,tx,loseResponse,invalidProbe);
    return result;
  } finally {lock.releaseLock();}
}
function labExpectError_(fn, code) { let message='';try{fn();}catch(e){message=e.message;}labAssert_(message===code,'EXPECTED_'+code+'_GOT_'+message); }
function labCounts_() {
  const names=['DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN','HASIL_KIRIMAN','ACTIVITY_LOG'];
  const tables=labReadTables_(names);
  return names.map(function(n){labAssert_(tables[n].length>0,'MISSING_HEADER');return tables[n].length-1;});
}

/** Jalankan berulang memakai request/record baru; tidak membersihkan receipt/audit. */
function runLabTransactions() {
  requireLabTarget_(); labVerifySchema_();
  const start=Date.now(), prefix='DUMMY-'+Utilities.getUuid(), id=prefix+'-R', req=prefix+'-C';
  const results=[];
  function pass(name) {results.push(name);console.log(JSON.stringify({test:name,status:'PASS'}));}
  const before=labCounts_();
  labMutate_(req,'CREATE',id,null,'5,00',false,false);
  labAssert_(JSON.stringify(labCounts_())===JSON.stringify(before.map(function(n){return n+1;})),'CREATE_COUNTS');
  const row=labRows_('DATA_MONITORING_ALAT_BERAT').find(function(r){return r[0]===id;});
  labAssert_(row.length===29 && row[11]===5 && row[12]===10 && row[8]==='00123' && row[19]==='=TEKS DUMMY BUKAN FORMULA','CELL_TYPES');
  pass('T4-02_NUMERIC_AND_LITERAL_CELLS');
  const snapshot=JSON.stringify(labCounts_());
  labMutate_(req,'CREATE',id,null,'5,00',false,false);
  labAssert_(JSON.stringify(labCounts_())===snapshot,'RETRY_DUPLICATED');
  labExpectError_(function(){labMutate_(req,'CREATE',id,null,'6,00',false,false);},'REQUEST_REUSE_MISMATCH');
  pass('T4-04_RETRY_BOUND_TO_CONTENT');
  labMutate_(prefix+'-U','UPDATE',id,1,'0,00',false,false);
  labExpectError_(function(){labMutate_(prefix+'-STALE','UPDATE',id,1,'1,00',false,false);},'VERSION_CONFLICT');
  const edited=labRows_('DATA_MONITORING_ALAT_BERAT').find(function(r){return r[0]===id;});
  labAssert_(edited[12]===0 && edited[27]===row[27],'UPDATE_ID_TIME_OR_ZERO');pass('T4-04_VERSION_AND_ZERO');
  const invalidBefore=JSON.stringify(labCounts_());
  labExpectError_(function(){labMutate_(prefix+'-BAD','CREATE',prefix+'-BAD-R',null,'5,00',false,true);},'DEFINITE_REJECT');
  labAssert_(JSON.stringify(labCounts_())===invalidBefore,'PARTIAL_BATCH');pass('T4-03_INVALID_BATCH_ATOMIC');
  labExpectError_(function(){labMutate_(prefix+'-LOST','UPDATE',id,2,'1,01',true,false);},'SIMULATED_RESPONSE_LOST');
  labAssert_(!!PropertiesService.getScriptProperties().getProperty('WRITE_FENCE_JSON'),'MISSING_FENCE');
  const afterLost=JSON.stringify(labCounts_());
  labMutate_(prefix+'-LOST','UPDATE',id,2,'1,01',false,false);
  labAssert_(JSON.stringify(labCounts_())===afterLost && !PropertiesService.getScriptProperties().getProperty('WRITE_FENCE_JSON'),'LOST_REPLAY');pass('T4-05_INJECTED_RESPONSE_LOSS_RECOVERED');
  labMutate_(prefix+'-D','DELETE',id,3,null,false,false);
  const deleted=JSON.stringify(labCounts_());
  labMutate_(req,'CREATE',id,null,'5,00',false,false);
  labMutate_(prefix+'-D','DELETE',id,3,null,false,false);
  labAssert_(JSON.stringify(labCounts_())===deleted,'RESURRECTION');pass('T4-04_NO_RESURRECTION');
  // Tetapkan satu record contoh untuk inspeksi: aksi baru identik memang diperbolehkan.
  labMutate_(prefix+'-KEEP','CREATE',prefix+'-KEEP-R',null,'5,00',false,false);
  console.log(JSON.stringify({suite:'T4-TRANSACTIONS',passed:results,durationMs:Date.now()-start,
    limits:'Sequential harness; response loss injected after confirmed provider commit; not real network timeout, concurrency or RBAC proof.'}));
}

/** Pembaca halaman fixture LAB. Snapshot sumber dipasok oleh server pemanggil,
 * bukan oleh browser. Semua bagian diikat ke konteks/versi/hash yang sama.
 */
function labFixturePage_(cache,key,index,context,readRevision,now) {
  const raw=cache.get(key);labAssert_(!!raw,'RESULT_UNAVAILABLE');
  const manifest=JSON.parse(raw);
  labAssert_(manifest.context===context,'RESULT_CONTEXT_MISMATCH');
  labAssert_(now<manifest.expires,'RESULT_EXPIRED');
  labAssert_(manifest.revision===readRevision(),'RESULT_STALE');
  labAssert_(Number.isInteger(index)&&index>=0&&index<manifest.parts.length,'INVALID_PAGE');
  const chunk=cache.get(key+':'+index);labAssert_(chunk!==null,'RESULT_UNAVAILABLE');
  labAssert_(labHash_(chunk)===manifest.parts[index],'RESULT_CORRUPT');
  const rows=JSON.parse(chunk);
  labAssert_(manifest.revision===readRevision(),'RESULT_STALE');
  return rows;
}
/** Probe Google CacheService nyata, tiga baris sintetis/dua halaman.
 * Perubahan revisi/konteks/expiry diinjeksi; tidak mengubah versi sumber DB.
 */
function runLabResultCache() {
  requireLabTarget_();
  const cache=CacheService.getScriptCache(),key='LAB-'+Utilities.getUuid();
  const revision=labHash_(JSON.stringify(labRows_('VERSI_SUMBER'))),context='OWNER|DUMMY-K1|2026-10-24/25';
  const pages=[[['DUMMY-R1',0],['DUMMY-R2',5]],[['DUMMY-R3',10]]];
  const parts=pages.map(function(rows,i){const raw=JSON.stringify(rows);cache.put(key+':'+i,raw,600);return labHash_(raw);});
  const manifest={context:context,revision:revision,expires:Date.now()+600000,parts:parts};
  const writeManifest=function(){cache.put(key,JSON.stringify(manifest),600);};writeManifest();
  const readRevision=function(){return labHash_(JSON.stringify(labRows_('VERSI_SUMBER')));};
  const read=function(i,c,r){return labFixturePage_(cache,key,i,c||context,r||readRevision,Date.now());};
  const all=read(0).concat(read(1));
  labAssert_(all.length===3&&all.reduce(function(t,r){return t+r[1];},0)===15&&
    new Set(all.map(function(r){return r[0];})).size===3,'PAGINATION_CONTENT');
  labExpectError_(function(){read(2);},'INVALID_PAGE');
  labExpectError_(function(){read(0,'OTHER-SCOPE');},'RESULT_CONTEXT_MISMATCH');
  labExpectError_(function(){read(0,context,function(){return 'different-version';});},'RESULT_STALE');
  let calls=0;
  labExpectError_(function(){read(0,context,function(){return ++calls===1?revision:'changed-during-read';});},'RESULT_STALE');
  cache.put(key+':1','[]',600);labExpectError_(function(){read(1);},'RESULT_CORRUPT');
  cache.remove(key+':1');labExpectError_(function(){read(1);},'RESULT_UNAVAILABLE');
  manifest.expires=0;writeManifest();labExpectError_(function(){read(0);},'RESULT_EXPIRED');
  cache.remove(key);cache.remove(key+':0');labExpectError_(function(){read(0);},'RESULT_UNAVAILABLE');
  console.log(JSON.stringify({test:'T4-06_CACHE_PAGINATION',status:'PASS',pages:2,rows:3,literSum:15,
    checks:['context','page-bounds','source-version','revision-during-read','chunk-hash','missing-chunk','expiry','missing-manifest'],
    limits:'Real CacheService; fixed synthetic rows. Revision races/expiry/context changes injected; no application UI pagination/RBAC/export integration or volume proof.'}));
}

/** Diagnostik baca-saja. Tidak membuka fence atau mengirim batch tulis. */
function runLabDiagnostics() {
  const ss = requireLabTarget_();
  const raw = PropertiesService.getScriptProperties().getProperty('WRITE_FENCE_JSON');
  console.log(JSON.stringify({test:'T4-DIAGNOSTICS',fencePresent:!!raw,
    fencePhase:raw ? JSON.parse(raw).phase : null,
    sheets:ss.getSheets().map(function(s){return {name:s.getName(),id:s.getSheetId(),lastRow:s.getLastRow()};})}));
  try {
    const metadata=Sheets.Spreadsheets.get(LAB_TARGET.spreadsheetId,{fields:'properties.locale,sheets.properties'});
    console.log(JSON.stringify({test:'T4-API-READ',status:'PASS',metadata:metadata}));
  } catch(e) {
    // Hanya operasi metadata LAB, tanpa payload/kredensial pengguna.
    console.log(JSON.stringify({test:'T4-API-READ',status:'FAIL',name:String(e.name),message:String(e.message).slice(0,1000)}));
    throw new Error('LAB_API_READ_FAILED');
  }
}

/** Pemeriksaan teknis validasi, bukan retry setup. ID negatif selalu invalid;
 * atomisitas batch menjamin tidak ada perubahan. Fence tidak dihapus.
 */
function runLabValidationDiagnostic() {
  requireLabTarget_();
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try {
    ['id_ID','in_ID'].forEach(function(locale) {
      try {
        Sheets.Spreadsheets.batchUpdate({requests:[
          {updateSpreadsheetProperties:{properties:{locale:locale,timeZone:'Asia/Jakarta'},fields:'locale,timeZone'}},
          labWrite_(-999,0,[['INVALID DIAGNOSTIC']])
        ]},LAB_TARGET.spreadsheetId);
        throw new Error('INVALID_PROBE_UNEXPECTEDLY_ACCEPTED');
      } catch(e) {
        console.log(JSON.stringify({test:'T4-VALIDATION-DIAGNOSTIC',locale:locale,message:String(e.message).slice(0,1000),fenceUntouched:true}));
      }
    });
  } finally {lock.releaseLock();}
}

/** Inspeksi teknis satu insiden setup 28-10-2026 08:02 WIB, bukan force unlock.
 * Sumber batch asli memiliki request[0] locale id_ID. Probe 08:52 membuktikan
 * request itu ditolak deterministik. Batch atomik sehingga setup itu tidak dapat
 * commit. Batas waktu di bawah mengidentifikasi insiden, bukan TTL fence.
 * Tidak berlaku untuk fence laporan, timeout umum, atau insiden lain.
 */
function runLabResolveKnownSetupRejection() {
  const ss=requireLabTarget_();
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try {
    const p=PropertiesService.getScriptProperties();
    const raw=p.getProperty('WRITE_FENCE_JSON');
    if (!raw && p.getProperty('RECOVERY_SETUP_20261028')) {
      console.log(JSON.stringify({test:'T4-KNOWN-SETUP-REJECTION',status:'ALREADY_RESOLVED'}));return;
    }
    labAssert_(!!raw,'NO_INCIDENT_FENCE');
    const fence=JSON.parse(raw);
    labAssert_(fence.phase==='DISPATCH_POSSIBLE' &&
      fence.at>=Date.parse('2026-10-28T08:02:00+07:00') &&
      fence.at<Date.parse('2026-10-28T08:04:00+07:00'),'OTHER_INCIDENT_FENCE');
    labAssert_(p.getProperty('DB_ID')===LAB_TARGET.spreadsheetId && p.getProperty('ENVIRONMENT')==='TEST','LAB_CONFIG_MISMATCH');
    labAssert_(ss.getSheets().length===1 && ss.getSheets()[0].getSheetId()===0 && ss.getSheets()[0].getLastRow()===0,'INCIDENT_STATE_CHANGED');
    let rejection='';
    try {
      Sheets.Spreadsheets.batchUpdate({requests:[
        {updateSpreadsheetProperties:{properties:{locale:'id_ID',timeZone:'Asia/Jakarta'},fields:'locale,timeZone'}},
        labWrite_(-999,0,[['INVALID DIAGNOSTIC']])
      ]},LAB_TARGET.spreadsheetId);
    } catch(e) {rejection=String(e.message);}
    labAssert_(/Invalid requests\[0\]\.updateSpreadsheetProperties: Unsupported locale: id_ID/.test(rejection),'REJECTION_NOT_PROVEN');
    const evidence=JSON.stringify({incidentFence:JSON.parse(raw),outcome:'NOT_COMMITTED',
      basis:'Original setup request[0] id_ID deterministically invalid; atomic batch; reviewed source and provider diagnostic.',
      providerRejection:rejection,reviewedAt:Date.now()});
    p.setProperty('RECOVERY_SETUP_20261028',evidence);
    labAssert_(p.getProperty('RECOVERY_SETUP_20261028')===evidence && p.getProperty('WRITE_FENCE_JSON')===raw,'RECOVERY_EVIDENCE_MISMATCH');
    p.deleteProperty('WRITE_FENCE_JSON');
    console.log(JSON.stringify({test:'T4-KNOWN-SETUP-REJECTION',status:'RESOLVED_NOT_COMMITTED',evidencePersisted:true}));
  } finally {lock.releaseLock();}
}

/** PBKDF2-HMAC-SHA256 satu blok (dkLen=32), RFC 8018 §5.2.
 * Khusus test vector publik ASCII; belum implementasi kredensial aplikasi.
 */
function labPbkdf2Probe_(iterations, budgetMs, reportProgress) {
  const start=Date.now(),key=[112,97,115,115,119,111,114,100],salt=[115,97,108,116,0,0,0,1];
  let u=Utilities.computeHmacSha256Signature(salt,key),t=u.slice();
  for(let i=1;i<iterations;i++) {
    if(i%1024===0 && Date.now()-start>budgetMs) {
      const e=new Error('KDF_TIME_BUDGET');e.completed=i;e.durationMs=Date.now()-start;throw e;
    }
    u=Utilities.computeHmacSha256Signature(u,key);
    for(let j=0;j<32;j++)t[j]^=u[j];
    if(reportProgress && i%50000===0)console.log(JSON.stringify({test:'T4-08_KDF_PROGRESS',completed:i,durationMs:Date.now()-start}));
  }
  return {hex:t.map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join(''),durationMs:Date.now()-start};
}
function runLabKdfProbe() {
  requireLabTarget_();
  // Oracle dibuat dengan node:crypto pbkdf2Sync; seluruh input merupakan vector publik.
  const vectors=[[1,'120fb6cffcf8b32c43e7225256c4f837a86548c92ccc35480805987cb70be17b'],
    [2,'ae4d0c95af6b46d32d0adff928f06dd02a303f8ef3c251dfd6e2d85a95474c43'],
    [4096,'c5e478d59288c841aa530db6845c4c8d962893a001ce4e11a4963873aa98134a']];
  vectors.forEach(function(v){const r=labPbkdf2Probe_(v[0],30000,false);labAssert_(r.hex===v[1],'KDF_VECTOR_MISMATCH');
    console.log(JSON.stringify({test:'T4-08_KDF_VECTOR',iterations:v[0],status:'PASS',durationMs:r.durationMs}));});
  try {
    const r=labPbkdf2Probe_(600000,180000,true);
    labAssert_(r.hex==='669cfe52482116fda1aa2cbe409b2f56c8e4563752b7a28f6eaab614ee005178','KDF_VECTOR_MISMATCH');
    console.log(JSON.stringify({test:'T4-08_KDF_600000',status:'PASS',durationMs:r.durationMs,
      limits:'Single public ASCII vector; not login throughput, Unicode credential handling or production crypto review.'}));
  } catch(e) {
    if(e.message!=='KDF_TIME_BUDGET')throw e;
    console.log(JSON.stringify({test:'T4-08_KDF_600000',status:'TIME_BUDGET_EXCEEDED',completed:e.completed,durationMs:e.durationMs,
      action:'Do not lower iterations. Benchmark a faster standard implementation before authentication development.'}));
  }
  console.log(JSON.stringify({test:'T4-08_RANDOM_API_AVAILABILITY',webCryptoAvailable:typeof crypto!=='undefined'&&typeof crypto.getRandomValues==='function',
    limits:'Availability only; UUID is not proof of CSPRNG. No application secrets generated.'}));
}

/** LAB test vector publik saja; bukan generator rahasia aplikasi.
 * HMAC_DRBG SHA-256, no prediction resistance/additional input.
 * NIST HMAC_DRBG.pdf halaman 148–154 (nomor halaman fisik), profil 128 bit.
 * Tidak memakai random palsu atau membuat state/seed produksi.
 */
function labDrbgHmac_(key, data) {
  const signed=function(bytes){return bytes.map(function(b){return b>127?b-256:b;});};
  return Utilities.computeHmacSha256Signature(signed(data),signed(key)).map(function(b){return (b+256)%256;});
}
function labDrbgUpdate_(state, data) {
  state.k=labDrbgHmac_(state.k,state.v.concat([0],data));
  state.v=labDrbgHmac_(state.k,state.v);
  if(data.length) {
    state.k=labDrbgHmac_(state.k,state.v.concat([1],data));
    state.v=labDrbgHmac_(state.k,state.v);
  }
}
function labDrbgVectorState_() {
  const state={k:Array(32).fill(0),v:Array(32).fill(1)};
  const entropy=Array.from({length:55},function(_,i){return i;});
  const nonce=Array.from({length:8},function(_,i){return i+32;});
  labDrbgUpdate_(state,entropy.concat(nonce));
  return state;
}
function labDrbgGenerateVector_(state, count) {
  labAssert_(Number.isInteger(count)&&count>0&&count<=64,'LAB_VECTOR_SIZE');
  let bytes=[];
  while(bytes.length<count){state.v=labDrbgHmac_(state.k,state.v);bytes=bytes.concat(state.v);}
  labDrbgUpdate_(state,[]);
  return bytes.slice(0,count);
}
function labBytesHex_(bytes){return bytes.map(function(b){return ('0'+b.toString(16)).slice(-2);}).join('');}
function runLabRandomProbe() {
  requireLabTarget_();
  const start=Date.now(),state=labDrbgVectorState_();
  labAssert_(labBytesHex_(state.k)==='3dda543e7eef14f936237be65d094b4ddc969c0b2b5eafb5d805e86cfa64d741','DRBG_INSTANTIATE_KEY');
  labAssert_(labBytesHex_(state.v)==='2d02c2f822517d54b817279a59491c41a1989b3e382debe80d2c7f660f4476c4','DRBG_INSTANTIATE_VALUE');
  const expected=[
    'd67b8c1734f46fa3f763cf57c6f9f4f2dc1089bd8bc1f6f023950bfc5617635208c8501238ad7a4400defee46c640b61af77c2d1a3bfaa90ede5d207406e5403',
    '8fdaec20f8b421407059e3588920da7eda9dce3cf8274dfa1c59c108c1d0aa9b0fa38da5c792037c4d33cd070ca7cd0c5608dba8b885654639de2187b74cb263'
  ];
  expected.forEach(function(value){labAssert_(labBytesHex_(labDrbgGenerateVector_(state,64))===value,'DRBG_GENERATE_VECTOR');});
  state.k.fill(0);state.v.fill(0);
  console.log(JSON.stringify({test:'T4-08_DRBG_PUBLIC_VECTOR',status:'PASS',generateCalls:2,durationMs:Date.now()-start,
    limits:'Public NIST 128-bit profile; not entropy proof, certification, 256-bit seed validation, persistent state, reseed or application generator.'}));
}

/** Penyimpanan state publik fixture. Tidak menerima atau membuat seed rahasia.
 * Caller menahan ScriptLock. Fault injection sesudah setProperty berhasil
 * bukan bukti timeout provider nyata; tidak boleh disalin menjadi adapter produksi.
 */
function labDrbgFixtureCommit_(props,key,version,mode) {
  const raw=props.getProperty(key);labAssert_(!!raw,'LAB_RANDOM_STATE_MISSING');
  const stored=JSON.parse(raw);labAssert_(stored.version===version,'LAB_RANDOM_VERSION_CONFLICT');
  const bytes=labDrbgGenerateVector_(stored.state,64);stored.version++;
  if(mode==='FAIL_BEFORE_WRITE')throw new Error('LAB_RANDOM_FAIL_BEFORE');
  const next=JSON.stringify(stored);props.setProperty(key,next);
  if(mode==='LOSE_AFTER_WRITE')throw new Error('LAB_RANDOM_RESPONSE_LOST');
  labAssert_(props.getProperty(key)===next,'LAB_RANDOM_STATE_UNKNOWN');
  return bytes;
}
function runLabRandomStateProbe() {
  requireLabTarget_();
  const start=Date.now(),lock=LockService.getScriptLock();lock.waitLock(10000);
  const props=PropertiesService.getScriptProperties(),key='LAB_PUBLIC_DRBG_'+Utilities.getUuid();
  try {
    labAssert_(!props.getProperty(key),'LAB_RANDOM_FIXTURE_EXISTS');
    const initial=JSON.stringify({version:1,state:labDrbgVectorState_()});
    props.setProperty(key,initial);labAssert_(props.getProperty(key)===initial,'LAB_RANDOM_SETUP_UNKNOWN');
    labExpectError_(function(){labDrbgFixtureCommit_(props,key,1,'FAIL_BEFORE_WRITE');},'LAB_RANDOM_FAIL_BEFORE');
    labAssert_(props.getProperty(key)===initial,'LAB_RANDOM_FAILED_WRITE_CHANGED');
    labExpectError_(function(){labDrbgFixtureCommit_(props,key,1,'LOSE_AFTER_WRITE');},'LAB_RANDOM_RESPONSE_LOST');
    labAssert_(JSON.parse(props.getProperty(key)).version===2,'LAB_RANDOM_ADVANCE_MISSING');
    labExpectError_(function(){labDrbgFixtureCommit_(props,key,1);},'LAB_RANDOM_VERSION_CONFLICT');
    const next=labDrbgFixtureCommit_(props,key,2);
    labAssert_(labBytesHex_(next)==='8fdaec20f8b421407059e3588920da7eda9dce3cf8274dfa1c59c108c1d0aa9b0fa38da5c792037c4d33cd070ca7cd0c5608dba8b885654639de2187b74cb263','LAB_RANDOM_REPEATED_OUTPUT');
    next.fill(0);
    labAssert_(JSON.parse(props.getProperty(key)).version===3,'LAB_RANDOM_VERSION_MISSING');
    props.deleteProperty(key);
    labExpectError_(function(){labDrbgFixtureCommit_(props,key,3);},'LAB_RANDOM_STATE_MISSING');
    console.log(JSON.stringify({test:'T4-08_RANDOM_STATE_PUBLIC',status:'PASS',durationMs:Date.now()-start,
      checks:['persist-readback','failure-before-write','response-loss-after-confirmed-write','stale-version','advance-before-output','missing-state-no-fallback'],
      limits:'Public NIST fixture only, one execution with ScriptLock; injected loss after confirmed property write, not real timeout/concurrency/entropy/reseed proof. No application secrets created.'}));
  } finally {
    // Hanya properti fixture publik dengan key unik milik pemanggilan ini.
    props.deleteProperty(key);lock.releaseLock();
  }
}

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

/* Benchmark ONLY. Upstream maintenance stopped. Not selected for production.
# License

[The MIT License (MIT)](http://opensource.org/licenses/MIT)

Copyright (c) 2009-2013 Jeff Mott  
Copyright (c) 2013-2016 Evan Vosberg

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
"use strict";
;
(function (root, factory) {
    if (typeof exports === "object") {
        module.exports = exports = factory();
    }
    else if (typeof define === "function" && define.amd) {
        define([], factory);
    }
    else {
        root.CryptoJS = factory();
    }
}(this, function () {
    var CryptoJS = CryptoJS || (function (Math, undefined) {
        var crypto;
        if (typeof window !== 'undefined' && window.crypto) {
            crypto = window.crypto;
        }
        if (typeof self !== 'undefined' && self.crypto) {
            crypto = self.crypto;
        }
        if (typeof globalThis !== 'undefined' && globalThis.crypto) {
            crypto = globalThis.crypto;
        }
        if (!crypto && typeof window !== 'undefined' && window.msCrypto) {
            crypto = window.msCrypto;
        }
        if (!crypto && typeof global !== 'undefined' && global.crypto) {
            crypto = global.crypto;
        }
        if (!crypto && typeof require === 'function') {
            try {
                crypto = require('crypto');
            }
            catch (err) { }
        }
        var cryptoSecureRandomInt = function () {
            if (crypto) {
                if (typeof crypto.getRandomValues === 'function') {
                    try {
                        return crypto.getRandomValues(new Uint32Array(1))[0];
                    }
                    catch (err) { }
                }
                if (typeof crypto.randomBytes === 'function') {
                    try {
                        return crypto.randomBytes(4).readInt32LE();
                    }
                    catch (err) { }
                }
            }
            throw new Error('Native crypto module could not be used to get secure random number.');
        };
        var create = Object.create || (function () {
            function F() { }
            return function (obj) {
                var subtype;
                F.prototype = obj;
                subtype = new F();
                F.prototype = null;
                return subtype;
            };
        }());
        var C = {};
        var C_lib = C.lib = {};
        var Base = C_lib.Base = (function () {
            return {
                extend: function (overrides) {
                    var subtype = create(this);
                    if (overrides) {
                        subtype.mixIn(overrides);
                    }
                    if (!subtype.hasOwnProperty('init') || this.init === subtype.init) {
                        subtype.init = function () {
                            subtype.$super.init.apply(this, arguments);
                        };
                    }
                    subtype.init.prototype = subtype;
                    subtype.$super = this;
                    return subtype;
                },
                create: function () {
                    var instance = this.extend();
                    instance.init.apply(instance, arguments);
                    return instance;
                },
                init: function () {
                },
                mixIn: function (properties) {
                    for (var propertyName in properties) {
                        if (properties.hasOwnProperty(propertyName)) {
                            this[propertyName] = properties[propertyName];
                        }
                    }
                    if (properties.hasOwnProperty('toString')) {
                        this.toString = properties.toString;
                    }
                },
                clone: function () {
                    return this.init.prototype.extend(this);
                }
            };
        }());
        var WordArray = C_lib.WordArray = Base.extend({
            init: function (words, sigBytes) {
                words = this.words = words || [];
                if (sigBytes != undefined) {
                    this.sigBytes = sigBytes;
                }
                else {
                    this.sigBytes = words.length * 4;
                }
            },
            toString: function (encoder) {
                return (encoder || Hex).stringify(this);
            },
            concat: function (wordArray) {
                var thisWords = this.words;
                var thatWords = wordArray.words;
                var thisSigBytes = this.sigBytes;
                var thatSigBytes = wordArray.sigBytes;
                this.clamp();
                if (thisSigBytes % 4) {
                    for (var i = 0; i < thatSigBytes; i++) {
                        var thatByte = (thatWords[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
                        thisWords[(thisSigBytes + i) >>> 2] |= thatByte << (24 - ((thisSigBytes + i) % 4) * 8);
                    }
                }
                else {
                    for (var j = 0; j < thatSigBytes; j += 4) {
                        thisWords[(thisSigBytes + j) >>> 2] = thatWords[j >>> 2];
                    }
                }
                this.sigBytes += thatSigBytes;
                return this;
            },
            clamp: function () {
                var words = this.words;
                var sigBytes = this.sigBytes;
                words[sigBytes >>> 2] &= 0xffffffff << (32 - (sigBytes % 4) * 8);
                words.length = Math.ceil(sigBytes / 4);
            },
            clone: function () {
                var clone = Base.clone.call(this);
                clone.words = this.words.slice(0);
                return clone;
            },
            random: function (nBytes) {
                var words = [];
                for (var i = 0; i < nBytes; i += 4) {
                    words.push(cryptoSecureRandomInt());
                }
                return new WordArray.init(words, nBytes);
            }
        });
        var C_enc = C.enc = {};
        var Hex = C_enc.Hex = {
            stringify: function (wordArray) {
                var words = wordArray.words;
                var sigBytes = wordArray.sigBytes;
                var hexChars = [];
                for (var i = 0; i < sigBytes; i++) {
                    var bite = (words[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
                    hexChars.push((bite >>> 4).toString(16));
                    hexChars.push((bite & 0x0f).toString(16));
                }
                return hexChars.join('');
            },
            parse: function (hexStr) {
                var hexStrLength = hexStr.length;
                var words = [];
                for (var i = 0; i < hexStrLength; i += 2) {
                    words[i >>> 3] |= parseInt(hexStr.substr(i, 2), 16) << (24 - (i % 8) * 4);
                }
                return new WordArray.init(words, hexStrLength / 2);
            }
        };
        var Latin1 = C_enc.Latin1 = {
            stringify: function (wordArray) {
                var words = wordArray.words;
                var sigBytes = wordArray.sigBytes;
                var latin1Chars = [];
                for (var i = 0; i < sigBytes; i++) {
                    var bite = (words[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
                    latin1Chars.push(String.fromCharCode(bite));
                }
                return latin1Chars.join('');
            },
            parse: function (latin1Str) {
                var latin1StrLength = latin1Str.length;
                var words = [];
                for (var i = 0; i < latin1StrLength; i++) {
                    words[i >>> 2] |= (latin1Str.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
                }
                return new WordArray.init(words, latin1StrLength);
            }
        };
        var Utf8 = C_enc.Utf8 = {
            stringify: function (wordArray) {
                try {
                    return decodeURIComponent(escape(Latin1.stringify(wordArray)));
                }
                catch (e) {
                    throw new Error('Malformed UTF-8 data');
                }
            },
            parse: function (utf8Str) {
                return Latin1.parse(unescape(encodeURIComponent(utf8Str)));
            }
        };
        var BufferedBlockAlgorithm = C_lib.BufferedBlockAlgorithm = Base.extend({
            reset: function () {
                this._data = new WordArray.init();
                this._nDataBytes = 0;
            },
            _append: function (data) {
                if (typeof data == 'string') {
                    data = Utf8.parse(data);
                }
                this._data.concat(data);
                this._nDataBytes += data.sigBytes;
            },
            _process: function (doFlush) {
                var processedWords;
                var data = this._data;
                var dataWords = data.words;
                var dataSigBytes = data.sigBytes;
                var blockSize = this.blockSize;
                var blockSizeBytes = blockSize * 4;
                var nBlocksReady = dataSigBytes / blockSizeBytes;
                if (doFlush) {
                    nBlocksReady = Math.ceil(nBlocksReady);
                }
                else {
                    nBlocksReady = Math.max((nBlocksReady | 0) - this._minBufferSize, 0);
                }
                var nWordsReady = nBlocksReady * blockSize;
                var nBytesReady = Math.min(nWordsReady * 4, dataSigBytes);
                if (nWordsReady) {
                    for (var offset = 0; offset < nWordsReady; offset += blockSize) {
                        this._doProcessBlock(dataWords, offset);
                    }
                    processedWords = dataWords.splice(0, nWordsReady);
                    data.sigBytes -= nBytesReady;
                }
                return new WordArray.init(processedWords, nBytesReady);
            },
            clone: function () {
                var clone = Base.clone.call(this);
                clone._data = this._data.clone();
                return clone;
            },
            _minBufferSize: 0
        });
        var Hasher = C_lib.Hasher = BufferedBlockAlgorithm.extend({
            cfg: Base.extend(),
            init: function (cfg) {
                this.cfg = this.cfg.extend(cfg);
                this.reset();
            },
            reset: function () {
                BufferedBlockAlgorithm.reset.call(this);
                this._doReset();
            },
            update: function (messageUpdate) {
                this._append(messageUpdate);
                this._process();
                return this;
            },
            finalize: function (messageUpdate) {
                if (messageUpdate) {
                    this._append(messageUpdate);
                }
                var hash = this._doFinalize();
                return hash;
            },
            blockSize: 512 / 32,
            _createHelper: function (hasher) {
                return function (message, cfg) {
                    return new hasher.init(cfg).finalize(message);
                };
            },
            _createHmacHelper: function (hasher) {
                return function (message, key) {
                    return new C_algo.HMAC.init(hasher, key).finalize(message);
                };
            }
        });
        var C_algo = C.algo = {};
        return C;
    }(Math));
    return CryptoJS;
}));

"use strict";
;
(function (root, factory) {
    if (typeof exports === "object") {
        module.exports = exports = factory(require("./core"));
    }
    else if (typeof define === "function" && define.amd) {
        define(["./core"], factory);
    }
    else {
        factory(root.CryptoJS);
    }
}(this, function (CryptoJS) {
    (function (Math) {
        var C = CryptoJS;
        var C_lib = C.lib;
        var WordArray = C_lib.WordArray;
        var Hasher = C_lib.Hasher;
        var C_algo = C.algo;
        var H = [];
        var K = [];
        (function () {
            function isPrime(n) {
                var sqrtN = Math.sqrt(n);
                for (var factor = 2; factor <= sqrtN; factor++) {
                    if (!(n % factor)) {
                        return false;
                    }
                }
                return true;
            }
            function getFractionalBits(n) {
                return ((n - (n | 0)) * 0x100000000) | 0;
            }
            var n = 2;
            var nPrime = 0;
            while (nPrime < 64) {
                if (isPrime(n)) {
                    if (nPrime < 8) {
                        H[nPrime] = getFractionalBits(Math.pow(n, 1 / 2));
                    }
                    K[nPrime] = getFractionalBits(Math.pow(n, 1 / 3));
                    nPrime++;
                }
                n++;
            }
        }());
        var W = [];
        var SHA256 = C_algo.SHA256 = Hasher.extend({
            _doReset: function () {
                this._hash = new WordArray.init(H.slice(0));
            },
            _doProcessBlock: function (M, offset) {
                var H = this._hash.words;
                var a = H[0];
                var b = H[1];
                var c = H[2];
                var d = H[3];
                var e = H[4];
                var f = H[5];
                var g = H[6];
                var h = H[7];
                for (var i = 0; i < 64; i++) {
                    if (i < 16) {
                        W[i] = M[offset + i] | 0;
                    }
                    else {
                        var gamma0x = W[i - 15];
                        var gamma0 = ((gamma0x << 25) | (gamma0x >>> 7)) ^
                            ((gamma0x << 14) | (gamma0x >>> 18)) ^
                            (gamma0x >>> 3);
                        var gamma1x = W[i - 2];
                        var gamma1 = ((gamma1x << 15) | (gamma1x >>> 17)) ^
                            ((gamma1x << 13) | (gamma1x >>> 19)) ^
                            (gamma1x >>> 10);
                        W[i] = gamma0 + W[i - 7] + gamma1 + W[i - 16];
                    }
                    var ch = (e & f) ^ (~e & g);
                    var maj = (a & b) ^ (a & c) ^ (b & c);
                    var sigma0 = ((a << 30) | (a >>> 2)) ^ ((a << 19) | (a >>> 13)) ^ ((a << 10) | (a >>> 22));
                    var sigma1 = ((e << 26) | (e >>> 6)) ^ ((e << 21) | (e >>> 11)) ^ ((e << 7) | (e >>> 25));
                    var t1 = h + sigma1 + ch + K[i] + W[i];
                    var t2 = sigma0 + maj;
                    h = g;
                    g = f;
                    f = e;
                    e = (d + t1) | 0;
                    d = c;
                    c = b;
                    b = a;
                    a = (t1 + t2) | 0;
                }
                H[0] = (H[0] + a) | 0;
                H[1] = (H[1] + b) | 0;
                H[2] = (H[2] + c) | 0;
                H[3] = (H[3] + d) | 0;
                H[4] = (H[4] + e) | 0;
                H[5] = (H[5] + f) | 0;
                H[6] = (H[6] + g) | 0;
                H[7] = (H[7] + h) | 0;
            },
            _doFinalize: function () {
                var data = this._data;
                var dataWords = data.words;
                var nBitsTotal = this._nDataBytes * 8;
                var nBitsLeft = data.sigBytes * 8;
                dataWords[nBitsLeft >>> 5] |= 0x80 << (24 - nBitsLeft % 32);
                dataWords[(((nBitsLeft + 64) >>> 9) << 4) + 14] = Math.floor(nBitsTotal / 0x100000000);
                dataWords[(((nBitsLeft + 64) >>> 9) << 4) + 15] = nBitsTotal;
                data.sigBytes = dataWords.length * 4;
                this._process();
                return this._hash;
            },
            clone: function () {
                var clone = Hasher.clone.call(this);
                clone._hash = this._hash.clone();
                return clone;
            }
        });
        C.SHA256 = Hasher._createHelper(SHA256);
        C.HmacSHA256 = Hasher._createHmacHelper(SHA256);
    }(Math));
    return CryptoJS.SHA256;
}));

"use strict";
;
(function (root, factory) {
    if (typeof exports === "object") {
        module.exports = exports = factory(require("./core"));
    }
    else if (typeof define === "function" && define.amd) {
        define(["./core"], factory);
    }
    else {
        factory(root.CryptoJS);
    }
}(this, function (CryptoJS) {
    (function () {
        var C = CryptoJS;
        var C_lib = C.lib;
        var Base = C_lib.Base;
        var C_enc = C.enc;
        var Utf8 = C_enc.Utf8;
        var C_algo = C.algo;
        var HMAC = C_algo.HMAC = Base.extend({
            init: function (hasher, key) {
                hasher = this._hasher = new hasher.init();
                if (typeof key == 'string') {
                    key = Utf8.parse(key);
                }
                var hasherBlockSize = hasher.blockSize;
                var hasherBlockSizeBytes = hasherBlockSize * 4;
                if (key.sigBytes > hasherBlockSizeBytes) {
                    key = hasher.finalize(key);
                }
                key.clamp();
                var oKey = this._oKey = key.clone();
                var iKey = this._iKey = key.clone();
                var oKeyWords = oKey.words;
                var iKeyWords = iKey.words;
                for (var i = 0; i < hasherBlockSize; i++) {
                    oKeyWords[i] ^= 0x5c5c5c5c;
                    iKeyWords[i] ^= 0x36363636;
                }
                oKey.sigBytes = iKey.sigBytes = hasherBlockSizeBytes;
                this.reset();
            },
            reset: function () {
                var hasher = this._hasher;
                hasher.reset();
                hasher.update(this._iKey);
            },
            update: function (messageUpdate) {
                this._hasher.update(messageUpdate);
                return this;
            },
            finalize: function (messageUpdate) {
                var hasher = this._hasher;
                var innerHash = hasher.finalize(messageUpdate);
                hasher.reset();
                var hmac = hasher.finalize(this._oKey.clone().concat(innerHash));
                return hmac;
            }
        });
    }());
}));

"use strict";
;
(function (root, factory, undef) {
    if (typeof exports === "object") {
        module.exports = exports = factory(require("./core"), require("./sha256"), require("./hmac"));
    }
    else if (typeof define === "function" && define.amd) {
        define(["./core", "./sha256", "./hmac"], factory);
    }
    else {
        factory(root.CryptoJS);
    }
}(this, function (CryptoJS) {
    (function () {
        var C = CryptoJS;
        var C_lib = C.lib;
        var Base = C_lib.Base;
        var WordArray = C_lib.WordArray;
        var C_algo = C.algo;
        var SHA256 = C_algo.SHA256;
        var HMAC = C_algo.HMAC;
        var PBKDF2 = C_algo.PBKDF2 = Base.extend({
            cfg: Base.extend({
                keySize: 128 / 32,
                hasher: SHA256,
                iterations: 250000
            }),
            init: function (cfg) {
                this.cfg = this.cfg.extend(cfg);
            },
            compute: function (password, salt) {
                var cfg = this.cfg;
                var hmac = HMAC.create(cfg.hasher, password);
                var derivedKey = WordArray.create();
                var blockIndex = WordArray.create([0x00000001]);
                var derivedKeyWords = derivedKey.words;
                var blockIndexWords = blockIndex.words;
                var keySize = cfg.keySize;
                var iterations = cfg.iterations;
                while (derivedKeyWords.length < keySize) {
                    var block = hmac.update(salt).finalize(blockIndex);
                    hmac.reset();
                    var blockWords = block.words;
                    var blockWordsLength = blockWords.length;
                    var intermediate = block;
                    for (var i = 1; i < iterations; i++) {
                        intermediate = hmac.finalize(intermediate);
                        hmac.reset();
                        var intermediateWords = intermediate.words;
                        for (var j = 0; j < blockWordsLength; j++) {
                            blockWords[j] ^= intermediateWords[j];
                        }
                    }
                    derivedKey.concat(block);
                    blockIndexWords[0]++;
                }
                derivedKey.sigBytes = keySize * 4;
                return derivedKey;
            }
        });
        C.PBKDF2 = function (password, salt, cfg) {
            return PBKDF2.create(cfg).compute(password, salt);
        };
    }());
    return CryptoJS.PBKDF2;
}));

function runLabKdfReference() {
  requireLabTarget_();
  const expected=[[1,'120fb6cffcf8b32c43e7225256c4f837a86548c92ccc35480805987cb70be17b'],[2,'ae4d0c95af6b46d32d0adff928f06dd02a303f8ef3c251dfd6e2d85a95474c43'],[4096,'c5e478d59288c841aa530db6845c4c8d962893a001ce4e11a4963873aa98134a'],[600000,'669cfe52482116fda1aa2cbe409b2f56c8e4563752b7a28f6eaab614ee005178']];
  expected.forEach(function(v){const start=Date.now();
    const actual=CryptoJS.PBKDF2('password','salt',{keySize:8,hasher:CryptoJS.algo.SHA256,iterations:v[0]}).toString();
    labAssert_(actual===v[1],'KDF_REFERENCE_MISMATCH');
    console.log(JSON.stringify({test:'T4-08_KDF_REFERENCE',iterations:v[0],status:'PASS',durationMs:Date.now()-start,
      limits:'Pinned benchmark reference; not adopted as production dependency; no credentials/random generator tested.'}));
  });
}

/* LAB maintained KDF candidate: noble-hashes 2.4.0; pinned source manifest.
The MIT License (MIT)

Copyright (c) 2022 Paul Miller (https://paulmillr.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.*/
const LAB_NOBLE = (function(){
const mods=Object.create(null);
const require=function(name){if(!Object.hasOwn(mods,name))throw Error("UNBUNDLED_MODULE");return mods[name];};
(function(exports,require){
"use strict";
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
Object.defineProperty(exports, "__esModule", { value: true });
exports.oidNist = exports.validateObject = exports.swap32IfBE = exports.swap8IfBE = exports.isLE = void 0;
exports.isBytes = isBytes;
exports.anumber = anumber;
exports.abool = abool;
exports.abytes = abytes;
exports.copyBytes = copyBytes;
exports.ahash = ahash;
exports.aexists = aexists;
exports.aoutput = aoutput;
exports.u8 = u8;
exports.u32 = u32;
exports.clean = clean;
exports.createView = createView;
exports.rotr = rotr;
exports.rotl = rotl;
exports.byteSwap = byteSwap;
exports.byteSwap32 = byteSwap32;
exports.bytesToHex = bytesToHex;
exports.hexToBytes = hexToBytes;
exports.nextTick = nextTick;
exports.asyncLoop = asyncLoop;
exports.utf8ToBytes = utf8ToBytes;
exports.kdfInputToBytes = kdfInputToBytes;
exports.concatBytes = concatBytes;
exports.checkOpts = checkOpts;
exports.createHasher = createHasher;
exports.randomBytes = randomBytes;
function isBytes(a) {
    return (a instanceof Uint8Array ||
        (ArrayBuffer.isView(a) &&
            a.constructor.name === 'Uint8Array' &&
            'BYTES_PER_ELEMENT' in a &&
            a.BYTES_PER_ELEMENT === 1));
}
const atitle = (title) => (title ? `"${title}" ` : '');
function anumber(n, title = '') {
    if (typeof n !== 'number')
        throw new TypeError(atitle(title) + 'expected number, got ' + typeof n);
    if (!Number.isSafeInteger(n) || n < 0)
        throw new RangeError(atitle(title) + 'expected integer >= 0, got ' + n);
    return n;
}
function abool(value, title = '') {
    if (typeof value !== 'boolean')
        throw new TypeError(atitle(title) + 'expected boolean, got type=' + typeof value);
    return value;
}
function abytes(value, length, title = '') {
    if (isBytes(value) && (length === undefined || value.length === length))
        return value;
    if (length !== undefined)
        anumber(length, 'length');
    const bytes = isBytes(value);
    const ofLen = length !== undefined ? ` of length ${length}` : '';
    const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
    const message = atitle(title) + 'expected Uint8Array' + ofLen + ', got ' + got;
    if (!bytes)
        throw new TypeError(message);
    throw new RangeError(message);
}
function copyBytes(bytes) {
    return Uint8Array.from(abytes(bytes));
}
function ahash(h) {
    if (typeof h !== 'function' || typeof h.create !== 'function')
        throw new TypeError('expected hash wrapped by utils.createHasher');
    anumber(h.outputLen);
    anumber(h.blockLen);
    if (h.outputLen < 1 || h.blockLen < 1)
        throw new Error('hash blockLen / outputLen must be >= 1');
}
const aobject = (value, label) => {
    if (value === null || typeof value !== 'object' || Array.isArray(value))
        throw new TypeError((label === 'object' ? '' : `"${label}" `) + 'expected object, got type=' + typeof value);
};
const aopts = (value, label) => {
    aobject(value, label);
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null)
        throw new TypeError(`"${label}" expected plain object`);
    if (Object.hasOwn(value, '__proto__'))
        throw new TypeError(`"${label}.__proto__" is not allowed`);
};
function aexists(instance, checkFinished = true) {
    if (instance.destroyed)
        throw new Error('hash was destroyed');
    if (checkFinished && instance.finished)
        throw new Error('digest() was already called');
}
function aoutput(out, instance) {
    abytes(out, undefined, 'output');
    const min = instance.outputLen;
    if (!(out.length >= min)) {
        throw new RangeError('"output" expected length >= ' + min);
    }
}
function u8(arr) {
    return new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
}
function u32(arr) {
    return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
}
function clean(...arrays) {
    for (let i = 0; i < arrays.length; i++) {
        arrays[i].fill(0);
    }
}
function createView(arr) {
    return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
    return (word << (32 - shift)) | (word >>> shift);
}
function rotl(word, shift) {
    return (word << shift) | ((word >>> (32 - shift)) >>> 0);
}
exports.isLE = (() => new Uint8Array(new Uint32Array([0x11223344]).buffer)[0] === 0x44)();
function byteSwap(word) {
    return (((word << 24) & 0xff000000) |
        ((word << 8) & 0xff0000) |
        ((word >>> 8) & 0xff00) |
        ((word >>> 24) & 0xff));
}
exports.swap8IfBE = exports.isLE
    ? (n) => n
    : (n) => byteSwap(n) >>> 0;
function byteSwap32(arr) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = byteSwap(arr[i]);
    }
    return arr;
}
exports.swap32IfBE = exports.isLE
    ? (u) => u
    : byteSwap32;
const hasHexBuiltin = (() => typeof Uint8Array.from([]).toHex === 'function' && typeof Uint8Array.fromHex === 'function')();
const hexes = Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, '0'));
function bytesToHex(bytes) {
    abytes(bytes);
    if (hasHexBuiltin)
        return bytes.toHex();
    let hex = '';
    for (let i = 0; i < bytes.length; i++) {
        hex += hexes[bytes[i]];
    }
    return hex;
}
function asciiToBase16(ch) {
    return ch >= 48 && ch <= 57 ? ch - 48
        : ch >= 65 && ch <= 70 ? ch - (65 - 10)
            : ch >= 97 && ch <= 102 ? ch - (97 - 10)
                : undefined;
}
function hexToBytes(hex) {
    if (typeof hex !== 'string')
        throw new TypeError('hex string expected, got ' + typeof hex);
    if (hasHexBuiltin) {
        try {
            return Uint8Array.fromHex(hex);
        }
        catch (error) {
            if (error instanceof SyntaxError)
                throw new RangeError(error.message);
            throw error;
        }
    }
    const hl = hex.length;
    const al = hl / 2;
    if (hl % 2)
        throw new RangeError('hex string expected, got unpadded hex of length ' + hl);
    const array = new Uint8Array(al);
    for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
        const n1 = asciiToBase16(hex.charCodeAt(hi));
        const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
        if (n1 === undefined || n2 === undefined) {
            const char = hex[hi] + hex[hi + 1];
            throw new RangeError('hex string expected, got non-hex character "' + char + '" at index ' + hi);
        }
        array[ai] = n1 * 16 + n2;
    }
    return array;
}
function nextTick(onReject) {
    const host = globalThis;
    if (typeof host.scheduler?.yield === 'function') {
        const promise = host.scheduler.yield();
        if (onReject)
            promise.catch(onReject);
        return promise;
    }
    return new Promise((resolve) => host.setTimeout(resolve, 0));
}
async function asyncLoop(iters, tick, cb, onReject) {
    anumber(iters, 'iters');
    anumber(tick, 'tick');
    if (typeof cb !== 'function')
        throw new TypeError('callback must be a function');
    let ts = Date.now();
    for (let i = 0; i < iters; i++) {
        cb(i);
        const diff = Date.now() - ts;
        if (diff >= 0 && diff < tick)
            continue;
        await nextTick(onReject);
        ts = Date.now();
    }
}
function utf8ToBytes(str) {
    if (typeof str !== 'string')
        throw new TypeError('string expected');
    const encoded = new TextEncoder().encode(str);
    try {
        return new Uint8Array(encoded);
    }
    finally {
        clean(encoded);
    }
}
function kdfInputToBytes(data, errorTitle = '') {
    if (typeof data === 'string')
        return utf8ToBytes(data);
    return abytes(data, undefined, errorTitle);
}
function concatBytes(...arrays) {
    let sum = 0;
    for (let i = 0; i < arrays.length; i++) {
        const a = arrays[i];
        abytes(a);
        sum += a.length;
    }
    const res = new Uint8Array(sum);
    for (let i = 0, pad = 0; i < arrays.length; i++) {
        const a = arrays[i];
        res.set(a, pad);
        pad += a.length;
    }
    return res;
}
const validateObject = (object, fields = {}, optFields = {}, title = 'object') => {
    aobject(object, title);
    aobject(fields, 'fields');
    aobject(optFields, 'optFields');
    function checkField(fieldName, expectedType, isOpt) {
        const label = title === 'object' ? `param "${String(fieldName)}"` : `"${title}.${String(fieldName)}"`;
        const val = object[fieldName];
        if (!Object.hasOwn(object, fieldName) &&
            (isOpt ? val !== undefined : expectedType !== 'function')) {
            throw new TypeError(`${label} is invalid: expected own property`);
        }
        if (isOpt && val === undefined)
            return;
        const current = typeof val;
        if (current !== expectedType || val === null)
            throw new TypeError(`${label} is invalid: expected ${expectedType}, got ${current}`);
    }
    const iter = (f, isOpt) => Object.entries(f).forEach(([k, v]) => checkField(k, v, isOpt));
    iter(fields, false);
    iter(optFields, true);
};
exports.validateObject = validateObject;
function checkOpts(defaults, opts, title = 'opts') {
    aopts(defaults, 'defaults');
    if (opts !== undefined)
        aopts(opts, title);
    const merged = Object.assign(Object.create(null), defaults, opts);
    return merged;
}
function createHasher(hashCons, info = {}) {
    if (typeof hashCons !== 'function')
        throw new TypeError('"hashCons" expected function, got type=' + typeof hashCons);
    info = checkOpts({}, info, 'info');
    const hashC = (msg, opts) => hashCons(opts)
        .update(msg)
        .digest();
    const tmp = hashCons(undefined);
    hashC.outputLen = tmp.outputLen;
    hashC.blockLen = tmp.blockLen;
    hashC.canXOF = tmp.canXOF;
    hashC.create = (opts) => hashCons(opts);
    Object.assign(hashC, info);
    return Object.freeze(hashC);
}
function randomBytes(bytesLength = 32) {
    anumber(bytesLength, 'bytesLength');
    const cr = typeof globalThis === 'object' ? globalThis.crypto : null;
    if (typeof cr?.getRandomValues !== 'function')
        throw new Error('crypto.getRandomValues must be defined');
    if (bytesLength > 65536)
        throw new RangeError(`"bytesLength" expected <= 65536, got ${bytesLength}`);
    return cr.getRandomValues(new Uint8Array(bytesLength));
}
const oidNist = (suffix) => ({
    oid: Uint8Array.from([0x06, 0x09, 0x60, 0x86, 0x48, 0x01, 0x65, 0x03, 0x04, 0x02, suffix]),
});
exports.oidNist = oidNist;

})(mods["./utils.ts"]={},require);
(function(exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toBig = exports.shrSL = exports.shrSH = exports.rotrSL = exports.rotrSH = exports.rotrBL = exports.rotrBH = exports.rotr32L = exports.rotr32H = exports.fromNumL = exports.fromNumH = exports.add5L = exports.add5H = exports.add4L = exports.add4H = exports.add3L = exports.add3H = void 0;
exports.add = add;
exports.fromBig = fromBig;
exports.setU64FromNum = setU64FromNum;
exports.split = split;
const U32_MASK64 = (() => BigInt(2 ** 32 - 1))();
const _32n = BigInt(32);
function fromBig(n, le = false) {
    if (le)
        return { h: Number(n & U32_MASK64), l: Number((n >> _32n) & U32_MASK64) };
    return { h: Number((n >> _32n) & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
}
function split(lst, le = false) {
    const len = lst.length;
    let Ah = new Uint32Array(len);
    let Al = new Uint32Array(len);
    for (let i = 0; i < len; i++) {
        const { h, l } = fromBig(lst[i], le);
        [Ah[i], Al[i]] = [h, l];
    }
    return [Ah, Al];
}
const toBig = (h, l) => (BigInt(h >>> 0) << _32n) | BigInt(l >>> 0);
exports.toBig = toBig;
const fromNumH = (n) => (n / 2 ** 32) | 0;
exports.fromNumH = fromNumH;
const fromNumL = (n) => n >>> 0;
exports.fromNumL = fromNumL;
function setU64FromNum(view, byteOffset, n, isLE) {
    const h = fromNumH(n);
    const l = fromNumL(n);
    view.setUint32(byteOffset, isLE ? l : h, isLE);
    view.setUint32(byteOffset + 4, isLE ? h : l, isLE);
}
const shrSH = (h, _l, s) => h >>> s;
exports.shrSH = shrSH;
const shrSL = (h, l, s) => (h << (32 - s)) | (l >>> s);
exports.shrSL = shrSL;
const rotrSH = (h, l, s) => (h >>> s) | (l << (32 - s));
exports.rotrSH = rotrSH;
const rotrSL = (h, l, s) => (h << (32 - s)) | (l >>> s);
exports.rotrSL = rotrSL;
const rotrBH = (h, l, s) => (h << (64 - s)) | (l >>> (s - 32));
exports.rotrBH = rotrBH;
const rotrBL = (h, l, s) => (h >>> (s - 32)) | (l << (64 - s));
exports.rotrBL = rotrBL;
const rotr32H = (_h, l) => l;
exports.rotr32H = rotr32H;
const rotr32L = (h, _l) => h;
exports.rotr32L = rotr32L;
function add(Ah, Al, Bh, Bl) {
    const l = (Al >>> 0) + (Bl >>> 0);
    return { h: (Ah + Bh + ((l / 2 ** 32) | 0)) | 0, l: l | 0 };
}
const add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
exports.add3L = add3L;
const add3H = (low, Ah, Bh, Ch) => (Ah + Bh + Ch + ((low / 2 ** 32) | 0)) | 0;
exports.add3H = add3H;
const add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
exports.add4L = add4L;
const add4H = (low, Ah, Bh, Ch, Dh) => (Ah + Bh + Ch + Dh + ((low / 2 ** 32) | 0)) | 0;
exports.add4H = add4H;
const add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
exports.add5L = add5L;
const add5H = (low, Ah, Bh, Ch, Dh, Eh) => (Ah + Bh + Ch + Dh + Eh + ((low / 2 ** 32) | 0)) | 0;
exports.add5H = add5H;

})(mods["./_u64.ts"]={},require);
(function(exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SHA512_IV = exports.SHA384_IV = exports.SHA224_IV = exports.SHA256_IV = exports.HashMD = void 0;
exports.Chi = Chi;
exports.Maj = Maj;
const _u64_ts_1 = require("./_u64.ts");
const utils_ts_1 = require("./utils.ts");
function Chi(a, b, c) {
    return (a & b) ^ (~a & c);
}
function Maj(a, b, c) {
    return (a & b) ^ (a & c) ^ (b & c);
}
class HashMD {
    constructor(blockLen, outputLen, padOffset, isLE) {
        this.canXOF = false;
        this.finished = false;
        this.length = 0;
        this.pos = 0;
        this.destroyed = false;
        this.blockLen = blockLen;
        this.outputLen = outputLen;
        this.padOffset = padOffset;
        this.isLE = isLE;
        this.buffer = new Uint8Array(blockLen);
        this.view = (0, utils_ts_1.createView)(this.buffer);
    }
    update(data) {
        (0, utils_ts_1.aexists)(this);
        (0, utils_ts_1.abytes)(data);
        const { view, buffer, blockLen } = this;
        const len = data.length;
        let processed = false;
        for (let pos = 0; pos < len;) {
            const take = Math.min(blockLen - this.pos, len - pos);
            if (take === blockLen) {
                const dataView = (0, utils_ts_1.createView)(data);
                for (; blockLen <= len - pos; pos += blockLen)
                    this.process(dataView, pos);
                processed = true;
                continue;
            }
            buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
            this.pos += take;
            pos += take;
            if (this.pos === blockLen) {
                this.process(view, 0);
                this.pos = 0;
                processed = true;
            }
        }
        this.length += data.length;
        if (processed)
            this.roundClean();
        return this;
    }
    digestInto(out) {
        (0, utils_ts_1.aexists)(this);
        (0, utils_ts_1.aoutput)(out, this);
        this.finished = true;
        const { buffer, view, blockLen, isLE } = this;
        let { pos } = this;
        buffer[pos++] = 0b10000000;
        buffer.fill(0, pos);
        if (this.padOffset > blockLen - pos) {
            this.process(view, 0);
            buffer.fill(0);
        }
        (0, _u64_ts_1.setU64FromNum)(view, blockLen - 8, this.length * 8, isLE);
        this.process(view, 0);
        this.roundClean();
        const oview = out === buffer ? view : (0, utils_ts_1.createView)(out);
        const len = this.outputLen;
        const outLen = len / 4;
        const state = this.get();
        if (len % 4 || outLen > state.length)
            throw new Error('invalid outputLen');
        for (let i = 0; i < outLen; i++)
            oview.setUint32(4 * i, state[i], isLE);
    }
    digest() {
        const { buffer, outputLen } = this;
        this.digestInto(buffer);
        const res = buffer.slice(0, outputLen);
        this.destroy();
        return res;
    }
    _cloneIntoMeta(to) {
        const { buffer, length, finished, destroyed, pos } = this;
        to.destroyed = destroyed;
        to.finished = finished;
        to.length = length;
        to.pos = pos;
        if (pos)
            to.buffer.set(buffer);
        return to;
    }
    clone() {
        return this._cloneInto();
    }
}
exports.HashMD = HashMD;
exports.SHA256_IV = Uint32Array.from([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
]);
exports.SHA224_IV = Uint32Array.from([
    0xc1059ed8, 0x367cd507, 0x3070dd17, 0xf70e5939, 0xffc00b31, 0x68581511, 0x64f98fa7, 0xbefa4fa4,
]);
exports.SHA384_IV = Uint32Array.from([
    0xcbbb9d5d, 0xc1059ed8, 0x629a292a, 0x367cd507, 0x9159015a, 0x3070dd17, 0x152fecd8, 0xf70e5939,
    0x67332667, 0xffc00b31, 0x8eb44a87, 0x68581511, 0xdb0c2e0d, 0x64f98fa7, 0x47b5481d, 0xbefa4fa4,
]);
exports.SHA512_IV = Uint32Array.from([
    0x6a09e667, 0xf3bcc908, 0xbb67ae85, 0x84caa73b, 0x3c6ef372, 0xfe94f82b, 0xa54ff53a, 0x5f1d36f1,
    0x510e527f, 0xade682d1, 0x9b05688c, 0x2b3e6c1f, 0x1f83d9ab, 0xfb41bd6b, 0x5be0cd19, 0x137e2179,
]);

})(mods["./_md.ts"]={},require);
(function(exports,require){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.sha512_224 = exports.sha512_256 = exports.sha384 = exports.sha512 = exports.sha224 = exports.sha256 = exports._SHA512_256 = exports._SHA512_224 = exports._SHA384 = exports._SHA512 = exports._SHA224 = exports._SHA256 = void 0;
const _md_ts_1 = require("./_md.ts");
const u64 = __importStar(require("./_u64.ts"));
const utils_ts_1 = require("./utils.ts");
const SHA256_K = Uint32Array.from([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);
const SHA256_W = new Uint32Array(64);
class SHA2_32B extends _md_ts_1.HashMD {
    constructor(outputLen, IV) {
        super(64, outputLen, 8, false);
        this.A = 0;
        this.B = 0;
        this.C = 0;
        this.D = 0;
        this.E = 0;
        this.F = 0;
        this.G = 0;
        this.H = 0;
        this.A = IV[0] | 0;
        this.B = IV[1] | 0;
        this.C = IV[2] | 0;
        this.D = IV[3] | 0;
        this.E = IV[4] | 0;
        this.F = IV[5] | 0;
        this.G = IV[6] | 0;
        this.H = IV[7] | 0;
    }
    get() {
        const { A, B, C, D, E, F, G, H } = this;
        return [A, B, C, D, E, F, G, H];
    }
    set(A, B, C, D, E, F, G, H) {
        this.A = A | 0;
        this.B = B | 0;
        this.C = C | 0;
        this.D = D | 0;
        this.E = E | 0;
        this.F = F | 0;
        this.G = G | 0;
        this.H = H | 0;
    }
    _cloneInto(to) {
        (to || (to = new this.constructor())).set(...this.get());
        return this._cloneIntoMeta(to);
    }
    process(view, offset) {
        for (let i = 0; i < 16; i++, offset += 4)
            SHA256_W[i] = view.getUint32(offset, false);
        for (let i = 16; i < 64; i++) {
            const W15 = SHA256_W[i - 15];
            const W2 = SHA256_W[i - 2];
            const s0 = (0, utils_ts_1.rotr)(W15, 7) ^ (0, utils_ts_1.rotr)(W15, 18) ^ (W15 >>> 3);
            const s1 = (0, utils_ts_1.rotr)(W2, 17) ^ (0, utils_ts_1.rotr)(W2, 19) ^ (W2 >>> 10);
            SHA256_W[i] = (s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16]) | 0;
        }
        let { A, B, C, D, E, F, G, H } = this;
        for (let i = 0; i < 64; i++) {
            const sigma1 = (0, utils_ts_1.rotr)(E, 6) ^ (0, utils_ts_1.rotr)(E, 11) ^ (0, utils_ts_1.rotr)(E, 25);
            const T1 = (H + sigma1 + (0, _md_ts_1.Chi)(E, F, G) + SHA256_K[i] + SHA256_W[i]) | 0;
            const sigma0 = (0, utils_ts_1.rotr)(A, 2) ^ (0, utils_ts_1.rotr)(A, 13) ^ (0, utils_ts_1.rotr)(A, 22);
            const T2 = (sigma0 + (0, _md_ts_1.Maj)(A, B, C)) | 0;
            H = G;
            G = F;
            F = E;
            E = (D + T1) | 0;
            D = C;
            C = B;
            B = A;
            A = (T1 + T2) | 0;
        }
        A = (A + this.A) | 0;
        B = (B + this.B) | 0;
        C = (C + this.C) | 0;
        D = (D + this.D) | 0;
        E = (E + this.E) | 0;
        F = (F + this.F) | 0;
        G = (G + this.G) | 0;
        H = (H + this.H) | 0;
        this.set(A, B, C, D, E, F, G, H);
    }
    roundClean() {
        (0, utils_ts_1.clean)(SHA256_W);
    }
    destroy() {
        this.destroyed = true;
        this.set(0, 0, 0, 0, 0, 0, 0, 0);
        (0, utils_ts_1.clean)(this.buffer);
    }
}
class _SHA256 extends SHA2_32B {
    constructor() {
        super(32, _md_ts_1.SHA256_IV);
    }
}
exports._SHA256 = _SHA256;
class _SHA224 extends SHA2_32B {
    constructor() {
        super(28, _md_ts_1.SHA224_IV);
    }
}
exports._SHA224 = _SHA224;
const K512 = (() => u64.split([
    '0x428a2f98d728ae22', '0x7137449123ef65cd', '0xb5c0fbcfec4d3b2f', '0xe9b5dba58189dbbc',
    '0x3956c25bf348b538', '0x59f111f1b605d019', '0x923f82a4af194f9b', '0xab1c5ed5da6d8118',
    '0xd807aa98a3030242', '0x12835b0145706fbe', '0x243185be4ee4b28c', '0x550c7dc3d5ffb4e2',
    '0x72be5d74f27b896f', '0x80deb1fe3b1696b1', '0x9bdc06a725c71235', '0xc19bf174cf692694',
    '0xe49b69c19ef14ad2', '0xefbe4786384f25e3', '0x0fc19dc68b8cd5b5', '0x240ca1cc77ac9c65',
    '0x2de92c6f592b0275', '0x4a7484aa6ea6e483', '0x5cb0a9dcbd41fbd4', '0x76f988da831153b5',
    '0x983e5152ee66dfab', '0xa831c66d2db43210', '0xb00327c898fb213f', '0xbf597fc7beef0ee4',
    '0xc6e00bf33da88fc2', '0xd5a79147930aa725', '0x06ca6351e003826f', '0x142929670a0e6e70',
    '0x27b70a8546d22ffc', '0x2e1b21385c26c926', '0x4d2c6dfc5ac42aed', '0x53380d139d95b3df',
    '0x650a73548baf63de', '0x766a0abb3c77b2a8', '0x81c2c92e47edaee6', '0x92722c851482353b',
    '0xa2bfe8a14cf10364', '0xa81a664bbc423001', '0xc24b8b70d0f89791', '0xc76c51a30654be30',
    '0xd192e819d6ef5218', '0xd69906245565a910', '0xf40e35855771202a', '0x106aa07032bbd1b8',
    '0x19a4c116b8d2d0c8', '0x1e376c085141ab53', '0x2748774cdf8eeb99', '0x34b0bcb5e19b48a8',
    '0x391c0cb3c5c95a63', '0x4ed8aa4ae3418acb', '0x5b9cca4f7763e373', '0x682e6ff3d6b2b8a3',
    '0x748f82ee5defb2fc', '0x78a5636f43172f60', '0x84c87814a1f0ab72', '0x8cc702081a6439ec',
    '0x90befffa23631e28', '0xa4506cebde82bde9', '0xbef9a3f7b2c67915', '0xc67178f2e372532b',
    '0xca273eceea26619c', '0xd186b8c721c0c207', '0xeada7dd6cde0eb1e', '0xf57d4f7fee6ed178',
    '0x06f067aa72176fba', '0x0a637dc5a2c898a6', '0x113f9804bef90dae', '0x1b710b35131c471b',
    '0x28db77f523047d84', '0x32caab7b40c72493', '0x3c9ebe0a15c9bebc', '0x431d67c49c100d4c',
    '0x4cc5d4becb3e42b6', '0x597f299cfc657e2a', '0x5fcb6fab3ad6faec', '0x6c44198c4a475817'
].map(n => BigInt(n))))();
const SHA512_Kh = (() => K512[0])();
const SHA512_Kl = (() => K512[1])();
const SHA512_W_H = new Uint32Array(80);
const SHA512_W_L = new Uint32Array(80);
class SHA2_64B extends _md_ts_1.HashMD {
    constructor(outputLen, IV) {
        super(128, outputLen, 16, false);
        this.Ah = 0;
        this.Al = 0;
        this.Bh = 0;
        this.Bl = 0;
        this.Ch = 0;
        this.Cl = 0;
        this.Dh = 0;
        this.Dl = 0;
        this.Eh = 0;
        this.El = 0;
        this.Fh = 0;
        this.Fl = 0;
        this.Gh = 0;
        this.Gl = 0;
        this.Hh = 0;
        this.Hl = 0;
        this.Ah = IV[0] | 0;
        this.Al = IV[1] | 0;
        this.Bh = IV[2] | 0;
        this.Bl = IV[3] | 0;
        this.Ch = IV[4] | 0;
        this.Cl = IV[5] | 0;
        this.Dh = IV[6] | 0;
        this.Dl = IV[7] | 0;
        this.Eh = IV[8] | 0;
        this.El = IV[9] | 0;
        this.Fh = IV[10] | 0;
        this.Fl = IV[11] | 0;
        this.Gh = IV[12] | 0;
        this.Gl = IV[13] | 0;
        this.Hh = IV[14] | 0;
        this.Hl = IV[15] | 0;
    }
    get() {
        const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
        return [Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl];
    }
    set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
        this.Ah = Ah | 0;
        this.Al = Al | 0;
        this.Bh = Bh | 0;
        this.Bl = Bl | 0;
        this.Ch = Ch | 0;
        this.Cl = Cl | 0;
        this.Dh = Dh | 0;
        this.Dl = Dl | 0;
        this.Eh = Eh | 0;
        this.El = El | 0;
        this.Fh = Fh | 0;
        this.Fl = Fl | 0;
        this.Gh = Gh | 0;
        this.Gl = Gl | 0;
        this.Hh = Hh | 0;
        this.Hl = Hl | 0;
    }
    _cloneInto(to) {
        (to || (to = new this.constructor())).set(...this.get());
        return this._cloneIntoMeta(to);
    }
    process(view, offset) {
        for (let i = 0; i < 16; i++, offset += 4) {
            SHA512_W_H[i] = view.getUint32(offset);
            SHA512_W_L[i] = view.getUint32((offset += 4));
        }
        for (let i = 16; i < 80; i++) {
            const W15h = SHA512_W_H[i - 15] | 0;
            const W15l = SHA512_W_L[i - 15] | 0;
            const s0h = u64.rotrSH(W15h, W15l, 1) ^ u64.rotrSH(W15h, W15l, 8) ^ u64.shrSH(W15h, W15l, 7);
            const s0l = u64.rotrSL(W15h, W15l, 1) ^ u64.rotrSL(W15h, W15l, 8) ^ u64.shrSL(W15h, W15l, 7);
            const W2h = SHA512_W_H[i - 2] | 0;
            const W2l = SHA512_W_L[i - 2] | 0;
            const s1h = u64.rotrSH(W2h, W2l, 19) ^ u64.rotrBH(W2h, W2l, 61) ^ u64.shrSH(W2h, W2l, 6);
            const s1l = u64.rotrSL(W2h, W2l, 19) ^ u64.rotrBL(W2h, W2l, 61) ^ u64.shrSL(W2h, W2l, 6);
            const SUMl = u64.add4L(s0l, s1l, SHA512_W_L[i - 7], SHA512_W_L[i - 16]);
            const SUMh = u64.add4H(SUMl, s0h, s1h, SHA512_W_H[i - 7], SHA512_W_H[i - 16]);
            SHA512_W_H[i] = SUMh | 0;
            SHA512_W_L[i] = SUMl | 0;
        }
        let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
        for (let i = 0; i < 80; i++) {
            const sigma1h = u64.rotrSH(Eh, El, 14) ^ u64.rotrSH(Eh, El, 18) ^ u64.rotrBH(Eh, El, 41);
            const sigma1l = u64.rotrSL(Eh, El, 14) ^ u64.rotrSL(Eh, El, 18) ^ u64.rotrBL(Eh, El, 41);
            const CHIh = (Eh & Fh) ^ (~Eh & Gh);
            const CHIl = (El & Fl) ^ (~El & Gl);
            const T1ll = u64.add5L(Hl, sigma1l, CHIl, SHA512_Kl[i], SHA512_W_L[i]);
            const T1h = u64.add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i], SHA512_W_H[i]);
            const T1l = T1ll | 0;
            const sigma0h = u64.rotrSH(Ah, Al, 28) ^ u64.rotrBH(Ah, Al, 34) ^ u64.rotrBH(Ah, Al, 39);
            const sigma0l = u64.rotrSL(Ah, Al, 28) ^ u64.rotrBL(Ah, Al, 34) ^ u64.rotrBL(Ah, Al, 39);
            const MAJh = (Ah & Bh) ^ (Ah & Ch) ^ (Bh & Ch);
            const MAJl = (Al & Bl) ^ (Al & Cl) ^ (Bl & Cl);
            Hh = Gh | 0;
            Hl = Gl | 0;
            Gh = Fh | 0;
            Gl = Fl | 0;
            Fh = Eh | 0;
            Fl = El | 0;
            ({ h: Eh, l: El } = u64.add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
            Dh = Ch | 0;
            Dl = Cl | 0;
            Ch = Bh | 0;
            Cl = Bl | 0;
            Bh = Ah | 0;
            Bl = Al | 0;
            const All = u64.add3L(T1l, sigma0l, MAJl);
            Ah = u64.add3H(All, T1h, sigma0h, MAJh);
            Al = All | 0;
        }
        ({ h: Ah, l: Al } = u64.add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
        ({ h: Bh, l: Bl } = u64.add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
        ({ h: Ch, l: Cl } = u64.add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
        ({ h: Dh, l: Dl } = u64.add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
        ({ h: Eh, l: El } = u64.add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
        ({ h: Fh, l: Fl } = u64.add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
        ({ h: Gh, l: Gl } = u64.add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
        ({ h: Hh, l: Hl } = u64.add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
        this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
    }
    roundClean() {
        (0, utils_ts_1.clean)(SHA512_W_H, SHA512_W_L);
    }
    destroy() {
        this.destroyed = true;
        (0, utils_ts_1.clean)(this.buffer);
        this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    }
}
class _SHA512 extends SHA2_64B {
    constructor() {
        super(64, _md_ts_1.SHA512_IV);
    }
}
exports._SHA512 = _SHA512;
class _SHA384 extends SHA2_64B {
    constructor() {
        super(48, _md_ts_1.SHA384_IV);
    }
}
exports._SHA384 = _SHA384;
const T224_IV = Uint32Array.from([
    0x8c3d37c8, 0x19544da2, 0x73e19966, 0x89dcd4d6, 0x1dfab7ae, 0x32ff9c82, 0x679dd514, 0x582f9fcf,
    0x0f6d2b69, 0x7bd44da8, 0x77e36f73, 0x04c48942, 0x3f9d85a8, 0x6a1d36c8, 0x1112e6ad, 0x91d692a1,
]);
const T256_IV = Uint32Array.from([
    0x22312194, 0xfc2bf72c, 0x9f555fa3, 0xc84c64c2, 0x2393b86b, 0x6f53b151, 0x96387719, 0x5940eabd,
    0x96283ee2, 0xa88effe3, 0xbe5e1e25, 0x53863992, 0x2b0199fc, 0x2c85b8aa, 0x0eb72ddc, 0x81c52ca2,
]);
class _SHA512_224 extends SHA2_64B {
    constructor() {
        super(28, T224_IV);
    }
}
exports._SHA512_224 = _SHA512_224;
class _SHA512_256 extends SHA2_64B {
    constructor() {
        super(32, T256_IV);
    }
}
exports._SHA512_256 = _SHA512_256;
exports.sha256 = (0, utils_ts_1.createHasher)(() => new _SHA256(), (0, utils_ts_1.oidNist)(0x01));
exports.sha224 = (0, utils_ts_1.createHasher)(() => new _SHA224(), (0, utils_ts_1.oidNist)(0x04));
exports.sha512 = (0, utils_ts_1.createHasher)(() => new _SHA512(), (0, utils_ts_1.oidNist)(0x03));
exports.sha384 = (0, utils_ts_1.createHasher)(() => new _SHA384(), (0, utils_ts_1.oidNist)(0x02));
exports.sha512_256 = (0, utils_ts_1.createHasher)(() => new _SHA512_256(), (0, utils_ts_1.oidNist)(0x06));
exports.sha512_224 = (0, utils_ts_1.createHasher)(() => new _SHA512_224(), (0, utils_ts_1.oidNist)(0x05));

})(mods["./sha2.ts"]={},require);
(function(exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hmac = exports._HMAC = void 0;
const utils_ts_1 = require("./utils.ts");
class _HMAC {
    constructor(hash, key) {
        this.canXOF = false;
        this.finished = false;
        this.destroyed = false;
        (0, utils_ts_1.ahash)(hash);
        (0, utils_ts_1.abytes)(key, undefined, 'key');
        this.iHash = hash.create();
        if (typeof this.iHash.update !== 'function')
            throw new Error('expected Hash instance');
        this.blockLen = this.iHash.blockLen;
        this.outputLen = this.iHash.outputLen;
        const blockLen = this.blockLen;
        const pad = new Uint8Array(blockLen);
        pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
        for (let i = 0; i < pad.length; i++)
            pad[i] ^= 0x36;
        this.iHash.update(pad);
        this.oHash = hash.create();
        for (let i = 0; i < pad.length; i++)
            pad[i] ^= 0x36 ^ 0x5c;
        this.oHash.update(pad);
        (0, utils_ts_1.clean)(pad);
    }
    update(buf) {
        (0, utils_ts_1.aexists)(this);
        this.iHash.update(buf);
        return this;
    }
    digestInto(out) {
        (0, utils_ts_1.aexists)(this);
        (0, utils_ts_1.aoutput)(out, this);
        this.finished = true;
        const buf = out.subarray(0, this.outputLen);
        this.iHash.digestInto(buf);
        this.oHash.update(buf);
        this.oHash.digestInto(buf);
        this.destroy();
    }
    digest() {
        const out = new Uint8Array(this.oHash.outputLen);
        this.digestInto(out);
        return out;
    }
    _cloneInto(to) {
        to || (to = Object.create(Object.getPrototypeOf(this), {}));
        const { oHash, iHash, finished, destroyed, blockLen, outputLen, canXOF } = this;
        to = to;
        to.finished = finished;
        to.destroyed = destroyed;
        to.blockLen = blockLen;
        to.outputLen = outputLen;
        to.canXOF = canXOF;
        to.oHash = oHash._cloneInto(to.oHash);
        to.iHash = iHash._cloneInto(to.iHash);
        return to;
    }
    clone() {
        return this._cloneInto();
    }
    destroy() {
        this.destroyed = true;
        this.oHash.destroy();
        this.iHash.destroy();
    }
}
exports._HMAC = _HMAC;
exports.hmac = (() => {
    const hmac_ = ((hash, key, message) => new _HMAC(hash, key).update(message).digest());
    hmac_.create = (hash, key) => new _HMAC(hash, key);
    return hmac_;
})();

})(mods["./hmac.ts"]={},require);
(function(exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pbkdf2 = pbkdf2;
exports.pbkdf2Async = pbkdf2Async;
const hmac_ts_1 = require("./hmac.ts");
const utils_ts_1 = require("./utils.ts");
function pbkdf2Init(hash, _password, _salt, _opts) {
    (0, utils_ts_1.ahash)(hash);
    const opts = (0, utils_ts_1.checkOpts)({ dkLen: 32, asyncTick: 10 }, _opts);
    const { c, dkLen, asyncTick } = opts;
    (0, utils_ts_1.anumber)(c, 'c');
    (0, utils_ts_1.anumber)(dkLen, 'dkLen');
    (0, utils_ts_1.anumber)(asyncTick, 'asyncTick');
    if (c < 1)
        throw new Error('"c" (iterations) must be >= 1');
    if (dkLen < 1)
        throw new Error('"dkLen" must be >= 1');
    if (dkLen > (2 ** 32 - 1) * hash.outputLen)
        throw new Error('derived key too long');
    const p = (0, utils_ts_1.kdfInputToBytes)(_password, 'password');
    try {
        const s = (0, utils_ts_1.kdfInputToBytes)(_salt, 'salt');
        try {
            const DK = new Uint8Array(dkLen);
            const { iHash, oHash, outputLen } = hmac_ts_1.hmac.create(hash, p);
            const u = new Uint8Array(outputLen);
            const eng = pbkdf2Engine(iHash, oHash, s, u);
            return { c, dkLen, asyncTick, DK, outputLen, eng };
        }
        finally {
            if (typeof _salt === 'string')
                (0, utils_ts_1.clean)(s);
        }
    }
    finally {
        if (typeof _password === 'string')
            (0, utils_ts_1.clean)(p);
    }
}
function pbkdf2Engine(iHash, oHash, salt, u) {
    const counter = new Uint8Array(4);
    const view = (0, utils_ts_1.createView)(counter);
    const salted = iHash._cloneInto().update(salt);
    const work = oHash._cloneInto();
    const iClone = iHash._cloneInto;
    const oClone = oHash._cloneInto;
    return {
        u1: (ti, Ti) => {
            view.setInt32(0, ti, false);
            salted._cloneInto(work).update(counter).digestInto(u);
            oHash._cloneInto(work).update(u).digestInto(u);
            Ti.set(u.subarray(0, Ti.length));
        },
        rounds: (c, Ti) => {
            for (let ui = 1; ui < c; ui++) {
                iClone.call(iHash, work).update(u).digestInto(u);
                oClone.call(oHash, work).update(u).digestInto(u);
                for (let i = 0; i < Ti.length; i++)
                    Ti[i] ^= u[i];
            }
        },
        output: (DK) => {
            iHash.destroy();
            oHash.destroy();
            salted.destroy();
            work.destroy();
            (0, utils_ts_1.clean)(u);
            return DK;
        },
    };
}
function pbkdf2(hash, password, salt, opts) {
    const { c, dkLen, DK, outputLen, eng } = pbkdf2Init(hash, password, salt, opts);
    for (let ti = 1, pos = 0; pos < dkLen; ti++, pos += outputLen) {
        const Ti = DK.subarray(pos, pos + outputLen);
        eng.u1(ti, Ti);
        eng.rounds(c, Ti);
    }
    return eng.output(DK);
}
async function pbkdf2Async(hash, password, salt, opts) {
    const { c, dkLen, asyncTick, DK, outputLen, eng } = pbkdf2Init(hash, password, salt, opts);
    const abort = () => {
        eng.output(DK);
        (0, utils_ts_1.clean)(DK);
    };
    for (let ti = 1, pos = 0; pos < dkLen; ti++, pos += outputLen) {
        const Ti = DK.subarray(pos, pos + outputLen);
        eng.u1(ti, Ti);
        await (0, utils_ts_1.asyncLoop)(c - 1, asyncTick, () => {
            eng.rounds(2, Ti);
        }, abort);
    }
    return eng.output(DK);
}

})(mods["./pbkdf2.ts"]={},require);
return Object.freeze({sha256:mods["./sha2.ts"].sha256,hmac:mods["./hmac.ts"].hmac,pbkdf2:mods["./pbkdf2.ts"].pbkdf2});
})();
/** Vector publik saja. Adapter UTF-8 memakai Utilities, karena TextEncoder tidak diasumsikan ada. */
function labNobleUtf8_(text){return Uint8Array.from(Utilities.newBlob(text).getBytes(),function(b){return (b+256)%256;});}
function labNobleHex_(bytes){return Array.from(bytes,function(b){return ('0'+b.toString(16)).slice(-2);}).join('');}
function runLabKdfMaintainedProbe(){
 requireLabTarget_();
 const vectors=[["password","salt",1,"120fb6cffcf8b32c43e7225256c4f837a86548c92ccc35480805987cb70be17b"],["password","salt",2,"ae4d0c95af6b46d32d0adff928f06dd02a303f8ef3c251dfd6e2d85a95474c43"],["password","salt",4096,"c5e478d59288c841aa530db6845c4c8d962893a001ce4e11a4963873aa98134a"],["password","salt",600000,"669cfe52482116fda1aa2cbe409b2f56c8e4563752b7a28f6eaab614ee005178"],["Public-é-漢字-🌴","Public-salt-00",4096,"5bc090eb343f7c467543e3594a23a5e330518654225f52a6952f4150fdbc6343"],["AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","salt\u0000PUBLIC",4096,"3f25d687a5d59d7649b4eaaef1ae31834c33edc33af4e12a8bf50660d1d258bf"]];
 vectors.forEach(function(v,index){const start=Date.now();const password=labNobleUtf8_(v[0]),salt=labNobleUtf8_(v[1]);
 const out=LAB_NOBLE.pbkdf2(LAB_NOBLE.sha256,password,salt,{c:v[2],dkLen:32});
 labAssert_(labNobleHex_(out)===v[3],'NOBLE_VECTOR_MISMATCH');out.fill(0);password.fill(0);salt.fill(0);
 console.log(JSON.stringify({test:'T4-08_KDF_MAINTAINED',library:'noble-hashes 2.4.0',vector:index+1,iterations:v[2],status:'PASS',durationMs:Date.now()-start,
 limits:'Public ASCII/Unicode/binary-salt fixtures; not application login, concurrent throughput or salt entropy proof.'}));});
 const mac=LAB_NOBLE.hmac(LAB_NOBLE.sha256,new Uint8Array(20).fill(11),labNobleUtf8_('Hi There'));
 labAssert_(labNobleHex_(mac)==='b0344c61d8db38535ca8afceaf0bf12b881dc200c9833da726e9376c2e32cff7','NOBLE_HMAC_VECTOR');mac.fill(0);
 console.log(JSON.stringify({test:'T4-08_HMAC_MAINTAINED',status:'PASS'}));
}

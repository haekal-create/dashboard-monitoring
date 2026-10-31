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

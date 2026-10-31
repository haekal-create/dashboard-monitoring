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

/** Technical TEST_DUMMY harness only; never included in the application build. */
function ownerT5Ports_() {
  let cfg;
  try { cfg = JSON.parse(PropertiesService.getScriptProperties().getProperty('APN_PRIVATE_CONFIG')); }
  catch(e) { U_.fail('CONFIG_UNAVAILABLE'); }
  U_.assert(cfg && typeof cfg.owner === 'string' && Session.getEffectiveUser().getEmail() === cfg.owner && Session.getActiveUser().getEmail() === cfg.owner, 'FORBIDDEN');
  U_.assert(cfg.environment === 'TEST_DUMMY', 'PROBE_NOT_AVAILABLE');
  return GooglePorts_();
}
function doGet(e) {
  const p = ownerT5Ports_();
  const repo = Repo_(p), db = repo.load(['META_SISTEM']);
  Mutation_(p, repo, Crypto_(p)).ready(db);
  if (e && e.parameter && e.parameter.inspect === 'asset-short') {
    const a = ownerT5InspectAsset_(p), cancelled = a.events.filter(x => x.action === 'ASSET_CANCEL_DELETE').slice(-1)[0];
    return ContentService.createTextOutput(JSON.stringify({found:a.found,version:a.version,end:a.derivedEnd,cancelOutcome:cancelled ? cancelled.outcome : 'MISSING',cancelVersion:cancelled ? cancelled.version : null})).setMimeType(ContentService.MimeType.JSON);
  }
  if (e && e.parameter && e.parameter.inspect === 'asset')
    return ContentService.createTextOutput(JSON.stringify(ownerT5InspectAsset_(p))).setMimeType(ContentService.MimeType.JSON);
  if (e && e.parameter && e.parameter.inspect === 'jsontransport')
    return HtmlService.createHtmlOutput(`<!doctype html><html><body><p id="result">Memeriksa JSON...</p><script>google.script.run.withSuccessHandler(function(raw){try{const x=JSON.parse(raw);const row=x.data.rows[0];document.getElementById("result").textContent=JSON.stringify({inputHasEnd:x.inputHasEnd,inputIsNull:x.inputIsNull,hasEnd:Object.prototype.hasOwnProperty.call(row,"end"),endIsNull:row.end===null,hasRaw:Object.prototype.hasOwnProperty.call(row,"rawEnd"),rawIsNull:row.rawEnd===null});}catch(e){document.getElementById("result").textContent="JSON_TRANSPORT_FAILED";}}).withFailureHandler(function(){document.getElementById("result").textContent="JSON_RPC_FAILED";}).ownerT5JsonTransport({end:null});</script></body></html>`);
  if (e && e.parameter && e.parameter.inspect === 'transport')
    return HtmlService.createHtmlOutput('<!doctype html><html><body><p id="result">Memeriksa transport null...</p><script>google.script.run.withSuccessHandler(function(r){const x=r.data.rows[0];document.getElementById("result").textContent=JSON.stringify({hasEnd:Object.prototype.hasOwnProperty.call(x,"end"),endType:typeof x.end,endIsNull:x.end===null,hasRaw:Object.prototype.hasOwnProperty.call(x,"rawEnd"),rawIsNull:x.rawEnd===null,version:x.version});}).withFailureHandler(function(){document.getElementById("result").textContent="TRANSPORT_PROBE_FAILED";}).ownerT5NullTransport();</script></body></html>');
  return HtmlService.createHtmlOutputFromFile('RuntimeProbe').setTitle('APN v2.8 — UJI RUNTIME T5 DUMMY');
}
/** Inspect nullable response fields over HtmlService, only for the owner and fixture. */
function ownerT5JsonTransport(request) {
  const p = ownerT5Ports_(), state = ownerT5InspectAsset_(p);
  U_.assert(state.found && U_.object(request), 'INVALID_REQUEST');
  return JSON.stringify({inputHasEnd:Object.hasOwn(request,'end'),inputIsNull:request.end===null,data:{rows:[{end:state.derivedEnd,rawEnd:state.rawEnd}]}});
}
function ownerT5NullTransport() {
  const p = ownerT5Ports_(), state = ownerT5InspectAsset_(p);
  U_.assert(state.found, 'NOT_FOUND');
  return {data:{rows:[{version:state.version,end:state.derivedEnd,rawEnd:state.rawEnd}]}};
}
/** Read-only diagnosis of the one fixture asset; never returns credentials or config. */
function ownerT5InspectAsset_(p) {
  const repo = Repo_(p);
  return repo.locked(() => {
    const db = repo.load(['META_SISTEM','MASTER_ALAT_KEBUN','HASIL_KIRIMAN']);
    Mutation_(p, repo, Crypto_(p)).ready(db);
    const rows = db.MASTER_ALAT_KEBUN.filter(a => a.KODE_KEBUN === 'DUMMY-T5-K1' && a.RINCIAN === 'GENSET' && a.TYPE_KEY === 'GNS-T5-DUMMY');
    U_.assert(rows.length <= 1, 'INTEGRITY_ERROR');
    const a = rows[0];
    const events = db.HASIL_KIRIMAN.filter(r => ['ASSET_CREATE','ASSET_SCHEDULE_DELETE','ASSET_RESCHEDULE_DELETE','ASSET_CANCEL_DELETE'].includes(r.ACTION)).slice(-6).map(r => ({action:r.ACTION,outcome:r.OUTCOME,version:r.RESULT_VERSION,code:JSON.parse(r.RESULT_JSON).code || null}));
    return {found:!!a,version:a ? a.VERSION : null,rawEnd:a ? a.TANGGAL_PENGHAPUSAN : null,derivedEnd:a && a.TANGGAL_PENGHAPUSAN ? U_.date(a.TANGGAL_PENGHAPUSAN) : null,events};
  });
}
/** Read-only counts and consistency evidence. No credential/session/config values. */
function ownerT5Evidence() {
  try {
    const p = ownerT5Ports_(), repo = Repo_(p);
    return repo.locked(() => {
      const names = ['META_SISTEM','ACCESS_GLOBAL','MASTER_CRO','MASTER_REGIONAL','MASTER_KEBUN','MASTER_RINCIAN_ALAT','MASTER_ALAT_KEBUN','DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','ACTIVITY_LOG','HASIL_KIRIMAN','SESSIONS'];
      const db = repo.load(names);
      Mutation_(p, repo, Crypto_(p)).ready(db);
      const events = db.ACTIVITY_LOG.map(r => r.EVENT_ID);
      const forbidden = ['password','confirmation','oldpassword','sessiontoken','logoutcapability','password_hash','password_salt'];
      function secretKey(v) { return v && typeof v === 'object' && Object.keys(v).some(k => forbidden.includes(k.toLowerCase()) || secretKey(v[k])); }
      const publicJsonSafe = db.ACTIVITY_LOG.every(r => !secretKey(JSON.parse(r.DETAIL_JSON))) && db.HASIL_KIRIMAN.every(r => !secretKey(JSON.parse(r.RESULT_JSON)));
      return {ok:true,data:{mode:p.config.environment,state:repo.meta(db,'SETUP_STATE'),adminCount:db.ACCESS_GLOBAL.filter(a=>a.ROLE==='Admin').length,viewerCount:db.ACCESS_GLOBAL.filter(a=>a.ROLE==='Viewer').length,
        sheetCount:p.info().sheets.length,reportColumns:repo.schema('DATA_MONITORING_ALAT_BERAT').headers.length,relationColumns:repo.schema('RELASI_LAPORAN_ASET').headers.length,
        counts:{cro:db.MASTER_CRO.length,regional:db.MASTER_REGIONAL.length,kebun:db.MASTER_KEBUN.length,rincian:db.MASTER_RINCIAN_ALAT.length,aset:db.MASTER_ALAT_KEBUN.length,laporan:db.DATA_MONITORING_ALAT_BERAT.length,audit:events.length,receipts:db.HASIL_KIRIMAN.length,sessions:db.SESSIONS.length},
        auditEventIdsUnique:new Set(events).size===events.length,everyReceiptHasAudit:db.HASIL_KIRIMAN.every(r=>events.includes(r.EVENT_ID)),publicJsonKeysSafe:publicJsonSafe,
        pendingDatabaseCommit:!!p.props.get('WRITE_FENCE_JSON'),pendingRngCommit:!!p.props.get('RNG_FENCE'),bootstrapFlagPresent:!!p.props.get('BOOTSTRAP_ALLOWED'),initialMaterialPresent:!!(p.config.entropy||p.config.nonce)}};
    });
  } catch(e) { return {ok:false,error:{code:e.safeCode||'EVIDENCE_UNAVAILABLE'}}; }
}

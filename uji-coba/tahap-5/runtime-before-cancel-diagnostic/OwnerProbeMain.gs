/** Technical TEST_DUMMY harness only; never included in the application build. */
function ownerT5Ports_() {
  let cfg;
  try { cfg = JSON.parse(PropertiesService.getScriptProperties().getProperty('APN_PRIVATE_CONFIG')); }
  catch(e) { U_.fail('CONFIG_UNAVAILABLE'); }
  U_.assert(cfg && typeof cfg.owner === 'string' && Session.getEffectiveUser().getEmail() === cfg.owner && Session.getActiveUser().getEmail() === cfg.owner, 'FORBIDDEN');
  U_.assert(cfg.environment === 'TEST_DUMMY', 'PROBE_NOT_AVAILABLE');
  return GooglePorts_();
}
function doGet() {
  const p = ownerT5Ports_();
  const repo = Repo_(p), db = repo.load(['META_SISTEM']);
  Mutation_(p, repo, Crypto_(p)).ready(db);
  return HtmlService.createHtmlOutputFromFile('RuntimeProbe').setTitle('APN v2.8 — UJI RUNTIME T5 DUMMY');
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

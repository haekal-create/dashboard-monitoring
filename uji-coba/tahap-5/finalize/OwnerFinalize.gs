/** Temporary owner-only TEST_DUMMY initialization finalizer; never included in AppBundle. */
function ownerT5FinalizePorts_() {
  let cfg;
  try { cfg = JSON.parse(PropertiesService.getScriptProperties().getProperty('APN_PRIVATE_CONFIG')); }
  catch(e) { U_.fail('CONFIG_UNAVAILABLE'); }
  U_.assert(cfg && typeof cfg.owner === 'string' && Session.getEffectiveUser().getEmail() === cfg.owner && Session.getActiveUser().getEmail() === cfg.owner, 'FORBIDDEN');
  U_.assert(cfg.environment === 'TEST_DUMMY', 'FINALIZER_NOT_AVAILABLE');
  return GooglePorts_();
}
function doGet() {
  const p = ownerT5FinalizePorts_(), repo = Repo_(p), db = repo.load(['META_SISTEM']);
  Mutation_(p,repo,Crypto_(p)).ready(db);
  return HtmlService.createHtmlOutputFromFile('Finalize').setTitle('APN T5 — Penutupan Penyiapan Privat');
}
/** Only nonsecret flags/counts are returned. Does not clear any fence. */
function ownerT5FinalizationStatus() {
  try {
    const p = ownerT5FinalizePorts_(), repo = Repo_(p);
    return p.lock(() => {
      const db = repo.load(['META_SISTEM','ACCESS_GLOBAL']);Mutation_(p,repo,Crypto_(p)).ready(db);
      return {ok:true,data:{state:repo.meta(db,'SETUP_STATE'),adminCount:db.ACCESS_GLOBAL.filter(a=>a.ROLE==='Admin').length,
        initialMaterialPresent:!!(p.config.entropy||p.config.nonce),cleanupPending:!!p.props.get('INIT_MATERIAL_CLEANUP_FENCE'),
        cleanupDone:!!p.props.get('INIT_MATERIAL_CLEANUP_DONE'),pendingDatabaseCommit:!!p.props.get('WRITE_FENCE_JSON'),pendingRngCommit:!!p.props.get('RNG_FENCE'),bootstrapFlagPresent:!!p.props.get('BOOTSTRAP_ALLOWED')}};
    });
  } catch(e) { return {ok:false,error:{code:e.safeCode||'STATUS_UNAVAILABLE'}}; }
}
/** One guarded deletion of unused initialization material, with an explicit uncertainty fence. */
function ownerT5Finalize(request) {
  let attempted = false;
  try {
    U_.keys(request,['confirmed']);U_.assert(request.confirmed===true,'CONFIRMATION_REQUIRED');
    const p=ownerT5FinalizePorts_(),repo=Repo_(p),crypto=Crypto_(p);
    return p.lock(() => {
      U_.assert(!p.props.get('INIT_MATERIAL_CLEANUP_FENCE'),'CLEANUP_PENDING');
      U_.assert(!p.props.get('WRITE_FENCE_JSON')&&!p.props.get('RNG_FENCE'),'COMMIT_UNKNOWN');
      const db=repo.load(['META_SISTEM','ACCESS_GLOBAL']);Mutation_(p,repo,crypto).ready(db);
      U_.unique(db.ACCESS_GLOBAL,['ROLE']);U_.assert(db.ACCESS_GLOBAL.filter(a=>a.ROLE==='Admin'&&a.STATUS_AKSES==='Aktif').length===1,'INTEGRITY_ERROR');
      U_.assert(!p.props.get('BOOTSTRAP_ALLOWED')&&p.props.get('RNG_INITIALIZED')==='yes','NOT_READY');
      const rawConfig=p.props.get('APN_PRIVATE_CONFIG'),current=JSON.parse(rawConfig);
      U_.assert(U_.canonical(current)===U_.canonical(p.config),'CONFIG_CHANGED');
      const rawState=p.props.get('RNG_STATE'),rawHead=p.props.get('RNG_HEAD');let state;
      try { state=JSON.parse(rawState); } catch(e) { U_.fail('RNG_UNAVAILABLE'); }
      U_.assert(state&&/^[a-f0-9]{64}$/.test(state.K)&&/^[a-f0-9]{64}$/.test(state.V)&&Number.isSafeInteger(state.version)&&state.version>=1&&Number.isSafeInteger(state.counter)&&state.counter>=1&&state.counter<=281474976710656,'RNG_UNAVAILABLE');
      U_.assert(rawHead===U_.canonical({version:state.version,digest:crypto.hash(U_.canonical(state))}),'RNG_UNAVAILABLE');
      if (!Object.hasOwn(current,'entropy')&&!Object.hasOwn(current,'nonce')) return {ok:true,data:{alreadyClean:true,authKeysUnchanged:true,rngStateUnchanged:true}};
      const next=Object.assign({},current);delete next.entropy;delete next.nonce;
      U_.assert(next.sessionKey===current.sessionKey&&next.requestKey===current.requestKey,'INTEGRITY_ERROR');
      const nextRaw=JSON.stringify(next),fence=JSON.stringify({phase:'DISPATCH_POSSIBLE',at:p.now()});
      attempted=true;p.props.set('INIT_MATERIAL_CLEANUP_FENCE',fence);U_.assert(p.props.get('INIT_MATERIAL_CLEANUP_FENCE')===fence,'CLEANUP_UNCONFIRMED');
      p.props.set('APN_PRIVATE_CONFIG',nextRaw);U_.assert(p.props.get('APN_PRIVATE_CONFIG')===nextRaw,'CLEANUP_UNCONFIRMED');
      U_.assert(p.props.get('RNG_STATE')===rawState&&p.props.get('RNG_HEAD')===rawHead&&!p.props.get('RNG_FENCE'),'CLEANUP_UNCONFIRMED');
      const done=JSON.stringify({completedAt:p.now(),rngVersion:state.version});p.props.set('INIT_MATERIAL_CLEANUP_DONE',done);U_.assert(p.props.get('INIT_MATERIAL_CLEANUP_DONE')===done,'CLEANUP_UNCONFIRMED');
      p.props.remove('INIT_MATERIAL_CLEANUP_FENCE');U_.assert(!p.props.get('INIT_MATERIAL_CLEANUP_FENCE'),'CLEANUP_UNCONFIRMED');
      return {ok:true,data:{alreadyClean:false,authKeysUnchanged:true,rngStateUnchanged:true}};
    });
  } catch(e) { return {ok:false,error:{code:attempted?'CLEANUP_UNCONFIRMED':e.safeCode||'CLEANUP_UNAVAILABLE'}}; }
}

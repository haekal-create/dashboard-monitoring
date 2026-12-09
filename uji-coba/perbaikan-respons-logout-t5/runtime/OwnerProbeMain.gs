/** Temporary owner-only diagnostic. Never packaged in the final application. */
function ownerT5Ports_() {
    let cfg;
    try { cfg = JSON.parse(PropertiesService.getScriptProperties().getProperty('APN_PRIVATE_CONFIG')); }
    catch (e) { U_.fail('CONFIG_UNAVAILABLE'); }
    U_.assert(cfg && typeof cfg.owner === 'string' && Session.getEffectiveUser().getEmail() === cfg.owner && Session.getActiveUser().getEmail() === cfg.owner, 'FORBIDDEN');
    U_.assert(cfg.environment === 'TEST_DUMMY', 'PROBE_NOT_AVAILABLE');
    return GooglePorts_();
}
function doGet(){const p=ownerT5Ports_(),r=Repo_(p);Mutation_(p,r,Crypto_(p)).ready(r.load(['META_SISTEM']));return HtmlService.createHtmlOutputFromFile('RuntimeProbe').setTitle('APN — Diagnostik Logout — DATA DUMMY');}
function logoutProbeScope_(p,db,s){const repo=Repo_(p),a=Auth_(p,repo,Crypto_(p)),ctx=a.context(db,a.access(db,s.ACCESS_ID));U_.assert(['Admin','Viewer'].includes(ctx.role)||(ctx.role==='User Kebun'&&ctx.kebun.KODE_KEBUN==='DUMMY-T5-K1'),'PROBE_SCOPE');return ctx;}
function ownerRuntimeState(e){try{const p=ownerT5Ports_();U_.keys(e,[]);return p.lock(()=>{const r=Repo_(p),db=r.load(['META_SISTEM']);Mutation_(p,r,Crypto_(p)).ready(db);return JSON.stringify({ok:true,data:{ready:true,pending:!!(p.props.get('WRITE_FENCE_JSON')||p.props.get('RNG_FENCE')||p.props.get('BOOTSTRAP_ALLOWED'))},error:null});});}catch(e){return JSON.stringify({ok:false,data:null,error:{code:e.safeCode||'EVIDENCE_UNAVAILABLE'}});}}
/** Same application Logout, with ephemeral stage markers and no persistent diagnostic state. */
function ownerLogoutDiagnostic(e){
 let boundaryStage='OWNER_GUARD';
 try{
  const base=ownerT5Ports_();U_.keys(e,['logoutCapability']);U_.assert(typeof e.logoutCapability==='string'&&e.logoutCapability.length<=180,'INVALID_REQUEST');
  boundaryStage='SCOPE_CHECK';
  base.lock(()=>{const r=Repo_(base),db=r.load(['SESSIONS','ACCESS_GLOBAL','ACCESS_KEBUN','MASTER_KEBUN','MASTER_REGIONAL']);const s=Auth_(base,r,Crypto_(base)).fromToken(db,e.logoutCapability,'logout');logoutProbeScope_(base,db,s);});
  const stages=[];let category='NONE',stage='BEGIN';const p=Object.assign({},base);
  p.logoutTrace=name=>{stage=name;stages.push({name,status:'ENTER'});};
  p.logoutError=err=>{if(category==='NONE')category=err.safeCode?'APPLICATION_REJECTION':({TypeError:'JS_TYPE',RangeError:'JS_RANGE',SyntaxError:'JS_SYNTAX'}[err.name]||'APPLICATION_ERROR');};
  function wrap(name,fn,kind){return (...args)=>{p.logoutTrace(name);try{const value=fn(...args);stages.push({name,status:'RETURN'});return value;}catch(err){if(category==='NONE')category=kind;throw err;}};}
  p.lock=fn=>{p.logoutTrace('LOCK');let entered=false;try{return base.lock(()=>{entered=true;p.logoutTrace('LOCK_ACQUIRED');return fn();});}catch(err){if(!entered)category='LOCK_ERROR';throw err;}};
  p.read=(names)=>wrap(names.length===1&&names[0]==='META_SISTEM'?'READ_WITNESS':'READ_STATE',base.read,'READ_ERROR')(names);
  p.batch=wrap('BATCH_DISPATCH',base.batch,'BATCH_ERROR');
  p.props={get:base.props.get,set:(k,v)=>wrap(k==='WRITE_FENCE_JSON'?'FENCE_SET':'PROPERTY_SET',base.props.set,'PROPERTY_ERROR')(k,v),remove:k=>wrap(k==='WRITE_FENCE_JSON'?'FENCE_CLEAR':'PROPERTY_CLEAR',base.props.remove,'PROPERTY_ERROR')(k)};
  const result=AppCore_(p).call('apiCompleteLogout',{protocolVersion:1,callId:'owner-logout-diagnostic',payload:{logoutCapability:e.logoutCapability}});
  const allowed=['SESSION_INVALID','SESSION_EXPIRED','FORBIDDEN','COMMIT_UNKNOWN','RNG_UNAVAILABLE','INTEGRITY_ERROR','NOT_FOUND'];const code=result.ok?'OK':allowed.includes(result.error.code)?result.error.code:'INTERNAL_ERROR';
  return JSON.stringify({ok:true,data:{applicationOk:result.ok,code,stage,category,stages,outcome:result.error?result.error.outcome:null,retryMode:result.error?result.error.retryMode:null,revoked:!!(result.ok&&result.data.revoked),replayed:!!(result.ok&&result.data.replayed),pending:!!(base.props.get('WRITE_FENCE_JSON')||base.props.get('RNG_FENCE')||base.props.get('BOOTSTRAP_ALLOWED'))},error:null});
 }catch(err){return JSON.stringify({ok:false,data:null,error:{code:['FORBIDDEN','PROBE_SCOPE','INVALID_REQUEST','SESSION_INVALID'].includes(err.safeCode)?err.safeCode:'DIAGNOSTIC_UNAVAILABLE',stage:boundaryStage,category:'BOUNDARY_REJECTION_OR_PROVIDER_ERROR'}});}
}
/** Pure verification: deliberately does not call resolveFence or write properties. */
function ownerLogoutEvidence(e){
 try{const p=ownerT5Ports_();U_.keys(e,['sessionId']);U_.id(e.sessionId);return p.lock(()=>{
  const r=Repo_(p),db=r.load(['META_SISTEM','SESSIONS','ACTIVITY_LOG','ACCESS_GLOBAL','ACCESS_KEBUN','MASTER_KEBUN','MASTER_REGIONAL']);Mutation_(p,r,Crypto_(p)).ready(db);
  const s=U_.one(db.SESSIONS,'SESSION_ID',e.sessionId),ctx=logoutProbeScope_(p,db,s),logs=db.ACTIVITY_LOG.filter(x=>x.ACTIVITY==='LOGOUT'&&x.TARGET_ID===s.SESSION_ID);U_.assert(logs.length<=1,'INTEGRITY_ERROR');
  const raw=p.props.get('WRITE_FENCE_JSON');let witness=false;if(raw){try{witness=r.meta(db,'LAST_COMMIT_TX_ID')===JSON.parse(raw).txId;}catch(err){}}
  return JSON.stringify({ok:true,data:{revoked:s.REVOKED_AT_MS!==null,auditCount:logs.length,actorMatches:logs.length===1&&logs[0].ACTOR_ACCESS_ID===s.ACCESS_ID&&logs[0].ACTOR_VERIFIED===true&&logs[0].ROLE===ctx.role,targetMatches:logs.length===1&&logs[0].TARGET_KEBUN===(ctx.kebun?ctx.kebun.KODE_KEBUN:null),pending:!!(raw||p.props.get('RNG_FENCE')||p.props.get('BOOTSTRAP_ALLOWED')),commitWitnessMatches:witness},error:null});
 });}catch(err){return JSON.stringify({ok:false,data:null,error:{code:['FORBIDDEN','PROBE_SCOPE','INVALID_REQUEST','NOT_FOUND'].includes(err.safeCode)?err.safeCode:'EVIDENCE_UNAVAILABLE'}});}
}

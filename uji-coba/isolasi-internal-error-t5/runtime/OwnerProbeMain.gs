/** Temporary owner-only diagnostic. Never packaged in the final application. */
function ownerT5Ports_() {
    let cfg;
    try { cfg = JSON.parse(PropertiesService.getScriptProperties().getProperty('APN_PRIVATE_CONFIG')); }
    catch (e) { U_.fail('CONFIG_UNAVAILABLE'); }
    U_.assert(cfg && typeof cfg.owner === 'string' && Session.getEffectiveUser().getEmail() === cfg.owner && Session.getActiveUser().getEmail() === cfg.owner, 'FORBIDDEN');
    U_.assert(cfg.environment === 'TEST_DUMMY', 'PROBE_NOT_AVAILABLE');
    return GooglePorts_();
}
function doGet(e) {
    const p = ownerT5Ports_(), repo = Repo_(p);
    Mutation_(p, repo, Crypto_(p)).ready(repo.load(['META_SISTEM']));
    if(e && e.parameter && e.parameter.auditSummary==='1'){
        const summary=JSON.parse(ownerRuntimeSummary({})),rows=summary.ok?summary.data.audits:[],header=summary.ok?Object.assign({},summary.data,{audits:undefined}):summary;
        return HtmlService.createHtmlOutput([header].concat(rows).map(v=>'<p>'+JSON.stringify(v).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))+'</p>').join(''));
    }
    return HtmlService.createHtmlOutputFromFile('RuntimeProbe').setTitle('APN — Audit Fondasi — DATA DUMMY');
}
/** Read-only recovery evidence for this dummy run; no tokens or raw logs. */
function ownerRuntimeSummary(e) {
    try {
        const p=ownerT5Ports_();U_.keys(e,[]);const repo=Repo_(p);
        return repo.locked(()=>{
            const db=repo.load(['META_SISTEM','MASTER_ALAT_KEBUN','ACTIVITY_LOG','HASIL_KIRIMAN','DATA_MONITORING_ALAT_BERAT']);
            Mutation_(p,repo,Crypto_(p)).ready(db);
            const assets=db.MASTER_ALAT_KEBUN.filter(a=>a.KODE_KEBUN==='DUMMY-T5-K1'&&a.TYPE_UNIT.startsWith('AUDIT-DUMMY-')).sort((a,b)=>b.CREATED_AT-a.CREATED_AT),a=assets[0];
            let localeCompare;try{localeCompare={ok:true,value:'a'.localeCompare('b','id')};}catch(err){localeCompare={ok:false,name:err.name};}
            const rows=a?db.ACTIVITY_LOG.filter(r=>r.TARGET_ID===a.ID_MASTER_ALAT&&r.ACTIVITY.startsWith('ASSET_')).map(r=>({action:r.ACTIVITY,outcome:r.OUTCOME,kebun:r.TARGET_KEBUN,role:r.ROLE,verified:r.ACTOR_VERIFIED,receiptCount:db.HASIL_KIRIMAN.filter(x=>x.EVENT_ID===r.EVENT_ID).length,before:JSON.parse(r.DETAIL_JSON).before||null,after:JSON.parse(r.DETAIL_JSON).after||null})):[];
            return JSON.stringify({ok:true,data:{ready:true,pending:!!(p.props.get('WRITE_FENCE_JSON')||p.props.get('RNG_FENCE')||p.props.get('BOOTSTRAP_ALLOWED')),reportCount:db.DATA_MONITORING_ALAT_BERAT.length,asset:a?{id:a.ID_MASTER_ALAT,kebun:a.KODE_KEBUN,type:a.TYPE_UNIT,version:a.VERSION,end:a.TANGGAL_PENGHAPUSAN}:null,audits:rows,localeCompare},error:null});
        });
    }catch(e){return JSON.stringify({ok:false,data:null,error:{code:e.safeCode||'EVIDENCE_UNAVAILABLE'}});}
}
function ownerRuntimeState(e) {
    try {
        const p = ownerT5Ports_(); U_.keys(e, []);
        const repo = Repo_(p);
        return repo.locked(() => {
            const db = repo.load(['META_SISTEM','ACCESS_GLOBAL','DATA_MONITORING_ALAT_BERAT']);
            Mutation_(p, repo, Crypto_(p)).ready(db);
            return JSON.stringify({ok:true, data:{ready:true,adminCount:db.ACCESS_GLOBAL.filter(a=>a.ROLE==='Admin').length,reportCount:db.DATA_MONITORING_ALAT_BERAT.length,pending:!!(p.props.get('WRITE_FENCE_JSON')||p.props.get('RNG_FENCE')||p.props.get('BOOTSTRAP_ALLOWED'))},error:null});
        });
    } catch(e) { return JSON.stringify({ok:false,data:null,error:{code:e.safeCode||'EVIDENCE_UNAVAILABLE'}}); }
}
/** Fixed actions, one correlation per request, no raw log/credential payload returned. */
function ownerAuditEvidence(e) {
    try {
        const p = ownerT5Ports_();
        const actions=['RINCIAN_CREATE','KEBUN_RESET_PASSWORD','ASSET_CORRECT','ASSET_SCHEDULE_DELETE','ASSET_RESCHEDULE_DELETE','ASSET_CANCEL_DELETE','LOGOUT'];
        U_.assert(e && actions.includes(e.action), 'ACTION_NOT_ALLOWED');
        const logout=e.action==='LOGOUT'; U_.keys(e, logout ? ['action','sessionId'] : ['action','requestId']);
        U_.id(logout ? e.sessionId : e.requestId);
        const repo=Repo_(p);
        return repo.locked(() => {
            const db=repo.load(['META_SISTEM','ACTIVITY_LOG','HASIL_KIRIMAN','SESSIONS']);
            Mutation_(p,repo,Crypto_(p)).ready(db);
            const rows=db.ACTIVITY_LOG.filter(r=>r.ACTIVITY===e.action&&(logout?r.TARGET_ID===e.sessionId:r.REQUEST_ID===e.requestId));
            U_.assert(rows.length<=1,'INTEGRITY_ERROR');
            const r=rows[0]; U_.assert(r,'NOT_FOUND');
            if(e.action!=='RINCIAN_CREATE')U_.assert(r.TARGET_KEBUN==='DUMMY-T5-K1','PROBE_SCOPE');
            const d=JSON.parse(r.DETAIL_JSON);
            if(e.action.startsWith('ASSET_'))U_.assert(d.after && d.after.kebun==='DUMMY-T5-K1' && d.after.type.startsWith('AUDIT-DUMMY-'),'PROBE_SCOPE');
            function asset(v){if(!v)return null;return {id:v.id,kebun:v.kebun,rincian:v.rincian,type:v.type,start:v.start,end:v.end};}
            return JSON.stringify({ok:true,data:{count:rows.length,receiptCount:logout?0:db.HASIL_KIRIMAN.filter(x=>x.REQUEST_ID===e.requestId&&x.EVENT_ID===r.EVENT_ID).length,role:r.ROLE,verified:r.ACTOR_VERIFIED,actorMatchesSession:logout?db.SESSIONS.some(s=>s.SESSION_ID===e.sessionId&&s.ACCESS_ID===r.ACTOR_ACCESS_ID):null,kebun:r.TARGET_KEBUN,outcome:r.OUTCOME,before:e.action.startsWith('ASSET_')?asset(d.before):null,after:e.action.startsWith('ASSET_')?asset(d.after):null},error:null});
        });
    } catch(e) { return JSON.stringify({ok:false,data:null,error:{code:e.safeCode||'EVIDENCE_UNAVAILABLE'}}); }
}
/** Fixed original dummy run only; reconstructs public replay envelope, never credentials. */
function ownerRecoveryEvidence(e){
 try{
  const p=ownerT5Ports_();U_.keys(e,[]);const repo=Repo_(p);
  return repo.locked(()=>{
   const db=repo.load(['META_SISTEM','MASTER_ALAT_KEBUN','ACTIVITY_LOG','HASIL_KIRIMAN','MASTER_KEBUN','MASTER_REGIONAL','MASTER_RINCIAN_ALAT']);Mutation_(p,repo,Crypto_(p)).ready(db);
   const asset=U_.one(db.MASTER_ALAT_KEBUN,'ID_MASTER_ALAT','67af5ba7-2360-434c-b4e9-01142f3c9fa0');U_.assert(asset.KODE_KEBUN==='DUMMY-T5-K1'&&asset.TYPE_UNIT.startsWith('AUDIT-DUMMY-'),'PROBE_SCOPE');
   const logs=db.ACTIVITY_LOG.filter(r=>r.TARGET_ID===asset.ID_MASTER_ALAT),schedule=logs.filter(r=>r.ACTIVITY==='ASSET_SCHEDULE_DELETE'&&r.OUTCOME==='Berhasil');U_.assert(schedule.length===1,'INTEGRITY_ERROR');
   const log=schedule[0],receipt=U_.one(db.HASIL_KIRIMAN,'REQUEST_ID',log.REQUEST_ID),after=JSON.parse(log.DETAIL_JSON).after;
   const replay={action:'ASSET_SCHEDULE_DELETE',payload:{end:after.end},targetId:asset.ID_MASTER_ALAT,expectedVersion:receipt.BASE_VERSION,requestId:receipt.REQUEST_ID,confirmation:{kind:'ASSET_SCHEDULE_DELETE',payloadDigest:receipt.PAYLOAD_HASH}};
   const steps=[];function check(name,fn){try{fn();steps.push({name,status:'PASS'});}catch(err){steps.push({name,status:err.safeCode||'INTERNAL_ERROR',category:['TypeError','RangeError','SyntaxError'].includes(err.name)?err.name:'OTHER'});}}
   check('receipt.parse',()=>{U_.assert(JSON.parse(receipt.RESULT_JSON).outcome==='COMMITTED','INTEGRITY_ERROR');});
   const rows=db.MASTER_ALAT_KEBUN.filter(a=>a.KODE_KEBUN==='DUMMY-T5-K1');
   check('asset.sort',()=>rows.slice().sort((a,b)=>String(a.ID_MASTER_ALAT).localeCompare(String(b.ID_MASTER_ALAT),'id')));
   check('asset.map',()=>rows.forEach(a=>{U_.date(a.BERLAKU_MULAI);if(a.TANGGAL_PENGHAPUSAN)U_.date(a.TANGGAL_PENGHAPUSAN);U_.one(db.MASTER_KEBUN,'KODE_KEBUN',a.KODE_KEBUN);U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',a.RINCIAN);}));
   const staleLogs=logs.filter(r=>r.ACTIVITY==='ASSET_CORRECT'&&r.OUTCOME==='Ditolak'&&JSON.parse(r.DETAIL_JSON).code==='VERSION_CONFLICT');U_.assert(staleLogs.length<=1,'INTEGRITY_ERROR');let stale=null;
   if(staleLogs.length){const x=U_.one(db.HASIL_KIRIMAN,'REQUEST_ID',staleLogs[0].REQUEST_ID);stale={action:'ASSET_CORRECT',payload:{type:'STALE',start:'2026-11-07'},targetId:asset.ID_MASTER_ALAT,expectedVersion:1,requestId:x.REQUEST_ID,confirmation:{kind:'ASSET_CORRECT',payloadDigest:x.PAYLOAD_HASH}};}
   return JSON.stringify({ok:true,data:{steps,pending:!!(p.props.get('WRITE_FENCE_JSON')||p.props.get('RNG_FENCE')||p.props.get('BOOTSTRAP_ALLOWED')),version:asset.VERSION,end:asset.TANGGAL_PENGHAPUSAN,scheduleAuditCount:schedule.length,scheduleReceiptCount:db.HASIL_KIRIMAN.filter(x=>x.REQUEST_ID===receipt.REQUEST_ID).length,staleAuditCount:staleLogs.length,replay,stale},error:null});
  });
 }catch(err){return JSON.stringify({ok:false,data:null,error:{code:err.safeCode||'EVIDENCE_UNAVAILABLE'}});}
}

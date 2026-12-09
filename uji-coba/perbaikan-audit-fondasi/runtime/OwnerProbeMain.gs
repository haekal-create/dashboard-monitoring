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
            const db=repo.load(['META_SISTEM','ACTIVITY_LOG','HASIL_KIRIMAN']);
            Mutation_(p,repo,Crypto_(p)).ready(db);
            const rows=db.ACTIVITY_LOG.filter(r=>r.ACTIVITY===e.action&&(logout?r.TARGET_ID===e.sessionId:r.REQUEST_ID===e.requestId));
            U_.assert(rows.length<=1,'INTEGRITY_ERROR');
            const r=rows[0]; U_.assert(r,'NOT_FOUND');
            if(e.action!=='RINCIAN_CREATE')U_.assert(r.TARGET_KEBUN==='DUMMY-T5-K1','PROBE_SCOPE');
            const d=JSON.parse(r.DETAIL_JSON);
            if(e.action.startsWith('ASSET_'))U_.assert(d.after && d.after.kebun==='DUMMY-T5-K1' && d.after.type.startsWith('AUDIT-DUMMY-'),'PROBE_SCOPE');
            function asset(v){if(!v)return null;return {id:v.id,kebun:v.kebun,rincian:v.rincian,type:v.type,start:v.start,end:v.end};}
            return JSON.stringify({ok:true,data:{count:rows.length,receiptCount:logout?0:db.HASIL_KIRIMAN.filter(x=>x.REQUEST_ID===e.requestId&&x.EVENT_ID===r.EVENT_ID).length,role:r.ROLE,verified:r.ACTOR_VERIFIED,kebun:r.TARGET_KEBUN,outcome:r.OUTCOME,before:e.action.startsWith('ASSET_')?asset(d.before):null,after:e.action.startsWith('ASSET_')?asset(d.after):null},error:null});
        });
    } catch(e) { return JSON.stringify({ok:false,data:null,error:{code:e.safeCode||'EVIDENCE_UNAVAILABLE'}}); }
}

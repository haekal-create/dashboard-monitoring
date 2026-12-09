/** Authenticated immutable artifacts; audit/receipt commit before any successful handoff. */
function Exports_(p,repo,c,auth,mut,monitoring) {
    const packets=CachePacket_(p,c),renderer=ReportRenderer_(),limit=1048576;
    function access(e){const db=repo.load([...new Set([...auth.names,...mut.names])]);mut.ready(db);return {db,ctx:auth.guard(db,e.sessionToken,['Admin','Viewer'])};}
    function request(e,format){U_.keys(e.payload,format==='PRINT'?['resultId']:['resultId','format']);U_.id(e.requestId);U_.id(e.payload.resultId);U_.assert(['XLSX','PDF','PRINT'].includes(format),'INVALID_FORMAT');return {...e,action:format==='PRINT'?'PRINT_PREPARED':'EXPORT_'+format,targetId:e.payload.resultId,expectedVersion:null,payload:{resultId:e.payload.resultId,format}};}
    function artifact(id,ctx){const a=packets.get('artifact:'+id);U_.assert(a.owner===ctx.a.ACCESS_ID&&a.session===ctx.session.SESSION_ID&&a.role===ctx.role,'FORBIDDEN');U_.assert(p.now()<a.expiresAt,'RESULT_EXPIRED');return a;}
    function publicArtifact(a){const {data,owner,session,role,requestId,...out}=a;return out;}
    function attempt(e,print){const format=print?'PRINT':e.payload.format,re=request(e,format),start=p.now();
        const first=repo.locked(()=>{const {db,ctx}=access(e),hash=mut.identity(re,ctx.a.ACCESS_ID),prior=mut.prior(db,re,ctx.a.ACCESS_ID,hash,null);return {ctx,hash,prior};});
        if(first.prior&&first.prior.outcome==='REJECTED_NO_COMMIT')U_.fail(first.prior.code);
        if(first.prior)return {...publicArtifact(artifact(first.prior.artifactId,first.ctx)),replayed:true};
        const full=monitoring.full({...e,payload:{resultId:e.payload.resultId}}),model=renderer.model(full);model.logo=p.reportLogo||null;if(p.config.environment==='TEST_DUMMY')model.title+=' — DATA DUMMY';
        U_.assert(full.totalCount<=(format==='XLSX'?1000:200)&&model.sections.every(s=>s.rows.length<=(format==='XLSX'?1000:200)),'EXPORT_TOO_LARGE');
        U_.assert(p.files,'SERVICE_UNAVAILABLE');let bytes,mime;
        try { if(format==='XLSX'){bytes=p.files.xlsx(renderer.xlsx(model));mime='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';}
        else {const html=renderer.print(model);bytes=format==='PDF'?p.files.pdf(html):p.utf8(html);mime=format==='PDF'?'application/pdf':'text/html';} } catch(err){if(err.safeCode)throw err;U_.fail('RENDER_FAILED');}
        U_.assert(bytes.length>0&&bytes.length<=limit&&p.now()-start<240000,'EXPORT_TOO_LARGE');
        const encoded=p.files.base64(bytes),id=p.uuid(),hash=Array.from(p.crypto.sha(bytes),n=>n.toString(16).padStart(2,'0')).join(''),chunks=[];
        for(let i=0;i<encoded.length;i+=48000)chunks.push(encoded.slice(i,i+48000));
        const a={artifactId:id,requestId:e.requestId,resultId:full.resultId,format,mime,fileName:full.view+'.'+(format==='XLSX'?'xlsx':format==='PDF'?'pdf':'html'),bytes:bytes.length,sha256:hash,chunkCount:chunks.length,fetchedAt:full.fetchedAt,rows:full.totalCount,expiresAt:full.expiresAt,owner:first.ctx.a.ACCESS_ID,session:first.ctx.session.SESSION_ID,role:first.ctx.role,data:chunks};
        U_.assert(packets.put('artifact:'+id,a,600),'EXPORT_TOO_LARGE');
        return repo.locked(()=>{const {db,ctx}=access(e),prior=mut.prior(db,re,ctx.a.ACCESS_ID,first.hash,null);if(prior)return {...publicArtifact(artifact(prior.artifactId,ctx)),replayed:true};
            U_.assert(p.now()<a.expiresAt&&full.asOfDate===U_.date(U_.today(p.now())),'RESULT_EXPIRED');artifact(id,ctx);
            const r=mut.receipt(db,re,ctx,{artifactId:id},first.hash,null);
            mut.audit(db,ctx,re.action,full.view,e.requestId,'Berhasil',{resultId:full.resultId,format,rows:full.totalCount,fetchedAt:full.fetchedAt,stage:format==='PRINT'?'HALAMAN_CETAK_DISIAPKAN':'FILE_DISIAPKAN'},r.event);
            mut.finish(db,['LOG']);return {...publicArtifact(a),replayed:false};});
    }
    function prepare(e,print){try{return attempt(e,print);}catch(err){
        if(!['EXPORT_TOO_LARGE','RENDER_FAILED'].includes(err.safeCode))throw err;
        const re=request(e,print?'PRINT':e.payload.format);
        return repo.locked(()=>{const {db,ctx}=access(e),hash=mut.identity(re,ctx.a.ACCESS_ID),prior=mut.prior(db,re,ctx.a.ACCESS_ID,hash,null);if(prior)return prior;
            const r=mut.receipt(db,re,ctx,{code:err.safeCode},hash,null,'REJECTED_NO_COMMIT');mut.audit(db,ctx,re.action,re.targetId,e.requestId,err.safeCode==='RENDER_FAILED'?'Gagal':'Ditolak',{code:err.safeCode,stage:'KELUARAN_TIDAK_DISIAPKAN'},r.event);mut.finish(db,['LOG']);return r.value;});
    }}
    function chunk(e){U_.keys(e.payload,['artifactId','index']);return repo.locked(()=>{const {db,ctx}=access(e);U_.id(e.payload.artifactId);const a=artifact(e.payload.artifactId,ctx);const receipt=U_.one(db.HASIL_KIRIMAN,'REQUEST_ID',a.requestId,true);U_.assert(receipt&&receipt.OUTCOME==='COMMITTED'&&receipt.ACTOR_ACCESS_ID===ctx.a.ACCESS_ID,'RESULT_UNAVAILABLE');let proof;try{proof=JSON.parse(receipt.RESULT_JSON);}catch(_){U_.fail('INTEGRITY_ERROR');}U_.assert(proof.artifactId===a.artifactId,'INTEGRITY_ERROR');U_.assert(Number.isInteger(e.payload.index)&&e.payload.index>=0&&e.payload.index<a.chunkCount,'INVALID_CHUNK');return {artifactId:a.artifactId,index:e.payload.index,data:a.data[e.payload.index]};});}
    return {export:e=>prepare(e,false),print:e=>prepare(e,true),chunk};
}

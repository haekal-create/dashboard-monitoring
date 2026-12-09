/** User-only reports and verified list descriptors. All source work is under the shared writer lock. */
function Reports_(p, repo, c, auth, mut) {
    const names = [...new Set([...auth.names, ...mut.names, 'DATA_MONITORING_ALAT_BERAT', 'RELASI_LAPORAN_ASET', 'META_LAPORAN', 'MASTER_ALAT_KEBUN', 'MASTER_RINCIAN_ALAT'])];
    const H = Schema_[0].headers;
    const fields = {tanggal:2,rincian:4,expectedTypeLabel:6,tahunPerolehan:7,noMesin:8,noRangka:9,kondisi:10,nilaiMeter:11,faktorKonsumsi:13,satuan:14,statusOperasional:15,operatorInti:16,pembantuOperator:17,sioSim:18,uraianPekerjaan:19,keteranganRusak:20,uraianKegiatan:21,statusPenginput:25};
    function load(e) {
        const db=repo.load(names); mut.ready(db);
        const ctx=auth.guard(db,e.sessionToken,['User Kebun']);
        const reports=db.DATA_MONITORING_ALAT_BERAT;
        U_.assert(reports.length===db.RELASI_LAPORAN_ASET.length && reports.length===db.META_LAPORAN.length,'INTEGRITY_ERROR');
        reports.forEach(r=>{ const id=r[H[0]],rel=U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',id),meta=U_.one(db.META_LAPORAN,'RECORD_ID',id),asset=U_.one(db.MASTER_ALAT_KEBUN,'ID_MASTER_ALAT',rel.ID_MASTER_ALAT);U_.integer(meta.VERSION);U_.assert(asset.KODE_KEBUN===r[H[22]] && asset.RINCIAN===r[H[4]],'INTEGRITY_ERROR'); });
        return {db,ctx};
    }
    function owned(db,ctx,id) { U_.id(id); const r=U_.one(db.DATA_MONITORING_ALAT_BERAT,H[0],id,true);U_.assert(r&&r[H[22]]===ctx.kebun.KODE_KEBUN,'NOT_FOUND');return r; }
    function dto(db,r) {
        const out={}; Object.keys(fields).forEach(k=>out[k]=r[H[fields[k]]]);
        out.tanggal=U_.date(out.tanggal);
        for(const k of ['nilaiMeter','faktorKonsumsi'])out[k]=out[k].toFixed(2).replace('.',',');
        if(out.tahunPerolehan!==null)out.tahunPerolehan=String(out.tahunPerolehan);
        out.assetId=U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',r[H[0]]).ID_MASTER_ALAT;
        return {recordId:r[H[0]],version:U_.one(db.META_LAPORAN,'RECORD_ID',r[H[0]]).VERSION,payload:out,kebunName:r[H[3]],kind:r[H[5]],liter:r[H[12]],inputAt:new Date((r[H[27]]-25569-7/24)*86400000).toISOString()};
    }
    function get(e) { U_.keys(e.payload,['recordId']);return repo.locked(()=>{const {db,ctx}=load(e);return dto(db,owned(db,ctx,e.payload.recordId));}); }
    function attempt(e) { return repo.locked(()=>{
        const {db,ctx}=load(e);U_.assert(['REPORT_CREATE','REPORT_UPDATE','REPORT_DELETE'].includes(e.action),'ACTION_NOT_ALLOWED');U_.id(e.requestId);
        const create=e.action==='REPORT_CREATE',del=e.action==='REPORT_DELETE';
        U_.assert(create?e.targetId===null&&e.expectedVersion===null:typeof e.targetId==='string'&&Number.isSafeInteger(e.expectedVersion)&&e.expectedVersion>0,'INVALID_REQUEST');
        const hash=mut.identity(e,ctx.a.ACCESS_ID),prior=mut.prior(db,e,ctx.a.ACCESS_ID,hash,null);
        if(prior)return prior;
        const old=create?null:owned(db,ctx,e.targetId),meta=old?U_.one(db.META_LAPORAN,'RECORD_ID',e.targetId):null;
        if(meta)U_.assert(meta.VERSION===e.expectedVersion,'VERSION_CONFLICT');
        const confirm=del?'HAPUS':e.payload.statusPenginput==='Selesai'?'SELESAI':null;
        if(confirm){ U_.keys(e.confirmation,['kind','payloadDigest']);U_.assert(e.confirmation.kind===confirm && e.confirmation.payloadDigest===hash,'CONFIRMATION_REQUIRED'); }
        const describe=r=>r?{recordId:r[H[0]],kebun:r[H[22]],tanggal:U_.date(r[H[2]]),rincian:r[H[4]],type:r[H[6]],status:r[H[25]],liter:r[H[12]]}:null;
        const before=describe(old),oldValues=old?H.map(k=>old[k]):null;let after=null,changedFields=[];
        const id=create?p.uuid():e.targetId,version=create?1:meta.VERSION+1;let liter=null;
        if(del){U_.keys(e.payload,[]);for(const [name,row] of [['DATA_MONITORING_ALAT_BERAT',old],['RELASI_LAPORAN_ASET',U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',id)],['META_LAPORAN',meta]])db.requests.push({deleteDimension:{range:{sheetId:Schema_.find(s=>s.name===name).id,dimension:'ROWS',startIndex:row._row,endIndex:row._row+1}}});}
        else {
            const v=e.payload,x=ReportValidation_().validate(v,U_.today(p.now())),a=U_.one(db.MASTER_ALAT_KEBUN,'ID_MASTER_ALAT',v.assetId,true);
            U_.assert(a&&a.KODE_KEBUN===ctx.kebun.KODE_KEBUN && a.RINCIAN===v.rincian,'ASSET_OUT_OF_RANGE','assetId');
            U_.assert(a.BERLAKU_MULAI<=x.date&&(!a.TANGGAL_PENGHAPUSAN||x.date<a.TANGGAL_PENGHAPUSAN),'ASSET_OUT_OF_RANGE','assetId');
            U_.assert(a.TYPE_UNIT===v.expectedTypeLabel,'ASSET_SELECTION_CHANGED','assetId');
            const detail=U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',v.rincian),r=old||Object.fromEntries(H.map(k=>[k,null]));
            for(const k of Object.keys(fields))r[H[fields[k]]]=v[k];
            r[H[2]]=x.date;r[H[5]]=detail.JENIS_ALAT;r[H[6]]=a.TYPE_UNIT;r[H[11]]=x.meter;r[H[13]]=x.factor;r[H[12]]=liter=x.liter;
            r[H[7]]=v.tahunPerolehan===null?null:Number(v.tahunPerolehan);
            if(create){r[H[0]]=id;r[H[3]]=ctx.kebun.NAMA_KEBUN;r[H[22]]=ctx.kebun.KODE_KEBUN;r[H[23]]=ctx.regional.KODE_REGIONAL;r[H[24]]=ctx.regional.KODE_CRO;r[H[26]]=ctx.label;r[H[27]]=U_.serial(p.now());}
            r[H[28]]=U_.serial(p.now());after=describe(r);changedFields=oldValues?H.filter((k,i)=>i!==28&&U_.canonical(oldValues[i])!==U_.canonical(r[k])):[];
            if(create){db.add('DATA_MONITORING_ALAT_BERAT',r);db.add('RELASI_LAPORAN_ASET',{RECORD_ID:id,ID_MASTER_ALAT:a.ID_MASTER_ALAT});db.add('META_LAPORAN',{RECORD_ID:id,VERSION:version});}
            else {db.put('DATA_MONITORING_ALAT_BERAT',r);const rel=U_.one(db.RELASI_LAPORAN_ASET,'RECORD_ID',id);rel.ID_MASTER_ALAT=a.ID_MASTER_ALAT;db.put('RELASI_LAPORAN_ASET',rel);meta.VERSION=version;db.put('META_LAPORAN',meta);}
        }
        const receipt=mut.receipt(db,e,ctx,{recordId:id,committedVersion:version,version,liter},hash,null);
        mut.audit(db,ctx,e.action,id,e.requestId,'Berhasil',{previousVersion:meta?e.expectedVersion:null,version,before,after,changedFields},receipt.event);
        mut.finish(db,['LAPORAN','LOG']);return receipt.value;
    }); }
    function mutate(e) {
        try { return attempt(e); }
        catch (err) {
            if (!['INVALID_FIELD','FUTURE_DATE','ASSET_OUT_OF_RANGE','ASSET_SELECTION_CHANGED','CONFIRMATION_REQUIRED','VERSION_CONFLICT','INVALID_DATE'].includes(err.safeCode)) throw err;
            // Discard the rejected plan; only a safe rejection receipt/audit may commit.
            return repo.locked(()=>{const {db,ctx}=load(e);U_.id(e.requestId);
                const hash=mut.identity(e,ctx.a.ACCESS_ID),prior=mut.prior(db,e,ctx.a.ACCESS_ID,hash,null);if(prior)return prior;
                const r=mut.receipt(db,e,ctx,{code:err.safeCode,field:err.field||null},hash,null,'REJECTED_NO_COMMIT');
                mut.audit(db,ctx,e.action,e.targetId,e.requestId,'Ditolak',{code:err.safeCode},r.event);mut.finish(db,['LOG']);return r.value;
            });
        }
    }
    function filters(view,f) {
        U_.assert(['USER_MONITORING','USER_REKAP'].includes(view),'FORBIDDEN');
        U_.keys(f,view==='USER_MONITORING'?['status','date','month']:['date','month','year']);
        U_.assert(typeof f.date==='string'&&typeof f.month==='string','INVALID_FILTER');
        if(f.date)U_.day(f.date);
        if(view==='USER_MONITORING'){U_.assert(/^\d{4}-(0[1-9]|1[0-2])$/.test(f.month)&&['Semua','Progres','Selesai'].includes(f.status),'INVALID_FILTER');if(f.date)U_.assert(f.date.startsWith(f.month),'INVALID_FILTER');}
        else {U_.assert(typeof f.year==='string'&&/^[1-9]\d{3}$/.test(f.year)&&(!f.month||/^(0[1-9]|1[0-2])$/.test(f.month)),'INVALID_FILTER');if(f.date)U_.assert(f.date.startsWith(f.year)&&(!f.month||f.date.slice(5,7)===f.month),'INVALID_FILTER');}
        return f;
    }
    function project(db,ctx,view,f) {
        let rows=db.DATA_MONITORING_ALAT_BERAT.filter(r=>r[H[22]]===ctx.kebun.KODE_KEBUN);
        const day=U_.today(p.now()),ym=U_.date(day).slice(0,7),cards={today:rows.filter(r=>Math.floor(r[H[27]])===day).length,month:rows.filter(r=>U_.date(Math.floor(r[H[27]])).startsWith(ym)).length};
        rows=rows.filter(r=>{const d=U_.date(r[H[2]]);return (!f.date||d===f.date)&&(view==='USER_MONITORING'?d.startsWith(f.month)&&(f.status==='Semua'||r[H[25]]===f.status):d.startsWith(f.year)&&(!f.month||d.slice(5,7)===f.month));});
        const order=r=>{const d=U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',r[H[4]]);return Kinds_.indexOf(d.JENIS_ALAT)*1000000+d.URUTAN_DALAM_JENIS;};
        rows.sort((a,b)=>view==='USER_MONITORING'?b[H[27]]-a[H[27]]||a[H[0]].localeCompare(b[H[0]]):a[H[2]]-b[H[2]]||order(a)-order(b)||a[H[27]]-b[H[27]]||a[H[0]].localeCompare(b[H[0]]));
        return {rows:rows.map(r=>dto(db,r)),cards};
    }
    function revisions(db){return db.VERSI_SUMBER.filter(r=>['LAPORAN','WILAYAH','RINCIAN','REFERENSI'].includes(r.DOMAIN)).map(r=>[r.DOMAIN,r.REVISION]);}
    function pageResult(d,all,page){U_.assert(Number.isInteger(page)&&page>=1&&page<=Math.max(1,Math.ceil(all.rows.length/d.pageSize)),'INVALID_PAGE');return {...d,rows:all.rows.slice((page-1)*d.pageSize,page*d.pageSize),summary:all.cards,totalCount:all.rows.length,page,columns:d.view==='USER_MONITORING'?['Tanggal','Rincian','Type Unit','Status Penginput','Aksi']:['Tanggal','Kebun','Rincian','Jenis Alat','Type Unit','Kondisi','Nilai Meter','Estimasi Kebutuhan BBM','Faktor Konsumsi BBM','Status Operasional','Operator Inti','Status Penginput']};}
    function view(e,paging){return repo.locked(()=>{
        const {db,ctx}=load(e);U_.assert(p.cache,'RESULT_UNAVAILABLE');let d;
        if(paging){U_.keys(e.payload,['resultId','page']);U_.id(e.payload.resultId);const raw=p.cache.get('report:'+e.payload.resultId);U_.assert(raw,'RESULT_UNAVAILABLE');try{d=JSON.parse(raw);}catch(_){U_.fail('RESULT_UNAVAILABLE');}U_.assert(d.owner===ctx.a.ACCESS_ID&&d.session===ctx.session.SESSION_ID&&d.scope===ctx.kebun.KODE_KEBUN,'FORBIDDEN');U_.assert(p.now()<d.expiresAt&&d.asOfDate===U_.date(U_.today(p.now())),'RESULT_EXPIRED');U_.assert(U_.canonical(d.revisions)===U_.canonical(revisions(db)),'RESULT_STALE');}
        else {U_.keys(e.payload,['view','filters','pageSize']);filters(e.payload.view,e.payload.filters);U_.assert(Number.isInteger(e.payload.pageSize)&&e.payload.pageSize>=1&&e.payload.pageSize<=100,'INVALID_PAGE');d={resultId:p.uuid(),view:e.payload.view,filters:e.payload.filters,pageSize:e.payload.pageSize,owner:ctx.a.ACCESS_ID,session:ctx.session.SESSION_ID,scope:ctx.kebun.KODE_KEBUN,revisions:revisions(db),fetchedAt:new Date(p.now()).toISOString(),expiresAt:Math.min(p.now()+600000,ctx.session.ABSOLUTE_EXPIRES_AT_MS,ctx.session.LAST_ACTIVITY_AT_MS+ctx.session.IDLE_LIMIT_MS),asOfDate:U_.date(U_.today(p.now()))};}
        const all=project(db,ctx,d.view,d.filters),digest=c.hash(U_.canonical(all));
        if(paging)U_.assert(d.digest===digest,'RESULT_STALE');else {d.digest=digest;d.contextHash=c.hash(U_.canonical([d.view,d.filters,d.scope,d.revisions]));p.cache.set('report:'+d.resultId,JSON.stringify(d),600);}
        const result=pageResult(d,all,paging?e.payload.page:1);delete result.owner;delete result.session;delete result.scope;delete result.digest;return result;
    });}
    return {get,mutate,load:e=>view(e,false),page:e=>view(e,true)};
}

/** Read-only Admin/Viewer projections. No report mutation or export facade. */
function Monitoring_(p, repo, c, auth, mut) {
    const views=['EXECUTIVE','ALAT_DASHBOARD','ALAT_DATA','ALAT_REKAP','BBM_DASHBOARD','BBM_REKAP'];
    const H=Schema_[0].headers,conditions=['Baik','Rusak Ringan','Rusak Sedang','Rusak Berat'];
    const base=['year','month','quarter','date','cro','regional','kebun'];
    const tables=['MASTER_KEBUN','MASTER_REGIONAL','VERSI_SUMBER','MASTER_CRO','MASTER_RINCIAN_ALAT','MASTER_ALAT_KEBUN','DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN'];
    const compare=(a,b)=>a===b?0:a<b?-1:1;
    function lookup(rows,key){
        const index=new Map();
        for(const row of rows){
            U_.assert(!index.has(row[key]),'INTEGRITY_ERROR');
            index.set(row[key],row);
        }
        return value=>{
            const row=index.get(value);
            U_.assert(row,'INTEGRITY_ERROR');
            return row;
        };
    }
    function load(e){const access=repo.load([...auth.names,'META_SISTEM']);mut.ready(access);const ctx=auth.guard(access,e.sessionToken,['Admin','Viewer']);const db=repo.load(tables);
        U_.assert(db.DATA_MONITORING_ALAT_BERAT.length===db.RELASI_LAPORAN_ASET.length&&db.DATA_MONITORING_ALAT_BERAT.length===db.META_LAPORAN.length,'INTEGRITY_ERROR');
        const relById=lookup(db.RELASI_LAPORAN_ASET,'RECORD_ID'),metaById=lookup(db.META_LAPORAN,'RECORD_ID');
        const assetById=lookup(db.MASTER_ALAT_KEBUN,'ID_MASTER_ALAT'),kebunByCode=lookup(db.MASTER_KEBUN,'KODE_KEBUN');
        const regionalByCode=lookup(db.MASTER_REGIONAL,'KODE_REGIONAL'),detailByName=lookup(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN');
        db.MASTER_CRO.forEach(x=>U_.integer(x.NOMOR_CRO));
        db.MASTER_RINCIAN_ALAT.forEach(x=>{U_.assert(Kinds_.includes(x.JENIS_ALAT)&&/^#[0-9a-f]{6}$/i.test(x.WARNA_HEX),'INTEGRITY_ERROR');U_.integer(x.URUTAN_DALAM_JENIS);});
        db.MASTER_ALAT_KEBUN.forEach(a=>{U_.date(a.BERLAKU_MULAI);if(a.TANGGAL_PENGHAPUSAN!==null){U_.date(a.TANGGAL_PENGHAPUSAN);U_.assert(a.TANGGAL_PENGHAPUSAN>a.BERLAKU_MULAI,'INTEGRITY_ERROR');}kebunByCode(a.KODE_KEBUN);detailByName(a.RINCIAN);});
        for(const r of db.DATA_MONITORING_ALAT_BERAT){const rel=relById(r[H[0]]),a=assetById(rel.ID_MASTER_ALAT),k=kebunByCode(r[H[22]]),region=regionalByCode(r[H[23]]),detail=detailByName(r[H[4]]);U_.integer(metaById(r[H[0]]).VERSION);
            U_.assert(a.KODE_KEBUN===r[H[22]]&&a.RINCIAN===r[H[4]]&&k.KODE_REGIONAL===r[H[23]]&&region.KODE_CRO===r[H[24]]&&detail.JENIS_ALAT===r[H[5]]&&conditions.includes(r[H[10]])&&['Progres','Selesai'].includes(r[H[25]])&&Number.isFinite(r[H[27]])&&Number.isFinite(r[H[28]]),'INTEGRITY_ERROR');U_.date(r[H[2]]);cents(r[H[11]]);cents(r[H[12]]);cents(r[H[13]]);}
        return {db,ctx,metaById,regionalByCode};
    }
    function cents(n){U_.assert(typeof n==='number'&&Number.isFinite(n)&&n>=0&&Number.isSafeInteger(Math.round(n*100))&&Math.round(n*100)/100===n,'INTEGRITY_ERROR');return BigInt(Math.round(n*100));}
    function decimal(n){U_.assert(n<=BigInt(Number.MAX_SAFE_INTEGER),'DATA_UNAVAILABLE');const out=Number(n)/100;U_.assert(BigInt(Math.round(out*100))===n,'DATA_UNAVAILABLE');return out;}
    function sum(rows){return decimal(rows.reduce((n,r)=>n+cents(r[H[12]]),BigInt(0)));}
    function orderedDetails(db){return db.MASTER_RINCIAN_ALAT.slice().sort((a,b)=>Kinds_.indexOf(a.JENIS_ALAT)-Kinds_.indexOf(b.JENIS_ALAT)||a.URUTAN_DALAM_JENIS-b.URUTAN_DALAM_JENIS||compare(a.NAMA_RINCIAN,b.NAMA_RINCIAN));}
    function referenceData(db){return {today:U_.date(U_.today(p.now())),kinds:Kinds_,conditions,cro:db.MASTER_CRO.slice().sort((a,b)=>a.NOMOR_CRO-b.NOMOR_CRO).map(x=>({code:x.KODE_CRO,number:x.NOMOR_CRO})),regional:db.MASTER_REGIONAL.map(x=>({code:x.KODE_REGIONAL,name:x.NAMA_REGIONAL,cro:x.KODE_CRO})),kebun:db.MASTER_KEBUN.map(x=>({code:x.KODE_KEBUN,name:x.NAMA_KEBUN,regional:x.KODE_REGIONAL})),details:orderedDetails(db).map(x=>({name:x.NAMA_RINCIAN,kind:x.JENIS_ALAT,color:x.WARNA_HEX}))};}
    function references(e){U_.keys(e.payload,[]);return repo.locked(()=>{const {db}=load(e);return referenceData(db);});}
    function validate(db,view,f){U_.assert(views.includes(view),'FORBIDDEN');const extra=view==='EXECUTIVE'?[]:view==='ALAT_DATA'?['kind','rincian','condition','operation','status']:view.startsWith('ALAT_')?['kind','rincian']:['kind'];U_.keys(f,base.concat(extra));
        U_.assert(Object.values(f).every(v=>typeof v==='string')&&/^[1-9]\d{3}$/.test(f.year)&&(!f.month||/^(0[1-9]|1[0-2])$/.test(f.month))&&(!f.quarter||/^[1-4]$/.test(f.quarter))&&!(f.month&&f.quarter),'INVALID_FILTER');
        if(f.date){U_.day(f.date);U_.assert(f.date.startsWith(f.year)&&(!f.month||f.date.slice(5,7)===f.month)&&(!f.quarter||Math.ceil(Number(f.date.slice(5,7))/3)===Number(f.quarter)),'INVALID_FILTER');}
        const cro=f.cro&&U_.one(db.MASTER_CRO,'KODE_CRO',f.cro,true),region=f.regional&&U_.one(db.MASTER_REGIONAL,'KODE_REGIONAL',f.regional,true),estate=f.kebun&&U_.one(db.MASTER_KEBUN,'KODE_KEBUN',f.kebun,true);
        U_.assert((!f.cro||cro)&&(!f.regional||region&&(!f.cro||region.KODE_CRO===f.cro))&&(!f.kebun||estate&&(!f.regional||estate.KODE_REGIONAL===f.regional)&&(!f.cro||U_.one(db.MASTER_REGIONAL,'KODE_REGIONAL',estate.KODE_REGIONAL).KODE_CRO===f.cro)),'INVALID_FILTER');
        U_.assert(!f.kind||Kinds_.includes(f.kind),'INVALID_FILTER');if(f.rincian){const d=U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',f.rincian,true);U_.assert(d&&(!f.kind||d.JENIS_ALAT===f.kind),'INVALID_FILTER');}
        if(view==='ALAT_DATA')U_.assert((!f.condition||conditions.includes(f.condition))&&(!f.operation||['OPERASI','TIDAK OPERASI','STANDBY'].includes(f.operation))&&['Semua','Progres','Selesai'].includes(f.status),'INVALID_FILTER');
    }
    function scope(db,kCode,regional,cro,f){return (!f.kebun||f.kebun===kCode)&&(!f.regional||f.regional===regional)&&(!f.cro||f.cro===cro);}
    function period(r,f){const d=U_.date(r[H[2]]);return d.startsWith(f.year)&&(!f.month||d.slice(5,7)===f.month)&&(!f.quarter||Math.ceil(Number(d.slice(5,7))/3)===Number(f.quarter))&&(!f.date||d===f.date);}
    function reportOrder(db){const ranks=new Map(orderedDetails(db).map((d,i)=>[d.NAMA_RINCIAN,i])),rank=r=>ranks.get(r[H[4]]),croByCode=lookup(db.MASTER_CRO,'KODE_CRO'),cro=r=>croByCode(r[H[24]]).NOMOR_CRO;return (a,b)=>cro(a)-cro(b)||compare(a[H[23]],b[H[23]])||compare(a[H[22]],b[H[22]])||rank(a)-rank(b)||a[H[2]]-b[H[2]]||a[H[27]]-b[H[27]]||compare(a[H[0]],b[H[0]]);}
    function detail(e){U_.keys(e.payload,['recordId']);U_.id(e.payload.recordId);return repo.locked(()=>{const {db}=load(e),r=U_.one(db.DATA_MONITORING_ALAT_BERAT,H[0],e.payload.recordId,true);U_.assert(r,'NOT_FOUND');return {recordId:r[H[0]],version:U_.one(db.META_LAPORAN,'RECORD_ID',r[H[0]]).VERSION,fetchedAt:new Date(p.now()).toISOString(),fields:H.map((label,i)=>({label,value:i===2?U_.date(r[label]):r[label],type:i===2?'date':[27,28].includes(i)?'timestamp':[11,12,13].includes(i)?'decimal':'text'}))};});}
    function project(db,view,f,metaById,regionalByCode){
        const ds=orderedDetails(db).filter(d=>(!f.kind||d.JENIS_ALAT===f.kind)&&(!f.rincian||d.NAMA_RINCIAN===f.rincian));
        let rows=db.DATA_MONITORING_ALAT_BERAT.filter(r=>period(r,f)&&scope(db,r[H[22]],r[H[23]],r[H[24]],f)&&(!f.kind||r[H[5]]===f.kind)&&(!f.rincian||r[H[4]]===f.rincian));
        if(view==='ALAT_DATA')rows=rows.filter(r=>(f.status==='Semua'||r[H[25]]===f.status)&&(!f.condition||r[H[10]]===f.condition)&&(!f.operation||r[H[15]]===f.operation));else rows=rows.filter(r=>r[H[25]]==='Selesai');
        const regional=r=>regionalByCode(r[H[23]]).NAMA_REGIONAL;
        if(view==='ALAT_DATA'){rows.sort((a,b)=>b[H[27]]-a[H[27]]||compare(a[H[0]],b[H[0]]));return {columns:['Tanggal Operasional','Kebun dan Regional','Rincian Alat','Type Unit','Kondisi','Status Operasional','Nilai Meter dan Satuan','Estimasi Kebutuhan BBM','Operator Inti','Status Penginput','Detail'],rows:rows.map(r=>({recordId:r[H[0]],version:metaById(r[H[0]]).VERSION,cells:[U_.date(r[H[2]]),r[H[3]]+' · '+regional(r),r[H[4]],r[H[6]],r[H[10]],r[H[15]],{value:r[H[11]],unit:r[H[14]],type:'decimal'},{value:r[H[12]],unit:'Liter',type:'decimal'},r[H[16]],r[H[25]],null]})),summary:{total:rows.length,progres:rows.filter(r=>r[H[25]]==='Progres').length,selesai:rows.filter(r=>r[H[25]]==='Selesai').length},charts:[]};}
        if(view==='ALAT_REKAP'){rows.sort(reportOrder(db));return {columns:['No','Tanggal Input','Nama Kebun','Rincian','Jenis Alat','Type Unit','Tahun Perolehan','No Mesin','No Rangka','Kondisi','Keterangan Rusak','Nilai Meter','Liter','Faktor Konsumsi BBM','Satuan','Operasi/Tidak Operasi/Standby','Operator Inti','Pembantu Operator','SIO/SIM','Uraian Pekerjaan','Uraian Kegiatan','Regional','CRO'],rows:rows.map((r,i)=>({recordId:r[H[0]],cells:[i+1,U_.date(r[H[2]]),...[3,4,5,6,7,8,9,10,20].map(j=>r[H[j]]),...[11,12,13].map(j=>({value:r[H[j]],type:'decimal'})),...[14,15,16,17,18,19,21].map(j=>r[H[j]]),regional(r),r[H[24]]]})),summary:{total:rows.length},charts:[]};}
        const totalLiter=sum(rows),byKind=Kinds_.filter(k=>!f.kind||k===f.kind).map(label=>({label,value:sum(rows.filter(r=>r[H[5]]===label))})),byDetail=ds.map(d=>({label:d.NAMA_RINCIAN,kind:d.JENIS_ALAT,color:d.WARNA_HEX,value:sum(rows.filter(r=>r[H[4]]===d.NAMA_RINCIAN))}));
        if(view==='BBM_REKAP'){
            const groups=new Map();for(const r of rows){const key=U_.canonical([r[H[2]],r[H[22]],r[H[4]],r[H[6]]]);let g=groups.get(key);if(!g){g={record:r,n:BigInt(0)};groups.set(key,g);}g.n+=cents(r[H[12]]);if(r[H[27]]>g.record[H[27]]||r[H[27]]===g.record[H[27]]&&compare(r[H[0]],g.record[H[0]])<0)g.record=r;}
            const order=reportOrder(db);
            const gs=[...groups.values()].sort((a,b)=>{const x=a.record,y=b.record;return order({...x,[H[27]]:0,[H[0]]:''},{...y,[H[27]]:0,[H[0]]:''})||compare(x[H[6]],y[H[6]]);});
            return {columns:['Tanggal Input','Nama Kebun','Rincian Alat','Jenis Alat','Type Unit','Total Pemakaian BBM'],rows:gs.map(g=>({cells:[U_.date(g.record[H[2]]),g.record[H[3]],g.record[H[4]],g.record[H[5]],g.record[H[6]],{value:decimal(g.n),type:'decimal',unit:'Liter'}]})),summary:{totalLiter,sourceCount:rows.length,groupCount:gs.length},charts:[]};
        }
        if(view==='BBM_DASHBOARD'){let trend=null;if(!f.date&&!f.month){const start=f.quarter?(Number(f.quarter)-1)*3+1:1,count=f.quarter?3:12;trend=Array.from({length:count},(_,i)=>{const month=String(start+i).padStart(2,'0');return {label:f.year+'-'+month,value:sum(rows.filter(r=>U_.date(r[H[2]]).slice(5,7)===month))};});}
            return {columns:[],rows:[],summary:{totalLiter,contributingReports:rows.filter(r=>r[H[12]]>0).length,sourceCount:rows.length},charts:[{kind:'bar',title:'Estimasi Kebutuhan BBM per Jenis Alat',unit:'Liter',data:byKind},{kind:'bar',title:'Estimasi Kebutuhan BBM per Rincian Alat',unit:'Liter',data:byDetail},...(trend?[{kind:'line',title:'Tren Estimasi Kebutuhan BBM per Bulan',unit:'Liter',data:trend}]:[])]};}
        const today=U_.today(p.now()),assets=db.MASTER_ALAT_KEBUN.filter(a=>{const k=U_.one(db.MASTER_KEBUN,'KODE_KEBUN',a.KODE_KEBUN),r=U_.one(db.MASTER_REGIONAL,'KODE_REGIONAL',k.KODE_REGIONAL);return a.BERLAKU_MULAI<=today&&(!a.TANGGAL_PENGHAPUSAN||today<a.TANGGAL_PENGHAPUSAN)&&scope(db,k.KODE_KEBUN,r.KODE_REGIONAL,r.KODE_CRO,f)&&ds.some(d=>d.NAMA_RINCIAN===a.RINCIAN);});
        const counts=conditions.map(label=>({label,value:rows.filter(r=>r[H[10]]===label).length})),assetKinds=Kinds_.map(label=>({label,value:assets.filter(a=>U_.one(db.MASTER_RINCIAN_ALAT,'NAMA_RINCIAN',a.RINCIAN).JENIS_ALAT===label).length}));
        if(view==='EXECUTIVE')return {columns:[],rows:[],summary:{totalLiter,assetsByKind:assetKinds,conditions:counts},charts:[{kind:'bar',title:'Jumlah Aset Saat Ini per Jenis Alat',unit:'aset',data:assetKinds},{kind:'bar',title:'Jumlah Laporan per Kondisi',unit:'laporan Selesai',data:counts}]};
        const matrix=ds.map(d=>({label:d.NAMA_RINCIAN,kind:d.JENIS_ALAT,color:d.WARNA_HEX,assets:assets.filter(a=>a.RINCIAN===d.NAMA_RINCIAN).length,values:conditions.map(k=>rows.filter(r=>r[H[4]]===d.NAMA_RINCIAN&&r[H[10]]===k).length)}));
        return {columns:['Rincian Alat','Jumlah Laporan Selesai',...conditions,'Lihat Data'],rows:matrix.map(d=>({rincian:d.label,kind:d.kind,cells:[d.label,d.values.reduce((a,b)=>a+b,0),...d.values,null]})),summary:{assetsByDetail:matrix.map(d=>({label:d.label,value:d.assets,color:d.color})),subtotals:Kinds_.map(kind=>({kind,values:conditions.map((_,i)=>matrix.filter(d=>d.kind===kind).reduce((n,d)=>n+d.values[i],0))})),total:rows.length},charts:[{kind:'stacked',title:'Jumlah Laporan Selesai per Rincian dan Kondisi',unit:'laporan Selesai',legend:conditions,data:matrix.map(d=>({label:d.label,values:d.values}))}]};
    }
    function revision(db,view){return db.VERSI_SUMBER.filter(r=>['LAPORAN','WILAYAH','RINCIAN','REFERENSI',...(['EXECUTIVE','ALAT_DASHBOARD'].includes(view)?['ASET']:[])].includes(r.DOMAIN)).map(r=>[r.DOMAIN,r.REVISION]);}
    function view(e,paging){return repo.locked(()=>{const {db,ctx,metaById,regionalByCode}=load(e);U_.assert(p.cache,'RESULT_UNAVAILABLE');let d;
        if(paging){U_.keys(e.payload,['resultId','page']);U_.id(e.payload.resultId);const raw=p.cache.get('monitor:'+e.payload.resultId);U_.assert(raw,'RESULT_UNAVAILABLE');try{d=JSON.parse(raw);}catch(_){U_.fail('RESULT_UNAVAILABLE');}U_.assert(d.owner===ctx.a.ACCESS_ID&&d.session===ctx.session.SESSION_ID&&d.role===ctx.role,'FORBIDDEN');U_.assert(p.now()<d.expiresAt&&d.asOfDate===U_.date(U_.today(p.now())),'RESULT_EXPIRED');U_.assert(U_.canonical(d.revisions)===U_.canonical(revision(db,d.view)),'RESULT_STALE');}
        else {U_.keys(e.payload,['view','filters','pageSize']);validate(db,e.payload.view,e.payload.filters);U_.assert(Number.isInteger(e.payload.pageSize)&&e.payload.pageSize>=1&&e.payload.pageSize<=100,'INVALID_PAGE');d={resultId:'monitor-'+p.uuid(),view:e.payload.view,filters:e.payload.filters,pageSize:e.payload.pageSize,owner:ctx.a.ACCESS_ID,session:ctx.session.SESSION_ID,role:ctx.role,revisions:revision(db,e.payload.view),asOfDate:U_.date(U_.today(p.now())),fetchedAt:new Date(p.now()).toISOString(),expiresAt:Math.min(p.now()+600000,ctx.session.ABSOLUTE_EXPIRES_AT_MS,ctx.session.LAST_ACTIVITY_AT_MS+ctx.session.IDLE_LIMIT_MS)};}
        const all=project(db,d.view,d.filters,metaById,regionalByCode),digest=c.hash(U_.canonical(all));if(paging)U_.assert(d.digest===digest,'RESULT_STALE');else {d.digest=digest;d.contextHash=c.hash(U_.canonical([d.view,d.filters,d.revisions]));p.cache.set('monitor:'+d.resultId,JSON.stringify(d),600);if(typeof CachePacket_==='function')CachePacket_(p,c).put('snapshot:'+d.resultId,{descriptor:d,all,references:referenceData(db)},600);}
        const page=paging?e.payload.page:1,total=all.rows.length;U_.assert(Number.isInteger(page)&&page>=1&&page<=Math.max(1,Math.ceil(total/d.pageSize)),'INVALID_PAGE');const out={...d,...all,references:referenceData(db),totalCount:total,page,rows:all.rows.slice((page-1)*d.pageSize,page*d.pageSize)};delete out.owner;delete out.session;delete out.role;delete out.digest;return out;
    });}
    function full(e){U_.keys(e.payload,['resultId']);return repo.locked(()=>{
        const access=repo.load([...auth.names,'META_SISTEM']);mut.ready(access);const ctx=auth.guard(access,e.sessionToken,['Admin','Viewer']);U_.id(e.payload.resultId);
        const packet=CachePacket_(p,c).get('snapshot:'+e.payload.resultId),d=packet.descriptor;
        U_.assert(d.owner===ctx.a.ACCESS_ID&&d.session===ctx.session.SESSION_ID&&d.role===ctx.role,'FORBIDDEN');
        U_.assert(views.includes(d.view)&&p.now()<d.expiresAt&&d.asOfDate===U_.date(U_.today(p.now())),'RESULT_EXPIRED');
        U_.assert(c.hash(U_.canonical(packet.all))===d.digest,'RESULT_UNAVAILABLE');
        return {...d,...packet.all,references:packet.references,totalCount:packet.all.rows.length};
    });}
    return {references,detail,full,load:e=>view(e,false),page:e=>view(e,true)};
}

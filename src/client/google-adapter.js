/* Production transport. No dummy fixtures or fault injection. */
(() => {
  'use strict';
  const authKey='APN28:user-session',queueKey='APN28:logout-pending';
  const mapping={date:'tanggal',detailId:'rincian',assetId:'assetId',year:'tahunPerolehan',engine:'noMesin',frame:'noRangka',condition:'kondisi',meter:'nilaiMeter',factor:'faktorKonsumsi',unit:'satuan',operation:'statusOperasional',operator:'operatorInti',helper:'pembantuOperator',license:'sioSim',job:'uraianPekerjaan',damage:'keteranganRusak',activity:'uraianKegiatan',status:'statusPenginput'};
  const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
  function createGoogleAdapter() {
    let session=null,generation=0,day=new Date(Date.now()+7*3600000).toISOString().slice(0,10),lastActivity=0,revision=0,clockOffset=0,refs={details:[],assets:[]};
    const requests=new Map(),regions=new Map();
    let sessionLost=()=>{};
    const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('APN28:session-events'):null;
    if(channel)channel.onmessage=event=>{if(session&&event.data?.revoked===session.sessionToken.split('.')[0]){clear();sessionLost();}};
    window.addEventListener('storage',event=>{if(event.key!==authKey||!session||!event.oldValue)return;try{if(JSON.parse(event.oldValue).sessionToken===session.sessionToken&&event.newValue!==event.oldValue){clear();sessionLost();}}catch(_){}});
    const fail=(code,extra={})=>{throw Object.assign(new Error(({ALREADY_EXISTS:'Akses Viewer sudah ada. Muat ulang Pengaturan dan gunakan Reset Password Viewer.',OLD_PASSWORD_INVALID:'Password lama tidak sesuai.',PASSWORD_POLICY:'Gunakan password 8–64 karakter sesuai ketentuan.',PASSWORD_CONFIRMATION:'Konfirmasi password tidak sama.',PASSWORD_UNCHANGED:'Password baru harus berbeda dari password lama.',EXPORT_TOO_LARGE:'Keluaran melebihi batas uji. Persempit filter dan coba lagi.',RENDER_FAILED:'Keluaran gagal disiapkan. Silakan coba kembali.',VERSION_CONFLICT:'Laporan berubah di tab lain. Muat ulang dan tinjau kembali.',ASSET_SELECTION_CHANGED:'Label Type berubah. Pilih dan tinjau Type terbaru.',ASSET_OUT_OF_RANGE:'Aset tidak berlaku untuk tanggal dan Rincian ini.',UNKNOWN:'Hasil belum pasti. Periksa status kiriman yang sama.',RESULT_STALE:'Data berubah. Muat Ulang untuk melanjutkan.',RESULT_EXPIRED:'Hasil kedaluwarsa. Muat Ulang.',RESULT_UNAVAILABLE:'Hasil tidak tersedia. Muat Ulang.'})[code]||code),{code,...extra});};
    function clear(){
      generation++;
      if(session){
        sessionStorage.removeItem('APN28:filters:'+session.sessionToken.split('.')[0]);
        for(const storage of [sessionStorage,localStorage]){try{const saved=JSON.parse(storage.getItem(authKey)||'null');if(saved?.sessionToken===session.sessionToken)storage.removeItem(authKey);}catch(_){storage.removeItem(authKey);}}
      }
      session=null;requests.clear();refs={details:[],assets:[]};
    }
    async function rpc(name,payload,extra={},token=session?.sessionToken){
      const g=generation,request={protocolVersion:1,callId:crypto.randomUUID(),payload,...extra};if(token)request.sessionToken=token;
      let r;try {const raw=await new Promise((resolve,reject)=>google.script.run.withSuccessHandler(resolve).withFailureHandler(reject)[name](request));r=ApnGasTransport.decode(raw);}catch(_){fail('UNKNOWN');}
      if(g!==generation)fail('STALE_RESPONSE');
      if(r.serverTimeISO){clockOffset=Date.parse(r.serverTimeISO)-Date.now();day=new Date(Date.parse(r.serverTimeISO)+7*3600000).toISOString().slice(0,10);}
      if(!r.ok){const code=r.error.code;if(['SESSION_INVALID','SESSION_EXPIRED','SESSION_REVOKED','ACCESS_INACTIVE','REGIONAL_INACTIVE','KEBUN_INACTIVE'].includes(code)){clear();fail('SESSION_EXPIRED');}
        if(['UNKNOWN','UNRESOLVED'].includes(r.error.outcome)||r.error.retryMode==='VERIFY_ONLY')fail('UNKNOWN');
        const errors={};for(const [k,v] of Object.entries(r.error.fieldErrors||{})){const field=Object.keys(mapping).find(x=>mapping[x]===k)||(k==='expectedTypeLabel'?'assetId':k);errors[field]=v;}fail(code,{fieldErrors:errors});}
      return r.data;
    }
    function record(r){const out={id:r.recordId,version:r.version,estateName:r.kebunName,kind:r.kind,liters:r.liter,inputAt:r.inputAt,type:r.payload.expectedTypeLabel,detailName:r.payload.rincian};for(const [k,v] of Object.entries(mapping))out[k]=r.payload[v]??'';return out;}
    async function digest(value){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(canonical(value))));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');}
    async function finishLogout(){let cap;try{cap=JSON.parse(sessionStorage.getItem(queueKey)||'null');}catch(_){sessionStorage.removeItem(queueKey);return true;}if(!cap)return true;if(Date.now()+(cap.clockOffset||0)>=cap.expiresAt){sessionStorage.removeItem(queueKey);return 'EXPIRED';}try{const r=await rpc('apiCompleteLogout',{logoutCapability:cap.value},{},null);if(r.revoked){sessionStorage.removeItem(queueKey);return true;}}catch(_){}return false;}
    const adapter={
      onSessionLost(fn){sessionLost=fn;},
      preference(value){const key=session&&'APN28:filters:'+session.sessionToken.split('.')[0];if(!key)return null;if(value){sessionStorage.setItem(key,JSON.stringify(value));return value;}try{return JSON.parse(sessionStorage.getItem(key)||'null');}catch(_){return null;}},
      get today(){return day;},version:()=>revision,
      async loginOptions(){const r=await rpc('apiLoginOptions',{regional:null},{},null);r.regions.forEach(x=>regions.set(x.code,x.name));return {regions:r.regions.map(x=>({id:x.code,name:x.name})),estates:r.estates.map(x=>({id:x.code,name:x.name,regionId:x.regional}))};},
      async estates(regional){const r=await rpc('apiLoginOptions',{regional},{},null);return r.estates.map(x=>({id:x.code,name:x.name,regionId:regional}));},
      async login({regionId=null,estateId=null,password,remember,role='User Kebun'}){
        if((await finishLogout())===false)fail('LOGOUT_UNCONFIRMED');
        const r=await rpc('apiLogin',{path:role==='User Kebun'?'KEBUN':'GLOBAL',role:role==='User Kebun'?null:role,regional:role==='User Kebun'?regionId:null,kebun:role==='User Kebun'?estateId:null,password,remember,loginAttemptId:crypto.randomUUID()},{},null);
        if(r.code!=='LOGIN_OK')fail(r.code||'LOGIN_FAILED');
        generation++;session={...r,regionId,regionName:regions.get(regionId)||regionId};const store=remember?localStorage:sessionStorage;store.setItem(authKey,JSON.stringify(session));
        return {role:r.role,estate:r.kebun?{id:r.kebun.code,name:r.kebun.name}:null,region:{id:regionId,name:session.regionName}};
      },
      async restore(){if((await finishLogout())===false)return null;let saved;try{saved=JSON.parse(sessionStorage.getItem(authKey)||localStorage.getItem(authKey)||'null');}catch(_){clear();return null;}if(!saved)return null;session=saved;try{const r=await rpc('apiSession',{});return {role:r.role,estate:r.kebun?{id:r.kebun.code,name:r.kebun.name}:null,region:{id:saved.regionId,name:saved.regionName||saved.regionId}};}catch(_){clear();return null;}},
      async checkSession(){if(session)await rpc('apiSession',{});},
      async activity(){if(!session||Date.now()-lastActivity<60000)return;lastActivity=Date.now();await rpc('apiActivity',{});},
      async logout(){if(session&&channel)channel.postMessage({revoked:session.sessionToken.split('.')[0]});if(session)sessionStorage.setItem(queueKey,JSON.stringify({value:session.logoutCapability,expiresAt:session.absoluteExpiresAt,clockOffset}));clear();return (await finishLogout())===true;},
      forget(){clear();},
      async masterRead(domain,filters={},page=1){return rpc('apiMasterRead',{domain,regional:null,kebun:null,rincian:null,...filters,page,pageSize:100});},
      async masterMutate(action,payload,targetId,expectedVersion,requestId){
        payload={...payload};
        const visible=Object.fromEntries(Object.entries(payload).filter(([k])=>!['password','confirmation','oldPassword'].includes(k)));
        const extra={action,requestId,targetId,expectedVersion};
        if(!action.endsWith('_CREATE'))extra.confirmation={kind:action,payloadDigest:await digest([1,session.accessId,action,targetId,expectedVersion,visible])};
        try{const r=await rpc('apiMasterMutate',payload,extra);
          if(r.outcome!=='COMMITTED')fail(r.code||'MUTATION_REJECTED');
          return r;
        }finally{for(const k of ['password','confirmation'])if(k in payload)payload[k]='';}
      },
      async exportPrepare(resultId,format,requestId){return format==='PRINT'?rpc('apiPrint',{resultId},{requestId}):rpc('apiExport',{resultId,format},{requestId});},
      async exportBytes(manifest){const g=generation,parts=[];for(let index=0;index<manifest.chunkCount;index++){const r=await rpc('apiExportChunk',{artifactId:manifest.artifactId,index});if(r.artifactId!==manifest.artifactId||r.index!==index)fail('RESULT_UNAVAILABLE');parts.push(r.data);}const encoded=parts.join('');let raw;try{raw=atob(encoded);}catch(_){fail('RESULT_UNAVAILABLE');}const bytes=Uint8Array.from(raw,ch=>ch.charCodeAt(0)),hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');if(g!==generation)fail('STALE_RESPONSE');if(bytes.length!==manifest.bytes||hash!==manifest.sha256)fail('RESULT_UNAVAILABLE');return bytes;},
      async logLoad(filters){return rpc('apiLogLoad',{filters,pageSize:25});},
      async logPage(resultId,page){return rpc('apiLogPage',{resultId,page});},
      async logDetail(eventId){return rpc('apiLogDetail',{eventId});},
      async accessSettings(){return rpc('apiAccessSettings',{});},
      async accessMutate(action,payload,targetId,expectedVersion,requestId){const visible=Object.fromEntries(Object.entries(payload).filter(([k])=>!['password','confirmation','oldPassword'].includes(k)));const extra={action,requestId,targetId,expectedVersion};if(action!=='VIEWER_CREATE')extra.confirmation={kind:action,payloadDigest:await digest([1,session.accessId,action,targetId,expectedVersion,visible])};return rpc('apiAccessMutate',payload,extra);},
      async monitoringReferences(){return rpc('apiMonitoringReferences',{});},
      async monitoringLoad(view,filters){return rpc('apiLoadView',{view,filters,pageSize:25});},
      async monitoringPage(resultId,page){return rpc('apiPage',{resultId,page});},
      async reportDetail(recordId){return rpc('apiReportDetail',{recordId});},
      async references(date=day,rincian=null){const r=await rpc('apiInputReferences',{date,rincian});refs={details:r.details.map(x=>({id:x.name,name:x.name,kind:x.kind,color:x.color})),assets:r.assets.map(x=>({id:x.id,type:x.type,detailId:rincian,start:date,end:null}))};return refs;},
      async get(id,forDelete=false){return record(await rpc(forDelete?'apiReportForDelete':'apiReportForEdit',{recordId:id}));},
      async load(view,filters){const r=await rpc('apiLoadView',{view:view==='monitoring'?'USER_MONITORING':'USER_REKAP',filters,pageSize:25});revision++;return {...r,rows:r.rows.map(record),cards:r.summary,sourceVersion:revision};},
      async page(resultId,page){const r=await rpc('apiPage',{resultId,page});return {...r,rows:r.rows.map(record),cards:r.summary,sourceVersion:revision};},
      async mutate(request){
        let e=requests.get(request.requestId);
        if(!e){const payload={};if(request.action!=='DELETE'){for(const [k,v] of Object.entries(mapping))payload[v]=request.payload[k]===''?null:request.payload[k];payload.expectedTypeLabel=request.payload.expectedTypeLabel||refs.assets.find(a=>a.id===payload.assetId)?.type||'';}
          e={action:'REPORT_'+request.action,requestId:request.requestId,targetId:request.targetId,expectedVersion:request.expectedVersion,payload};
          const kind=request.action==='DELETE'?'HAPUS':payload.statusPenginput==='Selesai'?'SELESAI':null;
          if(kind){e.confirmation={kind,payloadDigest:await digest([1,session.accessId,e.action,e.targetId,e.expectedVersion,payload])};}
          requests.set(request.requestId,e);
        }
        const r=await rpc('apiMutateReport',e.payload,e);revision++;requests.delete(request.requestId);return r;
      },
      async status(requestId){const r=await rpc('apiMutationStatus',{requestId});if(r.outcome==='COMMITTED'){requests.delete(requestId);revision++;return r;}if(['REJECTED','REJECTED_NO_COMMIT'].includes(r.outcome)){requests.delete(requestId);fail(r.code||'MUTATION_REJECTED');}return null;}
    };return adapter;
  }
  window.createGoogleAdapter=createGoogleAdapter;
})();

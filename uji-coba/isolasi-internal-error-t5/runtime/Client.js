'use strict';
const $=id=>document.getElementById(id), K='DUMMY-T5-K1';
let admin=null,user=null,viewer=null,actorId=null,busy=false,uncertain=false,serverDay=null;
const results=[];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
const id=()=>crypto.randomUUID();
function controls(){document.querySelectorAll('button[data-admin]').forEach(b=>b.disabled=!admin||busy||uncertain);document.querySelectorAll('form button').forEach(b=>{if(!b.hasAttribute('data-admin'))b.disabled=busy||uncertain;});}
function record(name,status){results.push({name,status});$('results').textContent=JSON.stringify(results,null,2);}
function assert(value,code){if(!value)throw Error(code);}
function rpc(name,request){return new Promise((resolve,reject)=>google.script.run.withSuccessHandler(raw=>{try{resolve(window.ApnGasTransport.decode(raw));}catch(e){reject(Error('TRANSPORT_UNRESOLVED'));}}).withFailureHandler(()=>reject(Error('TRANSPORT_UNRESOLVED')))[name](request));}
async function raw(name,payload,token,extra={}){const envelope=Object.assign({protocolVersion:1,callId:id(),payload},extra);if(token)envelope.sessionToken=token;const r=await rpc(name,envelope);if(r.serverTimeISO)serverDay=new Date(Date.parse(r.serverTimeISO)+7*3600000).toISOString().slice(0,10);if(r.error&&['COMMIT_UNKNOWN','RNG_UNAVAILABLE'].includes(r.error.code))uncertain=true;return r;}
function checked(r){assert(r.ok,r.error&&r.error.code||'INVALID_RESPONSE');return r.data;}
async function work(fn){if(busy||uncertain)return;busy=true;controls();try{await fn();$('status').textContent='Pemeriksaan selesai.';}catch(e){const code=/^[A-Z0-9_]+$/.test(e.message)?e.message:'CLIENT_CHECK_FAILED';if(code==='TRANSPORT_UNRESOLVED')uncertain=true;record('TERHENTI',code);$('status').textContent='Terhenti: '+code+'. Periksa keadaan sebelum melanjutkan.';}finally{busy=false;controls();}}
async function req(action,payload,targetId=null,expectedVersion=null){const e={action,payload,targetId,expectedVersion,requestId:id()};if(!action.endsWith('_CREATE')){const visible=Object.fromEntries(Object.entries(payload).filter(([k])=>!['password','confirmation','oldPassword'].includes(k)));const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(canonical([1,actorId,action,targetId,expectedVersion,visible]))));e.confirmation={kind:action,payloadDigest:Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')};}return e;}
async function send(e){return raw('apiMasterMutate',e.payload,admin.sessionToken,e);}
async function read(domain){let first=null,rows=[];for(let page=1;;page++){const r=checked(await raw('apiMasterRead',{domain,regional:null,kebun:domain==='ASSET'?K:null,rincian:null,page,pageSize:100},admin.sessionToken));if(!first)first=r;assert(r.totalCount===first.totalCount&&JSON.stringify(r.revisions)===JSON.stringify(first.revisions),'MASTER_CHANGED_RELOAD');rows.push(...r.rows);if(rows.length>=r.totalCount)return Object.assign({},first,{rows});assert(r.rows.length>0,'MASTER_PAGE_MISSING');}}
async function audit(e){return checked(await rpc('ownerAuditEvidence',{action:e.action,requestId:e.requestId}));}
async function replay(e){const first=checked(await send(e)),second=checked(await send(e));assert(second.replayed===true,'REPLAY_EXPECTED');return first;}
async function login(role,pw){const r=checked(await raw('apiLogin',{path:role==='User Kebun'?'KEBUN':'GLOBAL',role:role==='User Kebun'?null:role,regional:role==='User Kebun'?'DUMMY-R01':null,kebun:role==='User Kebun'?K:null,password:pw,remember:false,loginAttemptId:id()}));assert(r.code==='LOGIN_OK',r.code||'LOGIN_NOT_CONFIRMED');return r;}
for(const [form,input,role] of [['adminForm','adminPw','Admin'],['userForm','userPw','User Kebun'],['viewerForm','viewerPw','Viewer']])$(form).onsubmit=ev=>{ev.preventDefault();work(async()=>{let pw=$(input).value;$(input).value='';try{const s=await login(role,pw);if(role==='Admin'){admin=s;const settings=checked(await raw('apiAccessSettings',{},s.sessionToken));actorId=settings.accounts.find(a=>a.role==='Admin').id;}else if(role==='User Kebun'){user=s;const r=await raw('apiMasterRead',{domain:'CRO',regional:null,kebun:null,rincian:null,page:1,pageSize:1},s.sessionToken);assert(!r.ok&&r.error.code==='FORBIDDEN','USER_ROLE_GUARD');}else{viewer=s;const r=await raw('apiAccessSettings',{},s.sessionToken);assert(!r.ok&&r.error.code==='FORBIDDEN','VIEWER_ROLE_GUARD');}record('Login dan batas role '+role,'PASS');}finally{pw='';}});};
let phase='IDLE';
async function step(name,fn){phase=name;record(name,'START');const value=await fn();record(name,'PASS');return value;}
async function evidence(){return checked(await rpc('ownerRecoveryEvidence',{}));}
$('precheck').onclick=()=>work(async()=>{const v=await step('PRECHECK',evidence);for(const s of v.steps)record(s.name,s.status+(s.category?'_'+s.category:''));assert(!v.pending,'COMMIT_PENDING');record('STATE_VERSION_'+v.version+'_END_'+(v.end===null?'NULL':'SET'),'PASS');});
async function targeted(){
 assert(admin&&user&&viewer,'LOGIN_ALL_ROLES_FIRST');const before=await step('RECOVERY_EVIDENCE',evidence);assert(!before.pending&&before.version===5&&before.end===null,'RECOVERY_STATE_CHANGED');
 const replayed=await step('OLD_SCHEDULE_REPLAY',async()=>checked(await send(before.replay)));assert(replayed.replayed===true,'REPLAY_EXPECTED');
 const after=await step('VERIFY_OLD_REPLAY',evidence);assert(after.version===5&&after.end===null&&after.scheduleAuditCount===1&&after.scheduleReceiptCount===1,'OLD_REPLAY_CHANGED_STATE');
 await step('ASSET_READ',()=>read('ASSET'));
 const stale=before.stale||await req('ASSET_CORRECT',{type:'STALE',start:'2026-11-07'},before.replay.targetId,1);
 await step('STALE_VERSION',async()=>{for(let i=0;i<2;i++){const r=await send(stale);assert(!r.ok&&r.error.code==='VERSION_CONFLICT','STALE_VERSION_ACCEPTED');}});
 const rejected=await step('STALE_EVIDENCE',evidence);assert(rejected.staleAuditCount===1&&rejected.version===5&&rejected.end===null,'STALE_CHANGED_STATE');
 const cap={logoutCapability:user.logoutCapability},sid=user.sessionToken.split('.')[0];
 await step('LOGOUT_CAPABILITY',async()=>{checked(await raw('apiCompleteLogout',cap));assert(checked(await raw('apiCompleteLogout',cap)).replayed===true,'LOGOUT_REPLAY');});
 const a=await step('LOGOUT_AUDIT',async()=>checked(await rpc('ownerAuditEvidence',{action:'LOGOUT',sessionId:sid})));assert(a.count===1&&a.verified&&a.role==='User Kebun'&&a.kebun===K&&a.actorMatchesSession,'LOGOUT_ACTOR');
 await step('LOGOUT_ISOLATION',async()=>{assert(!(await raw('apiSession',{},user.sessionToken)).ok,'LOGOUT_SESSION_VALID');checked(await raw('apiSession',{},admin.sessionToken));checked(await raw('apiSession',{},viewer.sessionToken));});user=null;
 const state=await step('FINAL_STATE',async()=>checked(await rpc('ownerRuntimeState',{})));assert(state.ready&&!state.pending&&state.reportCount===0,'FINAL_STATE');record('F-03_IDENTITAS_REPLAY_ISOLASI','PASS');
}
$('suite').onclick=()=>work(targeted);
$('logout').onclick=()=>work(async()=>{for(const s of [user,viewer,admin])if(s){checked(await raw('apiCompleteLogout',{logoutCapability:s.logoutCapability}));assert(!(await raw('apiSession',{},s.sessionToken)).ok,'SESSION_STILL_VALID');}admin=null;user=null;viewer=null;actorId=null;const s=checked(await rpc('ownerRuntimeState',{}));assert(!s.pending,'COMMIT_PENDING');record('CLEANUP_SESSIONS_PENDING_FALSE','PASS');});
$('download').onclick=()=>{const blob=new Blob([JSON.stringify({instrument:'APN28_T5_ISOLATION_DUMMY',phase,results},null,2)],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='HASIL_ISOLASI_T5.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
controls();

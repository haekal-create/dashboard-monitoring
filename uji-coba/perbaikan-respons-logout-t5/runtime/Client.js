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
async function raw(name,payload,token,extra={}){const envelope=Object.assign({protocolVersion:1,callId:id(),payload},extra);if(token)envelope.sessionToken=token;const r=await rpc(name,envelope);if(r.serverTimeISO)serverDay=new Date(Date.parse(r.serverTimeISO)+7*3600000).toISOString().slice(0,10);if(r.error&&(r.error.outcome==='UNKNOWN'||['COMMIT_UNKNOWN','RNG_UNAVAILABLE'].includes(r.error.code)))uncertain=true;return r;}
function checked(r){assert(r.ok,r.error&&r.error.code||'INVALID_RESPONSE');return r.data;}
async function work(fn,readOnly=false){if(busy||(uncertain&&!readOnly))return;busy=true;controls();try{await fn();$('status').textContent='Pemeriksaan selesai.';}catch(e){const code=/^[A-Z0-9_]+$/.test(e.message)?e.message:'CLIENT_CHECK_FAILED';if(code==='TRANSPORT_UNRESOLVED')uncertain=true;record('TERHENTI',code);$('status').textContent='Terhenti: '+code+'. Periksa keadaan sebelum melanjutkan.';}finally{busy=false;controls();}}
async function req(action,payload,targetId=null,expectedVersion=null){const e={action,payload,targetId,expectedVersion,requestId:id()};if(!action.endsWith('_CREATE')){const visible=Object.fromEntries(Object.entries(payload).filter(([k])=>!['password','confirmation','oldPassword'].includes(k)));const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(canonical([1,actorId,action,targetId,expectedVersion,visible]))));e.confirmation={kind:action,payloadDigest:Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')};}return e;}
async function send(e){return raw('apiMasterMutate',e.payload,admin.sessionToken,e);}
async function read(domain){let first=null,rows=[];for(let page=1;;page++){const r=checked(await raw('apiMasterRead',{domain,regional:null,kebun:domain==='ASSET'?K:null,rincian:null,page,pageSize:100},admin.sessionToken));if(!first)first=r;assert(r.totalCount===first.totalCount&&JSON.stringify(r.revisions)===JSON.stringify(first.revisions),'MASTER_CHANGED_RELOAD');rows.push(...r.rows);if(rows.length>=r.totalCount)return Object.assign({},first,{rows});assert(r.rows.length>0,'MASTER_PAGE_MISSING');}}
async function audit(e){return checked(await rpc('ownerAuditEvidence',{action:e.action,requestId:e.requestId}));}
async function replay(e){const first=checked(await send(e)),second=checked(await send(e));assert(second.replayed===true,'REPLAY_EXPECTED');return first;}
async function login(role,pw){const r=checked(await raw('apiLogin',{path:role==='User Kebun'?'KEBUN':'GLOBAL',role:role==='User Kebun'?null:role,regional:role==='User Kebun'?'DUMMY-R01':null,kebun:role==='User Kebun'?K:null,password:pw,remember:false,loginAttemptId:id()}));assert(r.code==='LOGIN_OK',r.code||'LOGIN_NOT_CONFIRMED');return r;}
let peer=null,phase='IDLE';
const traces=[];
for(const [form,input,role] of [['adminForm','adminPw','Admin'],['userForm','userPw','User Kebun'],['viewerForm','viewerPw','Viewer']])$(form).onsubmit=ev=>{ev.preventDefault();work(async()=>{let pw=$(input).value;$(input).value='';try{assert(role==='Admin'?!admin:role==='Viewer'?!viewer:!user&&!peer,'ALREADY_LOGGED_IN');const s=await login(role,pw);if(role==='Admin')admin=s;else if(role==='Viewer')viewer=s;else{user=s;peer=await login(role,pw);}record('LOGIN_'+role,'PASS');}finally{pw='';}});};
async function observe(s){return checked(await rpc('ownerLogoutEvidence',{sessionId:s.sessionToken.split('.')[0]}));}
async function logoutTrace(s,name){phase=name;record(name,'START');const response=await rpc('ownerLogoutDiagnostic',{logoutCapability:s.logoutCapability});if(!response.ok){traces.push({name,applicationOk:false,code:response.error.code,stage:response.error.stage||'BOUNDARY',category:response.error.category||'DIAGNOSTIC_UNAVAILABLE'});throw Error(response.error.code);}const t=response.data;traces.push({name,...t});if(t.pending||t.outcome==='UNKNOWN'||['INTERNAL_ERROR','COMMIT_UNKNOWN','RNG_UNAVAILABLE'].includes(t.code))uncertain=true;assert(t.applicationOk,t.code);assert(t.revoked,'NOT_REVOKED');record(name,'PASS');return t;}
async function invalid(s){const r=await raw('apiSession',{},s.sessionToken);assert(!r.ok&&['SESSION_EXPIRED','SESSION_REVOKED'].includes(r.error.code),'REVOKED_SESSION_VALID');}
$('precheck').onclick=()=>work(async()=>{const s=checked(await rpc('ownerRuntimeState',{}));assert(s.ready&&!s.pending,'PENDING_OR_NOT_READY');record('STATE_PENDING_FALSE','PASS');},true);
async function logoutSuite(){
 assert(admin&&viewer&&user&&peer,'LOGIN_ALL_ROLES_FIRST');
 assert((await logoutTrace(user,'ACTIVE_FIRST')).replayed===false,'UNEXPECTED_REPLAY');
 let e=await observe(user);assert(e.revoked&&e.auditCount===1&&e.actorMatches&&e.targetMatches&&!e.pending,'FIRST_EVIDENCE');record('FIRST_ACTOR_AUDIT_ONCE','PASS');
 assert((await logoutTrace(user,'RETRY_IDENTICAL')).replayed===true,'REPLAY_EXPECTED');
 assert((await logoutTrace(user,'ALREADY_REVOKED')).replayed===true,'REPLAY_EXPECTED');
 e=await observe(user);assert(e.auditCount===1&&!e.pending,'DUPLICATE_AUDIT');await invalid(user);
 for(const s of [peer,admin,viewer])checked(await raw('apiSession',{},s.sessionToken));record('SAME_ACCOUNT_AND_OTHER_ROLES_ISOLATED','PASS');
 phase='SIMULATED_RESPONSE_DISCARD';record(phase,'START');
 // Controlled client simulation; transport remains connected. No replacement action.
 await rpc('ownerLogoutDiagnostic',{logoutCapability:peer.logoutCapability});
 e=await observe(peer);assert(e.revoked&&e.auditCount===1&&e.actorMatches&&e.targetMatches&&!e.pending,'DISCARD_VERIFY_FAILED');record('SIMULATED_RESPONSE_DISCARD_VERIFIED','PASS');
 assert((await logoutTrace(peer,'RETRY_SAME_CAPABILITY_AFTER_DISCARD')).replayed===true,'REPLAY_EXPECTED');await invalid(peer);
 e=await observe(peer);assert(e.auditCount===1&&!e.pending,'DUPLICATE_AUDIT');
 const state=checked(await rpc('ownerRuntimeState',{}));assert(state.ready&&!state.pending,'FINAL_PENDING');record('GOOGLE_LOGOUT_VARIATIONS','PASS');
}
$('suite').onclick=()=>work(logoutSuite);
$('logout').onclick=()=>work(async()=>{for(const s of [user,peer,viewer,admin])if(s){await logoutTrace(s,'CLEANUP');await invalid(s);const e=await observe(s);assert(e.revoked&&e.auditCount===1&&!e.pending,'CLEANUP_EVIDENCE');}user=null;peer=null;admin=null;viewer=null;const state=checked(await rpc('ownerRuntimeState',{}));assert(!state.pending,'FINAL_PENDING');record('CLEANUP_SESSIONS_PENDING_FALSE','PASS');});
$('download').onclick=()=>{const blob=new Blob([JSON.stringify({instrument:'APN28_LOGOUT_DIAGNOSTIC_DUMMY',phase,results,traces,limits:'Respons diabaikan adalah simulasi client; tidak membuktikan gangguan jaringan nyata.'},null,2)],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='HASIL_LOGOUT_DIAGNOSTIC_T5.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
controls();

$('verify').onclick=()=>work(async()=>{for(const [name,s] of [['User',user],['Peer',peer],['Viewer',viewer],['Admin',admin]])if(s){const e=await observe(s);traces.push({name:'VERIFY_'+name,...e});record('VERIFY_'+name,'READ_ONLY');}},true);

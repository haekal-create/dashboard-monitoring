'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module');
const root=path.resolve(__dirname,'../..'),file=path.join(root,'uji-coba/tahap-5/tests/backend.test.cjs');
let prefix=fs.readFileSync(file,'utf8').split("test('BOOT-01")[0];
prefix=prefix.replace("require('./fake-google.cjs')","require("+JSON.stringify(path.join(__dirname,'fake-google.cjs'))+")").replace("'Masters','App'","'Masters','ReportValidation','Reports','Monitoring','App'");
const h=new Function('require','__dirname',prefix+'\nreturn {boot,admin,addK,addA,mutate,ok,call,userLogin,login,request,password};')(createRequire(file),path.dirname(file));
const payload=a=>({tanggal:'2026-06-01',rincian:'GENSET',assetId:a,expectedTypeLabel:'GNS-001',tahunPerolehan:null,noMesin:'00123',noRangka:null,kondisi:'Baik',nilaiMeter:'1,01',faktorKonsumsi:'0,50',satuan:'JAM',statusOperasional:'OPERASI',operatorInti:null,pembantuOperator:null,sioSim:null,uraianPekerjaan:null,keteranganRusak:null,uraianKegiatan:null,statusPenginput:'Progres'});
function prepared(){const f=h.boot(),admin=h.admin(f);h.addK(f,admin);h.addK(f,admin,'DUMMY-K2');const a=h.addA(f,admin);h.ok(h.mutate(f,admin,'VIEWER_CREATE',{password:h.password,confirmation:h.password}));const user=h.ok(h.userLogin(f)),other=h.ok(h.userLogin(f,'DUMMY-K2')),viewer=h.ok(h.login(f,h.password,'Viewer'));return {f,admin,user,other,viewer,a:a.targetId};}
function request(x,action='REPORT_CREATE',patch={},id=null,version=null,requestId){const p=action==='REPORT_DELETE'?{}:{...payload(x.a),...patch},e=h.request(x.f,x.admin,action,p,id,version,requestId); // confirmation hash must bind the User access, not Admin
 const crypto=require('node:crypto'),canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
 e.sessionToken=x.user.sessionToken;
 if(action==='REPORT_DELETE'||p.statusPenginput==='Selesai')e.confirmation={kind:action==='REPORT_DELETE'?'HAPUS':'SELESAI',payloadDigest:crypto.createHash('sha256').update(JSON.stringify(canonical([1,x.user.accessId,action,id,version,p]))).digest('hex')};
 return e;}
const send=(x,e)=>x.f.app.call('apiMutateReport',e),ok=h.ok;
const get=(x,id,token=x.user.sessionToken)=>h.call(x.f,'apiReportForEdit',{recordId:id},{sessionToken:token});
const view=(x,filters={status:'Semua',date:'',month:'2026-06'},name='monitoring',size=25)=>h.call(x.f,'apiLoadView',{view:name==='monitoring'?'USER_MONITORING':'USER_REKAP',filters,pageSize:size},{sessionToken:x.user.sessionToken});

module.exports={h,prepared,request,send,get,view,payload,ok};

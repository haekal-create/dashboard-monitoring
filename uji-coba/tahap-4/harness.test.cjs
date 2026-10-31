// Pemeriksaan lokal dengan layanan tiruan; bukan hasil Apps Script/Sheets.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const props=new Map();let calls=0,apiError=null,witness='tx';
const context=vm.createContext({console:{log(){}},PropertiesService:{getScriptProperties:()=>({
  getProperty:k=>props.get(k)||null,setProperty:(k,v)=>props.set(k,v),deleteProperty:k=>props.delete(k)
})},Sheets:{Spreadsheets:{batchUpdate:()=>{calls++;if(apiError)throw apiError;},Values:{batchGet:(_id,options)=>({valueRanges:options.ranges.map(()=>({values:[['LAST_COMMIT_TX_ID',JSON.stringify(witness)]]}))})}}}});
for(const file of ['Preflight.gs','Schema.gs','Transactions.gs','Diagnostics.gs'])
  vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),context,{filename:file});
const run=code=>vm.runInContext(code,context);
assert.equal(run('labEstimate_("5,00","2,00")'),10);
assert.equal(run('labEstimate_("0,00","2,00")'),0);
assert.equal(run('labEstimate_("1,01","0,50")'),0.51);
for(const v of ['', '5.00','-1','1e3','NaN','1,234'])
  assert.throws(()=>run('labDecimalCents_('+JSON.stringify(v)+')'));
assert.equal(run('labSchema_().length'),18);
assert.equal(run('labSchema_()[0].headers.length'),29);
assert.equal(run('labSchema_()[1].headers.length'),2);
run('labDispatch_([],"tx",false,false)');assert.equal(props.size,0);
apiError=new Error('Transport timeout');
assert.throws(()=>run('labDispatch_([],"tx",false,false)'),/COMMIT_UNKNOWN/);
assert.ok(props.has('WRITE_FENCE_JSON'));const before=calls;
assert.throws(()=>run('labDispatch_([],"other",false,false)'),/COMMIT_UNKNOWN/);
assert.equal(calls,before);
// Menghapus Map tiruan untuk isolasi skenario, bukan fence Google.
props.clear();apiError=null;
assert.throws(()=>run('labDispatch_([],"tx",true,false)'),/SIMULATED_RESPONSE_LOST/);
witness='different';assert.throws(()=>run('labResolveFence_()'),/COMMIT_UNKNOWN/);
assert.ok(props.has('WRITE_FENCE_JSON'));
witness='tx';run('labResolveFence_()');assert.equal(props.size,0);
apiError=new Error('Invalid requests[9].updateCells: No sheet with id: -999');
assert.throws(()=>run('labDispatch_([],"tx",false,true)'),/DEFINITE_REJECT/);
assert.equal(props.size,0);
apiError=new Error('Panggilan API gagal: Invalid requests[9].updateCells: No grid with id: -999');
assert.throws(()=>run('labDispatch_([],"tx",false,true)'),/DEFINITE_REJECT/);
assert.equal(props.size,0);
apiError=new Error('Invalid requests[9].updateCells: No grid with id: 100');
assert.throws(()=>run('labDispatch_([],"tx",false,true)'),/COMMIT_UNKNOWN/);
assert.ok(props.has('WRITE_FENCE_JSON'));
// Pemulihan teknis hanya boleh menyentuh insiden setup yang sudah ditinjau.
props.clear();
context.ScriptApp={getScriptId:()=>run('LAB_TARGET.scriptId')};
let activeOwner=true,opened=0;
context.Session={getEffectiveUser:()=>({getEmail:()=>run('LAB_TARGET.owner')}),getActiveUser:()=>({getEmail:()=>activeOwner?run('LAB_TARGET.owner'):''})};
const sheet={getSheetId:()=>0,getLastRow:()=>0};
const ss={getId:()=>run('LAB_TARGET.spreadsheetId'),getSheets:()=>[sheet]};
context.SpreadsheetApp={getActiveSpreadsheet:()=>ss,openById:()=>{opened++;return ss;}};
context.LockService={getScriptLock:()=>({waitLock(){},releaseLock(){}})};
props.set('DB_ID',run('LAB_TARGET.spreadsheetId'));props.set('ENVIRONMENT','TEST');
const fence={phase:'DISPATCH_POSSIBLE',txId:'original-incident',at:Date.parse('2026-10-28T08:02:42+07:00')};
props.set('WRITE_FENCE_JSON',JSON.stringify({...fence,at:0}));
assert.throws(()=>run('runLabResolveKnownSetupRejection()'),/OTHER_INCIDENT_FENCE/);
props.set('WRITE_FENCE_JSON',JSON.stringify(fence));apiError=new Error('Transport timeout');
assert.throws(()=>run('runLabResolveKnownSetupRejection()'),/REJECTION_NOT_PROVEN/);
assert.ok(props.has('WRITE_FENCE_JSON'));assert.ok(!props.has('RECOVERY_SETUP_20261028'));
apiError=new Error('Panggilan API gagal: Invalid requests[0].updateSpreadsheetProperties: Unsupported locale: id_ID');
run('runLabResolveKnownSetupRejection()');
assert.ok(!props.has('WRITE_FENCE_JSON'));assert.ok(props.has('RECOVERY_SETUP_20261028'));
assert.equal(JSON.parse(props.get('RECOVERY_SETUP_20261028')).incidentFence.txId,'original-incident');
run('runLabResolveKnownSetupRejection()');
activeOwner=false;
assert.throws(()=>run('requireLabTarget_()'),/LAB_TARGET_MISMATCH/);assert.equal(opened,0);
activeOwner=true;context.SpreadsheetApp.getActiveSpreadsheet=()=>null;
run('requireLabTarget_()');assert.equal(opened,1);
console.log('PASS lokal: angka, schema 18/29/2, fence ambigu, blokir dispatch, saksi cocok/tidak cocok, penolakan probe. Bukan bukti provider.');

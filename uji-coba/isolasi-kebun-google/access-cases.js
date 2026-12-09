/* Fixed negative requests. No live record IDs, arbitrary RPC or credentials in evidence. */
function verificationCases(role,date,foreignRecord='e4eb1bbd-3b89-45be-9505-6e574eda728f') {
  const missing='verification-nonexistent-record',list=[];
  const add=(name,payload,extra={},expected='FORBIDDEN')=>list.push({name,payload,extra,expected});
  if(role==='Admin'||role==='Viewer') {
    add('apiReportForEdit',{recordId:missing});
    add('apiReportForDelete',{recordId:missing});
    for(const action of ['REPORT_CREATE','REPORT_UPDATE','REPORT_DELETE'])add('apiMutateReport',{}, {action,targetId:action==='REPORT_CREATE'?null:missing,expectedVersion:action==='REPORT_CREATE'?null:1});
    add('apiInputReferences',{date,rincian:'GENSET'});
  }
  if(role==='Viewer'||role==='User Kebun') {
    add('apiMasterRead',{domain:'CRO',regional:null,kebun:null,rincian:null,page:1,pageSize:25});
    add('apiMasterMutate',{type:'VERIFICATION DUMMY',start:date},{action:'ASSET_CORRECT',targetId:'verification-nonexistent-asset',expectedVersion:1,confirmation:{kind:'ASSET_CORRECT',payloadDigest:'invalid-digest'}});
    add('apiAccessSettings',{});
    add('apiLogLoad',{filters:{from:date,to:date,role:'',activity:'',kebun:''},pageSize:25});
  }
  if(role==='User Kebun') {
    add('apiExport',{resultId:'verification-nonexistent-result',format:'PDF'});
    add('apiPrint',{resultId:'verification-nonexistent-result'});
    add('apiMonitoringReferences',{});
  }
  if(role==='User Kebun'){
    for(const name of ['apiReportForEdit','apiReportForDelete'])add(name,{recordId:foreignRecord},{},'NOT_FOUND');
    for(const action of ['REPORT_UPDATE','REPORT_DELETE'])add('apiMutateReport',{}, {action,targetId:foreignRecord,expectedVersion:1},'NOT_FOUND');
  }
  return list;
}
if(typeof module!=='undefined')module.exports=verificationCases;

/** Harness transaksi DUMMY, tidak menerima payload dari web atau role aplikasi. */
function labReport_(id, meter, createdAt) {
  const now = Date.now()/86400000+25569+7/24;
  return [id,null,46320,'Kebun DUMMY','GENSET','MESIN','GNS-DUMMY-001',null,'00123',null,'Baik',
    Number(labDecimalCents_(meter))/100,labEstimate_(meter,'2,00'),2,'JAM','OPERASI',null,null,null,
    '=TEKS DUMMY BUKAN FORMULA',null,'Kegiatan DUMMY','DUMMY-K1','DUMMY-R1','DUMMY-C1','Selesai','LAB DUMMY',createdAt||now,now];
}
/** Canonical tuple tetap untuk fixture terkontrol; bukan serializer API produksi. */
function labMutate_(requestId, action, target, version, meter, loseResponse, invalidProbe) {
  requireLabTarget_();
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    labResolveFence_();
    const p = PropertiesService.getScriptProperties();
    labAssert_(p.getProperty('DB_ID')===LAB_TARGET.spreadsheetId && p.getProperty('ENVIRONMENT')==='TEST','LAB_CONFIG_MISMATCH');
    const hash = labHash_(JSON.stringify([1,'LAB_DUMMY','DUMMY-K1',action,target,version,meter]));
    const tables=labReadTables_(['HASIL_KIRIMAN','DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN','VERSI_SUMBER']);
    const receipts = tables.HASIL_KIRIMAN;
    const prior = receipts.slice(1).find(function(r){return r[0]===requestId;});
    if (prior) { labAssert_(prior[6]===hash,'REQUEST_REUSE_MISMATCH'); return JSON.parse(prior[9]); }
    const reports = tables.DATA_MONITORING_ALAT_BERAT;
    const relations = tables.RELASI_LAPORAN_ASET;
    const metas = tables.META_LAPORAN;
    const idx = reports.findIndex(function(r){return r[0]===target;});
    let next = 1;
    if (action!=='CREATE') {
      labAssert_(idx>0,'NOT_FOUND');
      const meta=metas.find(function(r){return r[0]===target;});
      labAssert_(meta && meta[1]===version,'VERSION_CONFLICT'); next=version+1;
    } else labAssert_(idx<0,'RECORD_EXISTS');
    const tx=Utilities.getUuid(), event=Utilities.getUuid(), now=Date.now();
    const result={recordId:target,version:next,action:action,outcome:'COMMITTED'};
    const req=[];
    if (action==='CREATE') {
      req.push(labAppend_(100,[labReport_(target,meter)]),labAppend_(101,[[target,'DUMMY-A1']]),labAppend_(102,[[target,next]]));
    } else if (action==='UPDATE') {
      req.push(labWrite_(100,idx,[labReport_(target,meter,reports[idx][27])]),
        labWrite_(102,metas.findIndex(function(r){return r[0]===target;}),[[target,next]]));
    } else if (action==='DELETE') {
      [[100,reports],[101,relations],[102,metas]].forEach(function(pair){
        const row=pair[1].findIndex(function(r){return r[0]===target;}); labAssert_(row>0,'RELATION_MISSING');
        req.push({deleteDimension:{range:{sheetId:pair[0],dimension:'ROWS',startIndex:row,endIndex:row+1}}});
      });
    } else throw new Error('INVALID_ACTION');
    req.push(labAppend_(103,[[requestId,action,'LAB_DUMMY','["DUMMY-K1"]',target,version,hash,'COMMITTED',next,JSON.stringify(result),event,tx,now]]));
    req.push(labAppend_(115,[[event,now,Math.floor(now/86400000+25569+7/24),Utilities.formatDate(new Date(now),'Asia/Jakarta','HH:mm:ss'),
      null,'Pengelola teknis — DUMMY',null,true,'DUMMY-K1',action,'LAB',target,requestId,'Berhasil',JSON.stringify({baseVersion:version,resultVersion:next})]]));
    const sources=tables.VERSI_SUMBER;
    ['LAPORAN','LOG'].forEach(function(domain){const i=sources.findIndex(function(r){return r[0]===domain;});req.push(labWrite_(116,i,[[domain,sources[i][1]+1,now]]));});
    req.push(labWrite_(117,5,[['LAST_COMMIT_TX_ID',JSON.stringify(tx)]]));
    if(invalidProbe) req.push(labWrite_(-999,0,[['INVALID DUMMY']]));
    labDispatch_(req,tx,loseResponse,invalidProbe);
    return result;
  } finally {lock.releaseLock();}
}
function labExpectError_(fn, code) { let message='';try{fn();}catch(e){message=e.message;}labAssert_(message===code,'EXPECTED_'+code+'_GOT_'+message); }
function labCounts_() {
  const names=['DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN','HASIL_KIRIMAN','ACTIVITY_LOG'];
  const tables=labReadTables_(names);
  return names.map(function(n){labAssert_(tables[n].length>0,'MISSING_HEADER');return tables[n].length-1;});
}

/** Jalankan berulang memakai request/record baru; tidak membersihkan receipt/audit. */
function runLabTransactions() {
  requireLabTarget_(); labVerifySchema_();
  const start=Date.now(), prefix='DUMMY-'+Utilities.getUuid(), id=prefix+'-R', req=prefix+'-C';
  const results=[];
  function pass(name) {results.push(name);console.log(JSON.stringify({test:name,status:'PASS'}));}
  const before=labCounts_();
  labMutate_(req,'CREATE',id,null,'5,00',false,false);
  labAssert_(JSON.stringify(labCounts_())===JSON.stringify(before.map(function(n){return n+1;})),'CREATE_COUNTS');
  const row=labRows_('DATA_MONITORING_ALAT_BERAT').find(function(r){return r[0]===id;});
  labAssert_(row.length===29 && row[11]===5 && row[12]===10 && row[8]==='00123' && row[19]==='=TEKS DUMMY BUKAN FORMULA','CELL_TYPES');
  pass('T4-02_NUMERIC_AND_LITERAL_CELLS');
  const snapshot=JSON.stringify(labCounts_());
  labMutate_(req,'CREATE',id,null,'5,00',false,false);
  labAssert_(JSON.stringify(labCounts_())===snapshot,'RETRY_DUPLICATED');
  labExpectError_(function(){labMutate_(req,'CREATE',id,null,'6,00',false,false);},'REQUEST_REUSE_MISMATCH');
  pass('T4-04_RETRY_BOUND_TO_CONTENT');
  labMutate_(prefix+'-U','UPDATE',id,1,'0,00',false,false);
  labExpectError_(function(){labMutate_(prefix+'-STALE','UPDATE',id,1,'1,00',false,false);},'VERSION_CONFLICT');
  const edited=labRows_('DATA_MONITORING_ALAT_BERAT').find(function(r){return r[0]===id;});
  labAssert_(edited[12]===0 && edited[27]===row[27],'UPDATE_ID_TIME_OR_ZERO');pass('T4-04_VERSION_AND_ZERO');
  const invalidBefore=JSON.stringify(labCounts_());
  labExpectError_(function(){labMutate_(prefix+'-BAD','CREATE',prefix+'-BAD-R',null,'5,00',false,true);},'DEFINITE_REJECT');
  labAssert_(JSON.stringify(labCounts_())===invalidBefore,'PARTIAL_BATCH');pass('T4-03_INVALID_BATCH_ATOMIC');
  labExpectError_(function(){labMutate_(prefix+'-LOST','UPDATE',id,2,'1,01',true,false);},'SIMULATED_RESPONSE_LOST');
  labAssert_(!!PropertiesService.getScriptProperties().getProperty('WRITE_FENCE_JSON'),'MISSING_FENCE');
  const afterLost=JSON.stringify(labCounts_());
  labMutate_(prefix+'-LOST','UPDATE',id,2,'1,01',false,false);
  labAssert_(JSON.stringify(labCounts_())===afterLost && !PropertiesService.getScriptProperties().getProperty('WRITE_FENCE_JSON'),'LOST_REPLAY');pass('T4-05_INJECTED_RESPONSE_LOSS_RECOVERED');
  labMutate_(prefix+'-D','DELETE',id,3,null,false,false);
  const deleted=JSON.stringify(labCounts_());
  labMutate_(req,'CREATE',id,null,'5,00',false,false);
  labMutate_(prefix+'-D','DELETE',id,3,null,false,false);
  labAssert_(JSON.stringify(labCounts_())===deleted,'RESURRECTION');pass('T4-04_NO_RESURRECTION');
  // Tetapkan satu record contoh untuk inspeksi: aksi baru identik memang diperbolehkan.
  labMutate_(prefix+'-KEEP','CREATE',prefix+'-KEEP-R',null,'5,00',false,false);
  console.log(JSON.stringify({suite:'T4-TRANSACTIONS',passed:results,durationMs:Date.now()-start,
    limits:'Sequential harness; response loss injected after confirmed provider commit; not real network timeout, concurrency or RBAC proof.'}));
}

/** Pembaca halaman fixture LAB. Snapshot sumber dipasok oleh server pemanggil,
 * bukan oleh browser. Semua bagian diikat ke konteks/versi/hash yang sama.
 */
function labFixturePage_(cache,key,index,context,readRevision,now) {
  const raw=cache.get(key);labAssert_(!!raw,'RESULT_UNAVAILABLE');
  const manifest=JSON.parse(raw);
  labAssert_(manifest.context===context,'RESULT_CONTEXT_MISMATCH');
  labAssert_(now<manifest.expires,'RESULT_EXPIRED');
  labAssert_(manifest.revision===readRevision(),'RESULT_STALE');
  labAssert_(Number.isInteger(index)&&index>=0&&index<manifest.parts.length,'INVALID_PAGE');
  const chunk=cache.get(key+':'+index);labAssert_(chunk!==null,'RESULT_UNAVAILABLE');
  labAssert_(labHash_(chunk)===manifest.parts[index],'RESULT_CORRUPT');
  const rows=JSON.parse(chunk);
  labAssert_(manifest.revision===readRevision(),'RESULT_STALE');
  return rows;
}
/** Probe Google CacheService nyata, tiga baris sintetis/dua halaman.
 * Perubahan revisi/konteks/expiry diinjeksi; tidak mengubah versi sumber DB.
 */
function runLabResultCache() {
  requireLabTarget_();
  const cache=CacheService.getScriptCache(),key='LAB-'+Utilities.getUuid();
  const revision=labHash_(JSON.stringify(labRows_('VERSI_SUMBER'))),context='OWNER|DUMMY-K1|2026-10-24/25';
  const pages=[[['DUMMY-R1',0],['DUMMY-R2',5]],[['DUMMY-R3',10]]];
  const parts=pages.map(function(rows,i){const raw=JSON.stringify(rows);cache.put(key+':'+i,raw,600);return labHash_(raw);});
  const manifest={context:context,revision:revision,expires:Date.now()+600000,parts:parts};
  const writeManifest=function(){cache.put(key,JSON.stringify(manifest),600);};writeManifest();
  const readRevision=function(){return labHash_(JSON.stringify(labRows_('VERSI_SUMBER')));};
  const read=function(i,c,r){return labFixturePage_(cache,key,i,c||context,r||readRevision,Date.now());};
  const all=read(0).concat(read(1));
  labAssert_(all.length===3&&all.reduce(function(t,r){return t+r[1];},0)===15&&
    new Set(all.map(function(r){return r[0];})).size===3,'PAGINATION_CONTENT');
  labExpectError_(function(){read(2);},'INVALID_PAGE');
  labExpectError_(function(){read(0,'OTHER-SCOPE');},'RESULT_CONTEXT_MISMATCH');
  labExpectError_(function(){read(0,context,function(){return 'different-version';});},'RESULT_STALE');
  let calls=0;
  labExpectError_(function(){read(0,context,function(){return ++calls===1?revision:'changed-during-read';});},'RESULT_STALE');
  cache.put(key+':1','[]',600);labExpectError_(function(){read(1);},'RESULT_CORRUPT');
  cache.remove(key+':1');labExpectError_(function(){read(1);},'RESULT_UNAVAILABLE');
  manifest.expires=0;writeManifest();labExpectError_(function(){read(0);},'RESULT_EXPIRED');
  cache.remove(key);cache.remove(key+':0');labExpectError_(function(){read(0);},'RESULT_UNAVAILABLE');
  console.log(JSON.stringify({test:'T4-06_CACHE_PAGINATION',status:'PASS',pages:2,rows:3,literSum:15,
    checks:['context','page-bounds','source-version','revision-during-read','chunk-hash','missing-chunk','expiry','missing-manifest'],
    limits:'Real CacheService; fixed synthetic rows. Revision races/expiry/context changes injected; no application UI pagination/RBAC/export integration or volume proof.'}));
}

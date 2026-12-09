/** Temporary TEST_DUMMY owner instrument; excluded from canonical application. */
function verificationPorts_() {
    const p=GooglePorts_();
    U_.assert(p.config.environment==='TEST_DUMMY' && Session.getActiveUser().getEmail()===p.config.owner && Session.getEffectiveUser().getEmail()===p.config.owner,'FORBIDDEN');
    return p;
}
function ownerVerificationState() {
    try {
        const p=verificationPorts_(),repo=Repo_(p);
        // Intentionally do not use repo.locked(): inspection must NOT resolve/remove a fence.
        const data=p.lock(()=>{
            const db=repo.load(['META_SISTEM','DATA_MONITORING_ALAT_BERAT','RELASI_LAPORAN_ASET','META_LAPORAN','HASIL_KIRIMAN','ACTIVITY_LOG']);
            const writeFence=!!p.props.get('WRITE_FENCE_JSON'),rngFence=!!p.props.get('RNG_FENCE'),bootstrapEnabled=!!p.props.get('BOOTSTRAP_ALLOWED');
            const record='493142b3-21a7-48dc-b544-fcfe1231efce',receipts=db.HASIL_KIRIMAN.filter(r=>r.TARGET_ID===record);
            const linked=receipts.length>0 && receipts.every(r=>db.ACTIVITY_LOG.filter(a=>a.EVENT_ID===r.EVENT_ID).length===1 && !!r.TX_ID);
            return {environment:p.config.environment,ready:repo.meta(db,'SETUP_STATE')==='READY',schema:repo.meta(db,'SCHEMA_VERSION'),writeFence,rngFence,bootstrapEnabled,pending:writeFence||rngFence||bootstrapEnabled,reportCount:db.DATA_MONITORING_ALAT_BERAT.length,relationCount:db.RELASI_LAPORAN_ASET.length,metadataCount:db.META_LAPORAN.length,testReportPresent:db.DATA_MONITORING_ALAT_BERAT.some(r=>r['RECORD ID']===record),testReportReceiptCount:receipts.length,testReportReceiptsLinkedToAudit:linked,checkedAt:new Date(p.now()).toISOString()};
        });
        return JSON.stringify({ok:true,data,error:null});
    } catch(e) {return JSON.stringify({ok:false,data:null,error:{code:e.safeCode||'VERIFICATION_UNAVAILABLE'}});}
}

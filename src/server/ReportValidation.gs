/** Server-side report payload validation; does not grant access or write sheets. */
function ReportValidation_() {
    const fields = ['tanggal','rincian','assetId','expectedTypeLabel','tahunPerolehan','noMesin','noRangka','kondisi','nilaiMeter','faktorKonsumsi','satuan','statusOperasional','operatorInti','pembantuOperator','sioSim','uraianPekerjaan','keteranganRusak','uraianKegiatan','statusPenginput'];
    function number(raw, field) {
        U_.assert(typeof raw === 'string' && /^[0-9]+(?:,[0-9]{1,2})?$/.test(raw), 'INVALID_FIELD', field);
        const parts = raw.split(','), cents = BigInt(parts[0]) * BigInt(100) + BigInt((parts[1] || '').padEnd(2,'0'));
        U_.assert(cents <= BigInt(Number.MAX_SAFE_INTEGER), 'INVALID_FIELD', field);
        const value = Number(cents)/100;
        U_.assert(Number.isFinite(value) && BigInt(Math.round(value*100)) === cents, 'INVALID_FIELD', field);
        return {cents,value};
    }
    function validate(v, today) {
        U_.keys(v, fields);
        const date=U_.day(v.tanggal); U_.assert(date<=today,'FUTURE_DATE','tanggal');
        U_.id(v.assetId); U_.text(v.rincian,100,'rincian'); U_.text(v.expectedTypeLabel,100,'expectedTypeLabel');
        U_.assert(['Baik','Rusak Ringan','Rusak Sedang','Rusak Berat'].includes(v.kondisi),'INVALID_FIELD','kondisi');
        U_.assert(['KM','HM','JAM'].includes(v.satuan),'INVALID_FIELD','satuan');
        U_.assert(['OPERASI','TIDAK OPERASI','STANDBY'].includes(v.statusOperasional),'INVALID_FIELD','statusOperasional');
        U_.assert(['Progres','Selesai'].includes(v.statusPenginput),'INVALID_FIELD','statusPenginput');
        const limits={noMesin:100,noRangka:100,operatorInti:100,pembantuOperator:100,sioSim:100,uraianPekerjaan:1000,keteranganRusak:2000,uraianKegiatan:3000};
        for(const field of Object.keys(limits)) U_.assert(v[field]===null || typeof v[field]==='string' && [...v[field]].length<=limits[field], 'INVALID_FIELD',field);
        U_.assert(v.kondisi==='Baik' || typeof v.keteranganRusak==='string' && v.keteranganRusak.trim().length>0,'INVALID_FIELD','keteranganRusak');
        U_.assert(v.tahunPerolehan===null || typeof v.tahunPerolehan==='string' && /^[1-9][0-9]{3}$/.test(v.tahunPerolehan) && Number(v.tahunPerolehan)<=Number(v.tanggal.slice(0,4)),'INVALID_FIELD','tahunPerolehan');
        const meter=number(v.nilaiMeter,'nilaiMeter'),factor=number(v.faktorKonsumsi,'faktorKonsumsi');
        const product=meter.cents*factor.cents;
        U_.assert(product<=BigInt(Number.MAX_SAFE_INTEGER),'INVALID_FIELD','faktorKonsumsi');
        const cents=(product+BigInt(50))/BigInt(100), liter=Number(cents)/100;
        U_.assert(Number.isFinite(liter) && BigInt(Math.round(liter*100))===cents,'INVALID_FIELD','faktorKonsumsi');
        return {date,meter:meter.value,factor:factor.value,liter};
    }
    return {validate};
}

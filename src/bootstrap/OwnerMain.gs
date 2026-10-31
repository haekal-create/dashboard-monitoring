/** This entrypoint exists ONLY in BootstrapBundle deployed with Google "Only myself". */
function ownerBootstrapSubmit(request) {
    try {
        const p = GooglePorts_();
        p.assertOwner();
        U_.keys(request, ['seed', 'password', 'confirmation']);
        const b = Bootstrap_(p);
        b.setup(request.seed);
        return { ok: true, data: b.createAdmin(request.seed, request.password, request.confirmation) };
    }
    catch (e) {
        return { ok: false, error: { code: e.safeCode || 'SETUP_FAILED', message: 'Penyiapan belum terkonfirmasi. Periksa status sebelum mencoba kembali.' } };
    }
}
function doGet() { const p = GooglePorts_(); p.assertOwner(); return HtmlService.createHtmlOutputFromFile('OwnerSetup').setTitle('APN — Penyiapan Privat'); }
/** Read-only setup evidence; no secret/config/credential values returned. */
function ownerBootstrapStatus() {
    try {
        const p = GooglePorts_();
        U_.assert(Session.getEffectiveUser().getEmail() === p.config.owner && Session.getActiveUser().getEmail() === p.config.owner, 'FORBIDDEN');
        const info = p.info();
        if (info.sheets.length === 1 && info.sheets[0].lastRow === 0)
            return { ok: true, data: { state: 'NEW', adminCount: 0 } };
        const repo = Repo_(p), db = repo.load(['META_SISTEM', 'ACCESS_GLOBAL']);
        return { ok: true, data: { state: repo.meta(db, 'SETUP_STATE'), adminCount: db.ACCESS_GLOBAL.filter(a => a.ROLE === 'Admin').length, pendingDatabaseCommit: !!p.props.get('WRITE_FENCE_JSON'), rngStatePresent: !!p.props.get('RNG_STATE'), pendingRngCommit: !!p.props.get('RNG_FENCE') } };
    }
    catch (e) {
        return { ok: false, error: { code: e.safeCode || 'STATUS_UNAVAILABLE' } };
    }
}

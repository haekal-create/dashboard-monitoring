/** Application bundle entrypoints only. No bootstrap bridge in this build. */
function appCall_(name, request) {
    try {
        const result = AppCore_(GooglePorts_()).call(name, request);
        const encoded = JSON.stringify(result, (key, value) => {
            if (typeof value === 'undefined' || typeof value === 'bigint' || typeof value === 'function' || typeof value === 'symbol' || (typeof value === 'number' && !Number.isFinite(value)))
                throw new Error('INVALID_RESPONSE');
            return value;
        });
        if (typeof encoded !== 'string')
            throw new Error('INVALID_RESPONSE');
        return encoded;
    }
    catch (e) {
        return JSON.stringify({ ok: false, callId: null, data: null, error: { code: 'SERVICE_UNAVAILABLE', message: 'Layanan belum tersedia. Hubungi pengelola.', fieldErrors: {}, outcome: 'UNRESOLVED', retryMode: 'VERIFY_ONLY' } });
    }
}
function apiLoginOptions(e) { return appCall_('apiLoginOptions', e); }
function apiLogin(e) { return appCall_('apiLogin', e); }
function apiSession(e) { return appCall_('apiSession', e); }
function apiActivity(e) { return appCall_('apiActivity', e); }
function apiLogout(e) { return appCall_('apiLogout', e); }
function apiCompleteLogout(e) { return appCall_('apiCompleteLogout', e); }
function apiMasterRead(e) { return appCall_('apiMasterRead', e); }
function apiMasterMutate(e) { return appCall_('apiMasterMutate', e); }
function apiAccessSettings(e) { return appCall_('apiAccessSettings', e); }
function apiAccessMutate(e) { return appCall_('apiAccessMutate', e); }
function apiInputReferences(e) { return appCall_('apiInputReferences', e); }
function apiMutationStatus(e) { return appCall_('apiMutationStatus', e); }
function apiMonitoringReferences(e) { return appCall_('apiMonitoringReferences', e); }
function apiReportDetail(e) { return appCall_('apiReportDetail', e); }
function apiReportForEdit(e) { return appCall_('apiReportForEdit', e); }
function apiReportForDelete(e) { return appCall_('apiReportForDelete', e); }
function apiMutateReport(e) { return appCall_('apiMutateReport', e); }
function apiLoadView(e) { return appCall_('apiLoadView', e); }
function apiPage(e) { return appCall_('apiPage', e); }
function apiExport(e) { return appCall_('apiExport', e); }
function apiPrint(e) { return appCall_('apiPrint', e); }
function apiExportChunk(e) { return appCall_('apiExportChunk', e); }
function apiLogLoad(e) { return appCall_('apiLogLoad', e); }
function apiLogPage(e) { return appCall_('apiLogPage', e); }
function apiLogDetail(e) { return appCall_('apiLogDetail', e); }
function doGet() { return HtmlService.createHtmlOutputFromFile('UserApp').setTitle('APN — Monitoring Kebun'); }

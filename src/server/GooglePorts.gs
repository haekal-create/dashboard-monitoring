/** Google-only adapter. Config stays in private Script Properties, never HTML. */
function GooglePorts_() {
    const props = PropertiesService.getScriptProperties(), raw = props.getProperty('APN_PRIVATE_CONFIG');
    let config;
    try {
        config = JSON.parse(raw);
    }
    catch (e) {
        U_.fail('CONFIG_UNAVAILABLE');
    }
    U_.assert(config && ['TEST_DUMMY', 'TEST_OFFICIAL'].includes(config.environment) && config.scriptId === ScriptApp.getScriptId() && typeof config.spreadsheetId === 'string' && typeof config.owner === 'string', 'TARGET_MISMATCH');
    // No LAB/legacy target is compiled into this application.
    const ss = SpreadsheetApp.openById(config.spreadsheetId);
    U_.assert(ss.getId() === config.spreadsheetId, 'TARGET_MISMATCH');
    let schemaVerified = false;
    const p = { config, now: () => Date.now(), uuid: () => Utilities.getUuid(), utf8: s => Uint8Array.from(Utilities.newBlob(s).getBytes(), b => (b + 256) % 256),
        crypto: { sha: b => APN_NOBLE_.sha256(b), hmac: (k, b) => APN_NOBLE_.hmac(APN_NOBLE_.sha256, k, b), kdf: (pw, s, c, n) => APN_NOBLE_.pbkdf2(APN_NOBLE_.sha256, pw, s, { c, dkLen: n }) },
        reportLogo: typeof AppLogo_ === 'string' ? AppLogo_ : null,
        files: {
            base64: bytes => Utilities.base64Encode(Array.from(bytes, b => b > 127 ? b - 256 : b)),
            xlsx: parts => Uint8Array.from(Utilities.zip(Object.keys(parts).map(name => Utilities.newBlob(parts[name], 'application/xml', name)), 'Report.xlsx').getBytes(), b => (b + 256) % 256),
            pdf: html => Uint8Array.from(HtmlService.createHtmlOutput(html).getAs('application/pdf').getBytes(), b => (b + 256) % 256)
        },
        cache: { get: k => CacheService.getScriptCache().get(k), set: (k, v, ttl) => CacheService.getScriptCache().put(k, v, ttl) },
        props: { get: k => props.getProperty(k), set: (k, v) => props.setProperty(k, v), remove: k => props.deleteProperty(k) },
        lock: fn => {
            const lock = LockService.getScriptLock();
            lock.waitLock(15000);
            try {
                return fn();
            }
            finally {
                lock.releaseLock();
            }
        },
        verifySchema: () => {
            if (schemaVerified)
                return;
            const meta = Sheets.Spreadsheets.get(config.spreadsheetId, { fields: 'properties.locale,properties.timeZone,sheets.properties' });
            U_.assert(meta.properties.locale === 'in_ID' && meta.properties.timeZone === 'Asia/Jakarta', 'INTEGRITY_ERROR');
            Schema_.forEach(s => U_.assert(meta.sheets.some(x => x.properties.sheetId === s.id && x.properties.title === s.name), 'INTEGRITY_ERROR'));
            schemaVerified = true;
        },
        read: names => { const r = Sheets.Spreadsheets.Values.batchGet(config.spreadsheetId, { ranges: names.map(n => "'" + n + "'!A:AC"), valueRenderOption: 'UNFORMATTED_VALUE', dateTimeRenderOption: 'SERIAL_NUMBER' }); U_.assert(r.valueRanges && r.valueRanges.length === names.length, 'INTEGRITY_ERROR'); const out = {}; names.forEach((n, i) => out[n] = r.valueRanges[i].values || []); return out; },
        batch: requests => Sheets.Spreadsheets.batchUpdate({ requests }, config.spreadsheetId),
        info: () => ({ locale: ss.getSpreadsheetLocale(), timeZone: ss.getSpreadsheetTimeZone(), sheets: ss.getSheets().map(s => ({ id: s.getSheetId(), name: s.getName(), lastRow: s.getLastRow() })) }),
        assertOwner: () => U_.assert(Session.getEffectiveUser().getEmail() === config.owner && Session.getActiveUser().getEmail() === config.owner && props.getProperty('BOOTSTRAP_ALLOWED') === 'OWNER_ONLY', 'FORBIDDEN') };
    return p;
}

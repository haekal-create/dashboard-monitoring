/** Atomic witness, receipts and sanitized append-only audit. */
function Mutation_(p, repo, c) {
    const names = ['HASIL_KIRIMAN', 'BUKTI_AKSES_PRIVAT', 'META_SISTEM', 'VERSI_SUMBER'];
    function ready(db) { U_.assert(repo.meta(db, 'SETUP_STATE') === 'READY' && repo.meta(db, 'SCHEMA_VERSION') === 'APN28-DT3', 'NOT_READY'); }
    function audit(db, ctx, action, target, requestId, outcome, detail, event, targetKebun) { const now = p.now(); db.add('ACTIVITY_LOG', { EVENT_ID: event || p.uuid(), EVENT_AT_MS: now, TANGGAL: U_.today(now), JAM: new Date(now + 7 * 3600000).toISOString().slice(11, 19), ACTOR_ACCESS_ID: ctx ? ctx.a.ACCESS_ID : null, ACTOR_LABEL: ctx ? ctx.label : null, ROLE: ctx ? ctx.role : null, ACTOR_VERIFIED: !!ctx, TARGET_KEBUN: targetKebun !== undefined ? targetKebun : (ctx && ctx.kebun ? ctx.kebun.KODE_KEBUN : null), ACTIVITY: action, MODULE: action.split('_')[0], TARGET_ID: target, REQUEST_ID: requestId, OUTCOME: outcome, DETAIL_JSON: U_.canonical(detail || {}) }); }
    function finish(db, domains) { const tx = p.uuid(), now = p.now(); new Set(domains).forEach(domain => { const r = U_.one(db.VERSI_SUMBER, 'DOMAIN', domain); U_.assert(Number.isSafeInteger(r.REVISION) && r.REVISION >= 0, 'INTEGRITY_ERROR'); r.REVISION++; r.UPDATED_AT_MS = now; db.put('VERSI_SUMBER', r); }); db.requests.filter(r => r.appendCells && r.appendCells.sheetId === 103).forEach(r => r.appendCells.rows.forEach(row => row.values[11] = { userEnteredValue: { stringValue: tx } })); repo.setMeta(db, 'LAST_COMMIT_TX_ID', tx); repo.dispatch(db.requests, tx); }
    function publicPayload(payload) {
        const out = {};
        Object.keys(payload).forEach(k => {
            if (!['password', 'confirmation', 'oldPassword'].includes(k))
                out[k] = payload[k];
        });
        return out;
    }
    function identity(e, actor) { return c.hash(U_.canonical([1, actor, e.action, e.targetId, e.expectedVersion, publicPayload(e.payload)])); }
    function secretMac(e, actor) { return c.mac(p.config.requestKey, U_.canonical([1, actor, e.action, e.targetId, e.expectedVersion, e.payload])); }
    function prior(db, e, actor, hash, secret) {
        const row = U_.one(db.HASIL_KIRIMAN, 'REQUEST_ID', e.requestId, true);
        if (!row)
            return null;
        U_.assert(row.ACTOR_ACCESS_ID === actor && row.ACTION === e.action && row.PAYLOAD_HASH === hash, 'REQUEST_REUSE_MISMATCH');
        const b = U_.one(db.BUKTI_AKSES_PRIVAT, 'REQUEST_ID', e.requestId, true);
        U_.assert(!secret || (b && c.equal(b.SECRET_REQUEST_MAC, secret)), 'REQUEST_REUSE_MISMATCH');
        return Object.assign(JSON.parse(row.RESULT_JSON), { replayed: true });
    }
    function receipt(db, e, ctx, result, hash, secret, outcome) {
        const event = p.uuid(), value = Object.assign({ requestId: e.requestId, outcome: outcome || 'COMMITTED', replayed: false, committedAt: new Date(p.now()).toISOString() }, result);
        db.add('HASIL_KIRIMAN', { REQUEST_ID: e.requestId, ACTION: e.action, ACTOR_ACCESS_ID: ctx ? ctx.a.ACCESS_ID : null, SCOPE_KEY: U_.canonical(ctx ? [ctx.a.ACCESS_ID, ctx.kebun ? ctx.kebun.KODE_KEBUN : null] : []), TARGET_ID: e.targetId, BASE_VERSION: e.expectedVersion, PAYLOAD_HASH: hash, OUTCOME: value.outcome, RESULT_VERSION: result.version || null, RESULT_JSON: U_.canonical(value), EVENT_ID: event, TX_ID: null, RESOLVED_AT_MS: p.now() });
        if (secret)
            db.add('BUKTI_AKSES_PRIVAT', { REQUEST_ID: e.requestId, ACTOR_ACCESS_ID: ctx ? ctx.a.ACCESS_ID : null, TARGET_ACCESS_ID: result.accessId || null, SECRET_REQUEST_MAC: secret, CREATED_AT_MS: p.now() });
        return { value, event };
    }
    return { names, ready, audit, finish, identity, secretMac, prior, receipt, publicPayload };
}

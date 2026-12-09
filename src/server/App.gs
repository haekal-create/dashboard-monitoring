/** Service orchestration. Dependencies are injected only by private server factories. */
function AppCore_(p) {
    const repo = Repo_(p), c = Crypto_(p), auth = Auth_(p, repo, c), mut = Mutation_(p, repo, c), master = Masters_(p, repo, c, auth);
    const tables = [...new Set([...auth.names, ...mut.names, 'LOGIN_LIMIT'])];
    function load(extra) { const db = repo.load([...new Set(tables.concat(extra || []))]); mut.ready(db); U_.unique(db.ACCESS_GLOBAL, ['ROLE']); U_.unique(db.ACCESS_KEBUN, ['KODE_KEBUN']); U_.assert(db.ACCESS_GLOBAL.filter(a => a.ROLE === 'Admin').length === 1 && db.ACCESS_GLOBAL.every(a => ['Admin', 'Viewer'].includes(a.ROLE) && a.STATUS_AKSES === 'Aktif'), 'INTEGRITY_ERROR'); db.MASTER_KEBUN.forEach(k => { U_.assert(db.ACCESS_KEBUN.some(a => a.KODE_KEBUN === k.KODE_KEBUN) && db.MASTER_REGIONAL.some(r => r.KODE_REGIONAL === k.KODE_REGIONAL), 'INTEGRITY_ERROR'); }); return db; }
    function envelope(e) { U_.keys(e, ['protocolVersion', 'callId', 'sessionToken', 'requestId', 'action', 'targetId', 'expectedVersion', 'payload', 'confirmation'], ['protocolVersion', 'callId', 'payload']); U_.assert(e.protocolVersion === 1 && typeof e.callId === 'string' && e.callId.length <= 100 && U_.canonical(e).length <= 65536, 'INVALID_REQUEST'); U_.assert(U_.object(e.payload), 'INVALID_REQUEST'); return e; }
    function mutationEnvelope(e) { U_.id(e.requestId); U_.assert(e.targetId === null || typeof e.targetId === 'string', 'INVALID_REQUEST'); master.validate(e); U_.assert(e.action.endsWith('_CREATE') ? e.targetId === null : typeof e.targetId === 'string' && e.targetId.length > 0, 'INVALID_REQUEST'); }
    function confirmation(e, hash) {
        if (!e.action.endsWith('_CREATE')) {
            U_.keys(e.confirmation, ['kind', 'payloadDigest']);
            U_.assert(e.confirmation.kind === e.action && e.confirmation.payloadDigest === hash, 'CONFIRMATION_REQUIRED');
        }
    }
    function mutateAttempt(e, accessOnly) {
        mutationEnvelope(e);
        U_.assert(accessOnly ? ['VIEWER_CREATE', 'VIEWER_RESET_PASSWORD', 'ADMIN_CHANGE_PASSWORD'].includes(e.action) : !['VIEWER_CREATE', 'VIEWER_RESET_PASSWORD', 'ADMIN_CHANGE_PASSWORD'].includes(e.action), 'ACTION_NOT_ALLOWED');
        const initial = repo.locked(() => {
            const db = load(master.names), ctx = auth.guard(db, e.sessionToken, ['Admin']), hash = mut.identity(e, ctx.a.ACCESS_ID), secret = master.credentialActions.includes(e.action) ? mut.secretMac(e, ctx.a.ACCESS_ID) : null;
            confirmation(e, hash);
            const old = mut.prior(db, e, ctx.a.ACCESS_ID, hash, secret);
            if (old)
                return { old };
            let target = null;
            if (e.action === 'ADMIN_CHANGE_PASSWORD') {
                target = ctx.a;
                U_.assert(e.targetId === target.ACCESS_ID && e.expectedVersion === target.VERSION, 'VERSION_CONFLICT');
            }
            return { ctx, hash, secret, target, salt: master.credentialActions.includes(e.action) ? c.randomLocked(16) : null };
        });
        if (initial.old)
            return initial.old;
        let prepared = null;
        if (initial.salt) {
            const v = e.payload;
            U_.password(v.password, v.confirmation, [e.targetId, v.code, 'Admin', 'Viewer', 'Agrinas Palma Nusantara']);
            if (e.action === 'ADMIN_CHANGE_PASSWORD') {
                U_.assert(typeof v.oldPassword === 'string' && [...v.oldPassword].length <= 64 && c.verify(v.oldPassword, initial.target), 'OLD_PASSWORD_INVALID');
                U_.assert(v.oldPassword !== v.password, 'PASSWORD_UNCHANGED');
            }
            prepared = c.credential(v.password, initial.salt);
        }
        return repo.locked(() => {
            const db = load(master.names.concat(e.action.startsWith('ASSET_') && e.action !== 'ASSET_CREATE' ? ['DATA_MONITORING_ALAT_BERAT', 'RELASI_LAPORAN_ASET', 'META_LAPORAN'] : [])), ctx = auth.guard(db, e.sessionToken, ['Admin']);
            const prior = mut.prior(db, e, ctx.a.ACCESS_ID, initial.hash, initial.secret);
            if (prior)
                return prior;
            const applied = master.apply(db, e, ctx, prepared), receipt = mut.receipt(db, e, ctx, applied.result, initial.hash, initial.secret);
            mut.audit(db, ctx, e.action, applied.result.targetId, e.requestId, 'Berhasil', applied.detail, receipt.event, applied.targetKebun);
            mut.finish(db, applied.domains.concat('LOG'));
            return receipt.value;
        });
    }
    function mutate(e, accessOnly) {
        try {
            return mutateAttempt(e, accessOnly);
        }
        catch (err) {
            if (!err.safeCode || ['COMMIT_UNKNOWN', 'RNG_UNAVAILABLE', 'RNG_RESEED_REQUIRED', 'REQUEST_REUSE_MISMATCH'].includes(err.safeCode) || /^(SESSION|ACCESS_INACTIVE|REGIONAL_INACTIVE|KEBUN_INACTIVE|FORBIDDEN|INVALID_REQUEST|ACTION_NOT_ALLOWED)/.test(err.safeCode))
                throw err;
            // Fresh plan: discard any uncommitted partial plan from rejected validation.
            return repo.locked(() => {
                const db = load(), ctx = auth.guard(db, e.sessionToken, ['Admin']), hash = mut.identity(e, ctx.a.ACCESS_ID), secret = master.credentialActions.includes(e.action) ? mut.secretMac(e, ctx.a.ACCESS_ID) : null;
                const prior = mut.prior(db, e, ctx.a.ACCESS_ID, hash, secret);
                if (prior)
                    return prior;
                const r = mut.receipt(db, e, ctx, { code: err.safeCode, field: err.field || null }, hash, secret, 'REJECTED');
                mut.audit(db, ctx, e.action, e.targetId, e.requestId, 'Ditolak', { code: err.safeCode }, r.event);
                mut.finish(db, ['LOG']);
                return r.value;
            });
        }
    }
    function findLogin(db, v) {
        if (v.path === 'GLOBAL') {
            U_.assert(['Admin', 'Viewer'].includes(v.role) && v.regional === null && v.kebun === null, 'INVALID_LOGIN');
            U_.unique(db.ACCESS_GLOBAL, ['ROLE']);
            return U_.one(db.ACCESS_GLOBAL, 'ROLE', v.role, true);
        }
        U_.assert(v.path === 'KEBUN' && v.role === null && typeof v.regional === 'string' && typeof v.kebun === 'string', 'INVALID_LOGIN');
        const k = U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', v.kebun, true);
        return k && k.KODE_REGIONAL === v.regional ? U_.one(db.ACCESS_KEBUN, 'KODE_KEBUN', v.kebun, true) : null;
    }
    function login(e) {
        const v = e.payload;
        U_.keys(v, ['path', 'role', 'regional', 'kebun', 'password', 'remember', 'loginAttemptId']);
        U_.id(v.loginAttemptId);
        U_.assert(typeof v.password === 'string' && [...v.password].length >= 1 && [...v.password].length <= 64 && typeof v.remember === 'boolean', 'INVALID_LOGIN');
        const le = { action: 'LOGIN', requestId: v.loginAttemptId, targetId: null, expectedVersion: null, payload: v }, hash = mut.identity(le, null), secret = mut.secretMac(le, null);
        const initial = repo.locked(() => {
            const db = load(), a = findLogin(db, v), prior = mut.prior(db, le, null, hash, secret);
            if (prior && prior.code !== 'LOGIN_OK')
                return { result: prior };
            const limit = a ? U_.one(db.LOGIN_LIMIT, 'ACCESS_ID', a.ACCESS_ID) : null;
            return { a, prior, blocked: !!limit && limit.BLOCKED_UNTIL_MS !== null && p.now() < limit.BLOCKED_UNTIL_MS };
        });
        if (initial.result)
            return initial.result;
        // Verification deliberately outside the ScriptLock. No credentials are logged.
        let verified = false;
        if (!initial.blocked) {
            if (initial.a)
                verified = c.verify(v.password, initial.a);
            else
                c.credential(v.password, '00'.repeat(16));
        }
        return repo.locked(() => {
            const db = load(), a = findLogin(db, v), prior = mut.prior(db, le, null, hash, secret);
            const changed = (a ? a.CREDENTIAL_REV : null) !== (initial.a ? initial.a.CREDENTIAL_REV : null) || (a ? a.ACCESS_ID : null) !== (initial.a ? initial.a.ACCESS_ID : null);
            if (prior) {
                U_.assert(!changed && verified && prior.code === 'LOGIN_OK', 'LOGIN_FAILED');
                const s = U_.one(db.SESSIONS, 'SESSION_ID', prior.sessionId);
                const ctx = auth.guard(db, auth.publicSession(s, auth.context(db, a)).sessionToken);
                return Object.assign({}, prior, auth.publicSession(s, ctx));
            }
            const limit = a ? U_.one(db.LOGIN_LIMIT, 'ACCESS_ID', a.ACCESS_ID) : null, now = p.now();
            let code = 'LOGIN_FAILED', ctx = null, s = null;
            if (changed)
                code = 'LOGIN_RETRY';
            else if (limit && limit.BLOCKED_UNTIL_MS !== null && now < limit.BLOCKED_UNTIL_MS)
                code = 'LOGIN_PAUSED';
            else if (initial.blocked)
                code = 'LOGIN_RETRY';
            else if (verified) {
                ctx = auth.context(db, a);
                try {
                    auth.active(ctx);
                    code = 'LOGIN_OK';
                }
                catch (err) {
                    code = err.safeCode || 'LOGIN_FAILED';
                }
                if (code === 'LOGIN_OK') {
                    limit.FAILURE_COUNT = 0;
                    limit.BLOCKED_UNTIL_MS = null;
                    s = auth.issue(db, ctx, v.remember);
                }
            }
            else if (limit) {
                if (limit.BLOCKED_UNTIL_MS !== null && now >= limit.BLOCKED_UNTIL_MS) {
                    limit.FAILURE_COUNT = 0;
                    limit.BLOCKED_UNTIL_MS = null;
                }
                limit.FAILURE_COUNT++;
                if (limit.FAILURE_COUNT >= 5)
                    limit.BLOCKED_UNTIL_MS = now + 300000;
            }
            if (limit) {
                limit.VERSION++;
                limit.UPDATED_AT_MS = now;
                db.put('LOGIN_LIMIT', limit);
            }
            // Attempt receipt is intentionally unverified: possession of an attempt ID gives no session.
            const r = mut.receipt(db, le, null, { code, sessionId: s ? s.SESSION_ID : null }, hash, secret, code === 'LOGIN_OK' ? 'COMMITTED' : 'REJECTED');
            const actor = code === 'LOGIN_OK' ? Object.assign(ctx, { label: ctx.role === 'User Kebun' ? 'User Kebun — ' + ctx.kebun.KODE_KEBUN : ctx.role }) : null;
            mut.audit(db, actor, 'LOGIN', a ? a.ACCESS_ID : null, le.requestId, code === 'LOGIN_OK' ? 'Berhasil' : 'Gagal', { code, attemptedRole: v.role || 'User Kebun', targetKebun: v.kebun }, r.event);
            mut.finish(db, ['LOG']);
            return s ? Object.assign({}, r.value, auth.publicSession(s, ctx)) : r.value;
        });
    }
    function session(e, touch) {
        U_.keys(e.payload, []);
        return repo.locked(() => {
            const db = load(), ctx = auth.guard(db, e.sessionToken), s = ctx.session;
            if (touch && p.now() - s.LAST_ACTIVITY_AT_MS >= 60000) {
                s.LAST_ACTIVITY_AT_MS = p.now();
                db.put('SESSIONS', s);
                mut.finish(db, []);
            }
            return { role: ctx.role, kebun: ctx.kebun ? { code: ctx.kebun.KODE_KEBUN, name: ctx.kebun.NAMA_KEBUN } : null, absoluteExpiresAt: s.ABSOLUTE_EXPIRES_AT_MS, idleExpiresAt: s.LAST_ACTIVITY_AT_MS + s.IDLE_LIMIT_MS };
        });
    }
    function logout(e, capability) {
        U_.keys(e.payload, capability ? ['logoutCapability'] : ['confirmed']);
        if (!capability)
            U_.assert(e.payload.confirmed === true, 'CONFIRMATION_REQUIRED');
        return repo.locked(() => {
            const db = load();
            let s, ctx = null;
            if (capability) {
                s = auth.fromToken(db, e.payload.logoutCapability, 'logout');
                U_.assert(p.now() < s.ABSOLUTE_EXPIRES_AT_MS, 'SESSION_EXPIRED');
                // Verified capability identifies its session; this grants no data access.
                ctx = auth.context(db, auth.access(db, s.ACCESS_ID));
                ctx.label = ctx.role === 'User Kebun' ? 'User Kebun — ' + ctx.kebun.KODE_KEBUN : ctx.role;
            }
            else {
                ctx = auth.guard(db, e.sessionToken);
                s = ctx.session;
            }
            if (s.LOGOUT_EVENT_ID)
                return { revoked: true, replayed: true };
            s.REVOKED_AT_MS = p.now();
            s.LOGOUT_EVENT_ID = p.uuid();
            db.put('SESSIONS', s);
            mut.audit(db, ctx, 'LOGOUT', s.SESSION_ID, null, 'Berhasil', {}, s.LOGOUT_EVENT_ID);
            mut.finish(db, ['LOG']);
            return { revoked: true, replayed: false };
        });
    }
    const safeFields = { CRO: ['KODE_CRO', 'NOMOR_CRO', 'VERSION'], REGIONAL: ['KODE_REGIONAL', 'NAMA_REGIONAL', 'KODE_CRO', 'STATUS_WILAYAH', 'VERSION'], KEBUN: ['KODE_KEBUN', 'NAMA_KEBUN', 'KODE_REGIONAL', 'STATUS_WILAYAH', 'VERSION'], RINCIAN: ['NAMA_RINCIAN', 'JENIS_ALAT', 'WARNA_HEX', 'URUTAN_DALAM_JENIS', 'VERSION'], ASSET: ['ID_MASTER_ALAT', 'KODE_KEBUN', 'RINCIAN', 'TYPE_UNIT', 'BERLAKU_MULAI', 'TANGGAL_PENGHAPUSAN', 'VERSION'] };
    function masterRead(e) {
        U_.keys(e.payload, ['domain', 'regional', 'kebun', 'rincian', 'page', 'pageSize']);
        const v = e.payload;
        U_.assert(Object.hasOwn(safeFields, v.domain) && Number.isSafeInteger(v.page) && v.page >= 1 && Number.isSafeInteger(v.pageSize) && v.pageSize >= 1 && v.pageSize <= 100, 'INVALID_REQUEST');
        return repo.locked(() => {
            const db = load(master.names);
            auth.guard(db, e.sessionToken, ['Admin']);
            let source = db[{ CRO: 'MASTER_CRO', REGIONAL: 'MASTER_REGIONAL', KEBUN: 'MASTER_KEBUN', RINCIAN: 'MASTER_RINCIAN_ALAT', ASSET: 'MASTER_ALAT_KEBUN' }[v.domain]];
            if (v.domain === 'ASSET') {
                source = source.filter(r => !r.TANGGAL_PENGHAPUSAN || U_.today(p.now()) < r.TANGGAL_PENGHAPUSAN);
                if (v.kebun !== null)
                    source = source.filter(r => r.KODE_KEBUN === v.kebun);
                if (v.rincian !== null)
                    source = source.filter(r => r.RINCIAN === v.rincian);
                if (v.regional !== null)
                    source = source.filter(r => U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', r.KODE_KEBUN).KODE_REGIONAL === v.regional);
            }
            if (v.domain === 'KEBUN' && v.regional !== null)
                source = source.filter(r => r.KODE_REGIONAL === v.regional);
            source = source.slice().sort((a, b) => v.domain === 'CRO' ? a.NOMOR_CRO - b.NOMOR_CRO : v.domain === 'RINCIAN' ? (Kinds_.indexOf(a.JENIS_ALAT) - Kinds_.indexOf(b.JENIS_ALAT) || a.URUTAN_DALAM_JENIS - b.URUTAN_DALAM_JENIS) : String(a[safeFields[v.domain][0]]).localeCompare(String(b[safeFields[v.domain][0]]), 'id'));
            const count = source.filter(r => r.BERLAKU_MULAI <= U_.today(p.now()) && (!r.TANGGAL_PENGHAPUSAN || U_.today(p.now()) < r.TANGGAL_PENGHAPUSAN)).length;
            const rows = source.slice((v.page - 1) * v.pageSize, v.page * v.pageSize).map(r => {
                const out = {};
                safeFields[v.domain].forEach(k => out[k] = r[k]);
                if (v.domain === 'KEBUN') {
                    const a = U_.one(db.ACCESS_KEBUN, 'KODE_KEBUN', r.KODE_KEBUN);
                    out.access = { id: a.ACCESS_ID, status: a.STATUS_AKSES, version: a.VERSION };
                }
                if (v.domain === 'ASSET') {
                    const k = U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', r.KODE_KEBUN), reg = U_.one(db.MASTER_REGIONAL, 'KODE_REGIONAL', k.KODE_REGIONAL), d = U_.one(db.MASTER_RINCIAN_ALAT, 'NAMA_RINCIAN', r.RINCIAN);
                    Object.assign(out, { regional: reg.KODE_REGIONAL, kebunName: k.NAMA_KEBUN, kind: d.JENIS_ALAT, start: U_.date(r.BERLAKU_MULAI), end: r.TANGGAL_PENGHAPUSAN ? U_.date(r.TANGGAL_PENGHAPUSAN) : null });
                }
                return out;
            });
            return { rows, totalCount: source.length, assetCountToday: v.domain === 'ASSET' ? count : null, page: v.page, pageSize: v.pageSize, revisions: db.VERSI_SUMBER.map(r => [r.DOMAIN, r.REVISION]) };
        });
    }
    function settings(e) { U_.keys(e.payload, []); return repo.locked(() => { const db = load(); auth.guard(db, e.sessionToken, ['Admin']); U_.unique(db.ACCESS_GLOBAL, ['ROLE']); return { accounts: db.ACCESS_GLOBAL.map(a => ({ id: a.ACCESS_ID, role: a.ROLE, version: a.VERSION })), canCreateViewer: !db.ACCESS_GLOBAL.some(a => a.ROLE === 'Viewer') }; }); }
    function inputReferences(e) { U_.keys(e.payload, ['date', 'rincian']); const date = U_.day(e.payload.date); U_.assert(date <= U_.today(p.now()), 'FUTURE_DATE'); return repo.locked(() => { const db = load(['MASTER_RINCIAN_ALAT', 'MASTER_ALAT_KEBUN']), ctx = auth.guard(db, e.sessionToken, ['User Kebun']); const details = db.MASTER_RINCIAN_ALAT.slice().sort((a, b) => Kinds_.indexOf(a.JENIS_ALAT) - Kinds_.indexOf(b.JENIS_ALAT) || a.URUTAN_DALAM_JENIS - b.URUTAN_DALAM_JENIS); const assets = db.MASTER_ALAT_KEBUN.filter(a => a.KODE_KEBUN === ctx.kebun.KODE_KEBUN && a.RINCIAN === e.payload.rincian && a.BERLAKU_MULAI <= date && (!a.TANGGAL_PENGHAPUSAN || date < a.TANGGAL_PENGHAPUSAN)); return { details: details.map(d => ({ name: d.NAMA_RINCIAN, kind: d.JENIS_ALAT, color: d.WARNA_HEX })), assets: assets.map(a => ({ id: a.ID_MASTER_ALAT, type: a.TYPE_UNIT })) }; }); }
    function options(e) { U_.keys(e.payload, ['regional']); return repo.locked(() => { const db = repo.load(['MASTER_REGIONAL', 'MASTER_KEBUN', 'META_SISTEM']); mut.ready(db); return { regions: db.MASTER_REGIONAL.map(r => ({ code: r.KODE_REGIONAL, name: r.NAMA_REGIONAL })), estates: db.MASTER_KEBUN.filter(k => k.KODE_REGIONAL === e.payload.regional).map(k => ({ code: k.KODE_KEBUN, name: k.NAMA_KEBUN, regional: k.KODE_REGIONAL })) }; }); }
    function status(e) { U_.keys(e.payload, ['requestId']); return repo.locked(() => { const db = load(), ctx = auth.guard(db, e.sessionToken), r = U_.one(db.HASIL_KIRIMAN, 'REQUEST_ID', e.payload.requestId, true); U_.assert(!r || r.ACTOR_ACCESS_ID === ctx.a.ACCESS_ID, 'FORBIDDEN'); return r ? JSON.parse(r.RESULT_JSON) : { outcome: 'UNRESOLVED', retryMode: 'VERIFY_ONLY' }; }); }
    const reports = () => Reports_(p, repo, c, auth, mut);
    const monitoring = () => Monitoring_(p, repo, c, auth, mut);
    const exports = () => Exports_(p, repo, c, auth, mut, monitoring());
    const log = () => ActivityLog_(p, repo, c, auth, mut);
    const routes = { apiExport: e => exports().export(e), apiPrint: e => exports().print(e), apiExportChunk: e => exports().chunk(e), apiLogLoad: e => log().load(e), apiLogPage: e => log().page(e), apiLogDetail: e => log().detail(e), apiMonitoringReferences: e => monitoring().references(e), apiReportDetail: e => monitoring().detail(e), apiReportForEdit: e => reports().get(e), apiReportForDelete: e => reports().get(e), apiMutateReport: e => reports().mutate(e), apiLoadView: e => ['USER_MONITORING','USER_REKAP'].includes(e.payload.view) ? reports().load(e) : monitoring().load(e), apiPage: e => typeof e.payload.resultId === 'string' && e.payload.resultId.startsWith('monitor-') ? monitoring().page(e) : reports().page(e), apiLogin: login, apiLoginOptions: options, apiSession: e => session(e, false), apiActivity: e => session(e, true), apiLogout: e => logout(e, false), apiCompleteLogout: e => logout(e, true), apiMasterRead: masterRead, apiMasterMutate: e => mutate(e, false), apiAccessSettings: settings, apiAccessMutate: e => mutate(e, true), apiInputReferences: inputReferences, apiMutationStatus: status };
    function call(name, e) {
        const callId = e && typeof e.callId === 'string' ? e.callId.slice(0, 100) : null;
        let routeStarted = false;
        try {
            envelope(e);
            U_.assert(Object.hasOwn(routes, name), 'ACTION_NOT_ALLOWED');
            routeStarted = true;
            const data = routes[name](e);
            if (name !== 'apiLogin' && data && ['REJECTED', 'REJECTED_NO_COMMIT'].includes(data.outcome))
                U_.fail(data.code || 'MUTATION_REJECTED', data.field);
            return { ok: true, callId, serverTimeISO: new Date(p.now()).toISOString(), data, error: null };
        }
        catch (err) {
            const code = err.safeCode || 'INTERNAL_ERROR';
            // A provider can throw on lock exit after revocation/audit committed.
            // Unexpected mutation failures cannot prove absence of a commit.
            const unknown = code === 'COMMIT_UNKNOWN' || (routeStarted &&
                ['apiLogout', 'apiCompleteLogout', 'apiMutateReport', 'apiExport', 'apiPrint', 'apiAccessMutate', 'apiMasterMutate'].includes(name) && code === 'INTERNAL_ERROR');
            return { ok: false, callId, serverTimeISO: new Date(p.now()).toISOString(), data: null, error: { code, message: code, fieldErrors: err.field ? { [err.field]: code } : {}, retryMode: unknown || code === 'RNG_UNAVAILABLE' ? 'VERIFY_ONLY' : 'CORRECT_OR_RELOAD', outcome: unknown ? 'UNKNOWN' : 'NOT_COMMITTED' } };
        }
    }
    return { call };
}

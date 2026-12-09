/** Current persistent authorization, never claims supplied by the client. */
function Auth_(p, repo, c) {
    const names = ['SESSIONS', 'ACCESS_GLOBAL', 'ACCESS_KEBUN', 'MASTER_KEBUN', 'MASTER_REGIONAL'];
    function access(db, id) { const a = U_.one(db.ACCESS_GLOBAL, 'ACCESS_ID', id, true) || U_.one(db.ACCESS_KEBUN, 'ACCESS_ID', id, true); U_.assert(a, 'SESSION_INVALID'); return a; }
    function context(db, a) {
        if (a.ROLE) {
            U_.assert(['Admin', 'Viewer'].includes(a.ROLE), 'INTEGRITY_ERROR');
            return { a, role: a.ROLE, kebun: null, regional: null };
        }
        const k = U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', a.KODE_KEBUN), r = U_.one(db.MASTER_REGIONAL, 'KODE_REGIONAL', k.KODE_REGIONAL);
        return { a, role: 'User Kebun', kebun: k, regional: r };
    }
    function active(ctx) {
        U_.assert(ctx.a.STATUS_AKSES === 'Aktif', 'ACCESS_INACTIVE');
        if (ctx.kebun) {
            U_.assert(ctx.regional.STATUS_WILAYAH === 'Aktif', 'REGIONAL_INACTIVE');
            U_.assert(ctx.kebun.STATUS_WILAYAH === 'Aktif', 'KEBUN_INACTIVE');
        }
    }
    function proof(s, kind) { return kind + '.' + U_.canonical([s.SESSION_ID, s.ACCESS_ID, s.MODE, s.CREDENTIAL_REV_AT_ISSUE, s.ACCESS_EPOCH_AT_ISSUE, s.REGIONAL_EPOCH_AT_ISSUE, s.KEBUN_EPOCH_AT_ISSUE, s.ISSUED_AT_MS, s.ABSOLUTE_EXPIRES_AT_MS, s.IDLE_LIMIT_MS]); }
    function token(s, kind) { return s.SESSION_ID + '.' + c.mac(p.config.sessionKey, proof(s, kind)); }
    function fromToken(db, raw, kind) { U_.assert(typeof raw === 'string' && raw.length <= 180, 'SESSION_INVALID'); const id = raw.split('.')[0], s = U_.one(db.SESSIONS, 'SESSION_ID', id, true); U_.assert(s && c.equal(raw, token(s, kind)) && c.equal(c.hash(raw), kind === 'session' ? s.TOKEN_DIGEST : s.LOGOUT_CAP_DIGEST), 'SESSION_INVALID'); return s; }
    function guard(db, raw, roles) {
        const s = fromToken(db, raw, 'session'), now = p.now();
        U_.assert(s.REVOKED_AT_MS === null && now < Math.min(s.ABSOLUTE_EXPIRES_AT_MS, s.LAST_ACTIVITY_AT_MS + s.IDLE_LIMIT_MS), 'SESSION_EXPIRED');
        const ctx = context(db, access(db, s.ACCESS_ID));
        active(ctx);
        U_.assert(s.CREDENTIAL_REV_AT_ISSUE === ctx.a.CREDENTIAL_REV && s.ACCESS_EPOCH_AT_ISSUE === ctx.a.AUTH_EPOCH && s.REGIONAL_EPOCH_AT_ISSUE === (ctx.regional ? ctx.regional.AUTH_EPOCH : null) && s.KEBUN_EPOCH_AT_ISSUE === (ctx.kebun ? ctx.kebun.AUTH_EPOCH : null), 'SESSION_REVOKED');
        U_.assert(!roles || roles.includes(ctx.role), 'FORBIDDEN');
        return Object.assign(ctx, { session: s, label: ctx.role === 'User Kebun' ? 'User Kebun — ' + ctx.kebun.KODE_KEBUN : ctx.role });
    }
    function issue(db, ctx, remember) { const now = p.now(); const s = { SESSION_ID: p.uuid(), ACCESS_ID: ctx.a.ACCESS_ID, MODE: remember ? 'REMEMBER' : 'NORMAL', CREDENTIAL_REV_AT_ISSUE: ctx.a.CREDENTIAL_REV, ACCESS_EPOCH_AT_ISSUE: ctx.a.AUTH_EPOCH, REGIONAL_EPOCH_AT_ISSUE: ctx.regional ? ctx.regional.AUTH_EPOCH : null, KEBUN_EPOCH_AT_ISSUE: ctx.kebun ? ctx.kebun.AUTH_EPOCH : null, ISSUED_AT_MS: now, LAST_ACTIVITY_AT_MS: now, ABSOLUTE_EXPIRES_AT_MS: now + (remember ? 7 * 86400000 : 8 * 3600000), IDLE_LIMIT_MS: remember ? 86400000 : 1800000, REVOKED_AT_MS: null, LOGOUT_EVENT_ID: null }; s.TOKEN_DIGEST = c.hash(token(s, 'session')); s.LOGOUT_CAP_DIGEST = c.hash(token(s, 'logout')); db.add('SESSIONS', s); return s; }
    const publicSession = (s, ctx) => ({ accessId: ctx.a.ACCESS_ID, sessionToken: token(s, 'session'), logoutCapability: token(s, 'logout'), role: ctx.role, kebun: ctx.kebun ? { code: ctx.kebun.KODE_KEBUN, name: ctx.kebun.NAMA_KEBUN } : null, absoluteExpiresAt: s.ABSOLUTE_EXPIRES_AT_MS, idleLimitMs: s.IDLE_LIMIT_MS });
    return { names, access, context, active, guard, issue, publicSession, fromToken };
}

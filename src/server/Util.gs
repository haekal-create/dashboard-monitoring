/** PRD v2.8. Helpers are private RPC names; no client-supplied sheet/range. */
const U_ = Object.freeze({
    fail(code, field) {
        const e = new Error(code);
        e.safeCode = code;
        if (field)
            e.field = field;
        throw e;
    },
    assert(v, code, field) {
        if (!v)
            this.fail(code, field);
    },
    object(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); },
    keys(v, allowed, required) {
        this.assert(this.object(v), 'INVALID_REQUEST');
        this.assert(Object.keys(v).every(k => allowed.includes(k)), 'INVALID_REQUEST');
        (required || allowed).forEach(k => this.assert(Object.hasOwn(v, k), 'INVALID_REQUEST', k));
    },
    text(v, max, field) { this.assert(typeof v === 'string' && v.trim().length > 0 && [...v].length <= max && !/[\u0000-\u001f\u007f]/.test(v), 'INVALID_FIELD', field); return v; },
    id(v) { return this.text(v, 100, 'id'); },
    canonical(v) {
        if (v === null || typeof v === 'string' || typeof v === 'boolean')
            return JSON.stringify(v);
        if (typeof v === 'number') {
            this.assert(Number.isFinite(v), 'INVALID_REQUEST');
            return JSON.stringify(v);
        }
        if (Array.isArray(v))
            return '[' + v.map(x => this.canonical(x)).join(',') + ']';
        this.assert(this.object(v), 'INVALID_REQUEST');
        return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + this.canonical(v[k])).join(',') + '}';
    },
    day(s) { this.assert(typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s), 'INVALID_DATE'); const ms = Date.parse(s + 'T00:00:00Z'); this.assert(Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === s, 'INVALID_DATE'); return ms / 86400000 + 25569; },
    date(n) { this.assert(Number.isInteger(n), 'INTEGRITY_ERROR'); return new Date((n - 25569) * 86400000).toISOString().slice(0, 10); },
    today(now) { return Math.floor((now + 7 * 3600000) / 86400000) + 25569; },
    serial(now) { return now / 86400000 + 25569 + 7 / 24; },
    integer(v) { this.assert(Number.isSafeInteger(v) && v >= 1, 'INVALID_VERSION'); return v; },
    color(v) { this.assert(typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v), 'INVALID_COLOR', 'color'); return v.toUpperCase(); },
    one(rows, key, value, optional) {
        const found = rows.filter(r => r[key] === value);
        this.assert(found.length <= 1, 'INTEGRITY_ERROR');
        if (!found.length && !optional)
            this.fail('NOT_FOUND');
        return found[0] || null;
    },
    unique(rows, keys) { const seen = new Set(); rows.forEach(r => { const k = this.canonical(keys.map(x => r[x])); this.assert(!seen.has(k), 'INTEGRITY_ERROR'); seen.add(k); }); },
    status(v) { this.assert(['Aktif', 'Nonaktif'].includes(v), 'INVALID_STATUS'); return v; },
    password(v, confirmation, contexts) {
        this.assert(typeof v === 'string' && [...v].length >= 8 && [...v].length <= 64 && !/[\uD800-\uDFFF]/u.test(v.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '')), 'PASSWORD_POLICY', 'password');
        this.assert(v === confirmation, 'PASSWORD_CONFIRMATION', 'confirmation');
        const simple = v.toLowerCase(), folded = simple.replace(/[^a-z0-9]/g, '');
        const dictionary = ['password', 'password1', 'password123', '12345678', '123456789', '1234567890', 'qwertyui', 'qwerty123', 'admin123', 'admin1234', 'administrator', 'iloveyou', 'welcome1', 'letmein1', 'agrinas', 'agrinaspalma', 'apn12345', '1223334444'];
        this.assert(!dictionary.includes(simple) && !/^(.)\1+$/u.test(v) && !/^(0123456789|1234567890|9876543210|qwertyuiop|abcdefghij)/.test(simple), 'PASSWORD_WEAK', 'password');
        (contexts || []).filter(x => typeof x === 'string' && x.length >= 4).forEach(x => this.assert(folded !== x.toLowerCase().replace(/[^a-z0-9]/g, ''), 'PASSWORD_WEAK', 'password'));
        return v;
    }
});

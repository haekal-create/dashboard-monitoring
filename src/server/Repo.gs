/** Repository creates typed cell operations; no raw range exposed to RPC. */
function Repo_(p) {
    const schema = name => { const s = Schema_.find(s => s.name === name); U_.assert(s, 'INTEGRITY_ERROR'); return s; };
    const cell = v => v === null || v === undefined ? {} : { userEnteredValue: typeof v === 'number' ? { numberValue: v } : typeof v === 'boolean' ? { boolValue: v } : { stringValue: String(v) } };
    const operation = (name, index, row) => ({ updateCells: { start: { sheetId: schema(name).id, rowIndex: index, columnIndex: 0 }, rows: [{ values: schema(name).headers.map(k => cell(row[k])) }], fields: 'userEnteredValue' } });
    function load(names) {
        if (p.verifySchema)
            p.verifySchema();
        const tables = p.read(names), data = {};
        names.forEach(name => {
            const s = schema(name), rows = tables[name];
            U_.assert(rows && U_.canonical(rows[0]) === U_.canonical(s.headers), 'INTEGRITY_ERROR');
            data[name] = rows.slice(1).map((r, i) => { U_.assert(typeof r[0] === 'string' && r[0].length > 0 && r.length <= s.headers.length && r.some(v => v !== null && v !== ''), 'INTEGRITY_ERROR'); const o = {}; s.headers.forEach((k, c) => o[k] = r[c] === undefined || r[c] === '' ? null : r[c]); Object.defineProperty(o, '_row', { value: i + 1 }); return o; });
            if (!['MASTER_DROPDOWN', 'BUKTI_AKSES_PRIVAT'].includes(name))
                U_.unique(data[name], [s.headers[0]]);
        });
        const requests = [];
        data.put = (name, row) => { U_.assert(Number.isInteger(row._row), 'INTEGRITY_ERROR'); requests.push(operation(name, row._row, row)); };
        data.add = (name, row) => {
            const s = schema(name);
            requests.push({ appendCells: { sheetId: s.id, rows: [{ values: s.headers.map(k => cell(row[k])) }], fields: 'userEnteredValue' } });
            if (data[name])
                data[name].push(row);
        };
        data.requests = requests;
        return data;
    }
    const meta = (db, key) => {
        const r = U_.one(db.META_SISTEM, 'KEY', key);
        try {
            return JSON.parse(r.VALUE_JSON);
        }
        catch (e) {
            U_.fail('INTEGRITY_ERROR');
        }
    };
    const setMeta = (db, key, value) => { const r = U_.one(db.META_SISTEM, 'KEY', key); r.VALUE_JSON = JSON.stringify(value); db.put('META_SISTEM', r); };
    function resolveFence() {
        const raw = p.props.get('WRITE_FENCE_JSON');
        if (!raw)
            return;
        let f;
        try {
            f = JSON.parse(raw);
        }
        catch (e) {
            U_.fail('COMMIT_UNKNOWN');
        }
        const db = load(['META_SISTEM']);
        U_.assert(meta(db, 'LAST_COMMIT_TX_ID') === f.txId, 'COMMIT_UNKNOWN');
        p.props.remove('WRITE_FENCE_JSON');
        U_.assert(!p.props.get('WRITE_FENCE_JSON'), 'COMMIT_UNKNOWN');
    }
    function dispatch(requests, tx) {
        U_.assert(!p.props.get('WRITE_FENCE_JSON'), 'COMMIT_UNKNOWN');
        const raw = JSON.stringify({ txId: tx, phase: 'DISPATCH_POSSIBLE', at: p.now() });
        p.props.set('WRITE_FENCE_JSON', raw);
        U_.assert(p.props.get('WRITE_FENCE_JSON') === raw, 'COMMIT_UNKNOWN');
        try {
            p.batch(requests);
            U_.assert(meta(load(['META_SISTEM']), 'LAST_COMMIT_TX_ID') === tx, 'COMMIT_UNKNOWN');
            p.props.remove('WRITE_FENCE_JSON');
            U_.assert(!p.props.get('WRITE_FENCE_JSON'), 'COMMIT_UNKNOWN');
        }
        catch (e) {
            U_.fail('COMMIT_UNKNOWN');
        }
    }
    function locked(fn) { return p.lock(() => { resolveFence(); return fn(); }); }
    return { schema, cell, load, meta, setMeta, resolveFence, dispatch, locked };
}

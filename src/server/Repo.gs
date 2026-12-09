/** Repository creates typed cell operations; no raw range exposed to RPC. */
function Repo_(p) {
    const schema = name => { const s = Schema_.find(s => s.name === name); U_.assert(s, 'INTEGRITY_ERROR'); return s; };
    const cell = v => v === null || v === undefined ? {} : { userEnteredValue: typeof v === 'number' ? { numberValue: v } : typeof v === 'boolean' ? { boolValue: v } : { stringValue: String(v) } };
    const operation = (name, index, row) => ({ updateCells: { start: { sheetId: schema(name).id, rowIndex: index, columnIndex: 0 }, rows: [{ values: schema(name).headers.map(k => cell(row[k])) }], fields: 'userEnteredValue' } });
    function load(names) {
        if (p.verifySchema)
            p.verifySchema();
        const tables = {...p.read(names)}, data = {};
        names.forEach(name => {
            const s = schema(name), rows = tables[name];
            U_.assert(rows && U_.canonical(rows[0]) === U_.canonical(s.headers), 'INTEGRITY_ERROR');
            const seen = ['MASTER_DROPDOWN', 'BUKTI_AKSES_PRIVAT'].includes(name) ? null : new Set();
            const records = [];
            for (let i = 1; i < rows.length; i++) {
                const r = rows[i], key = r[0];
                U_.assert(typeof key === 'string' && key.length > 0 && r.length <= s.headers.length, 'INTEGRITY_ERROR');
                if (seen) {
                    U_.assert(!seen.has(key), 'INTEGRITY_ERROR');
                    seen.add(key);
                }
                const record = {};
                s.headers.forEach((header, column) => {
                    const value = r[column];
                    record[header] = value === undefined || value === '' ? null : value;
                });
                Object.defineProperty(record, '_row', { value: i });
                records.push(record);
            }
            data[name] = records;
            delete tables[name];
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

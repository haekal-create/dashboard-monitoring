/** Compiled into the OWNER-ONLY initialization build, never AppBundle. */
function Bootstrap_(p) {
    const repo = Repo_(p), c = Crypto_(p), mut = Mutation_(p, repo, c);
    function seedCheck(seed) {
        U_.keys(seed, ['mode', 'regions', 'colors']);
        U_.assert(seed.mode === p.config.environment, 'SEED_ENVIRONMENT_MISMATCH');
        U_.assert(Array.isArray(seed.regions) && seed.regions.length === 17 && Array.isArray(seed.colors) && seed.colors.length === 23, 'SEED_INCOMPLETE');
        const expected = RegionNames_.flatMap((rs, i) => rs.map(n => ({ name: 'Regional ' + n, cro: 'CRO ' + (i + 1) })));
        expected.forEach((r, i) => {
            const x = seed.regions[i];
            U_.keys(x, ['code', 'name', 'cro']);
            U_.assert(x.name === r.name && x.cro === r.cro, 'SEED_MANIFEST_MISMATCH');
            U_.text(x.code, Number.MAX_SAFE_INTEGER, 'regionalCode');
            U_.assert(seed.mode !== 'TEST_OFFICIAL' || !/^DUMMY/i.test(x.code), 'OFFICIAL_CODE_REQUIRED');
            if (seed.mode === 'TEST_DUMMY')
                U_.assert(/^DUMMY-/.test(x.code), 'DUMMY_CODE_REQUIRED');
        });
        U_.unique(seed.regions, ['code']);
        const colors = seed.colors.map(U_.color.bind(U_));
        U_.assert(new Set(colors).size === 23, 'DUPLICATE_COLOR');
        return c.hash(U_.canonical(seed));
    }
    function setup(seed) {
        p.assertOwner();
        const seedHash = seedCheck(seed);
        return repo.locked(() => {
            const info = p.info();
            if (info.sheets.some(s => s.name === 'META_SISTEM')) {
                const db = repo.load(['META_SISTEM']);
                U_.assert(repo.meta(db, 'SEED_MANIFEST_HASH') === seedHash && ['PREPARING', 'READY'].includes(repo.meta(db, 'SETUP_STATE')), 'SEED_MANIFEST_MISMATCH');
                const all = repo.load(Schema_.map(s => s.name));
                if (repo.meta(db, 'SETUP_STATE') === 'READY')
                    U_.assert(all.ACCESS_GLOBAL.filter(a => a.ROLE === 'Admin').length === 1 && p.props.get('RNG_STATE') && p.props.get('RNG_HEAD'), 'INTEGRITY_ERROR');
                return { state: repo.meta(db, 'SETUP_STATE'), existing: true };
            }
            U_.assert(info.sheets.length === 1 && info.sheets[0].lastRow === 0, 'DATABASE_NOT_EMPTY');
            U_.assert(!p.props.get('RNG_INITIALIZED') && !p.props.get('RNG_STATE'), 'RNG_ALREADY_EXISTS');
            const tx = p.uuid(), requests = [{ updateSpreadsheetProperties: { properties: { locale: 'in_ID', timeZone: 'Asia/Jakarta' }, fields: 'locale,timeZone' } }];
            Schema_.forEach(s => { requests.push({ addSheet: { properties: { sheetId: s.id, title: s.name, gridProperties: { rowCount: 1000, columnCount: 29, frozenRowCount: 1 } } } }); requests.push({ updateCells: { start: { sheetId: s.id, rowIndex: 0, columnIndex: 0 }, rows: [{ values: s.headers.map(repo.cell) }], fields: 'userEnteredValue' } }); });
            Schema_.forEach(s => { s.headers.forEach((h, col) => { let pattern = null, type = 'DATE'; if (h === 'TANGGAL' || ['BERLAKU_MULAI', 'TANGGAL_PENGHAPUSAN'].includes(h))
                pattern = 'yyyy-mm-dd';
            else if (['CREATED_AT', 'UPDATED_AT', 'TIMESTAMP INPUT', 'TIMESTAMP UPDATE'].includes(h)) {
                pattern = 'yyyy-mm-dd hh:mm:ss.000';
                type = 'DATE_TIME';
            }
            else if (['NILAI METER (KM/HM/JAM)', 'LITER', 'FAKTOR KONSUMSI BBM'].includes(h)) {
                pattern = '0.00';
                type = 'NUMBER';
            } if (pattern)
                requests.push({ repeatCell: { range: { sheetId: s.id, startRowIndex: 1, startColumnIndex: col, endColumnIndex: col + 1 }, cell: { userEnteredFormat: { numberFormat: { type, pattern } } }, fields: 'userEnteredFormat.numberFormat' } }); }); });
            const add = (name, rows) => requests.push({ appendCells: { sheetId: repo.schema(name).id, rows: rows.map(r => ({ values: r.map(repo.cell) })), fields: 'userEnteredValue' } });
            add('META_SISTEM', [['SCHEMA_VERSION', JSON.stringify('APN28-DT3')], ['SETUP_STATE', JSON.stringify('PREPARING')], ['SETUP_RUN_ID', JSON.stringify(p.config.environment)], ['SEED_MANIFEST_HASH', JSON.stringify(seedHash)], ['LAST_COMMIT_TX_ID', JSON.stringify(tx)]]);
            const m = [1, U_.serial(p.now()), 'Penyiapan teknis', U_.serial(p.now()), 'Penyiapan teknis'];
            add('MASTER_CRO', RegionNames_.map((_, i) => ['CRO ' + (i + 1), i + 1, ...m]));
            add('MASTER_REGIONAL', seed.regions.map(r => [r.code, r.name, r.cro, 'Aktif', 1, ...m]));
            let i = 0;
            add('MASTER_RINCIAN_ALAT', Groups_.flatMap((group, g) => group.map((n, o) => [n, Kinds_[g], U_.color(seed.colors[i++]), o + 1, ...m])));
            const dropdowns = [['JENIS', Kinds_], ['KONDISI', ['Baik', 'Rusak Ringan', 'Rusak Sedang', 'Rusak Berat']], ['SATUAN', ['KM', 'HM', 'JAM']], ['OPERASIONAL', ['OPERASI', 'TIDAK OPERASI', 'STANDBY']], ['PENGINPUT', ['Progres', 'Selesai']]];
            add('MASTER_DROPDOWN', dropdowns.flatMap(([g, vs]) => vs.map((v, i) => [g, v, i + 1])));
            add('VERSI_SUMBER', ['LAPORAN', 'ASET', 'WILAYAH', 'RINCIAN', 'REFERENSI', 'LOG'].map(d => [d, 1, p.now()]));
            requests.push({ deleteSheet: { sheetId: info.sheets[0].id } });
            repo.dispatch(requests, tx);
            return { state: 'PREPARING', existing: false };
        });
    }
    function createAdmin(seed, password, confirmation) {
        p.assertOwner();
        const hash = seedCheck(seed);
        const initial = repo.locked(() => {
            const db = repo.load(['ACCESS_GLOBAL', 'META_SISTEM']);
            U_.assert(repo.meta(db, 'SEED_MANIFEST_HASH') === hash, 'SEED_MANIFEST_MISMATCH');
            if (db.ACCESS_GLOBAL.length || repo.meta(db, 'SETUP_STATE') === 'READY')
                U_.fail('ADMIN_ALREADY_INITIALIZED');
            U_.assert(repo.meta(db, 'SETUP_STATE') === 'PREPARING', 'NOT_READY');
            U_.password(password, confirmation, ['Admin', 'Agrinas Palma Nusantara']);
            if (!p.props.get('RNG_STATE')) {
                U_.assert(!p.props.get('RNG_INITIALIZED'), 'RNG_UNAVAILABLE');
                p.props.set('RNG_INITIALIZED', 'yes');
                U_.assert(p.props.get('RNG_INITIALIZED') === 'yes', 'RNG_UNAVAILABLE');
                c.initializeLocked(p.config.entropy, p.config.nonce);
            }
            return c.randomLocked(16);
        });
        const credential = c.credential(password, initial);
        return repo.locked(() => {
            const db = repo.load(['ACCESS_GLOBAL', 'META_SISTEM', 'VERSI_SUMBER']);
            U_.assert(db.ACCESS_GLOBAL.length === 0 && repo.meta(db, 'SETUP_STATE') === 'PREPARING', 'ADMIN_ALREADY_INITIALIZED');
            U_.assert(repo.meta(db, 'SEED_MANIFEST_HASH') === hash, 'SEED_MANIFEST_MISMATCH');
            const now = U_.serial(p.now()), a = Object.assign({ ACCESS_ID: p.uuid(), ROLE: 'Admin', STATUS_AKSES: 'Aktif', CREDENTIAL_REV: 1, AUTH_EPOCH: 1, VERSION: 1, CREATED_AT: now, CREATED_BY: 'Penyiapan teknis', UPDATED_AT: now, UPDATED_BY: 'Penyiapan teknis' }, credential);
            db.add('ACCESS_GLOBAL', a);
            db.add('LOGIN_LIMIT', { ACCESS_ID: a.ACCESS_ID, FAILURE_COUNT: 0, BLOCKED_UNTIL_MS: null, VERSION: 1, UPDATED_AT_MS: p.now() });
            repo.setMeta(db, 'SETUP_STATE', 'READY');
            const event = p.uuid(), ctx = { a, role: 'Admin', label: 'Admin', kebun: null };
            mut.audit(db, ctx, 'BOOTSTRAP_ADMIN', a.ACCESS_ID, 'BOOTSTRAP-' + hash, 'Berhasil', { seedMode: seed.mode }, event);
            db.add('HASIL_KIRIMAN', { REQUEST_ID: 'BOOTSTRAP-' + hash, ACTION: 'BOOTSTRAP_ADMIN', ACTOR_ACCESS_ID: a.ACCESS_ID, SCOPE_KEY: U_.canonical([a.ACCESS_ID]), TARGET_ID: a.ACCESS_ID, BASE_VERSION: null, PAYLOAD_HASH: hash, OUTCOME: 'COMMITTED', RESULT_VERSION: 1, RESULT_JSON: U_.canonical({ initialized: true }), EVENT_ID: event, TX_ID: null, RESOLVED_AT_MS: p.now() });
            mut.finish(db, ['LOG']);
            p.props.remove('BOOTSTRAP_ALLOWED');
            return { initialized: true, accounts: 1 };
        });
    }
    return { setup, createAdmin };
}

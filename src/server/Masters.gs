/** Explicit action whitelist. No operational report mutation or generic CRUD. */
function Masters_(p, repo, c, auth) {
    const names = ['MASTER_CRO', 'MASTER_REGIONAL', 'MASTER_KEBUN', 'MASTER_RINCIAN_ALAT', 'MASTER_ALAT_KEBUN', 'ACCESS_KEBUN', 'ACCESS_GLOBAL', 'SESSIONS', 'LOGIN_LIMIT'];
    const spec = {
        CRO_CREATE: ['code'], REGIONAL_CREATE: ['code', 'name', 'cro'], REGIONAL_RENAME: ['name'], REGIONAL_SET_STATUS: ['status'],
        KEBUN_CREATE: ['code', 'name', 'regional', 'password', 'confirmation'], KEBUN_RENAME: ['name'], KEBUN_SET_STATUS: ['status'], KEBUN_ACCESS_SET_STATUS: ['status'], KEBUN_RESET_PASSWORD: ['password', 'confirmation'],
        RINCIAN_CREATE: ['name', 'kind', 'color'], RINCIAN_SET_COLOR: ['color'],
        ASSET_CREATE: ['kebun', 'rincian', 'type', 'start'], ASSET_CORRECT: ['type', 'start'], ASSET_SCHEDULE_DELETE: ['end'], ASSET_RESCHEDULE_DELETE: ['end'], ASSET_CANCEL_DELETE: [],
        VIEWER_CREATE: ['password', 'confirmation'], VIEWER_RESET_PASSWORD: ['password', 'confirmation'], ADMIN_CHANGE_PASSWORD: ['oldPassword', 'password', 'confirmation']
    };
    const credentialActions = ['KEBUN_CREATE', 'KEBUN_RESET_PASSWORD', 'VIEWER_CREATE', 'VIEWER_RESET_PASSWORD', 'ADMIN_CHANGE_PASSWORD'];
    function validate(e) { U_.assert(Object.hasOwn(spec, e.action), 'ACTION_NOT_ALLOWED'); U_.keys(e.payload, spec[e.action]); const create = e.action.endsWith('_CREATE'); U_.assert(create ? e.expectedVersion === null : Number.isSafeInteger(e.expectedVersion) && e.expectedVersion >= 1, 'INVALID_VERSION'); }
    function stamp(row, ctx, isNew) {
        const now = U_.serial(p.now());
        if (isNew) {
            row.VERSION = 1;
            row.CREATED_AT = now;
            row.CREATED_BY = ctx.a.ACCESS_ID;
        }
        else
            row.VERSION++;
        row.UPDATED_AT = now;
        row.UPDATED_BY = ctx.a.ACCESS_ID;
        return row;
    }
    function existing(db, table, key, id, e) { const row = U_.one(db[table], key, id); U_.assert(row.VERSION === e.expectedVersion, 'VERSION_CONFLICT'); return row; }
    function unique(db, table, key, value, except) { U_.assert(!db[table].some(r => r !== except && r[key] === value), 'DUPLICATE'); }
    function credentialAccess(ctx, role, kebun, prepared) { return Object.assign({ ACCESS_ID: p.uuid(), ROLE: role, KODE_KEBUN: kebun, STATUS_AKSES: 'Aktif', CREDENTIAL_REV: 1, AUTH_EPOCH: 1 }, prepared); }
    function invalidate(db, a) { a.CREDENTIAL_REV++; a.AUTH_EPOCH++; db.SESSIONS.filter(s => s.ACCESS_ID === a.ACCESS_ID && s.REVOKED_AT_MS === null).forEach(s => { s.REVOKED_AT_MS = p.now(); db.put('SESSIONS', s); }); }
    function linked(db, asset) {
        const reports = db.DATA_MONITORING_ALAT_BERAT, rels = db.RELASI_LAPORAN_ASET, metas = db.META_LAPORAN;
        U_.assert(reports && rels && metas, 'INTEGRITY_ERROR');
        U_.unique(rels, ['RECORD_ID']);
        U_.assert(reports.length === rels.length && reports.length === metas.length, 'INTEGRITY_ERROR');
        reports.forEach(r => { const rel = U_.one(rels, 'RECORD_ID', r['RECORD ID']), a = U_.one(db.MASTER_ALAT_KEBUN, 'ID_MASTER_ALAT', rel.ID_MASTER_ALAT); U_.one(metas, 'RECORD_ID', r['RECORD ID']); U_.assert(a.KODE_KEBUN === r['KODE KEBUN'] && a.RINCIAN === r.RINCIAN && Number.isInteger(r.TANGGAL), 'INTEGRITY_ERROR'); });
        return reports.filter(r => U_.one(rels, 'RECORD_ID', r['RECORD ID']).ID_MASTER_ALAT === asset.ID_MASTER_ALAT);
    }
    function assetAudit(row) {
        return { id: row.ID_MASTER_ALAT, kebun: row.KODE_KEBUN, rincian: row.RINCIAN, type: row.TYPE_UNIT, start: U_.date(row.BERLAKU_MULAI), end: row.TANGGAL_PENGHAPUSAN === null ? null : U_.date(row.TANGGAL_PENGHAPUSAN) };
    }
    function apply(db, e, ctx, prepared) {
        validate(e);
        const v = e.payload, act = e.action;
        let row, table, key, result = {}, detail = {};
        if (act === 'CRO_CREATE') {
            U_.text(v.code, Number.MAX_SAFE_INTEGER, 'code');
            unique(db, 'MASTER_CRO', 'KODE_CRO', v.code);
            const match = /^CRO ?([1-9][0-9]*)$/i.exec(v.code), number = match ? Number(match[1]) : (p.config.croNumbers || {})[v.code];
            U_.assert(Number.isSafeInteger(number) && number >= 1, 'OFFICIAL_CRO_NUMBER_REQUIRED');
            unique(db, 'MASTER_CRO', 'NOMOR_CRO', number);
            row = stamp({ KODE_CRO: v.code, NOMOR_CRO: number }, ctx, true);
            table = 'MASTER_CRO';
            key = 'KODE_CRO';
            db.add(table, row);
        }
        else if (act === 'REGIONAL_CREATE' || act === 'KEBUN_CREATE') {
            const isK = act === 'KEBUN_CREATE';
            table = isK ? 'MASTER_KEBUN' : 'MASTER_REGIONAL';
            key = isK ? 'KODE_KEBUN' : 'KODE_REGIONAL';
            U_.text(v.code, Number.MAX_SAFE_INTEGER, 'code');
            U_.text(v.name, Number.MAX_SAFE_INTEGER, 'name');
            unique(db, table, key, v.code);
            U_.one(db[isK ? 'MASTER_REGIONAL' : 'MASTER_CRO'], isK ? 'KODE_REGIONAL' : 'KODE_CRO', isK ? v.regional : v.cro);
            row = stamp({ [key]: v.code, [isK ? 'NAMA_KEBUN' : 'NAMA_REGIONAL']: v.name, [isK ? 'KODE_REGIONAL' : 'KODE_CRO']: isK ? v.regional : v.cro, STATUS_WILAYAH: 'Aktif', AUTH_EPOCH: 1 }, ctx, true);
            db.add(table, row);
            if (isK) {
                U_.assert(prepared, 'INTEGRITY_ERROR');
                unique(db, 'ACCESS_KEBUN', 'KODE_KEBUN', v.code);
                const a = stamp(credentialAccess(ctx, null, v.code, prepared), ctx, true);
                db.add('ACCESS_KEBUN', a);
                db.add('LOGIN_LIMIT', { ACCESS_ID: a.ACCESS_ID, FAILURE_COUNT: 0, BLOCKED_UNTIL_MS: null, VERSION: 1, UPDATED_AT_MS: p.now() });
                result.accessId = a.ACCESS_ID;
            }
        }
        else if (['REGIONAL_RENAME', 'KEBUN_RENAME', 'REGIONAL_SET_STATUS', 'KEBUN_SET_STATUS'].includes(act)) {
            const isK = act.startsWith('KEBUN');
            table = isK ? 'MASTER_KEBUN' : 'MASTER_REGIONAL';
            key = isK ? 'KODE_KEBUN' : 'KODE_REGIONAL';
            row = existing(db, table, key, e.targetId, e);
            if (act.endsWith('RENAME')) {
                U_.text(v.name, Number.MAX_SAFE_INTEGER, 'name');
                row[isK ? 'NAMA_KEBUN' : 'NAMA_REGIONAL'] = v.name;
            }
            else {
                row.STATUS_WILAYAH = U_.status(v.status);
                if (v.status === 'Nonaktif')
                    row.AUTH_EPOCH++;
            }
            stamp(row, ctx);
            db.put(table, row);
        }
        else if (act === 'KEBUN_ACCESS_SET_STATUS') {
            table = 'ACCESS_KEBUN';
            key = 'ACCESS_ID';
            row = existing(db, table, key, e.targetId, e);
            row.STATUS_AKSES = U_.status(v.status);
            if (v.status === 'Nonaktif')
                row.AUTH_EPOCH++;
            stamp(row, ctx);
            db.put(table, row);
        }
        else if (['KEBUN_RESET_PASSWORD', 'VIEWER_CREATE', 'VIEWER_RESET_PASSWORD', 'ADMIN_CHANGE_PASSWORD'].includes(act)) {
            U_.assert(prepared, 'INTEGRITY_ERROR');
            table = act === 'KEBUN_RESET_PASSWORD' ? 'ACCESS_KEBUN' : 'ACCESS_GLOBAL';
            key = 'ACCESS_ID';
            U_.unique(db.ACCESS_GLOBAL, ['ROLE']);
            if (act === 'VIEWER_CREATE') {
                U_.assert(!db.ACCESS_GLOBAL.some(a => a.ROLE === 'Viewer'), 'ALREADY_EXISTS');
                row = stamp(credentialAccess(ctx, 'Viewer', null, prepared), ctx, true);
                db.add(table, row);
                db.add('LOGIN_LIMIT', { ACCESS_ID: row.ACCESS_ID, FAILURE_COUNT: 0, BLOCKED_UNTIL_MS: null, VERSION: 1, UPDATED_AT_MS: p.now() });
            }
            else {
                row = existing(db, table, key, e.targetId, e);
                U_.assert(act === 'KEBUN_RESET_PASSWORD' || row.ROLE === (act === 'ADMIN_CHANGE_PASSWORD' ? 'Admin' : 'Viewer'), 'FORBIDDEN');
                U_.assert(act !== 'ADMIN_CHANGE_PASSWORD' || row.ACCESS_ID === ctx.a.ACCESS_ID, 'FORBIDDEN');
                invalidate(db, row);
                Object.assign(row, prepared);
                stamp(row, ctx);
                db.put(table, row);
            }
            result.accessId = row.ACCESS_ID;
        }
        else if (act === 'RINCIAN_CREATE' || act === 'RINCIAN_SET_COLOR') {
            table = 'MASTER_RINCIAN_ALAT';
            key = 'NAMA_RINCIAN';
            const color = U_.color(v.color);
            row = act === 'RINCIAN_CREATE' ? null : existing(db, table, key, e.targetId, e);
            U_.assert(!db[table].some(r => r !== row && r.WARNA_HEX.toUpperCase() === color), 'DUPLICATE_COLOR');
            if (!row) {
                U_.text(v.name, 100, 'name');
                U_.assert(Kinds_.includes(v.kind), 'INVALID_KIND');
                unique(db, table, key, v.name);
                const order = Math.max(0, ...db[table].filter(r => r.JENIS_ALAT === v.kind).map(r => r.URUTAN_DALAM_JENIS)) + 1;
                row = stamp({ NAMA_RINCIAN: v.name, JENIS_ALAT: v.kind, WARNA_HEX: color, URUTAN_DALAM_JENIS: order }, ctx, true);
                db.add(table, row);
                detail = { name: v.name, kind: v.kind, color };
            }
            else {
                detail = { before: row.WARNA_HEX, after: color };
                row.WARNA_HEX = color;
                stamp(row, ctx);
                db.put(table, row);
            }
        }
        else if (act.startsWith('ASSET_')) {
            table = 'MASTER_ALAT_KEBUN';
            key = 'ID_MASTER_ALAT';
            const today = U_.today(p.now());
            let start, end, type;
            if (act === 'ASSET_CREATE') {
                U_.one(db.MASTER_KEBUN, 'KODE_KEBUN', v.kebun);
                U_.one(db.MASTER_RINCIAN_ALAT, 'NAMA_RINCIAN', v.rincian);
                row = { ID_MASTER_ALAT: p.uuid(), KODE_KEBUN: v.kebun, RINCIAN: v.rincian, TANGGAL_PENGHAPUSAN: null };
            }
            else {
                row = existing(db, table, key, e.targetId, e);
                U_.assert(row.TANGGAL_PENGHAPUSAN === null || today < row.TANGGAL_PENGHAPUSAN, 'ASSET_DELETE_EFFECTIVE');
            }
            const before = act === 'ASSET_CREATE' ? null : assetAudit(row);
            if (act === 'ASSET_CREATE' || act === 'ASSET_CORRECT') {
                U_.text(v.type, 100, 'type');
                type = v.type.trim();
                const tk = type.toUpperCase();
                U_.assert(!db[table].some(a => a !== row && a.KODE_KEBUN === row.KODE_KEBUN && a.RINCIAN === row.RINCIAN && a.TYPE_KEY === tk), 'DUPLICATE_TYPE');
                start = U_.day(v.start);
                if (act === 'ASSET_CORRECT') {
                    U_.assert(row.TANGGAL_PENGHAPUSAN === null || start < row.TANGGAL_PENGHAPUSAN, 'EMPTY_ASSET_RANGE');
                    U_.assert(linked(db, row).every(r => r.TANGGAL >= start), 'LINKED_REPORT_RANGE');
                }
                Object.assign(row, { TYPE_UNIT: type, TYPE_KEY: tk, BERLAKU_MULAI: start });
            }
            else {
                U_.assert(act === 'ASSET_SCHEDULE_DELETE' ? row.TANGGAL_PENGHAPUSAN === null : row.TANGGAL_PENGHAPUSAN !== null, 'INVALID_DELETE_STATE');
                const reports = linked(db, row);
                if (act === 'ASSET_CANCEL_DELETE') {
                    U_.assert(reports.every(r => r.TANGGAL >= row.BERLAKU_MULAI), 'LINKED_REPORT_RANGE');
                    row.TANGGAL_PENGHAPUSAN = null;
                }
                else {
                    end = U_.day(v.end);
                    U_.assert(end > today && end > row.BERLAKU_MULAI, 'INVALID_DELETE_DATE');
                    U_.assert(reports.every(r => r.TANGGAL < end), 'LINKED_REPORT_RANGE');
                    row.TANGGAL_PENGHAPUSAN = end;
                }
            }
            detail = { before, after: assetAudit(row) };
            stamp(row, ctx, act === 'ASSET_CREATE');
            if (act === 'ASSET_CREATE')
                db.add(table, row);
            else
                db.put(table, row);
        }
        else
            U_.fail('ACTION_NOT_ALLOWED');
        return { result: Object.assign({ targetId: row[key], version: row.VERSION }, result), detail, targetKebun: row.KODE_KEBUN || null, domains: [act.startsWith('ASSET') ? 'ASET' : act.startsWith('RINCIAN') ? 'RINCIAN' : 'WILAYAH'] };
    }
    return { names, spec, credentialActions, validate, apply };
}

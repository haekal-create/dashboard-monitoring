/* Adapter ASINKRON dalam memori saja. Tidak ada google.script.run, database atau sesi nyata. */
(() => {
  'use strict';
  function createDummyAdapter({ delay = 450 } = {}) {
    const f = DummyFixtures;
    let records = f.seed(), estate = null, sequence = 100, sourceVersion = 1;
    const receipts = new Map();
    const faults = { load: 'normal', save: 'normal', login: 'normal' };
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms ?? delay));
    const copy = value => structuredClone(value);
    const fail = (code, message, extra = {}) => { throw Object.assign(new Error(message), { code, ...extra }); };
    const guard = () => { if (!estate) fail('SESSION_EXPIRED', 'Sesi simulasi berakhir. Silakan masuk kembali.'); };
    const owned = id => {
      guard(); const record = records.find(r => r.id === id && r.estateId === estate.id);
      if (!record) fail('NOT_FOUND', 'Laporan tidak tersedia atau sudah dihapus.');
      return record;
    };
    const references = () => ({ details: copy(f.details), assets: copy(f.assets.filter(a => a.estateId === estate?.id)) });
    return {
      today: f.today,
      setFault(name, value) { faults[name] = value; },
      async loginOptions() { await wait(); return copy({ regions: f.regions, estates: f.estates }); },
      async login({ regionId, estateId }) {
        await wait();
        if (faults.login === 'error') fail('SIMULATED_LOGIN_ERROR', 'Simulasi gagal masuk. Pilihan wilayah tetap tersedia; coba kembali.');
        estate = f.estates.find(e => e.id === estateId && e.regionId === regionId);
        if (!estate) fail('VALIDATION_FAILED', 'Pilih Regional dan Kebun untuk simulasi.');
        return { estate: copy(estate), region: copy(f.regions.find(r => r.id === regionId)) };
      },
      async logout() { await wait(); estate = null; },
      expire() { estate = null; },
      async references() { await wait(); guard(); return references(); },
      async get(id) { await wait(); return copy(owned(id)); },
      async load(view, filters) {
        const mode = faults.load;
        await wait(mode === 'loading' ? 2400 : delay); guard();
        if (mode === 'error') fail('LOAD_FAILED', 'Data belum berhasil dimuat. Periksa koneksi dan muat ulang.');
        let rows = records.filter(r => r.estateId === estate.id);
        const cards = { today: rows.filter(r => r.inputAt.slice(0, 10) === f.today).length, month: rows.filter(r => r.inputAt.slice(0, 7) === f.today.slice(0, 7)).length };
        rows = rows.filter(r => (!filters.date || r.date === filters.date) && (view === 'monitoring'
          ? r.date.startsWith(filters.month) && (filters.status === 'Semua' || r.status === filters.status)
          : r.date.startsWith(filters.year) && (!filters.month || r.date.slice(5, 7) === filters.month)));
        rows.sort((a, b) => {
          if (view === 'monitoring') return b.inputAt.localeCompare(a.inputAt) || a.id.localeCompare(b.id);
          const ad = f.details.find(d => d.id === a.detailId), bd = f.details.find(d => d.id === b.detailId);
          return a.date.localeCompare(b.date) || ad.group - bd.group || ad.order - bd.order || a.inputAt.localeCompare(b.inputAt) || a.id.localeCompare(b.id);
        });
        return { rows: copy(mode === 'empty' ? [] : rows), cards, fetchedAt: new Date().toISOString(), sourceVersion };
      },
      version() { return sourceVersion; },
      async mutate(request) {
        await wait(); guard();
        const signature = JSON.stringify({ ...request, estateId: estate.id });
        const previous = receipts.get(request.requestId);
        if (previous) {
          if (previous.signature !== signature) fail('REQUEST_MISMATCH', 'Isi kiriman berbeda. Periksa status kiriman sebelumnya.');
          return { ...copy(previous.result), replayed: true };
        }
        const mode = faults.save; faults.save = 'normal';
        if (mode === 'error') fail('NOT_COMMITTED', 'Simulasi penolakan: data belum disimpan. Isian tetap tersedia.');
        if (mode === 'expired') { estate = null; guard(); }
        if (mode === 'conflict' && request.action !== 'CREATE') fail('VERSION_CONFLICT', request.action === 'DELETE' ? 'Laporan ini telah berubah sejak ditampilkan. Muat data terbaru dan konfirmasi kembali sebelum menghapus.' : 'Laporan ini telah berubah di tab lain. Muat data terbaru sebelum menyimpan kembali.');
        const current = request.action === 'CREATE' ? null : owned(request.targetId);
        if (current && current.version !== request.expectedVersion) fail('VERSION_CONFLICT', 'Laporan ini telah berubah. Muat data terbaru dan tinjau kembali.');
        let result;
        if (request.action === 'DELETE') {
          records = records.filter(r => r.id !== current.id);
          result = { recordId: current.id, committedVersion: current.version, action: 'DELETE' };
        } else {
          const data = copy(request.payload);
          const errors = Domain.validate(data, references(), f.today);
          if (Object.keys(errors).length) fail('VALIDATION_FAILED', 'Periksa isian yang ditandai.', { fieldErrors: errors });
          const asset = f.assets.find(a => a.id === data.assetId), detail = f.details.find(d => d.id === data.detailId);
          const record = { ...data, id: current?.id ?? `DUMMY-LAP-${++sequence}`, version: (current?.version ?? 0) + 1,
            estateId: estate.id, estateName: current?.estateName ?? estate.name, type: asset.type, detailName: detail.name, kind: detail.kind,
            liters: Domain.estimate(data.meter, data.factor, data.unit).value,
            inputAt: current?.inputAt ?? `${f.today}T17:${String(sequence % 60).padStart(2, '0')}:00+07:00`, updateAt: `${f.today}T18:00:00+07:00` };
          if (current) records[records.findIndex(r => r.id === current.id)] = record; else records.push(record);
          result = { recordId: record.id, committedVersion: record.version, action: request.action };
        }
        sourceVersion++;
        receipts.set(request.requestId, { signature, result: copy(result), estateId: estate.id });
        if (mode === 'timeout') fail('UNKNOWN', 'Koneksi terputus. Isian Anda tetap tersedia. Sedang memeriksa status penyimpanan.');
        return result;
      },
      async status(requestId) {
        await wait(); guard(); const receipt = receipts.get(requestId);
        return receipt?.estateId === estate.id ? copy(receipt.result) : null;
      }
    };
  }
  window.createDummyAdapter = createDummyAdapter;
})();

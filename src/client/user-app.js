/* Tahap 6: presentation controller backed by server sessions and reports. */
(() => {
  'use strict';
  const { escape: e, icon, button, options, field } = UI;
  const adapter = window.ApnAdapter || createGoogleAdapter();
  let today = adapter.today;
  const app = document.querySelector('#app');
  const state = { context: null, page: 'input', generation: 0, refs: null, result: null, pageNumber: 1, pageSize: 8,
    filters: { monitoring: { status: 'Semua', date: '', month: today.slice(0, 7) }, recap: { date: '', month: today.slice(5, 7), year: today.slice(0, 4) } },
    lab: { load: 'normal', save: 'normal', login: 'normal' } };
  const names = { input: 'Input Harian', monitoring: 'Monitoring', recap: 'Rekap Kebun' };
  const symbols = { input: 'edit_note', monitoring: 'content_paste_search', recap: 'bar_chart' };
  const logo = window.APN_LOGO;
  const brand = `<div class="brand"><img class="brand-logo" src="${logo}" alt="Logo PT Agrinas Palma Nusantara" width="128" height="128"><div><strong>AGRINAS PALMA</strong><small>NUSANTARA • MONITORING</small></div></div>`;
  const banner = '<div class="demo-banner"><strong>LINGKUNGAN UJI — DATA DUMMY</strong></div>';
  function lab() { return ''; }
  function bindLab() {}
  function resetFault() {}
  function clearDialogs() { document.querySelectorAll('dialog').forEach(d => { d.close(); d.remove(); }); }
  function endSession(message) {
    ++state.generation; clearDialogs(); state.context = null; state.refs = null; state.result = null;
    state.filters = { monitoring: { status: 'Semua', date: '', month: today.slice(0, 7) }, recap: { date: '', month: today.slice(5, 7), year: today.slice(0, 4) } };
    if(window.ApnLogin)window.ApnLogin(message);else renderLogin(message);
  }
  const accessError = err => {
    if (err.code === 'SESSION_EXPIRED') { endSession(err.message); return true; }
    return false;
  };
  async function renderLogin(message = '') {
    const generation = ++state.generation;
    app.innerHTML = `${banner}${lab()}<div class="login-layout"><aside class="login-story">${brand}<h1>Catatan harian.<br>Pantauan yang<br>lebih berarti.</h1><p>Monitoring operasional kendaraan dan alat berat, dimulai dari laporan setiap kebun.</p><div class="contours" aria-hidden="true"></div><div class="story-foot">PT AGRINAS PALMA NUSANTARA<br>MONITORING · PRD v2.8</div></aside><main id="main" class="login-panel"><div class="login-inner"><p class="eyebrow">PORTAL MONITORING</p><h2>Selamat datang</h2><p>Masuk menggunakan akses Kebun Anda.</p><div class="login-tabs" role="tablist" aria-label="Jalur login"><button id="tab-estate" role="tab" aria-selected="true" aria-controls="login-content">User Kebun</button></div><div id="login-content" role="tabpanel">${UI.state('loading', 'Memuat pilihan wilayah', 'Menyiapkan pilihan wilayah…')}</div><p class="login-note">Gunakan password aplikasi Kebun. Akun Google tidak menggantikan password aplikasi.</p></div></main></div>`;
    bindLab();
    let loginOptions;
    try { loginOptions = await adapter.loginOptions(); } catch (err) { document.querySelector('#login-content').innerHTML = UI.state('error', 'Pilihan belum tersedia', err.message); return; }
    if (generation !== state.generation) return;
    function choose(global) {
      for (const [id, selected] of [['tab-estate', true]]) { const tab = document.getElementById(id); tab.setAttribute('aria-selected', selected); tab.tabIndex = selected ? 0 : -1; }
      const panel = document.querySelector('#login-content'); panel.setAttribute('aria-labelledby', global ? 'tab-global' : 'tab-estate');
      panel.innerHTML = `<form id="login-form" novalidate>${message ? `<div class="alert" role="status">${e(message)}</div>` : ''}<div id="login-message" role="alert"></div><div class="login-fields">${field('region', 'Regional', { required: true, items: loginOptions.regions.map(r => ({ value: r.id, label: r.name })), placeholder: 'Pilih Regional' }) + field('estate', 'Kebun', { required: true, items: [], placeholder: 'Pilih Regional terlebih dahulu', disabled: true })}
        ${field('password', 'Password', { type: 'password', required: true, placeholder: 'Password aplikasi', hint: 'Password tidak disimpan pada form.' })}
        <label class="check-label"><input id="remember" type="checkbox"> Remember Login</label></div>${button('Masuk', { type: 'submit', variant: 'primary', symbol: 'arrow_forward' })}</form>`;
      if (!global) document.querySelector('#f-region').addEventListener('change', async event => {
        const regional = event.target.value, kebun = document.querySelector('#f-estate'); kebun.disabled = true;
        try { const estates = regional ? await adapter.estates(regional) : []; if (generation !== state.generation || !kebun.isConnected || document.querySelector('#f-region')?.value !== regional) return;
          kebun.innerHTML = options(estates.map(r => ({value:r.id,label:r.name})), '', 'Pilih Kebun'); kebun.disabled = !regional;
        } catch (_) { if (kebun.isConnected) document.querySelector('#login-message').textContent = 'Pilihan Kebun gagal dimuat. Pilih Regional kembali.'; }
      });
      document.querySelector('#login-form').addEventListener('submit', async event => {
        event.preventDefault(); const msg = document.querySelector('#login-message');
        const regionId = document.querySelector('#f-region').value, estateId = document.querySelector('#f-estate').value;
        if (!regionId || !estateId) { msg.innerHTML = '<div class="alert error">Pilih Regional dan Kebun.</div>'; document.querySelector(regionId ? '#f-estate' : '#f-region').focus(); return; }
        const submit = event.submitter; submit.disabled = true; submit.textContent = 'Memeriksa akses…';
        try { const input = document.querySelector('#f-password'); const password = input.value; input.value = ''; const context = await adapter.login({ regionId, estateId, password, remember: document.querySelector('#remember').checked }); if (generation !== state.generation) return; state.context = context; state.filters={monitoring:{status:'Semua',date:'',month:adapter.today.slice(0,7)},recap:{date:'',month:adapter.today.slice(5,7),year:adapter.today.slice(0,4)}}; await navigate('input'); }
        catch (err) { if (generation !== state.generation) return; msg.innerHTML = `<div class="alert error">${e(err.message)}</div>`; submit.disabled = false; submit.textContent = 'Masuk'; }
      });
    }
    document.querySelector('#tab-estate').addEventListener('click', () => choose(false));
    choose(false);
  }
  function navigation(mobile = false) {
    return `${Object.entries(names).map(([page, label]) => `<button class="${mobile ? '' : 'nav-item'}" data-nav="${page}" ${state.page === page ? 'aria-current="page"' : ''}>${icon(symbols[page])}<span>${label}</span></button>`).join('')}${mobile ? `<button class="logout" data-logout>${icon('logout')}<span>Logout</span></button>` : ''}`;
  }
  function shell() {
    const { estate, region } = state.context;
    app.innerHTML = `<div class="shell"><aside class="sidebar">${brand}<div class="nav-caption">RUANG KERJA KEBUN</div><nav aria-label="Navigasi utama">${navigation()}</nav><div class="sidebar-bottom"><button class="nav-item logout" data-logout>${icon('logout')}Logout</button><small>PT Agrinas Palma Nusantara<br>Monitoring · v2.8</small></div></aside><header class="topbar"><div class="breadcrumb"><img class="mobile-logo" src="${logo}" alt="Logo PT Agrinas Palma Nusantara" width="40" height="40"><span>Ruang Kerja Kebun</span>${icon('chevron_right')}<strong>${names[state.page]}</strong></div><div class="user-context"><div><strong>${e(estate.name)}</strong><small>${e(region.name)} · User Kebun</small></div><span class="avatar">${icon('person')}</span></div></header>${banner}${lab()}<main id="main" class="main" tabindex="-1"></main><nav class="bottom-nav" aria-label="Navigasi mobile">${navigation(true)}</nav></div>`;
    bindLab();
    document.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => navigate(b.dataset.nav)));
    document.querySelectorAll('[data-logout]').forEach(b => b.addEventListener('click', logout));
  }
  function heading(subtitle) {
    return `<div class="page-heading"><div><p class="eyebrow">OPERASIONAL KEBUN</p><h1>${names[state.page]}</h1><p>${subtitle}</p></div><span class="context-chip">${icon('lock')}Kebun terkunci sesuai akses</span></div>`;
  }
  async function navigate(page) {
    today = adapter.today; clearDialogs(); state.page = page; state.pageNumber = 1; state.result = null;
    const generation = ++state.generation; shell();
    const main = document.querySelector('#main');
    main.innerHTML = heading(page === 'input' ? 'Catat penggunaan dan kondisi alat pada tanggal operasional.' : page === 'monitoring' ? 'Tinjau dan kelola laporan harian kebun Anda.' : 'Riwayat operasional, tersusun menurut tanggal dan rincian alat.') + `<div id="page-content">${UI.state('loading', 'Menyiapkan halaman', 'Memuat data untuk kebun Anda…')}</div>`;
    if (!state.refs) {
      try { const refs = await adapter.references(); if (generation !== state.generation) return; state.refs = refs; }
      catch (err) { if (generation !== state.generation || accessError(err)) return; document.querySelector('#page-content').innerHTML = UI.state('error', 'Gagal memuat referensi', err.message); return; }
    }
    if (generation !== state.generation) return;
    if (page === 'input') mountReportForm(document.querySelector('#page-content'), Domain.blank(today));
    else { renderListLayout(); await loadList(); }
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (main.isConnected) main.focus({ preventScroll: true });
  }
  function formMarkup(data, edit) {
    const f = (name, label, config = {}) => field(name, label, { value: data[name] ?? '', ...config });
    const headingSection = (number, title, subtitle, symbol) => `<header class="section-heading"><span class="section-number">${number}</span><div><h2>${title}</h2><p>${subtitle}</p></div>${icon(symbol)}</header>`;
    return `<form class="report-form" novalidate><div class="form-message" role="alert"></div><div class="form-layout">
      <section class="form-section">${headingSection('01', 'Identitas & tanggal laporan', 'Pilih alat sesuai tanggal operasional.', 'agriculture')}<div class="fields">
        ${field('estateName', 'Kebun', { value: state.context.estate.name, readonly: true })}
        ${f('date', 'Tanggal Operasional', { type: 'date', required: true, attrs: `max="${today}"`, hint: 'Laporan susulan boleh memakai tanggal sebelumnya.' })}
        ${f('detailId', 'Rincian Alat', { required: true, items: state.refs.details.map(d => ({ value: d.id, label: d.name })), placeholder: 'Pilih Rincian Alat' })}
        ${field('kind', 'Jenis Alat', { readonly: true, placeholder: 'Mengikuti Rincian Alat' })}
        ${f('assetId', 'Type Unit', { required: true, items: [], placeholder: 'Pilih Rincian terlebih dahulu', disabled: true, hint: 'Pilihan dari Master Alat Kebun.' })}
        ${f('year', 'Tahun Perolehan', { attrs: 'inputmode="numeric"', placeholder: 'Contoh: 2018', hint: 'Boleh kosong jika tidak diketahui.' })}
        ${f('engine', 'No. Mesin', { placeholder: 'Nomor mesin, jika tersedia' })}
        ${f('frame', 'No. Rangka', { placeholder: 'Nomor rangka, jika tersedia' })}
      </div></section>
      <section class="form-section">${headingSection('02', 'Penggunaan, BBM & kondisi', 'Angka menggunakan koma desimal. Nilai nol tetap sah.', 'local_gas_station')}<div class="fields">
        ${f('meter', 'Nilai Meter', { required: true, attrs: 'inputmode="decimal"', placeholder: '0,00', hint: 'KM/HM/JAM' })}
        ${f('unit', 'Satuan Meter', { required: true, items: Domain.units, placeholder: 'Pilih satuan' })}
        ${f('factor', 'Faktor Konsumsi', { required: true, attrs: 'inputmode="decimal"', placeholder: '0,00', hint: 'LTR/KM atau Ltr/HM' })}
        <div class="estimate"><div class="estimate-label">${icon('local_gas_station')}<div><h3>Estimasi Kebutuhan BBM</h3><p id="estimate-formula">Nilai Meter × Faktor Konsumsi · dihitung otomatis</p></div></div><div class="estimate-value"><output id="estimate-value" aria-live="polite">—</output><span>Liter</span></div></div>
        ${f('operation', 'Status Operasional', { required: true, items: Domain.operations, placeholder: 'Pilih status operasional' })}
        ${f('condition', 'Kondisi', { required: true, items: Domain.conditions, placeholder: 'Pilih kondisi' })}
        ${f('damage', 'Keterangan Rusak', { rows: 2, wide: true, placeholder: 'Jelaskan kerusakan bila kondisi alat tidak Baik', hint: 'Wajib jika Kondisi bukan Baik. Maksimal 2.000 karakter.' })}
      </div></section>
      <section class="form-section">${headingSection('03', 'Operator & pekerjaan', 'Isian pada bagian ini bersifat opsional.', 'engineering')}<div class="fields">
        ${f('operator', 'Operator Inti', { placeholder: 'Nama operator' })}
        ${f('helper', 'Pembantu Operator', { placeholder: 'Nama pembantu / helper' })}
        ${f('license', 'SIO/SIM', { placeholder: 'Keterangan SIO/SIM' })}
        ${f('job', 'Uraian Pekerjaan', { rows: 2, wide: true, hint: 'Maksimal 1.000 karakter.', placeholder: 'Jelaskan pekerjaan, jika ada' })}
        ${f('activity', 'Uraian Kegiatan Unit', { rows: 3, wide: true, hint: 'Maksimal 3.000 karakter. Boleh kosong jika tidak berkegiatan.', placeholder: 'Tuliskan detail kegiatan unit' })}
      </div></section>
      <footer class="form-footer"><div>${f('status', 'Status Penginput', { required: true, items: Domain.statuses, placeholder: 'Pilih Progres / Selesai' })}<p class="footer-caption">* Wajib diisi untuk Progres maupun Selesai.</p></div><div class="form-actions">${edit ? button('Tutup', { id: 'close-edit' }) : ''}${button(edit ? 'Simpan Perubahan' : 'Simpan Laporan', { type: 'submit', variant: 'primary', symbol: 'save' })}</div></footer>
    </div></form>`;
  }
  function mountReportForm(host, initial, { modal = null } = {}) {
    host.innerHTML = formMarkup(initial, !!modal);
    const form = host.querySelector('form'), generation = state.generation;
    const alive = () => form.isConnected && generation === state.generation && !!state.context;
    const control = key => form.elements.namedItem(key);
    let pending = false, errors = {};
    const read = () => Object.fromEntries(Object.keys(Domain.blank(today)).map(key => [key, control(key).value]));
    const message = (text, type = 'error', reveal = false) => {
      const area = form.querySelector('.form-message');
      area.innerHTML = text ? `<div class="alert ${type}">${e(text)}</div>` : '';
      if (text && reveal) area.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    function displayErrors(next, focus = false) {
      errors = next;
      for (const key of Object.keys(Domain.blank(today))) {
        const input = control(key); input.setAttribute('aria-invalid', !!next[key]);
        form.querySelector(`#error-${key}`).textContent = next[key] || '';
      }
      if (focus && Object.keys(next).length) control(Object.keys(next)[0]).focus();
    }
    let referenceGeneration = 0;
    async function updateAssets() {
      const chosen = control('assetId').value || initial.assetId;
      const sequence = ++referenceGeneration, date = control('date').value, rincian = control('detailId').value;
      if (!Domain.validDate(date) || date > today) { control('assetId').innerHTML = options([], '', 'Pilih tanggal sah'); control('assetId').disabled = true; return; }
      control('assetId').disabled = true;
      try { const refs = await adapter.references(date, rincian || null); if (!alive() || sequence !== referenceGeneration) return; state.refs = refs; }
      catch (err) { if (alive() && sequence === referenceGeneration && !accessError(err)) message('Referensi gagal dimuat. Pilih tanggal/Rincian kembali.'); return; }
      const detail = state.refs.details.find(d => d.id === control('detailId').value);
      control('kind').value = detail?.kind ?? '';
      const assets = state.refs.assets.filter(a => a.detailId === detail?.id && a.start <= control('date').value && (!a.end || control('date').value < a.end));
      control('assetId').innerHTML = options(assets.map(a => ({ value: a.id, label: a.type })), assets.some(a => a.id === chosen) ? chosen : '', !detail ? 'Pilih Rincian terlebih dahulu' : assets.length ? 'Pilih Type Unit' : 'Belum ada Type yang berlaku');
      control('assetId').disabled = !assets.length;
      form.querySelector('#hint-assetId').textContent = detail && !assets.length ? 'Tidak ada aset yang berlaku pada tanggal ini. Hubungi Admin untuk pendataan.' : 'Pilihan dari Master Alat Kebun sesuai tanggal operasional.';
      initial.assetId = ''; // Never re-select a discarded initial choice on later changes.
    }
    function updateEstimate() {
      const result = Domain.estimate(control('meter').value, control('factor').value, control('unit').value);
      form.querySelector('#estimate-value').textContent = result?.text ?? '—';
      form.querySelector('#estimate-formula').textContent = result ? `${Domain.money(Domain.decimal(control('meter').value))} ${control('unit').value} × ${Domain.money(Domain.decimal(control('factor').value))} Ltr/${control('unit').value} · estimasi, bukan pengukuran aktual` : 'Nilai Meter × Faktor Konsumsi · lengkapi meter, faktor dan satuan';
      const damaged = Domain.conditions.includes(control('condition').value) && control('condition').value !== 'Baik';
      control('damage').setAttribute('aria-required', damaged);
      form.querySelector('label[for="f-damage"] .optional').textContent = damaged ? 'Wajib untuk kondisi ini' : 'Opsional';
    }
    function lock(value) { pending = value; form.setAttribute('aria-busy', value); form.querySelectorAll('input,select,textarea,button[type="submit"]').forEach(input => { if (!input.readOnly) input.disabled = value; }); if (!value) updateAssets(); const submit = form.querySelector('[type="submit"]'); submit.textContent = value ? 'Menyimpan…' : modal ? 'Simpan Perubahan' : 'Simpan Laporan'; }
    for (const name of ['date', 'detailId']) control(name).addEventListener('change', updateAssets);
    form.addEventListener('input', event => {
      updateEstimate(); const key = event.target.name;
      if (errors[key]) { const next = Domain.validate(read(), state.refs, today); if (!next[key]) { delete errors[key]; displayErrors(errors); } }
    });
    form.addEventListener('change', updateEstimate);
    for (const name of ['meter', 'factor']) control(name).addEventListener('blur', () => { const n = Domain.decimal(control(name).value); if (n !== null) control(name).value = Domain.money(n); updateEstimate(); });
    form.querySelector('#close-edit')?.addEventListener('click', () => modal.close());
    updateAssets(); updateEstimate();
    async function commit(data) {
      if (!alive() || pending) return;
      lock(true); message('', '');
      data.expectedTypeLabel = control('assetId').selectedOptions[0]?.textContent || '';
      const request = { requestId: crypto.randomUUID(), action: modal ? 'UPDATE' : 'CREATE', targetId: initial.id || null, expectedVersion: initial.version || null, payload: data };
      const complete = async () => {
        if (!alive()) return;
        UI.toast('Laporan tersimpan.');
        if (modal) { modal.close(); await loadList(); }
        else mountReportForm(host, Domain.blank(data.date));
      };
      const unresolved = () => {
        if (!alive()) return;
        message('Status penyimpanan belum dapat dipastikan. Simpan ditahan sampai hasil kiriman ini terverifikasi.', '', true);
        const area = form.querySelector('.form-message'); area.insertAdjacentHTML('beforeend', button('Periksa Status Kiriman', {id:'verify-report'}));
        area.querySelector('#verify-report').onclick = verify;
      };
      async function verify() {
        try { const receipt = await adapter.status(request.requestId); if (receipt) await complete(); else unresolved(); }
        catch (err) { if (!alive() || accessError(err)) return; if (err.code === 'UNKNOWN') unresolved(); else { message(err.message, 'error'); lock(false); } }
      }
      try { await adapter.mutate(request); await complete(); }
      catch (err) {
        if (!alive() || accessError(err)) return;
        if (err.code === 'UNKNOWN') { await verify(); return; }
        message(err.message, 'error', !err.fieldErrors); if (err.fieldErrors) displayErrors(err.fieldErrors, true);
        lock(false);
      } finally { resetFault(); }
    }
    form.addEventListener('submit', event => {
      event.preventDefault(); if (pending) return;
      const data = read(); const next = Domain.validate(data, state.refs, today); displayErrors(next, true);
      if (Object.keys(next).length) { message('Periksa isian yang ditandai. Isian lainnya tetap tersedia.'); return; }
      message('');
      if (data.status === 'Progres') { commit(data); return; }
      const asset = state.refs.assets.find(a => a.id === data.assetId), detail = state.refs.details.find(d => d.id === data.detailId);
      const summary = [['Tanggal operasional', Domain.dateLabel(data.date)], ['Kebun', state.context.estate.name], ['Rincian', detail.name], ['Type Unit', asset.type], ['Operator Inti', data.operator || '—'], ['Nilai Meter', `${Domain.money(Domain.decimal(data.meter))} ${data.unit}`], ['Faktor Konsumsi', `${Domain.money(Domain.decimal(data.factor))} Ltr/${data.unit}`], ['Estimasi Kebutuhan BBM', `${Domain.estimate(data.meter, data.factor, data.unit).text} Liter`]];
      const confirm = UI.modal({ title: 'Simpan sebagai Selesai?', content: summaryMarkup(summary) + '<p class="confirmation-note">Setelah disimpan, laporan ini akan masuk perhitungan Admin dan Viewer sesuai filter periode dan wilayah. Laporan tetap dapat diedit.</p>', actions: button('Kembali ke Form', { id: 'cancel-done' }) + button('Ya, Simpan Selesai', { id: 'confirm-done', variant: 'primary' }) });
      confirm.element.querySelector('#cancel-done').onclick = confirm.close;
      confirm.element.querySelector('#confirm-done').onclick = () => { confirm.close(); commit(data); };
    });
  }
  const summaryMarkup = items => `<dl class="summary-list">${items.map(([label, value]) => `<div><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>`;
  function renderListLayout() {
    const monitoring = state.page === 'monitoring', filters = state.filters[state.page];
    const monthNames = Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1).padStart(2, '0'), label: new Intl.DateTimeFormat('id-ID', { month: 'long' }).format(new Date(2026, i, 1)) }));
    const filterField = (label, id, html) => `<div class="filter-field"><label for="${id}">${label}</label>${html}</div>`;
    document.querySelector('#page-content').innerHTML = `${monitoring ? '' : '<div class="stats" id="submit-cards" aria-live="polite"></div>'}<section class="filters" aria-label="Filter ${names[state.page]}">${icon('filter_alt')}${monitoring
      ? filterField('Status Penginput', 'filter-status', `<select id="filter-status">${options(['Semua', 'Progres', 'Selesai'], filters.status, null)}</select>`) + filterField('Tanggal', 'filter-date', `<input id="filter-date" type="date" value="${filters.date}">`) + filterField('Bulan', 'filter-month', `<input id="filter-month" type="month" value="${filters.month}" required>`)
      : filterField('Tanggal', 'filter-date', `<input id="filter-date" type="date" value="${filters.date}">`) + filterField('Bulan', 'filter-month', `<select id="filter-month">${options([{ value: '', label: 'Semua Bulan' }, ...monthNames], filters.month, null)}</select>`) + filterField('Tahun', 'filter-year', `<input id="filter-year" type="number" min="1" max="9999" value="${filters.year}" required>`) }
      ${button('Muat Ulang', { id: 'reload', symbol: 'refresh' })}</section><div id="filter-message" role="status"></div><section class="table-card"><header class="table-toolbar"><div><h2>${monitoring ? 'Laporan kebun' : 'Rincian laporan operasional'}</h2><p>${monitoring ? 'Input terbaru ditampilkan lebih dahulu.' : 'Tanggal → urutan Jenis dan Rincian → waktu input.'}</p></div><span id="fetched-time">Belum dimuat</span></header><div id="list-result" aria-live="polite"></div></section><p class="table-note">${monitoring ? 'Edit memperbarui laporan yang sama. Buat laporan baru melalui Input Harian.' : 'Progres dan Selesai ditampilkan sebagai baris terpisah. Geser tabel untuk melihat seluruh kolom.'}</p>`;
    document.querySelectorAll('.filters input,.filters select').forEach(input => input.addEventListener('change', () => {
      const key = input.id.replace('filter-', '');
      const before = JSON.stringify(filters); filters[key] = input.value;
      if (monitoring) {
        if (!/^\d{4}-\d{2}$/.test(filters.month)) { filters.month = today.slice(0, 7); }
        if (key === 'date' && filters.date) filters.month = filters.date.slice(0, 7);
        else if (filters.date && !filters.date.startsWith(filters.month)) filters.date = '';
      } else {
        if (!/^[1-9]\d{3}$/.test(filters.year)) filters.year = today.slice(0, 4);
        if (key === 'date' && filters.date) { filters.year = filters.date.slice(0, 4); filters.month = filters.date.slice(5, 7); }
        else if (filters.date && (!filters.date.startsWith(filters.year) || filters.date.slice(5, 7) !== filters.month)) filters.date = '';
      }
      adapter.preference(state.filters);
      renderListLayout();
      document.getElementById(input.id)?.focus({ preventScroll: true });
      if (before !== JSON.stringify(filters)) document.querySelector('#filter-message').textContent = 'Filter diterapkan sesuai tanggal operasional.';
      loadList();
    }));
    document.querySelector('#reload').onclick = loadList;
  }
  async function loadList() {
    const page = state.page; if (!['monitoring', 'recap'].includes(page)) return;
    const generation = ++state.generation; state.pageNumber = 1; state.result = null;
    const result = document.querySelector('#list-result'); result.setAttribute('aria-busy', 'true'); result.innerHTML = UI.state('loading', 'Memuat laporan', 'Menyiapkan hasil sesuai filter Anda…');
    document.querySelector('#fetched-time').textContent = 'Sedang memuat';
    if (page === 'recap') document.querySelector('#submit-cards').innerHTML = UI.card('Submit Hari Ini', '—', 'Memuat penghitung…', 'today') + UI.card('Submit Bulan Ini', '—', 'Memuat penghitung…', 'calendar_month');
    try {
      const data = await adapter.load(page, { ...state.filters[page] });
      if (generation !== state.generation || page !== state.page) return;
      state.pageSize = data.pageSize; state.result = data; result.removeAttribute('aria-busy');
      document.querySelector('#fetched-time').textContent = `Dimuat ${new Date(data.fetchedAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Jakarta' })} WIB`;
      if (page === 'recap') document.querySelector('#submit-cards').innerHTML = UI.card('Submit Hari Ini', data.cards.today, 'Waktu submit · tanggal server', 'today') + UI.card('Submit Bulan Ini', data.cards.month, 'Waktu submit · bulan server', 'calendar_month');
      renderRows();
    } catch (err) {
      if (generation !== state.generation || accessError(err)) return;
      result.removeAttribute('aria-busy'); document.querySelector('#fetched-time').textContent = 'Pemuatan belum berhasil';
      result.innerHTML = UI.state('error', 'Laporan belum dapat dimuat', err.message, button('Coba Muat Ulang', { id: 'retry-load', symbol: 'refresh' }));
      if (page === 'recap') document.querySelector('#submit-cards').innerHTML = UI.card('Submit Hari Ini', '—', 'Data belum tersedia', 'today') + UI.card('Submit Bulan Ini', '—', 'Data belum tersedia', 'calendar_month');
      document.querySelector('#retry-load').onclick = loadList;
    }
  }
  function renderRows() {
    const data = state.result, result = document.querySelector('#list-result');
    if (data.sourceVersion !== adapter.version()) { result.innerHTML = UI.state('error', 'Hasil perlu dimuat ulang', 'Data berubah. Muat Ulang agar seluruh halaman memakai hasil yang sama.'); return; }
    if (!data.rows.length) { result.innerHTML = UI.state('empty', 'Belum ada laporan pada filter ini', 'Sesuaikan filter untuk melihat laporan pada periode lainnya.'); return; }
    const monitoring = state.page === 'monitoring';
    const headers = monitoring ? ['Tanggal', 'Rincian', 'Type Unit', 'Status Penginput', 'Aksi'] : ['Tanggal', 'Kebun', 'Rincian', 'Jenis Alat', 'Type Unit', 'Kondisi', 'Nilai Meter', 'Estimasi Kebutuhan BBM', 'Faktor Konsumsi BBM', 'Status Operasional', 'Operator Inti', 'Status Penginput'];
    const rows = data.rows;
    result.innerHTML = `<div class="table-scroll" tabindex="0" role="region" aria-label="Tabel ${names[state.page]}, dapat digeser horizontal"><table><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => {
      const category = UI.category(r, state.refs.details);
      const cells = monitoring ? [e(Domain.dateLabel(r.date)), category, e(r.type), UI.pill(r.status), button('Edit', { symbol: 'edit', attrs: `data-edit="${e(r.id)}" aria-label="Edit ${e(r.type)} tanggal ${e(r.date)}"` }) + button('Hapus Permanen', { variant: 'danger-outline', attrs: `data-delete="${e(r.id)}" aria-label="Hapus Permanen ${e(r.type)} tanggal ${e(r.date)}"` })] : [e(Domain.dateLabel(r.date)), e(r.estateName), category, e(r.kind), e(r.type), UI.pill(r.condition), `${e(r.meter)} ${e(r.unit)}`, `${Domain.format(r.liters)} Liter`, `${e(r.factor)} Ltr/${e(r.unit)}`, e(r.operation), e(r.operator || '—'), UI.pill(r.status)];
      return `<tr data-record="${e(r.id)}">${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
    }).join('')}</tbody></table></div>${UI.pagination(state.pageNumber, data.totalCount, state.pageSize)}`;
    const turnPage = async delta => {
      const generation = ++state.generation, page = state.pageNumber + delta;
      result.innerHTML = UI.state('loading', 'Memuat halaman', 'Memeriksa hasil dan sesi…');
      try { const next = await adapter.page(data.resultId, page); if (generation !== state.generation) return; state.pageNumber=page;state.result=next;renderRows(); }
      catch(err){if(generation!==state.generation||accessError(err))return;result.innerHTML=UI.state('error','Muat Ulang diperlukan',err.message);}
    };
    document.querySelector('#prev-page').onclick = () => turnPage(-1);
    document.querySelector('#next-page').onclick = () => turnPage(1);
    result.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => editReport(b.dataset.edit));
    result.querySelectorAll('[data-delete]').forEach(b => b.onclick = () => deleteReport(b.dataset.delete));
  }
  async function editReport(id) {
    const generation = state.generation;
    const modal = UI.modal({ title: 'Edit laporan', wide: true, content: UI.state('loading', 'Memuat laporan terbaru', 'Perubahan tetap dilakukan di Monitoring.') });
    try { const report = await adapter.get(id); if (!modal.element.isConnected || generation !== state.generation) return; mountReportForm(modal.element.querySelector('.modal-body'), report, { modal }); }
    catch (err) { if (!modal.element.isConnected || generation !== state.generation || accessError(err)) return; modal.element.querySelector('.modal-body').innerHTML = UI.state('error', 'Laporan tidak tersedia', err.message); }
  }
  async function deleteReport(id) {
    const generation = state.generation;
    const modal = UI.modal({ title: 'Hapus laporan permanen?', content: UI.state('loading', 'Memuat laporan terbaru', 'Menyiapkan catatan yang akan dikonfirmasi.') });
    const alive = () => modal.element.isConnected && generation === state.generation;
    try {
      const record = await adapter.get(id, true); if (!alive()) return;
      modal.element.querySelector('.modal-body').innerHTML = `<p>Catatan akan dihapus permanen dan tidak dapat dipulihkan melalui aplikasi.</p>${summaryMarkup([['Tanggal', Domain.dateLabel(record.date)], ['Rincian', record.detailName], ['Type Unit', record.type], ['Operator Inti', record.operator || '—'], ['Status Penginput', record.status]])}<p class="confirmation-note">Master aset tetap tersimpan.</p><div id="delete-message" role="alert"></div><div class="modal-footer">${button('Batal', { id: 'cancel-delete' })}${button('Hapus Permanen', { id: 'confirm-delete', variant: 'danger' })}</div>`;
      modal.element.querySelector('#cancel-delete').onclick = modal.close;
      modal.element.querySelector('#confirm-delete').onclick = async event => {
        const submit = event.currentTarget; submit.disabled = true; submit.textContent = 'Menghapus…';
        const request = { requestId: crypto.randomUUID(), action: 'DELETE', targetId: record.id, expectedVersion: record.version };
        try {
          try { await adapter.mutate(request); }
          catch (err) { if (err.code !== 'UNKNOWN') throw err; if (!alive()) return; modal.element.querySelector('#delete-message').innerHTML = '<div class="alert">Respons terputus. Sedang memeriksa status penghapusan.</div>'; const receipt = await adapter.status(request.requestId); if (!receipt) throw Object.assign(new Error('Status penghapusan belum dapat dipastikan. Muat ulang setelah koneksi tersedia.'), { code: 'UNKNOWN' }); }
          if (!alive()) return; modal.close(); UI.toast('Laporan dihapus.'); await loadList();
        } catch (err) {
          if (!alive() || accessError(err)) return;
          modal.element.querySelector('#delete-message').innerHTML = `<div class="alert error">${e(err.message)}${err.code === 'VERSION_CONFLICT' ? '<p>Tutup dialog, lalu pilih Hapus Permanen kembali untuk meninjau versi terbaru.</p>' : ''}</div>`;
          // Conflict invalidates confirmation. Unknown must not create a fresh delete action.
          submit.disabled = ['VERSION_CONFLICT', 'UNKNOWN', 'NOT_FOUND'].includes(err.code); submit.textContent = 'Hapus Permanen';
        } finally { resetFault(); }
      };
    } catch (err) { if (!alive() || accessError(err)) return; modal.element.querySelector('.modal-body').innerHTML = UI.state('error', 'Laporan tidak tersedia', err.message); }
  }
  function logout() {
    const modal = UI.modal({ title: 'Keluar dari ruang kerja?', content: '<p>Isian yang belum disimpan akan dibuang. Laporan yang sudah tersimpan tidak dihapus oleh Logout.</p><p class="confirmation-note">Keluar hanya mencabut sesi yang sedang digunakan.</p>', actions: button('Batal', { id: 'cancel-logout' }) + button('Ya, Logout', { id: 'confirm-logout', variant: 'danger' }) });
    modal.element.querySelector('#cancel-logout').onclick = modal.close;
    modal.element.querySelector('#confirm-logout').onclick = async event => {
      event.currentTarget.disabled = true; event.currentTarget.textContent = 'Keluar…';
      const logout = adapter.logout(); endSession('Memeriksa pencabutan sesi…');
      const confirmed = await logout; if (!state.context) endSession(confirmed ? 'Anda telah keluar.' : 'Keluar dari tampilan ini; pencabutan sesi di server belum dapat dikonfirmasi karena koneksi terputus.');
    };
  }
  adapter.onSessionLost(()=>endSession('Sesi ini telah diakhiri di tab lain.'));
  for (const event of ['pointerdown','keydown']) document.addEventListener(event, ev => { if (ev.isTrusted && state.context) adapter.activity().catch(err => accessError(err)); }, {passive:true});
  setInterval(() => { if(state.context) adapter.checkSession().catch(err => accessError(err)); }, 60000);
  window.ApnStopUser = () => {state.generation++;clearDialogs();state.context=null;state.refs=null;state.result=null;};
  window.ApnStartUser = async context => {state.context=context;state.filters=adapter.preference()||{monitoring:{status:'Semua',date:'',month:adapter.today.slice(0,7)},recap:{date:'',month:adapter.today.slice(5,7),year:adapter.today.slice(0,4)}};await navigate('input');};
  if (!window.APN_STAGE7) (async()=>{const context=await adapter.restore();if(context){state.context=context;state.filters=adapter.preference()||{monitoring:{status:'Semua',date:'',month:adapter.today.slice(0,7)},recap:{date:'',month:adapter.today.slice(5,7),year:adapter.today.slice(0,4)}};await navigate('input');}else await renderLogin();})();
})();

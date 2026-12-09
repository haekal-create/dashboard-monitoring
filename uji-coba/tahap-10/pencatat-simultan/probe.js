/* Temporary Viewer probe for the T5 dummy-data build. */
(() => {
  'use strict';
  const channel = new BroadcastChannel('APN28:T5-baca-simultan-v1');
  const tabId = crypto.randomUUID();
  const expected = { groups: 21, totalLiter: 311 };
  const validId = value => typeof value === 'string' && /^[a-f0-9-]{36}$/.test(value);
  let armed = false;
  let lastRun = null;
  let current = null;
  let status;
  let output;

  function show(text) {
    if (status?.isConnected) status.textContent = text;
  }

  function collect(runId, source, result) {
    if (!current || current.id !== runId || !validId(source) || current.rows.has(source)) return;
    const { alias, role, start, end, status: outcome, groups, totalLiter } = result || {};
    if (typeof alias !== 'string' || !/^[a-f0-9]{64}$/.test(alias) || role !== 'Viewer'
      || !['OK', 'FAILED'].includes(outcome) || !Number.isFinite(Date.parse(start))
      || !Number.isFinite(Date.parse(end)) || Date.parse(end) <= Date.parse(start)
      || (outcome === 'OK' && (!Number.isInteger(groups) || !Number.isFinite(totalLiter)))) return;
    current.rows.set(source, { alias, role, start, end, status: outcome, groups, totalLiter });
    if (current.rows.size > 5) {
      output.value = '';
      show('Lebih dari lima tab merespons. Ulangi dengan tepat lima tab.');
      return;
    }
    show(`Hasil diterima: ${current.rows.size} dari 5. Tunggu putaran ditutup.`);
  }

  async function run(runId, at) {
    if (!armed || lastRun === runId || !validId(runId)
      || !Number.isSafeInteger(at) || at <= Date.now() || at - Date.now() > 15000) return;
    armed = false;
    lastRun = runId;
    show('Pembacaan dijadwalkan pada ' + new Date(at).toISOString());
    await new Promise(resolve => setTimeout(resolve, Math.max(0, at - Date.now())));
    try {
      const result = await window.ApnAdapter.t5MeasureRead(runId);
      collect(runId, tabId, result);
      channel.postMessage({ type: 'result', runId, source: tabId, result });
      if (!current || current.id !== runId) show('Pembacaan selesai. Lihat hasil pada tab pemulai.');
    } catch {
      show('Sesi Viewer sudah tidak tersedia. Masuk kembali untuk putaran baru.');
    }
  }

  channel.addEventListener('message', ({ data }) => {
    if (data?.type === 'start') void run(data.runId, data.at);
    if (data?.type === 'result') collect(data.runId, data.source, data.result);
  });

  window.ApnT5Probe = {
    mount(role) {
      const host = document.querySelector('#global-result');
      if (role !== 'Viewer' || !host || document.querySelector('#t5-read-probe')) return;
      const panel = document.createElement('section');
      panel.id = 't5-read-probe';
      panel.innerHTML = '<h2>Uji sementara lima sesi Viewer</h2>'
        + '<p>Rekap BBM November 2026, semua wilayah. Siapkan tepat lima tab Viewer sebelum memulai.</p>'
        + UI.button('Siapkan tab', { id: 't5-arm' })
        + UI.button('Jalankan lima pembacaan', { id: 't5-run' })
        + '<p id="t5-read-status" role="status"></p>'
        + '<textarea aria-label="Hasil uji simultan JSON" readonly rows="12"></textarea>';
      host.before(panel);
      status = panel.querySelector('#t5-read-status');
      output = panel.querySelector('textarea');
      panel.querySelector('#t5-arm').onclick = () => {
        armed = true;
        show('Tab siap untuk satu putaran.');
      };
      panel.querySelector('#t5-run').onclick = () => {
        if (current) return;
        const id = crypto.randomUUID();
        const at = Date.now() + 3500;
        current = { id, rows: new Map() };
        armed = true;
        output.value = '';
        channel.postMessage({ type: 'start', runId: id, at });
        void run(id, at);
        setTimeout(() => {
          const sessions = [...current.rows.values()];
          current = null;
          if (sessions.length !== 5) {
            show(`Putaran ditutup dengan ${sessions.length} respons terukur. Siapkan kelima tab untuk mengulang.`);
            return;
          }
          output.value = JSON.stringify({ level: 5, expected, sessions }, null, 2);
          show('Lima respons tercatat. Gunakan pemeriksa lokal untuk menilai sesi dan tumpang tindih.');
        }, 30000);
      };
    }
  };
})();

/* Memakai Playwright/Chrome yang SUDAH tersedia. Tidak memasang alat atau membuka Google. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '../..');
const output = path.join(__dirname, 'bukti');
fs.mkdirSync(output, { recursive: true });
const results = [], errors = [];
let browser, page;
const check = async (id, description, fn) => { await fn(); results.push({ id, description, status: 'Lulus pada prototipe dummy' }); console.log(`PASS ${id} ${description}`); };
const shot = async name => {
  if (!(await page.locator('dialog').count())) await page.evaluate(() => window.scrollTo(0, 0));
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  // Viewport screenshots accurately show fixed navigation/native dialogs, without full-page stitching artifacts.
  await page.screenshot({ path: path.join(output, `${name}.png`), fullPage: false });
};
const nav = async name => { await page.locator(`[data-nav="${name}"]:visible`).click(); await page.waitForSelector(name === 'input' ? '.report-form' : '#list-result table'); };
const fault = async (kind, value) => { await page.locator('.lab').evaluate(el => { el.open = true; }); await page.selectOption(`#lab-${kind}`, value); await page.locator('.lab').evaluate(el => { el.open = false; }); };
async function fillReport(status = 'Progres') {
  await page.fill('#f-date', '2026-10-26'); await page.selectOption('#f-detailId', 'D-1'); await page.selectOption('#f-assetId', 'A1');
  await page.fill('#f-meter', '5,00'); await page.fill('#f-factor', '2,00'); await page.selectOption('#f-unit', 'JAM');
  await page.selectOption('#f-condition', 'Baik'); await page.selectOption('#f-operation', 'OPERASI'); await page.selectOption('#f-status', status);
}
async function login(estate = 'DUMMY-K1') {
  await page.waitForSelector('#f-region'); await page.selectOption('#f-region', 'DUMMY-R1'); await page.selectOption('#f-estate', estate);
  await page.locator('#login-form [type="submit"]').click(); await page.waitForSelector('.report-form');
}
(async () => {
  browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', locale: 'id-ID' });
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(pathToFileURL(path.join(root, 'ui/index.html')).href);
  await page.waitForSelector('#f-region'); await page.evaluate(() => document.fonts.ready);
  await check('T3-U01', 'Login dua jalur, password tidak dikumpulkan, cascading wilayah', async () => {
    assert.equal(await page.locator('#f-password').isDisabled(), true);
    assert.equal(await page.locator('#remember').isChecked(), false);
    await page.selectOption('#f-region', 'DUMMY-R2');
    assert.equal(await page.locator('#f-estate option').count(), 2);
    await page.locator('#tab-global').click(); assert.equal(await page.locator('#f-role option').count(), 3);
    await page.locator('#login-form [type="submit"]').click(); await page.getByText('Jalur Admin dan Viewer ditampilkan', { exact: false }).waitFor();
    await page.locator('#tab-estate').click(); await shot('01-login-desktop');
  });
  await check('T3-U02', 'Masuk gagal mempertahankan wilayah, lalu simulasi masuk berhasil', async () => {
    await page.selectOption('#f-region', 'DUMMY-R1'); await page.selectOption('#f-estate', 'DUMMY-K1'); await fault('login', 'error');
    await page.locator('#login-form [type="submit"]').click(); await page.getByText('Simulasi gagal masuk.', { exact: false }).waitFor();
    assert.equal(await page.inputValue('#f-estate'), 'DUMMY-K1'); await fault('login', 'normal'); await login();
  });
  await check('T3-U03', 'Form awal, komponen visual dan navigasi desktop', async () => {
    assert.equal(await page.inputValue('#f-date'), '2026-10-27');
    for (const id of ['detailId', 'condition', 'operation', 'status']) assert.equal(await page.inputValue(`#f-${id}`), '');
    assert.equal(await page.textContent('#estimate-value'), '—');
    assert.equal(await page.locator('.sidebar [data-nav]').count(), 3);
    assert.equal(await page.locator('.bottom-nav').isVisible(), false);
    assert.equal(await page.evaluate(() => document.fonts.check('400 14px Poppins')), true);
    await shot('02-input-desktop');
  });
  await check('T3-U04', '24 Rincian dinamis dan rentang Type sesuai tanggal', async () => {
    assert.equal(await page.locator('#f-detailId option').count(), 25);
    await page.selectOption('#f-detailId', 'D-1'); assert.equal(await page.locator('#f-assetId option').count(), 2);
    await page.fill('#f-date', '2026-10-26'); assert.equal(await page.locator('#f-assetId option').count(), 3);
    await page.selectOption('#f-assetId', 'A2'); await page.fill('#f-date', '2026-10-27'); assert.equal(await page.inputValue('#f-assetId'), '');
    await page.selectOption('#f-detailId', 'D-3'); assert.equal(await page.locator('#f-assetId').isDisabled(), true);
    await page.getByText('Tidak ada aset yang berlaku', { exact: false }).waitFor();
  });
  await check('T3-U05', 'Validasi koma, fokus error, nilai lain bertahan', async () => {
    await fillReport(); await page.fill('#f-helper', 'Helper Demo'); await page.fill('#f-meter', '5.00');
    await page.locator('.report-form [type="submit"]').click();
    assert.equal(await page.getAttribute('#f-meter', 'aria-invalid'), 'true');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'f-meter');
    assert.equal(await page.inputValue('#f-helper'), 'Helper Demo');
    await page.fill('#f-meter', '5'); await page.locator('#f-factor').focus();
    assert.equal(await page.inputValue('#f-meter'), '5,00'); assert.equal(await page.textContent('#estimate-value'), '10,00');
    await page.selectOption('#f-condition', 'Rusak Berat'); await page.fill('#f-meter', '0,00'); await page.locator('.report-form [type="submit"]').click();
    assert.equal(await page.getAttribute('#f-damage', 'aria-invalid'), 'true'); assert.equal(await page.textContent('#estimate-value'), '0,00');
    await page.selectOption('#f-condition', 'Baik'); await page.fill('#f-meter', '5,00');
  });
  await check('T3-U06', 'Simpan gagal mempertahankan seluruh form', async () => {
    await fault('save', 'error'); await page.locator('.report-form [type="submit"]').click(); await page.getByText('Simulasi penolakan:', { exact: false }).waitFor();
    assert.equal(await page.inputValue('#f-meter'), '5,00'); assert.equal(await page.inputValue('#f-helper'), 'Helper Demo');
    await shot('03-input-gagal');
  });
  await check('T3-U07', 'Selesai wajib konfirmasi, Batal tidak menghapus isian', async () => {
    await page.selectOption('#f-status', 'Selesai'); await page.locator('.report-form [type="submit"]').click(); await page.locator('#confirm-done').waitFor();
    assert.ok((await page.locator('dialog').textContent()).includes('10,00 Liter'));
    await shot('04-konfirmasi-selesai'); await page.locator('#cancel-done').click(); assert.equal(await page.inputValue('#f-helper'), 'Helper Demo');
    await page.locator('.report-form [type="submit"]').click(); await page.locator('#confirm-done').click();
    await page.waitForFunction(() => document.querySelector('#f-detailId')?.value === '');
    assert.equal(await page.inputValue('#f-date'), '2026-10-26'); assert.equal(await page.textContent('h1'), 'Input Harian');
    assert.equal(await page.textContent('#estimate-value'), '—');
  });
  await check('T3-U08', 'Progres tanpa konfirmasi, respons terputus diverifikasi', async () => {
    await fillReport(); await fault('save', 'timeout'); await page.locator('.report-form [type="submit"]').click();
    await page.getByText('Koneksi terputus.', { exact: false }).waitFor();
    assert.equal(await page.locator('dialog').count(), 0); await page.waitForFunction(() => document.querySelector('#f-detailId')?.value === '');
  });
  await check('T3-U09', 'Monitoring tepat lima kolom, pagination, tanpa fitur tambahan', async () => {
    await nav('monitoring');
    assert.equal(await page.locator('thead th').count(), 5); assert.equal(await page.locator('tbody tr').count(), 8);
    assert.equal(await page.locator('.filters input,.filters select').count(), 3);
    assert.equal(await page.locator('input[type="search"]').count(), 0);
    assert.ok((await page.locator('.pagination').textContent()).includes('16 laporan'));
    await page.locator('#next-page').click(); assert.ok((await page.locator('.pagination').textContent()).includes('9–16'));
    await page.locator('#prev-page').click(); await shot('05-monitoring-desktop');
  });
  let firstId;
  await check('T3-U10', 'Edit lengkap tetap Monitoring dan mempertahankan Record ID', async () => {
    firstId = await page.locator('tbody tr').first().getAttribute('data-record');
    await page.locator('[data-edit]').first().click(); await page.locator('dialog .report-form').waitFor();
    assert.equal(await page.locator('dialog #f-activity').count(), 1);
    await page.fill('#f-operator', '<img src=x onerror=alert(1)>'); await page.selectOption('#f-status', 'Progres');
    await page.locator('dialog .report-form [type="submit"]').click(); await page.waitForFunction(() => !document.querySelector('dialog'));
    await page.waitForSelector('tbody tr'); assert.equal(await page.locator('tbody tr').first().getAttribute('data-record'), firstId);
    assert.ok((await page.locator('.pagination').textContent()).includes('16 laporan'));
    assert.equal(await page.textContent('h1'), 'Monitoring');
  });
  await check('T3-U11', 'Benturan Edit dan Hapus tidak menimpa/hapus laporan', async () => {
    await fault('save', 'conflict'); await page.locator('[data-edit]').first().click(); await page.locator('dialog .report-form').waitFor();
    await page.fill('#f-meter', '7,00'); await page.locator('dialog .report-form [type="submit"]').click();
    await page.getByText('Laporan ini telah berubah di tab lain.', { exact: false }).waitFor(); assert.equal(await page.inputValue('#f-meter'), '7,00');
    await shot('06-edit-konflik'); await page.locator('#close-edit').click();
    await fault('save', 'conflict'); await page.locator('[data-delete]').first().click(); await page.locator('#confirm-delete').click();
    await page.getByText('Laporan ini telah berubah sejak ditampilkan.', { exact: false }).waitFor();
    assert.equal(await page.locator('#confirm-delete').isDisabled(), true); await page.locator('#cancel-delete').click();
    assert.ok((await page.locator('.pagination').textContent()).includes('16 laporan'));
  });
  await check('T3-U12', 'Hapus konfirmasi Batal dan berhasil mengurangi satu laporan', async () => {
    await page.locator('[data-delete]').first().click(); await page.locator('#confirm-delete').waitFor(); await shot('07-hapus-konfirmasi');
    await page.locator('#cancel-delete').click(); assert.equal(await page.locator('tbody tr').first().getAttribute('data-record'), firstId);
    await page.locator('[data-delete]').first().click(); await page.locator('#confirm-delete').click(); await page.waitForFunction(() => !document.querySelector('dialog'));
    await page.waitForSelector('tbody tr'); assert.ok((await page.locator('.pagination').textContent()).includes('15 laporan'));
  });
  await check('T3-U13', 'Filter diingat per halaman, rekap 12 kolom dan dua kartu', async () => {
    await page.selectOption('#filter-status', 'Progres'); await page.waitForSelector('tbody tr');
    await nav('recap'); assert.equal(await page.locator('thead th').count(), 12); assert.equal(await page.locator('.stat-card').count(), 2);
    assert.equal(await page.locator('[data-edit],[data-delete]').count(), 0); await shot('08-rekap-desktop');
    const counts = await page.locator('.stat-card strong').allTextContents();
    await page.fill('#filter-date', '2026-10-26'); await page.waitForSelector('tbody tr');
    assert.deepEqual(await page.locator('.stat-card strong').allTextContents(), counts);
    await page.selectOption('#filter-month', ''); await page.waitForSelector('tbody tr');
    assert.equal(await page.inputValue('#filter-date'), '');
    await page.fill('#filter-date', '2026-10-26'); await page.waitForSelector('tbody tr');
    assert.equal(await page.inputValue('#filter-month'), '10');
    await nav('monitoring'); assert.equal(await page.inputValue('#filter-status'), 'Progres');
    await page.selectOption('#filter-status', 'Semua'); await page.waitForSelector('tbody tr');
  });
  await check('T3-U14', 'Memuat, kosong, gagal dan pemulihan daftar', async () => {
    await fault('load', 'loading'); await page.locator('#reload').click(); await page.locator('.state.loading').waitFor(); await shot('09-memuat'); await page.waitForSelector('tbody tr');
    await fault('load', 'empty'); await page.locator('#reload').click(); await page.locator('.state.empty').waitFor(); await shot('10-kosong');
    await fault('load', 'error'); await page.locator('#reload').click(); await page.locator('.state.error').waitFor(); await shot('11-gagal-muat');
    assert.equal(await page.locator('tbody').count(), 0); await fault('load', 'normal'); await page.locator('#retry-load').click(); await page.waitForSelector('tbody tr');
  });
  await check('T3-U15', 'Respons lambat lama tidak menimpa filter yang lebih baru', async () => {
    await fault('load', 'loading'); await page.locator('#reload').click(); await fault('load', 'normal');
    await page.selectOption('#filter-status', 'Selesai'); await page.waitForSelector('tbody tr');
    await page.waitForTimeout(2500);
    assert.ok((await page.locator('tbody .pill').allTextContents()).every(x => x === 'Selesai'));
  });
  await check('T3-U16', 'Desktop/tablet/mobile tidak overflow, tabel scroll lokal', async () => {
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow body pada ${width}`);
      assert.equal(await page.locator('.bottom-nav').isVisible(), width < 768);
      assert.equal(await page.locator('.sidebar').isVisible(), width >= 768);
    }
    await page.setViewportSize({ width: 390, height: 844 }); await shot('12-monitoring-mobile');
    await page.locator('.table-card').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(output, '17-monitoring-mobile-data.png') });
    await nav('recap'); await shot('13-rekap-mobile');
    await page.locator('.table-card').scrollIntoViewIfNeeded();
    await page.locator('.table-scroll').evaluate(el => { el.scrollLeft = el.scrollWidth; });
    await page.screenshot({ path: path.join(output, '18-rekap-mobile-kolom-akhir.png') });
    await nav('input'); await shot('14-input-mobile');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  });
  await check('T3-U17', 'Form dibuang ketika pindah menu, modal tetap dapat dipakai mobile', async () => {
    await page.fill('#f-helper', 'Tidak boleh pulih'); await nav('monitoring'); await nav('input');
    assert.equal(await page.inputValue('#f-helper'), ''); assert.equal(await page.inputValue('#f-date'), '2026-10-27');
    await fillReport('Selesai'); await page.locator('.report-form [type="submit"]').click(); await page.locator('#confirm-done').waitFor();
    await shot('15-konfirmasi-mobile');
    await page.keyboard.press('Tab'); assert.equal(await page.evaluate(() => !!document.activeElement.closest('dialog')), true);
    await page.keyboard.press('Escape'); assert.equal(await page.inputValue('#f-meter'), '5,00');
  });
  await check('T3-U18', 'Logout konfirmasi Batal; sesi habis membuang form', async () => {
    await page.locator('[data-logout]:visible').click(); await page.locator('#cancel-logout').click(); assert.equal(await page.inputValue('#f-meter'), '5,00');
    await page.locator('.lab').evaluate(el => { el.open = true; }); await page.locator('#lab-expire').click();
    await page.waitForSelector('#f-region'); assert.equal(await page.locator('.report-form').count(), 0);
    await shot('16-login-mobile'); await login(); assert.equal(await page.inputValue('#f-meter'), '');
    await page.locator('[data-logout]:visible').click(); await page.locator('#confirm-logout').click(); await page.waitForSelector('#f-region');
  });
  await check('T3-U19', 'Kebun lain terpisah dan refresh mengembalikan fixture/login dummy', async () => {
    await login('DUMMY-K2'); await nav('monitoring'); assert.equal(await page.locator('tbody tr').count(), 1);
    await page.reload(); await page.waitForSelector('#f-region'); assert.equal(await page.locator('tbody').count(), 0);
  });
  await check('T3-U20', 'Tidak ada error JavaScript browser', () => assert.deepEqual(errors, []));
  fs.writeFileSync(path.join(output, 'hasil-browser.json'), JSON.stringify({ scope: 'Hanya UI/adaptor dummy, bukan autentikasi/penyimpanan server', executedAt: new Date().toISOString(), browser: await browser.version(), results, errors }, null, 2));
  console.log(`${results.length} kelompok pemeriksaan browser lulus.`);
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => { await browser?.close(); });

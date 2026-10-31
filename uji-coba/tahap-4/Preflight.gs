/**
 * Tahap 4: pemeriksaan awal privat melalui editor Apps Script.
 * Bukan backend aplikasi dan tidak menerbitkan sesi/akun atau endpoint web.
 * Konfigurasi nonrahasia ini hanya menunjuk resource uji yang dibuat 27-10-2026.
 */
const LAB_TARGET = Object.freeze({
  environment: 'APN_V28_UJI_T4',
  owner: 'fikrinurhaekal@gmail.com',
  spreadsheetId: '1yy5tDKWoaZykw2L09t3yMUnhrCygcMEo37FDzxJ25-4',
  scriptId: '1XbdePwepbQtwThyzAxFOJGQJgr8airG_js6lCO6SzJo4C3wZePOTGxUe'
});

/** Tolak eksekusi dari akun/project lain sebelum membaca data. */
function requireLabTarget_() {
  if (ScriptApp.getScriptId() !== LAB_TARGET.scriptId ||
      Session.getEffectiveUser().getEmail() !== LAB_TARGET.owner ||
      Session.getActiveUser().getEmail() !== LAB_TARGET.owner) {
    throw new Error('LAB_TARGET_MISMATCH');
  }
  // Konteks web app tidak menyediakan container aktif. Buka hanya target LAB
  // sesudah identitas project, pelaksana dan pengunjung lolos pemeriksaan.
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(LAB_TARGET.spreadsheetId);
  if (!spreadsheet || spreadsheet.getId() !== LAB_TARGET.spreadsheetId) {
    throw new Error('LAB_DATABASE_MISMATCH');
  }
  return spreadsheet;
}

/** Parse angka Indonesia; kosong/titik/negatif/eksponen ditolak. */
function labDecimalCents_(text) {
  if (typeof text !== 'string' || !/^[0-9]+(?:,[0-9]{1,2})?$/.test(text)) {
    throw new Error('INVALID_DECIMAL');
  }
  const parts = text.split(',');
  const cents = BigInt(parts[0]) * BigInt(100) + BigInt((parts[1] || '').padEnd(2, '0'));
  if (cents > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('UNSAFE_DECIMAL');
  const value = Number(cents) / 100;
  if (!Number.isFinite(value) || Math.round(value * 100) !== Number(cents)) {
    throw new Error('UNSAFE_DECIMAL');
  }
  return cents;
}

/** Perkalian presisi integer internal, half-up 2 desimal; keluar sebagai Number. */
function labEstimate_(meter, factor) {
  const cents = (labDecimalCents_(meter) * labDecimalCents_(factor) + BigInt(50)) / BigInt(100);
  if (cents > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('UNSAFE_RESULT');
  const value = Number(cents) / 100;
  if (!Number.isFinite(value) || Math.round(value * 100) !== Number(cents)) {
    throw new Error('UNSAFE_RESULT');
  }
  return value;
}

/**
 * Pemeriksaan baca-saja: tidak mengubah sheet, properti, akun atau konfigurasi.
 * Log hanya hasil boolean, pengaturan teknis dan hitungan; tanpa kredensial.
 * Keberhasilan ini belum membuktikan penyimpanan batch atau keamanan aplikasi.
 */
function runLabPreflight() {
  const start = Date.now();
  const spreadsheet = requireLabTarget_();
  const cases = [['5,00', '2,00', 10], ['0,00', '2,00', 0], ['1,01', '0,50', 0.51]];
  cases.forEach(function (test) {
    if (labEstimate_(test[0], test[1]) !== test[2]) throw new Error('NUMERIC_ASSERTION_FAILED');
  });
  ['', '5.00', '-1', '1e3', 'NaN', '1,234'].forEach(function (text) {
    let rejected = false;
    try { labDecimalCents_(text); } catch (error) { rejected = true; }
    if (!rejected) throw new Error('INVALID_INPUT_ACCEPTED');
  });
  console.log(JSON.stringify({
    test: 'T4-PREFLIGHT', environment: LAB_TARGET.environment, accountAndTargetVerified: true,
    numericCasesPassed: cases.length, invalidCasesRejected: 6,
    spreadsheetLocale: spreadsheet.getSpreadsheetLocale(),
    spreadsheetTimeZone: spreadsheet.getSpreadsheetTimeZone(),
    scriptTimeZone: Session.getScriptTimeZone(),
    sheets: spreadsheet.getSheets().map(function (sheet) { return sheet.getName(); }),
    durationMs: Date.now() - start,
    mutationPerformed: false
  }));
}

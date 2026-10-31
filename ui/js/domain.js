/* Aturan presentasi bersama. Bukan pengganti validasi server PRD 7.4. */
(() => {
  'use strict';
  const conditions = ['Baik', 'Rusak Ringan', 'Rusak Sedang', 'Rusak Berat'];
  const operations = ['OPERASI', 'TIDAK OPERASI', 'STANDBY'];
  const units = ['KM', 'HM', 'JAM'];
  const statuses = ['Progres', 'Selesai'];
  const limits = { engine: 100, frame: 100, operator: 100, helper: 100, license: 100, job: 1000, damage: 2000, activity: 3000 };
  function decimal(raw) {
    if (!/^\d+(,\d{1,2})?$/.test(String(raw))) return null;
    const [whole, fraction = ''] = String(raw).split(',');
    const cents = BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'));
    if (cents > BigInt(Number.MAX_SAFE_INTEGER)) return null;
    return cents;
  }
  const money = cents => `${cents / 100n},${String(cents % 100n).padStart(2, '0')}`;
  const format = number => Number(number).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false });
  function estimate(meter, factor, unit) {
    const a = decimal(meter), b = decimal(factor);
    if (a === null || b === null || !units.includes(unit)) return null;
    const cents = (a * b + 50n) / 100n;
    if (cents > BigInt(Number.MAX_SAFE_INTEGER)) return null;
    return { text: money(cents), value: Number(cents) / 100 };
  }
  function validDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const d = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
  }
  function validate(data, references, today) {
    const errors = {};
    if (!validDate(data.date)) errors.date = 'Pilih tanggal operasional yang sah.';
    else if (data.date > today) errors.date = 'Tanggal operasional tidak boleh melebihi hari ini.';
    if (!references.details.some(r => r.id === data.detailId)) errors.detailId = 'Rincian Alat wajib dipilih.';
    if (!references.assets.some(a => a.id === data.assetId && a.detailId === data.detailId && a.start <= data.date && (!a.end || data.date < a.end))) errors.assetId = 'Pilih Type Unit yang berlaku untuk tanggal dan Rincian ini.';
    if (data.year && (!/^[1-9]\d{3}$/.test(data.year) || Number(data.year) > Number(data.date.slice(0, 4)))) errors.year = 'Isi tahun empat digit, tidak melebihi tahun tanggal operasional.';
    for (const [key, label] of [['meter', 'Nilai Meter'], ['factor', 'Faktor Konsumsi']]) {
      if (!data[key]) errors[key] = `${label} wajib diisi. Gunakan 0,00 jika tidak ada pemakaian.`;
      else if (decimal(data[key]) === null) errors[key] = 'Gunakan angka nonnegatif dengan koma, misalnya 2,00, maksimal dua desimal dan dalam ketelitian angka yang dapat disimpan.';
    }
    if (!units.includes(data.unit)) errors.unit = 'Satuan Meter wajib dipilih.';
    if (!conditions.includes(data.condition)) errors.condition = 'Kondisi wajib dipilih.';
    if (!operations.includes(data.operation)) errors.operation = 'Status Operasional wajib dipilih.';
    if (!statuses.includes(data.status)) errors.status = 'Status Penginput wajib dipilih.';
    if (conditions.includes(data.condition) && data.condition !== 'Baik' && !data.damage.trim()) errors.damage = 'Keterangan Rusak wajib diisi untuk kondisi ini.';
    for (const [key, limit] of Object.entries(limits)) {
      if ([...data[key]].length > limit) errors[key] = `Maksimal ${limit.toLocaleString('id-ID')} karakter; isian tidak dipotong.`;
    }
    if (!errors.meter && !errors.factor && !errors.unit && !estimate(data.meter, data.factor, data.unit)) errors.factor = 'Hasil perhitungan melebihi ketelitian angka yang dapat disimpan.';
    return errors;
  }
  const blank = date => ({ date, detailId: '', assetId: '', year: '', engine: '', frame: '', condition: '', meter: '', factor: '', unit: '', operation: '', operator: '', helper: '', license: '', job: '', damage: '', activity: '', status: '' });
  const dateLabel = date => new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' }).format(new Date(`${date}T00:00:00+07:00`));
  window.Domain = { conditions, operations, units, statuses, limits, decimal, money, format, estimate, validDate, validate, blank, dateLabel };
})();

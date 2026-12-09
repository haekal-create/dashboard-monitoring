'use strict';
const fs = require('node:fs');

function evaluate(run) {
  const { level, sessions, expected } = run;
  if (![1, 5, 10, 25].includes(level) || !Array.isArray(sessions) || sessions.length !== level) {
    throw new Error('Jumlah sesi harus tepat sesuai tingkat uji 1, 5, 10, atau 25.');
  }
  if (!Number.isInteger(expected?.groups) || !Number.isFinite(expected?.totalLiter)) {
    throw new Error('Isi angka pembanding dari baseline terbaru.');
  }
  const aliases = new Set();
  const failures = [];
  const times = sessions.map(s => {
    if (typeof s.alias !== 'string' || !s.alias.trim() || aliases.has(s.alias)) {
      throw new Error('Setiap sesi independen harus memakai alias unik.');
    }
    aliases.add(s.alias);
    const start = Date.parse(s.start);
    const end = Date.parse(s.end);
    if (![s.start, s.end].every(t => typeof t === 'string' && /(?:Z|[+-]\d{2}:\d{2})$/.test(t))
      || !Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
      throw new Error('Catat awal dan akhir permintaan sebagai ISO 8601 dengan zona waktu.');
    }
    if (s.status !== 'OK' || s.role !== 'Viewer' || s.groups !== expected.groups || s.totalLiter !== expected.totalLiter) {
      failures.push(s.alias);
    }
    return {start, end};
  });
  const overlapMs = Math.max(0, Math.min(...times.map(t => t.end)) - Math.max(...times.map(t => t.start)));
  return {
    level,
    status: failures.length ? 'FAILED' : overlapMs === 0 ? 'NO_COMMON_OVERLAP' : 'RECORDS_MATCH',
    overlapMs,
    failures,
    durationsMs: times.map(t => t.end - t.start),
    sessionIndependenceRequiresSeparateEvidence: true
  };
}

try {
  const result = evaluate(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = result.status === 'RECORDS_MATCH' ? 0 : 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}

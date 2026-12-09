'use strict';
// Isolated in-memory DATA DUMMY. Reuse current services, never Google credentials.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const base = require('../tahap-8/harness.cjs');
const reports = require('../tahap-6/harness.cjs');
const ok = base.h.ok;
function prepare(x, resultId, format = 'XLSX', requestId = crypto.randomUUID(), token = x.admin) {
  return base.h.call(x.f, format === 'PRINT' ? 'apiPrint' : 'apiExport',
    format === 'PRINT' ? {resultId} : {resultId, format}, {sessionToken: token, requestId});
}
function bytes(x, artifact, token = x.admin) {
  const parts = Array.from({length: artifact.chunkCount}, (_, index) => ok(base.h.call(x.f,
    'apiExportChunk', {artifactId: artifact.artifactId, index}, {sessionToken: token})).data);
  const b = Buffer.from(parts.join(''), 'base64');
  assert.equal(b.length, artifact.bytes);
  assert.equal(crypto.createHash('sha256').update(b).digest('hex'), artifact.sha256);
  return b;
}
function audits(x, requestId) {
  const rows = x.f.rows('ACTIVITY_LOG'), col = rows[0].indexOf('REQUEST_ID');
  return rows.slice(1).filter(r => r[col] === requestId);
}
function bulk(x, count) {
  const table = x.f.rows('DATA_MONITORING_ALAT_BERAT');
  const rel = x.f.rows('RELASI_LAPORAN_ASET'), meta = x.f.rows('META_LAPORAN');
  // Independent oracle: every row Selesai, 1.25 * 2 = 2.50 Liter, same timestamp.
  // Direct fixture construction tests query volume, not write/commit throughput.
  const template = [...table.find(r => r[0] === x.ids[0])];
  const asset = rel.find(r => r[0] === x.ids[0])[1];
  table.splice(1); rel.splice(1); meta.splice(1);
  for (let i = 0; i < count; i++) {
    const id = 't9-volume-' + String(i).padStart(8, '0'), row = [...template];
    row[0] = id; row[11] = 1.25; row[12] = 2.5; row[13] = 2;
    table.push(row); rel.push([id, asset]); meta.push([id, 1]);
  }
  return {count, totalLiter: count * 2.5, firstId: 't9-volume-00000000'};
}
function prepared() {
  const f = base.h.boot(), admin = base.h.admin(f);
  base.h.addK(f, admin); base.h.addK(f, admin, 'DUMMY-K2');
  const a = base.h.addA(f, admin);
  ok(base.h.mutate(f, admin, 'VIEWER_CREATE', {password: base.h.password, confirmation: base.h.password}));
  base.files(f);
  return {f, admin, a: a.targetId, user: ok(base.h.userLogin(f)), other: ok(base.h.userLogin(f, 'DUMMY-K2')),
    viewer: ok(base.h.login(f, base.h.password, 'Viewer'))};
}
module.exports = {...base, ...reports, h: base.h, fixture: base.fixture, prepared,
  load: base.load, ok, prepare, bytes, audits, bulk};

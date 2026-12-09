'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '../..');
const reportPath = path.join(__dirname, 'HASIL_PEMERIKSAAN.json');
const reportType = 'DOCUMENT_PACKAGE_CHECK_NOT_APPLICATION_TEST';
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const digest = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const hasText = value => typeof value === 'string' && value.trim().length > 0;

function checkLink(link, context) {
  assert.ok(hasText(link), `${context}: tautan kosong atau tidak sah`);
  if (/^(https?:\/\/|mailto:)/i.test(link)) return false;
  const [file] = link.split('#');
  if (!file) return false;
  const target = path.resolve(__dirname, file);
  assert.ok(target === reportPath || fs.existsSync(target), `${context}: tautan lokal putus: ${link}`);
  return true;
}

const status = readJSON(path.join(__dirname, 'STATUS.json'));
const uat = readJSON(path.join(__dirname, 'SKENARIO_UAT.json'));
const confirmation = readJSON(path.join(__dirname, 'KONFIRMASI_SESI_PESERTA.json'));

assert.equal(status.stage, 10, 'STATUS.json: nomor tahap harus 10');
assert.equal(status.participantsConfirmed, true, 'STATUS.json: konfirmasi peserta belum tercatat');
assert.equal(status.rolesConfirmed, true, 'STATUS.json: konfirmasi peran belum tercatat');
assert.deepEqual(uat.participants.map(({id, alias, role}) => [id, alias, role]), [
  ['A', 'BH1', 'User Kebun'],
  ['B', 'Riko', 'Admin'],
  ['C', 'Raja', 'Viewer'],
], 'SKENARIO_UAT.json: ID, alias atau peran peserta berbeda');
assert.deepEqual(confirmation.participants, uat.participants.map(({alias, role}) => ({alias, role})),
  'Konfirmasi pemilik tidak cocok dengan peserta dan peran pada skenario');
assert.equal(status.sessionsExecuted, confirmation.participants.length, 'Jumlah sesi tidak cocok dengan konfirmasi pemilik');
assert.equal(status.sessionEvidenceLevel, 'OWNER_REPORTED', 'STATUS.json: sumber bukti sesi harus laporan pemilik');
assert.equal(confirmation.evidenceLevel, 'OWNER_REPORTED_PARTICIPANT_SESSION', 'Konfirmasi sesi: sumber bukti harus laporan pemilik');
assert.ok(hasText(confirmation.reportedOutcome), 'Konfirmasi sesi: hasil yang dilaporkan pemilik wajib diisi');
assert.equal(status.uatAcceptanceRecorded, true, 'STATUS.json: keputusan UAT belum tercatat');
assert.equal(status.acceptance.record, 'KONFIRMASI_SESI_PESERTA.json', 'Rujukan keputusan UAT berbeda');
assert.ok(hasText(confirmation.acceptanceDecision), 'Konfirmasi pemilik: keputusan UAT kosong');
assert.equal(status.acceptance.decision, confirmation.acceptanceDecision, 'Keputusan UAT bertentangan dengan konfirmasi pemilik');
assert.ok(hasText(confirmation.ownerAcceptanceStatement), 'Konfirmasi pemilik: pernyataan penerimaan UAT kosong');
assert.equal(status.acceptance.statement, confirmation.ownerAcceptanceStatement, 'Pernyataan penerimaan UAT berbeda');
assert.equal(typeof status.operationalDeploymentApproved, 'boolean', 'STATUS.json: izin deployment harus true atau false');
assert.equal(status.operationalDeploymentApproved, confirmation.deploymentApproved,
  'Izin deployment bertentangan dengan konfirmasi pemilik');

assert.equal(uat.tasks.length, 21, 'SKENARIO_UAT.json: jumlah tugas harus 21');
const participantIds = new Set(uat.participants.map(({id}) => id));
const taskIds = new Set();
const variantIds = new Set();
const variantCounts = {'Belum diuji': 0, Lulus: 0, Gagal: 0, Terblokir: 0};
for (const task of uat.tasks) {
  assert.ok([task.id, task.task, task.expected, task.prd].every(hasText), 'Skenario memuat tugas yang tidak lengkap');
  assert.ok(!taskIds.has(task.id), `ID tugas duplikat: ${task.id}`);
  taskIds.add(task.id);
  assert.ok(participantIds.has(task.participant), `${task.id}: peserta tidak dikenal`);
  assert.ok(Array.isArray(task.variants) && task.variants.length > 0, `${task.id}: variasi wajib ada`);
  for (const variant of task.variants) {
    const {id, status: outcome, actual, evidence, sessionRunId, observedAtWIB, assistance, durationSeconds} = variant;
    assert.ok(hasText(id), `${task.id}: ID variasi kosong`);
    assert.ok(!variantIds.has(id), `ID variasi duplikat: ${id}`);
    variantIds.add(id);
    assert.ok(Object.hasOwn(variantCounts, outcome), `${id}: status variasi tidak sah`);
    variantCounts[outcome]++;
    assert.ok(Array.isArray(evidence), `${id}: bukti harus berbentuk daftar`);
    if (outcome === 'Belum diuji') {
      assert.ok([actual, sessionRunId, observedAtWIB, assistance, durationSeconds].every(value => value === null)
        && evidence.length === 0, `${id}: variasi Belum diuji harus tanpa hasil dan bukti`);
      continue;
    }
    assert.ok(hasText(actual), `${id}: ${outcome === 'Terblokir' ? 'alasan pemblokiran' : 'hasil aktual'} wajib diisi`);
    if (outcome === 'Lulus' || outcome === 'Gagal') {
      assert.ok(hasText(sessionRunId) && hasText(observedAtWIB), `${id}: ID sesi dan waktu pengamatan wajib diisi`);
      assert.ok(evidence.length > 0, `${id}: bukti wajib diisi`);
    }
    for (const link of evidence) {
      assert.ok(hasText(link) && !link.startsWith('#'), `${id}: bukti harus merujuk ke berkas atau URL`);
      checkLink(link, id);
    }
  }
}
assert.equal(variantIds.size, 72, 'SKENARIO_UAT.json: jumlah variasi harus 72');
const documentedResults = variantCounts.Lulus + variantCounts.Gagal;
const executed = status.participantCasesExecuted;
assert.ok(executed === null || (Number.isInteger(executed) && executed >= documentedResults && executed <= variantIds.size),
  'STATUS.json: jumlah variasi yang dijalankan tidak cocok dengan lembar hasil');
assert.equal(typeof status.participantCaseResultsComplete, 'boolean', 'STATUS.json: kelengkapan hasil harus true atau false');
if (status.participantCaseResultsComplete) {
  assert.equal(executed, documentedResults, 'STATUS.json: jumlah variasi harus sesuai hasil terdokumentasi saat bukti lengkap');
}

const source = readJSON(path.join(root, 'uji-coba/tahap-9/VERSI_SUMBER.json'));
const manifestPath = path.resolve(__dirname, status.candidateBuildReference);
const build = readJSON(manifestPath);
assert.deepEqual(source.build, build, 'Manifest build tidak cocok dengan catatan arsip Tahap 9');
for (const {name, sha256} of build.files) {
  const file = path.join(path.dirname(manifestPath), 'app', name);
  assert.ok(fs.existsSync(file), `Berkas build arsip hilang: ${name}`);
  assert.equal(digest(file), sha256, `Hash build arsip berbeda: ${name}`);
}
const changedFiles = [];
const missingFiles = [];
for (const {file, sha256} of source.files) {
  const current = path.join(root, file);
  if (!fs.existsSync(current)) missingFiles.push(file);
  else if (digest(current) !== sha256) changedFiles.push(file);
}

const docs = fs.readdirSync(__dirname).filter(name => name.endsWith('.md'));
let localLinksChecked = 0;
for (const name of docs) {
  const text = fs.readFileSync(path.join(__dirname, name), 'utf8');
  for (const [, link] of text.matchAll(/\]\(([^)]+)\)/g)) {
    if (checkLink(link, name)) localLinksChecked++;
  }
}

assert.ok(status.google.pendingCommit === null || typeof status.google.pendingCommit === 'boolean',
  'STATUS.json: kondisi commit Google harus true, false, atau null');
const previousReport = fs.existsSync(reportPath) ? readJSON(reportPath) : null;
const historicalReport = previousReport?.historicalPreparationReport
  ?? (previousReport?.date === status.historicalPreparationSnapshot.date && previousReport?.type === reportType
    ? previousReport
    : null);
const result = {
  checkedAtUTC: new Date().toISOString(),
  statusLastUpdated: status.lastUpdated,
  type: reportType,
  documentationChecksPassed: true,
  documentCount: docs.length,
  localLinksChecked,
  participantRolesConfirmed: confirmation.participants.length,
  participantSessionsReported: status.sessionsExecuted,
  sessionEvidenceLevel: status.sessionEvidenceLevel,
  plannedTasks: taskIds.size,
  plannedVariants: variantIds.size,
  participantCasesExecuted: executed,
  variantsWithParticipantResults: documentedResults,
  variantCounts,
  participantCaseResultsComplete: status.participantCaseResultsComplete,
  uatAcceptanceDecision: status.acceptance.decision,
  technicalFollowupOpen: status.acceptance.technicalFollowupOpen,
  archivedBuild: {manifest: status.candidateBuildReference, filesVerified: build.files.length},
  activeSourceComparison: {filesCompared: source.files.length, changedFiles, missingFiles},
  recordedGoogleStatus: status.google,
  operationalReady: status.operationalReady,
  operationalDeploymentApproved: status.operationalDeploymentApproved,
  operationalDeploymentPerformed: status.operationalDeploymentPerformed,
  stage10Closed: status.stage10Closed,
  historicalPreparationReport: historicalReport,
};

const temporaryReport = `${reportPath}.${process.pid}.tmp`;
try {
  fs.writeFileSync(temporaryReport, JSON.stringify(result, null, 2) + '\n');
  fs.renameSync(temporaryReport, reportPath);
} finally {
  fs.rmSync(temporaryReport, {force: true});
}
console.log(JSON.stringify(result));

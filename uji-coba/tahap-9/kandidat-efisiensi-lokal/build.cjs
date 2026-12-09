'use strict';
// Build a reviewable local candidate without changing Google or archived builds.
const fs = require('node:fs'), path = require('node:path'), Module = require('node:module');
const assert = require('node:assert/strict'), crypto = require('node:crypto');
const root = path.resolve(__dirname, '../../..');
const recipe = path.join(root, 'tools/build-stage8.cjs');
const original = fs.readFileSync(recipe, 'utf8');
const destination = "base=path.join(root,'uji-coba/tahap-9/kandidat-efisiensi-lokal/app')";
const source = original.replace("base=path.join(root,'uji-coba/tahap-8/build/app')", destination);
assert.notEqual(source, original, 'Build recipe changed');
const m = new Module(recipe, module);
m.filename = recipe; m.paths = Module._nodeModulePaths(path.dirname(recipe)); m._compile(source, recipe);
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const files = ['Code.gs', 'UserApp.html', 'appsscript.json'].map(name => {
  const candidate = fs.readFileSync(path.join(__dirname, 'app', name));
  const baseline = fs.readFileSync(path.join(__dirname, '../t5-kapasitas/after', name));
  return {name, candidateSHA256: sha(candidate), recordedT5SHA256: sha(baseline), matchesRecordedT5: candidate.equals(baseline)};
});
assert.equal(files[1].matchesRecordedT5, true, 'Unexpected UI change');
assert.equal(files[2].matchesRecordedT5, true, 'Unexpected manifest change');
const report = {kind: 'LOCAL_BUILD_NOT_GOOGLE_READBACK', files, googleInstalled: false,
  currentGoogleSourceVerified: false, runtimeGoogleTested: false,
  regressionEvidence: 'HASIL_REGRESI.txt', capacityEvidence: '../HASIL_100000_ANGGARAN_60DETIK.json'};
fs.writeFileSync(path.join(__dirname, 'PERBANDINGAN.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report));

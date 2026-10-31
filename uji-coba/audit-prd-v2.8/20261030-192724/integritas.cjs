'use strict';
// Snapshot only public project files and existing test evidence, never private config.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../../..');
const roots = ['AGENTS.md', 'README.md', 'PANDUAN_PENGEMBANGAN.md', 'PRD_Dashboard_Monitoring_AlatBerat_v2_8.md', 'logo_agrinas_palma_nusantara.jpeg', 'docs', 'src', 'ui', 'uji-coba/tahap-3', 'uji-coba/tahap-4', 'uji-coba/tahap-5'];
const skipped = /(^|\/)(node_modules|\.git|\.DS_Store)(\/|$)/;
function collect(rel, out) {
  if (skipped.test(rel)) return;
  const p = path.join(root, rel), st = fs.lstatSync(p);
  if (st.isSymbolicLink()) throw Error('Unexpected symbolic link: ' + rel);
  if (st.isDirectory()) return fs.readdirSync(p).sort().forEach(n => collect(path.join(rel, n), out));
  if (st.isFile()) out[rel] = crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
}
const current = {}; roots.forEach(r => collect(r, current));
const target = path.join(__dirname, 'baseline-sha256.json');
if (process.argv[2] === '--baseline') {
  fs.writeFileSync(target, JSON.stringify(current, null, 2) + '\n', { flag: 'wx' });
  console.log('Baseline:', Object.keys(current).length, 'files');
} else {
  const baseline = JSON.parse(fs.readFileSync(target, 'utf8'));
  // The sole planned edit outside this audit directory is the status link in README.
  const expectedReadme = '53f2406853c6dd2c8774e145053427d9bf24d8c4f9a6b90ea7c95b02a6170cb8';
  const changed = [...new Set([...Object.keys(baseline), ...Object.keys(current)])]
    .filter(k => baseline[k] !== current[k] && !(k === 'README.md' && current[k] === expectedReadme));
  if (changed.length) { console.error('Changed:', changed.join(', ')); process.exitCode = 1; }
  else console.log('Integrity verified:', Object.keys(current).length - 1, 'unchanged files; one documented README status update');
}

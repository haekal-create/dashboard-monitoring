'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createHash } = require('node:crypto');

const baseline = path.join(__dirname, '../../tahap-9/kandidat-efisiensi-lokal/readback-google');
const destination = path.resolve(process.argv[2] || path.join(__dirname, 'app'));
const input = fs.readFileSync(path.join(baseline, 'UserApp.html'), 'utf8');
const probe = fs.readFileSync(path.join(__dirname, 'probe.js'), 'utf8');
const method = fs.readFileSync(path.join(__dirname, 'adapter-method.txt'), 'utf8');
const digest = data => createHash('sha256').update(data).digest('hex');
const methodAnchor = '      async monitoringLoad(view,filters)';
const uiAnchor = "document.querySelector('#global-logout').onclick=logout;";
const scriptAnchor = '/* Admin/Viewer presentation; only authenticated read endpoints. */';

assert.ok(!fs.existsSync(destination), 'Output harus menunjuk direktori baru.');
for (const marker of [methodAnchor, uiAnchor, scriptAnchor]) {
  assert.equal(input.split(marker).length, 2, 'Baseline anchor must occur once: ' + marker);
}

const html = input
  .replace(methodAnchor, () => method + methodAnchor)
  .replace(uiAnchor, () => uiAnchor + 'window.ApnT5Probe.mount(context.role);')
  .replace(scriptAnchor, () => probe + '\n' + scriptAnchor);
for (const [, script] of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
  new vm.Script(script);
}

fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.mkdirSync(destination);
for (const name of ['Code.gs', 'appsscript.json']) {
  fs.copyFileSync(path.join(baseline, name), path.join(destination, name));
}
fs.writeFileSync(path.join(destination, 'UserApp.html'), html);
console.log(JSON.stringify({
  baselineHtml: digest(input),
  probeHtml: digest(html),
  scriptsParsed: true,
  unchangedFiles: ['Code.gs', 'appsscript.json']
}, null, 2));

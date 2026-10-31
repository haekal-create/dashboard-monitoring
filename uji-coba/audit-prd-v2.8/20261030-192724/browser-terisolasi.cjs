'use strict';
// Run the existing browser suite unchanged, redirecting only its evidence directory.
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const root = path.resolve(__dirname, '../../..');
const file = path.join(root, 'uji-coba/tahap-3/browser.test.cjs');
const out = path.join(__dirname, 'browser');
const original = "const output = path.join(__dirname, 'bukti');";
const source = fs.readFileSync(file, 'utf8');
if (source.split(original).length !== 2) throw Error('Browser output declaration has changed; do not overwrite historical evidence.');
if (!process.env.PLAYWRIGHT_MODULE) process.env.PLAYWRIGHT_MODULE = '/Users/haekal/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const wrapped = source.replace(original, `const output = ${JSON.stringify(out)};`);
const instance = new Module(file, module);
instance.filename = file;
instance.paths = Module._nodeModulePaths(path.dirname(file));
instance._compile(wrapped, file);

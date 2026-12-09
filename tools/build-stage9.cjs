'use strict';
// Same application packaging as T8, isolated destination; never overwrite evidence.
const fs = require('node:fs'), path = require('node:path'), Module = require('node:module');
const file = path.join(__dirname, 'build-stage8.cjs');
const original = fs.readFileSync(file, 'utf8');
if (!original.includes("base=path.join(root,'uji-coba/tahap-8/build/app')")) throw Error('BUILD_RECIPE_CHANGED');
const source = original.replace("base=path.join(root,'uji-coba/tahap-8/build/app')", "base=path.join(root,'uji-coba/tahap-9/build/app')")
  .replaceAll('stage:8', 'stage:9');
const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(__dirname); m._compile(source, file);

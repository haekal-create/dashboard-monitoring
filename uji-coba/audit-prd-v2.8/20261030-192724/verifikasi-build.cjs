'use strict';
// Recalculate the existing build in memory; compare without overwriting evidence.
const fs = require('node:fs'), path = require('node:path'), { createRequire } = require('node:module');
const root = path.resolve(__dirname, '../../..'), file = path.join(root, 'tools/build.cjs');
const base = createRequire(file), checks = [];
const noWriteFs = Object.assign({}, fs, {
  mkdirSync() {},
  writeFileSync(dest, data) { checks.push({file:path.relative(root,dest), match:fs.existsSync(dest) && fs.readFileSync(dest).equals(Buffer.from(data))}); },
  copyFileSync(src,dest) { checks.push({file:path.relative(root,dest), match:fs.existsSync(dest) && fs.readFileSync(src).equals(fs.readFileSync(dest))}); }
});
new Function('require','__dirname',fs.readFileSync(file,'utf8'))(name => name === 'node:fs' ? noWriteFs : base(name),path.dirname(file));
console.log(JSON.stringify({checks},null,2));
if (checks.length !== 5 || checks.some(x => !x.match)) process.exitCode = 1;

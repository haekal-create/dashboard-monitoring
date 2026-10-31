'use strict';
// Scan text evidence for ephemeral public-fixture canaries; never print their values.
const fs = require('node:fs'), path = require('node:path'), {createRequire} = require('node:module');
const root = path.resolve(__dirname, '../../..'), file = path.join(root,'uji-coba/tahap-5/tests/backend.test.cjs');
const src = fs.readFileSync(file,'utf8'), marker = "test('BOOT-01";
if (!src.includes(marker)) throw Error('Fixture layout changed');
const h = new Function('require','__dirname',src.split(marker)[0] + '\nreturn {boot,admin,password,other};')(createRequire(file),path.dirname(file));
const f = h.boot(), token = h.admin(f), headers = f.rows('ACCESS_GLOBAL')[0], row = f.rows('ACCESS_GLOBAL')[1];
const canaries = [h.password,h.other,token,row[headers.indexOf('PASSWORD_HASH')],row[headers.indexOf('PASSWORD_SALT')]].filter(v=>typeof v==='string'&&v.length>=8);
function walk(dir, out) { for (const ent of fs.readdirSync(dir,{withFileTypes:true})) { const p=path.join(dir,ent.name); if(ent.isDirectory()) walk(p,out); else if(/\.(txt|md|json)$/.test(ent.name)) out.push(p); } }
const files=[]; walk(__dirname,files);
let violations = 0;
for (const p of files) { const content=fs.readFileSync(p,'utf8'); if(canaries.some(value=>content.includes(value))) { violations++; console.error('Fixture canary found in',path.relative(__dirname,p)); } }
if (violations) process.exitCode = 1; else console.log(`Text evidence checked: ${files.length}; fixture credential/token/hash/salt canaries absent.`);

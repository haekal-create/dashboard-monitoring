'use strict';
// Static inventory, without connecting to Google or logging credentials.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), crypto = require('node:crypto');
const root = path.resolve(__dirname, '../../..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const main = read('src/server/Main.gs'), schema = read('src/server/Schema.gs');
const ctx = vm.createContext({}); vm.runInContext(schema + '\nglobalThis.schemas = Schema_;',ctx);
const find = name => ctx.schemas.find(x=>x.name===name).headers.length;
const published = [...main.matchAll(/^function (api\w+)\(/gm)].map(m=>m[1]);
const requiredLater = ['apiReportForEdit','apiReportForDelete','apiReportDetail','apiMutateReport','apiLoadView','apiPage','apiExport','apiExportChunk','apiPrint','apiLogDetail'];
const dirs = ['ui/js','src/server','src/client','src/bootstrap']; let syntax = 0;
for (const dir of dirs) for (const name of fs.readdirSync(path.join(root,dir))) if (/\.(js|gs)$/.test(name)) {new vm.Script(read(path.join(dir,name)),{filename:path.join(dir,name)});syntax++;}
const digest = p => crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex');
console.log(JSON.stringify({sheetCount:ctx.schemas.length,reportColumns:find('DATA_MONITORING_ALAT_BERAT'),relationColumns:find('RELASI_LAPORAN_ASET'),publishedFacades:published,facadesNotYetPresent:requiredLater.filter(x=>!published.includes(x)),doGetIsFoundationPlaceholder:main.includes('Fondasi backend Tahap 5.'),uiUsesDummy:read('ui/js/app.js').includes('createDummyAdapter()'),syntaxFilesPassed:syntax,logoCopiesIdentical:digest('logo_agrinas_palma_nusantara.jpeg')===digest('ui/assets/logo_agrinas_palma_nusantara.jpeg')},null,2));

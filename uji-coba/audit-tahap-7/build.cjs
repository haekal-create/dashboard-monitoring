'use strict';
// Reuse the current T8 builder but preserve all historical T7/T8 artifacts.
const fs=require('node:fs'),path=require('node:path');
const tools=path.resolve(__dirname,'../../tools');
const source=fs.readFileSync(path.join(tools,'build-stage8.cjs'),'utf8').replace("'uji-coba/tahap-8/build/app'","'uji-coba/audit-tahap-7/build/app'");
new Function('require','__dirname',source)(require,tools);

'use strict';
// Reuse the existing clean-candidate check; keep its historical evidence intact.
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const file=path.resolve(__dirname,'../review-kandidat/clean-build.cjs');
const source=fs.readFileSync(file,'utf8')
 .replace("path.join(__dirname,'CLEAN_BUILD_CHECK.json')",JSON.stringify(path.join(__dirname,'CLEAN_BUILD_CHECK.json')))
 .replace("path.join(__dirname,'HASIL_MASTER.txt')",JSON.stringify(path.join(__dirname,'HASIL_MASTER.txt')));
const m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(path.dirname(file));m._compile(source,file);

'use strict';
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const file=path.resolve(__dirname,'../tahap-9/browser-worker.cjs');
const source=fs.readFileSync(file,'utf8')
 .replace("path.join(__dirname, 'bukti-browser', 'suite-' + stage)","path.resolve(__dirname, '../perbaikan-keluaran-google/regresi-browser', 'suite-' + stage)")
 .replace("path.resolve(__dirname, 'build/app/UserApp.html')","path.resolve(__dirname, '../../build/app/UserApp.html')");
const m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(path.dirname(file));m._compile(source,file);

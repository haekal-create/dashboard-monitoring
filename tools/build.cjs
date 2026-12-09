/* Canonical application build. No bootstrap or deployment side effects. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const file=path.join(__dirname,'build-stage8.cjs');
const source=fs.readFileSync(file,'utf8').replace("base=path.join(root,'uji-coba/tahap-8/build/app')", "base=path.join(root,'build/app')");
if(source===fs.readFileSync(file,'utf8'))throw Error('BUILD_RECIPE_CHANGED');
const m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(__dirname);m._compile(source,file);

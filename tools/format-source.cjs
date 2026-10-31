'use strict';
const fs=require('node:fs'),path=require('node:path');
const ts=require('/Applications/Visual Studio Code.app/Contents/Resources/app/extensions/node_modules/typescript/lib/typescript.js');
const root=path.resolve(__dirname,'..');const printer=ts.createPrinter({newLine:ts.NewLineKind.LineFeed});
for(const dir of ['src/server','src/bootstrap'])for(const file of fs.readdirSync(path.join(root,dir)).filter(n=>n.endsWith('.gs'))){const p=path.join(root,dir,file);const source=ts.createSourceFile(file,fs.readFileSync(p,'utf8'),ts.ScriptTarget.ES2020,true,ts.ScriptKind.JS);if(source.parseDiagnostics.length)throw Error('SYNTAX_ERROR '+file);fs.writeFileSync(p,printer.printFile(source));}

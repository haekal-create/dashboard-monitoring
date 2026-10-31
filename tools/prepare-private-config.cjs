/** Manual owner tool. Do not run until external Stage-5 target is approved. */
'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path'),os=require('node:os');
const args=process.argv.slice(2);if(args.length!==5||!['TEST_DUMMY','TEST_OFFICIAL'].includes(args[3])||args[4]!=='--approved-target')throw Error('Usage: node tools/prepare-private-config.cjs SCRIPT_ID NEW_DB_ID OWNER_EMAIL TEST_DUMMY|TEST_OFFICIAL --approved-target');
const [scriptId,spreadsheetId,owner,environment]=args;
if(!/^[A-Za-z0-9_-]{20,}$/.test(scriptId)||!/^[A-Za-z0-9_-]{20,}$/.test(spreadsheetId)||!/^\S+@\S+\.\S+$/.test(owner))throw Error('INVALID_TARGET');
const dir=path.join(os.homedir(),'.apn-private');fs.mkdirSync(dir,{recursive:true,mode:0o700});
const file=path.join(dir,'tahap-5-'+Date.now()+'.json');const config={scriptId,spreadsheetId,owner,environment,sessionKey:crypto.randomBytes(32).toString('hex'),requestKey:crypto.randomBytes(32).toString('hex'),entropy:crypto.randomBytes(32).toString('hex'),nonce:crypto.randomBytes(16).toString('hex')};
fs.writeFileSync(file,JSON.stringify(config),{mode:0o600,flag:'wx'});console.log('Konfigurasi privat disimpan pada: '+file);console.log('Jangan salin isi ke chat/source/log. Pasang sendiri ke APN_PRIVATE_CONFIG pada Script Properties target yang disetujui.');

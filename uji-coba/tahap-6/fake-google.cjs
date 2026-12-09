'use strict';
const crypto=require('node:crypto');
const clone=x=>JSON.parse(JSON.stringify(x));
function fixture(){
 const sheets=new Map([[0,{name:'Sheet1',rows:[]}]]),props=new Map([['BOOTSTRAP_ALLOWED','OWNER_ONLY']]);let time=Date.parse('2026-06-01T10:00:00+07:00'),serial=0,locked=false,mode=null,owner=true,hook=null;
 const p={config:{environment:'TEST_DUMMY',owner:'fixture@example.invalid',sessionKey:'31'.repeat(32),requestKey:'72'.repeat(32),entropy:'ab'.repeat(32),nonce:'cd'.repeat(16)},
 now:()=>time,uuid:()=>`00000000-0000-4000-8000-${String(++serial).padStart(12,'0')}`,utf8:s=>Uint8Array.from(Buffer.from(s,'utf8')),
 crypto:{sha:b=>Uint8Array.from(crypto.createHash('sha256').update(b).digest()),hmac:(k,b)=>Uint8Array.from(crypto.createHmac('sha256',k).update(b).digest()),kdf:(pw,s,c,n)=>{if(locked)throw Error('KDF_INSIDE_LOCK');if(hook){const h=hook;hook=null;h();}return Uint8Array.from(crypto.pbkdf2Sync(pw,s,c,n,'sha256'));}},
 props:{get:k=>props.has(k)?props.get(k):null,set:(k,v)=>{if(mode==='PROP_BEFORE'&&k==='RNG_STATE'){mode=null;throw Error('injected');}props.set(k,v);if(mode==='PROP_AFTER'&&k==='RNG_STATE'){mode=null;throw Error('injected');}},remove:k=>props.delete(k)},
 lock:fn=>{if(locked)throw Error('NESTED_LOCK');locked=true;try{return fn();}finally{locked=false;}},assertOwner:()=>{if(!owner||props.get('BOOTSTRAP_ALLOWED')!=='OWNER_ONLY')throw Object.assign(Error('FORBIDDEN'),{safeCode:'FORBIDDEN'});},
 info:()=>({locale:'in_ID',timeZone:'Asia/Jakarta',sheets:[...sheets].map(([id,s])=>({id,name:s.name,lastRow:s.rows.length}))}),
 read:names=>{if(mode==='READ_WITNESS'&&names.length===1&&names[0]==='META_SISTEM'){mode=null;throw Error('injected witness read');}const out={};names.forEach(n=>{const s=[...sheets.values()].find(s=>s.name===n);if(!s)throw Error('NO_SHEET');out[n]=clone(s.rows);});return out;},
 batch:requests=>{if(!locked)throw Error('WRITE_WITHOUT_LOCK');if(mode==='BATCH_BEFORE'){mode=null;throw Error('injected');}const next=new Map([...sheets].map(([id,s])=>[id,clone(s)]));
 for(const r of requests){if(r.updateSpreadsheetProperties||r.repeatCell)continue;if(r.addSheet){const v=r.addSheet.properties;if(next.has(v.sheetId))throw Error('EXISTS');next.set(v.sheetId,{name:v.title,rows:[]});continue;}if(r.deleteSheet){if(!next.delete(r.deleteSheet.sheetId))throw Error('MISSING');continue;}if(r.deleteDimension){const q=r.deleteDimension.range;next.get(q.sheetId).rows.splice(q.startIndex,q.endIndex-q.startIndex);continue;}const cmd=r.updateCells||r.appendCells,id=r.updateCells?cmd.start.sheetId:cmd.sheetId,s=next.get(id);if(!s)throw Error('INVALID_SHEET');let index=r.updateCells?cmd.start.rowIndex:s.rows.length;for(const row of cmd.rows){s.rows[index++]=row.values.map(c=>c.userEnteredValue?Object.values(c.userEnteredValue)[0]:null);}}
 sheets.clear();next.forEach((s,id)=>sheets.set(id,s));if(mode==='BATCH_WITNESS_LOST')mode='READ_WITNESS';if(mode==='BATCH_AFTER'){mode=null;throw Error('injected');}}
 };
 return {p,props,sheets,now:n=>time=n,advance:n=>time+=n,inject:m=>mode=m,owner:v=>owner=v,hook:h=>hook=h,rows:n=>[...sheets.values()].find(s=>s.name===n).rows};
}
function stage6Fixture(){const f=fixture(),cache=new Map();f.p.cache={get:k=>cache.get(k)||null,set:(k,v)=>cache.set(k,v)};f.cache=cache;return f;}
module.exports={fixture:stage6Fixture};

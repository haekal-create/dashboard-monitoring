/** Checksummed ASCII chunks; manifest published last, eviction fails closed. */
function CachePacket_(p,c) {
    const ascii=x=>JSON.stringify(x).replace(/[\u007f-\uffff]/g,ch=>'\\u'+ch.charCodeAt(0).toString(16).padStart(4,'0'));
    function put(key,value,ttl,max=2097152){const text=ascii(value);if(text.length>max)return false;const chunks=[];for(let i=0;i<text.length;i+=48000)chunks.push(text.slice(i,i+48000));
        chunks.forEach((s,i)=>p.cache.set(key+':'+i,s,ttl));const m={count:chunks.length,hash:c.hash(text),parts:chunks.map(s=>c.hash(s))};p.cache.set(key+':manifest',JSON.stringify(m),ttl);return true;}
    function get(key){const raw=p.cache.get(key+':manifest');U_.assert(raw,'RESULT_UNAVAILABLE');let m;try{m=JSON.parse(raw);}catch(_){U_.fail('RESULT_UNAVAILABLE');}U_.assert(Number.isInteger(m.count)&&m.count>0&&m.count<=100,'RESULT_UNAVAILABLE');const chunks=Array.from({length:m.count},(_,i)=>{const s=p.cache.get(key+':'+i);U_.assert(typeof s==='string'&&c.hash(s)===m.parts[i],'RESULT_UNAVAILABLE');return s;});const text=chunks.join('');U_.assert(c.hash(text)===m.hash,'RESULT_UNAVAILABLE');try{return JSON.parse(text);}catch(_){U_.fail('RESULT_UNAVAILABLE');}}
    return {put,get};
}

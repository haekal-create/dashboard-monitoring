/** LAB test vector publik saja; bukan generator rahasia aplikasi.
 * HMAC_DRBG SHA-256, no prediction resistance/additional input.
 * NIST HMAC_DRBG.pdf halaman 148–154 (nomor halaman fisik), profil 128 bit.
 * Tidak memakai random palsu atau membuat state/seed produksi.
 */
function labDrbgHmac_(key, data) {
  const signed=function(bytes){return bytes.map(function(b){return b>127?b-256:b;});};
  return Utilities.computeHmacSha256Signature(signed(data),signed(key)).map(function(b){return (b+256)%256;});
}
function labDrbgUpdate_(state, data) {
  state.k=labDrbgHmac_(state.k,state.v.concat([0],data));
  state.v=labDrbgHmac_(state.k,state.v);
  if(data.length) {
    state.k=labDrbgHmac_(state.k,state.v.concat([1],data));
    state.v=labDrbgHmac_(state.k,state.v);
  }
}
function labDrbgVectorState_() {
  const state={k:Array(32).fill(0),v:Array(32).fill(1)};
  const entropy=Array.from({length:55},function(_,i){return i;});
  const nonce=Array.from({length:8},function(_,i){return i+32;});
  labDrbgUpdate_(state,entropy.concat(nonce));
  return state;
}
function labDrbgGenerateVector_(state, count) {
  labAssert_(Number.isInteger(count)&&count>0&&count<=64,'LAB_VECTOR_SIZE');
  let bytes=[];
  while(bytes.length<count){state.v=labDrbgHmac_(state.k,state.v);bytes=bytes.concat(state.v);}
  labDrbgUpdate_(state,[]);
  return bytes.slice(0,count);
}
function labBytesHex_(bytes){return bytes.map(function(b){return ('0'+b.toString(16)).slice(-2);}).join('');}
function runLabRandomProbe() {
  requireLabTarget_();
  const start=Date.now(),state=labDrbgVectorState_();
  labAssert_(labBytesHex_(state.k)==='3dda543e7eef14f936237be65d094b4ddc969c0b2b5eafb5d805e86cfa64d741','DRBG_INSTANTIATE_KEY');
  labAssert_(labBytesHex_(state.v)==='2d02c2f822517d54b817279a59491c41a1989b3e382debe80d2c7f660f4476c4','DRBG_INSTANTIATE_VALUE');
  const expected=[
    'd67b8c1734f46fa3f763cf57c6f9f4f2dc1089bd8bc1f6f023950bfc5617635208c8501238ad7a4400defee46c640b61af77c2d1a3bfaa90ede5d207406e5403',
    '8fdaec20f8b421407059e3588920da7eda9dce3cf8274dfa1c59c108c1d0aa9b0fa38da5c792037c4d33cd070ca7cd0c5608dba8b885654639de2187b74cb263'
  ];
  expected.forEach(function(value){labAssert_(labBytesHex_(labDrbgGenerateVector_(state,64))===value,'DRBG_GENERATE_VECTOR');});
  state.k.fill(0);state.v.fill(0);
  console.log(JSON.stringify({test:'T4-08_DRBG_PUBLIC_VECTOR',status:'PASS',generateCalls:2,durationMs:Date.now()-start,
    limits:'Public NIST 128-bit profile; not entropy proof, certification, 256-bit seed validation, persistent state, reseed or application generator.'}));
}

/** Penyimpanan state publik fixture. Tidak menerima atau membuat seed rahasia.
 * Caller menahan ScriptLock. Fault injection sesudah setProperty berhasil
 * bukan bukti timeout provider nyata; tidak boleh disalin menjadi adapter produksi.
 */
function labDrbgFixtureCommit_(props,key,version,mode) {
  const raw=props.getProperty(key);labAssert_(!!raw,'LAB_RANDOM_STATE_MISSING');
  const stored=JSON.parse(raw);labAssert_(stored.version===version,'LAB_RANDOM_VERSION_CONFLICT');
  const bytes=labDrbgGenerateVector_(stored.state,64);stored.version++;
  if(mode==='FAIL_BEFORE_WRITE')throw new Error('LAB_RANDOM_FAIL_BEFORE');
  const next=JSON.stringify(stored);props.setProperty(key,next);
  if(mode==='LOSE_AFTER_WRITE')throw new Error('LAB_RANDOM_RESPONSE_LOST');
  labAssert_(props.getProperty(key)===next,'LAB_RANDOM_STATE_UNKNOWN');
  return bytes;
}
function runLabRandomStateProbe() {
  requireLabTarget_();
  const start=Date.now(),lock=LockService.getScriptLock();lock.waitLock(10000);
  const props=PropertiesService.getScriptProperties(),key='LAB_PUBLIC_DRBG_'+Utilities.getUuid();
  try {
    labAssert_(!props.getProperty(key),'LAB_RANDOM_FIXTURE_EXISTS');
    const initial=JSON.stringify({version:1,state:labDrbgVectorState_()});
    props.setProperty(key,initial);labAssert_(props.getProperty(key)===initial,'LAB_RANDOM_SETUP_UNKNOWN');
    labExpectError_(function(){labDrbgFixtureCommit_(props,key,1,'FAIL_BEFORE_WRITE');},'LAB_RANDOM_FAIL_BEFORE');
    labAssert_(props.getProperty(key)===initial,'LAB_RANDOM_FAILED_WRITE_CHANGED');
    labExpectError_(function(){labDrbgFixtureCommit_(props,key,1,'LOSE_AFTER_WRITE');},'LAB_RANDOM_RESPONSE_LOST');
    labAssert_(JSON.parse(props.getProperty(key)).version===2,'LAB_RANDOM_ADVANCE_MISSING');
    labExpectError_(function(){labDrbgFixtureCommit_(props,key,1);},'LAB_RANDOM_VERSION_CONFLICT');
    const next=labDrbgFixtureCommit_(props,key,2);
    labAssert_(labBytesHex_(next)==='8fdaec20f8b421407059e3588920da7eda9dce3cf8274dfa1c59c108c1d0aa9b0fa38da5c792037c4d33cd070ca7cd0c5608dba8b885654639de2187b74cb263','LAB_RANDOM_REPEATED_OUTPUT');
    next.fill(0);
    labAssert_(JSON.parse(props.getProperty(key)).version===3,'LAB_RANDOM_VERSION_MISSING');
    props.deleteProperty(key);
    labExpectError_(function(){labDrbgFixtureCommit_(props,key,3);},'LAB_RANDOM_STATE_MISSING');
    console.log(JSON.stringify({test:'T4-08_RANDOM_STATE_PUBLIC',status:'PASS',durationMs:Date.now()-start,
      checks:['persist-readback','failure-before-write','response-loss-after-confirmed-write','stale-version','advance-before-output','missing-state-no-fallback'],
      limits:'Public NIST fixture only, one execution with ScriptLock; injected loss after confirmed property write, not real timeout/concurrency/entropy/reseed proof. No application secrets created.'}));
  } finally {
    // Hanya properti fixture publik dengan key unik milik pemanggilan ini.
    props.deleteProperty(key);lock.releaseLock();
  }
}

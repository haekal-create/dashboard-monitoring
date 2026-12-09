'use strict';
const assert=require('node:assert/strict');
// Instrumentation only: application source and final AppBundle remain untouched.
module.exports=function traceLogout(source){
 const start=source.indexOf('    function logout(e, capability) {'),end=source.indexOf('    const safeFields',start);assert.ok(start>0&&end>start);
 let body=source.slice(start,end);
 for(const [anchor,stage] of [
  ['const db = load();','LOAD_STATE'],['s = auth.fromToken','VALIDATE_CAPABILITY'],['ctx = auth.context','RESOLVE_ACTOR'],['if (s.LOGOUT_EVENT_ID)','CHECK_REPLAY'],['s.REVOKED_AT_MS =','PLAN_REVOCATION'],["mut.audit(db, ctx, 'LOGOUT'",'PLAN_AUDIT'],["mut.finish(db, ['LOG']);",'COMMIT_LOGOUT']
 ]){assert.equal(body.split(anchor).length,2,anchor);body=body.replace(anchor,"if (p.logoutTrace) p.logoutTrace('"+stage+"');\n            "+anchor);}
 source=source.slice(0,start)+body+source.slice(end);
 const anchor="const code = err.safeCode || 'INTERNAL_ERROR';";assert.equal(source.split(anchor).length,2);
 return source.replace(anchor,"if (p.logoutError) p.logoutError(err);\n            "+anchor);
};

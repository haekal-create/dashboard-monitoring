'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto'),{h,fixture}=require('../tahap-8/harness.cjs'),cases=require('./access-cases.js');
const x=fixture(),before=JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT'));
const results=cases('User Kebun','2026-06-12',x.ids[0]).map(c=>{const r=h.call(x.f,c.name,c.payload,{sessionToken:x.other.sessionToken,requestId:crypto.randomUUID(),...c.extra});assert.equal(r.ok,false);assert.equal(r.error.code,c.expected);return {endpoint:c.name,action:c.extra.action||null,expected:c.expected,actual:r.error.code,pass:true};});
assert.equal(JSON.stringify(x.f.rows('DATA_MONITORING_ALAT_BERAT')),before);console.log(JSON.stringify({provider:'LOCAL_FAKE_GOOGLE',foreignRecordExists:true,sourceUnchanged:true,results},null,2));

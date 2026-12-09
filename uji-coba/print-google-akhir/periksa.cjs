'use strict';
// Pemeriksaan paket saja; tidak mengirim RPC atau menjalankan sesi pengguna.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const read=p=>JSON.parse(fs.readFileSync(path.join(__dirname,p),'utf8'));
const source=read('../tahap-10/SKENARIO_UAT.json');
const expected=source.tasks.flatMap(t=>t.variants).filter(v=>v.id.endsWith('-PRINT')).map(v=>v.id).sort();
const result=read('HASIL_UAT_PRINT.json');
assert.equal(expected.length,12);
assert.deepEqual(result.cases.map(c=>c.id).sort(),expected);
for(const c of result.cases){
  assert.ok(['Belum diuji','Terblokir','Gagal','Lulus'].includes(c.status));
  assert.ok(c.expected && c.role && c.view);
  if(c.status==='Lulus'){
    for(const field of ['actual','sessionRunId','observedAtWIB','filter','screenBaseline','browser','printSettings','buildReference']) assert.ok(c[field],`${c.id}: ${field}`);
    assert.equal(c.dialogOpened,true); assert.equal(c.previewVerified,true);
    assert.ok(c.previewPages>0); assert.equal(c.pagesInspected.length,c.previewPages);
    assert.equal(new Set(c.pagesInspected).size,c.previewPages);
    for(let i=1;i<=c.previewPages;i++) assert.ok(c.pagesInspected.includes(i));
    assert.ok(c.evidence.length>0);
  }
  for(const evidence of c.evidence){
    assert.equal(typeof evidence,'string');
    assert.ok(!path.isAbsolute(evidence),'Gunakan tautan bukti relatif');
    assert.ok(fs.existsSync(path.resolve(__dirname,evidence)),`Bukti hilang: ${evidence}`);
  }
}
assert.equal(read('OBSERVASI_AKSES.json').previewInspected,false);
const crypto=require('node:crypto');
const technical=read('HASIL_TEKNIS_PRINT.json');
const runs=[...technical.samples,...(technical.additionalRuns||[]).filter(r=>r.pdf)];
const identities=new Set();
for(const r of runs){
  const identity=r.id||`${r.role}/${r.view}`;
  assert.ok(!identities.has(identity),`Run duplikat: ${identity}`); identities.add(identity);
  assert.ok(r.baseline && r.role && r.view);
  assert.deepEqual(r.pagesVisuallyInspected,Array.from({length:r.pages},(_,i)=>i+1));
  assert.equal(r.visualEvidence.length,r.pages);
  for(const file of [r.pdf,...r.visualEvidence]){
    assert.ok(!path.isAbsolute(file));
    const target=path.resolve(__dirname,file);
    assert.ok(target.startsWith(__dirname+path.sep),'Bukti harus di dalam paket');
    assert.ok(fs.existsSync(target),`Bukti hilang: ${file}`);
  }
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,r.pdf))).digest('hex'),r.sha256);
}
assert.equal(runs.reduce((n,r)=>n+r.pages,0),technical.printedPagesInspected);
const fixture=read('FIXTURE_USULAN.json');
const completed=fixture.reports.filter(r=>r.status==='Selesai');
const groups=new Map();
for(const r of completed)groups.set(r.date,(groups.get(r.date)||0)+r.meter*r.factor);
assert.equal(fixture.reports.length,fixture.oracle.addedReports);
assert.equal(completed.length,fixture.oracle.selesai);
assert.equal(fixture.reports.length-completed.length,fixture.oracle.progres);
assert.equal(completed.reduce((n,r)=>n+r.liter,0),fixture.oracle.selesaiLiter);
assert.equal(groups.size,fixture.oracle.bbmGroups);
assert.equal([...groups.values()].filter(v=>v===0).length,fixture.oracle.zeroGroups);
const monitoring=fixture.execution.finalMonitoringReadback;
for(const observed of monitoring.months){
  const proposed=fixture.reports.filter(report=>report.date.startsWith(observed.month));
  assert.equal(proposed.length,observed.fixtureReports);
  assert.equal(proposed.filter(report=>report.status==='Selesai').length,observed.selesai);
  assert.equal(proposed.filter(report=>report.status==='Progres').length,observed.progres);
}
for(const observed of monitoring.zeroMeterDetails){
  const proposed=fixture.reports.find(report=>report.sequence===observed.sequence);
  assert.equal(observed.date,proposed.date);
  assert.equal(observed.meter,proposed.meter);
  assert.equal(observed.meter*observed.factor,proposed.liter);
  assert.equal(observed.liter,proposed.liter);
}
const fixtureReportsVerifiedInMonitoring=monitoring.months.reduce((n,month)=>n+month.fixtureReports,0);
assert.equal(fixtureReportsVerifiedInMonitoring,fixture.execution.reportsCreated);
console.log(JSON.stringify({technicalSamples:runs.length,pages:runs.reduce((n,r)=>n+r.pages,0),hashesValid:true,fixtureOracleValid:true,fixtureReportsVerifiedInMonitoring}));
console.log(JSON.stringify({type:'PACKAGE_CHECK_NOT_APPLICATION_TEST',cases:result.cases.length,passed:result.cases.filter(c=>c.status==='Lulus').length,structureValid:true}));

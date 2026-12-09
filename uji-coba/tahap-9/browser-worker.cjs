'use strict';
// Rerun existing UI scenarios on the SAME latest T8 HtmlService build/services.
// Adapt only login entry selectors for the newer portal and evidence locations.
const fs = require('node:fs'), path = require('node:path'), Module = require('node:module');
const stage = Number(process.argv[2]);
if (![6, 7, 8].includes(stage)) throw Error('INVALID_BROWSER_SUITE');
const file = path.resolve(__dirname, '../tahap-' + stage + '/browser.cjs');
const out = path.join(__dirname, 'bukti-browser', 'suite-' + stage);
const build = path.resolve(__dirname, 'build/app/UserApp.html');
let source = fs.readFileSync(file, 'utf8')
  .replace("path.join(__dirname,'bukti-browser')", JSON.stringify(out))
  .replaceAll("path.join(__dirname,'build/app/UserApp.html')", JSON.stringify(build));
if (stage === 7) {
  source = source.replace("require('./harness.cjs')", 'require(' + JSON.stringify(path.resolve(__dirname, '../tahap-8/harness.cjs')) + ')');
  // T7 intentionally had no exports yet; T8 implements them. Preserve initial
  // failed assertion as evidence, then assert the CURRENT required behavior.
  source = source.replace("page.locator('button:has-text(\"Excel\")').isDisabled(),true",
    "page.locator('button:has-text(\"Excel\")').isDisabled(),false");
}
if (stage === 6) {
  source = source.replace("require('./harness.cjs')", 'require(' + JSON.stringify(path.join(__dirname, 'harness.cjs')) + ')');
  source = source.replaceAll('#login-form', '#portal-login');
  source = source.replace("await page.selectOption('#f-region'", "await page.locator('#portal-user').click();await page.selectOption('#f-region'");
  source = source.replace("await peer.selectOption('#f-region'", "await peer.locator('#portal-user').click();await peer.selectOption('#f-region'");
  source = source.replace("await page.waitForSelector('#portal-login');assert.equal(await page.locator('.table-scroll').count(),0);results.push({case:'LOGOUT_CLOSE_PROTECTED',result:'PASS'});",
    "await page.waitForSelector('#portal-login');assert.equal(await page.locator('.table-scroll').count(),0);results.push({case:'LOGOUT_CLOSE_PROTECTED',result:'PASS'});await page.locator('#portal-user').click();");
}
const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file));
m._compile(source, file);

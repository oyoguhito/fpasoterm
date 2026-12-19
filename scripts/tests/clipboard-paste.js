const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../../src/renderer/renderer.js'), 'utf8');
const start = source.indexOf('async function pasteClipboardToTerminal(');
const end = source.indexOf('\n// Writes text through the WebView clipboard', start);
assert.ok(start >= 0 && end > start);
let pasted = '';
let local = 'new local text';
const context = {
  isMacPlatform: () => false,
  navigator: { clipboard: { readText: async () => 'old shared text' } },
  window: { fpasoterm: { readClipboard: async () => local } },
  normalizePasteText: (value) => value,
  sendTerminalInput: (value) => { pasted = value; },
  showDiagnostic: () => {},
};
const paste = vm.runInNewContext(`${source.slice(start, end)}\npasteClipboardToTerminal`, context);
(async () => {
  await paste();
  assert.equal(pasted, 'old shared text');
  await paste({ localOnly: true });
  assert.equal(pasted, 'new local text');
  local = '';
  await assert.rejects(paste({ localOnly: true }), /Local clipboard is empty/);
  assert.equal(pasted, 'new local text');
})().catch((error) => { console.error(error); process.exitCode = 1; });

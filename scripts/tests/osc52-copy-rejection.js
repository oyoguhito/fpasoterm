'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { TextEncoder, TextDecoder } = require('node:util');
const source = fs.readFileSync(require('node:path').join(__dirname, '../../src/renderer/renderer.js'), 'utf8');
const section = source.slice(source.indexOf('function osc52MaximumBytes()'), source.indexOf('// Records a shell-reported working directory'));
const context = {
  TextEncoder, TextDecoder,
  atob: (value) => Buffer.from(value, 'base64').toString('binary'),
  security: { osc52: 'trusted', osc52MaxBytes: 65536 },
  terminalCopyLastOsc52Button: { disabled: true },
  window: { fpasoterm: { writeOsc52Clipboard: async () => {} } },
  oscSecurityConfig() { return context.security; },
  showDiagnostic() {}, showDebugDiagnostic() {},
  async writeBrowserClipboardText() {},
};
vm.createContext(context);
vm.runInContext(`let lastOsc52ClipboardText = ''; ${section}`, context);
context.applyOsc52Clipboard('c', Buffer.from('fresh').toString('base64'));
assert.equal(context.terminalCopyLastOsc52Button.disabled, false);
context.applyOsc52Clipboard('c', '?');
assert.equal(context.terminalCopyLastOsc52Button.disabled, false);
context.security.osc52 = 'disabled';
context.applyOsc52Clipboard('c', Buffer.from('rejected').toString('base64'));
assert.equal(context.terminalCopyLastOsc52Button.disabled, true);
context.security.osc52 = 'trusted';
context.applyOsc52Clipboard('c', Buffer.from('fresh').toString('base64'));
context.security.osc52MaxBytes = 2;
context.applyOsc52Clipboard('c', Buffer.from('too large').toString('base64'));
assert.equal(context.terminalCopyLastOsc52Button.disabled, true);
context.copyLastOsc52ToHostClipboard().then(() => { throw new Error('stale copy succeeded'); }, () => console.log('OSC 52 rejection clears stale clipboard data'));

// A pending success timer must not re-enable the button after rejection.
(async () => {
  let click;
  let callback;
  context.terminalCopyLastOsc52Button.textContent = 'Copy Last OSC 52';
  context.terminalCopyLastOsc52Button.addEventListener = (_, fn) => { click = fn; };
  context.security.osc52MaxBytes = 65536;
  context.setTimeout = (fn) => { callback = fn; };
  const handler = source.slice(source.indexOf("terminalCopyLastOsc52Button?.addEventListener('click'"), source.indexOf('// Kills the active terminal command'));
  vm.runInContext(handler, context);
  context.applyOsc52Clipboard('c', Buffer.from('fresh').toString('base64'));
  click();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(typeof callback, 'function');
  context.security.osc52 = 'disabled';
  context.applyOsc52Clipboard('c', Buffer.from('rejected').toString('base64'));
  callback();
  assert.equal(context.terminalCopyLastOsc52Button.disabled, true);
  console.log('OSC 52 rejected content keeps copy button disabled');
})().catch((error) => { console.error(error); process.exitCode = 1; });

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
context.security.osc52 = 'disabled';
context.applyOsc52Clipboard('c', Buffer.from('rejected').toString('base64'));
assert.equal(context.terminalCopyLastOsc52Button.disabled, true);
context.security.osc52 = 'trusted';
context.applyOsc52Clipboard('c', Buffer.from('fresh').toString('base64'));
context.security.osc52MaxBytes = 2;
context.applyOsc52Clipboard('c', Buffer.from('too large').toString('base64'));
assert.equal(context.terminalCopyLastOsc52Button.disabled, true);
context.copyLastOsc52ToHostClipboard().then(() => { throw new Error('stale copy succeeded'); }, () => console.log('OSC 52 rejection clears stale clipboard data'));

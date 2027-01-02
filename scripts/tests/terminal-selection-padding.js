#!/usr/bin/env node
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../../src/renderer/renderer.js'), 'utf8');
const fn = source.match(/function updateTerminalSelectionPadding\(\) \{[\s\S]*?\n\}/);
assert.ok(fn, 'selection padding updater exists');
const values = {};
const context = {
  term: { dimensions: { css: { cell: { width: 8.3 } } } },
  terminalElement: { style: { setProperty: (key, value) => { values[key] = value; } } },
};
vm.runInNewContext(`${fn[0]}\nupdateTerminalSelectionPadding();`, context);
assert.equal(values['--terminal-selection-padding'], '9px');
context.term.dimensions.css.cell.width = 14.1;
vm.runInNewContext('updateTerminalSelectionPadding();', context);
assert.equal(values['--terminal-selection-padding'], '15px');
const captureFn = source.match(/function drawTerminalBufferTextFallback\(context, terminalRect\) \{[\s\S]*?\n\}/);
assert.ok(captureFn);
const calls = [];
const cell = { getWidth: () => 1, getChars: () => 'A' };
const draw = { save() {}, restore() {}, fillRect: (...args) => calls.push(['rect', ...args]), beginPath() {}, rect() {}, clip() {}, fillText: (...args) => calls.push(['text', ...args]) };
const capture = {
  term: { cols: 1, rows: 1, options: {}, buffer: { active: { getNullCell: () => cell, getLine: () => ({ getCell: () => cell }) } } },
  terminalElement: { querySelector: () => ({ getBoundingClientRect: () => ({ left: 18, top: 25, width: 80, height: 20 }) }) },
  appConfig: { terminal: { fontSize: 14, fontFamily: 'mono', theme: { background: '#000' } } },
  fallbackConfig: { terminal: { fontFamily: 'mono', theme: { background: '#000' } } },
  colorWithOpacity: (color) => color,
  fpasotermTerminalBufferColors: { bufferCellStyle: () => ({ background: '#000', foreground: '#fff' }), sameCellStyle: () => true },
};
vm.runInNewContext(`${captureFn[0]}\ndrawTerminalBufferTextFallback(draw, { left: 10, top: 20, width: 100, height: 30 });`, { ...capture, draw });
assert.deepEqual(calls.find((entry) => entry[0] === 'rect').slice(1), [8, 5, 80, 20]);
assert.equal(calls.find((entry) => entry[0] === 'text')[2], 8);
context.term.dimensions.css.cell.width = 0;
vm.runInNewContext('updateTerminalSelectionPadding();', context);
assert.equal(values['--terminal-selection-padding'], '15px');
console.log('terminal selection padding tests passed');

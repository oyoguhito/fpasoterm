'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('src/renderer/renderer.js', 'utf8');
const start = source.indexOf('function visibleTerminalText(');
const end = source.indexOf('// Copies a terminal link without opening it.', start);
assert.ok(start >= 0 && end > start);
const makeLine = (value, isWrapped = false) => ({
  isWrapped,
  translateToString: (trim) => trim ? value.trimEnd() : value,
});
const lines = [
  makeLine('off-screen secret'),
  makeLine('レビュー: /a/very/'),
  makeLine('long/path.png', true),
  makeLine('指摘: 確認が必要  '),
  makeLine(''),
];
let copied = '';
const context = {
  term: { rows: 4, buffer: { active: { viewportY: 1, baseY: 0, getLine: (row) => lines[row] } } },
  writeClipboardText: async (value) => { copied = value; return value.length; },
  showDiagnostic: () => {},
};
vm.createContext(context);
vm.runInContext(source.slice(start, end), context);

(async () => {
  // Use the actual bundled xterm buffer: a double-width character wrapping
  // from the final column leaves an empty cell, unlike a typed space.
  const { Terminal } = require('../../src/renderer/vendor/xterm/xterm.js');
  async function actualTerminalText(input, cols) {
    const terminal = new Terminal({ cols, rows: 4, allowProposedApi: true });
    try {
      await new Promise((resolve) => terminal.write(input, resolve));
      return context.visibleTerminalText(terminal);
    } finally {
      terminal.dispose();
    }
  }
  assert.equal(await actualTerminalText('abcd日本', 5), 'abcd日本');
  assert.equal(await actualTerminalText('abc日本', 5), 'abc日本');
  assert.equal(await actualTerminalText('abc 日本', 5), 'abc 日本');
  assert.equal(await actualTerminalText('abc  日本', 5), 'abc  日本');
  assert.equal(await actualTerminalText('abcde日本', 5), 'abcde日本');
  assert.equal(await actualTerminalText('abcde f', 5), 'abcde f');

  await context.copyVisibleTerminalText();
  assert.equal(copied, 'レビュー: /a/very/long/path.png\n指摘: 確認が必要');
  assert.ok(!copied.includes('off-screen secret'));
  context.term.buffer.active.viewportY = 4;
  await assert.rejects(context.copyVisibleTerminalText(), /No visible terminal text/);

  let screenClick;
  let screenTimer;
  let menuClosed = false;
  const screenButton = { disabled: false, textContent: '', addEventListener: (_, fn) => { screenClick = fn; } };
  const screenContext = {
    terminalCopyVisibleButton: screenButton,
    menuText: () => ({ copyVisible: '表示中のテキストをコピー' }),
    effectiveUiLocale: () => 'ja',
    copyVisibleTerminalText: async () => { copied = 'visible review'; },
    showDiagnostic: () => {},
    setWindowMenuOpen: (open) => { menuClosed = open === false; },
    terminalCopyVisibleFeedbackTimer: null,
    clearTimeout: () => {},
    setTimeout: (fn) => { screenTimer = fn; return 1; },
  };
  vm.createContext(screenContext);
  const screenStart = source.indexOf("terminalCopyVisibleButton?.addEventListener('click'");
  const screenEnd = source.indexOf("terminalPasteButton.addEventListener('click'", screenStart);
  assert.ok(screenStart >= 0 && screenEnd > screenStart);
  vm.runInContext(source.slice(screenStart, screenEnd), screenContext);
  screenClick();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(copied, 'visible review');
  assert.equal(menuClosed, true);
  assert.equal(screenButton.disabled, false);
  screenTimer();
  assert.equal(screenButton.textContent, '表示中のテキストをコピー');
  menuClosed = false;
  screenContext.copyVisibleTerminalText = async () => { throw new Error('clipboard unavailable'); };
  screenClick();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(menuClosed, false);
  assert.equal(screenButton.textContent, 'コピー失敗');
  assert.equal(screenButton.disabled, false);

  let click;
  let timer;
  let copyFailure = false;
  const fullPath = `/home/user/${'very-long-name-'.repeat(20)}日本語.png`;
  const button = { disabled: false, textContent: '', addEventListener: (_, fn) => { click = fn; } };
  const pathContext = {
    screenScreenshotCopyPathButton: button,
    screenScreenshotSelectElement: { value: fullPath },
    menuText: () => ({ copyScreenshotPath: 'パスをコピー' }),
    effectiveUiLocale: () => 'ja',
    writeClipboardText: async (value) => { if (copyFailure) throw new Error('clipboard unavailable'); copied = value; },
    showDiagnostic: () => {},
    screenshotCopyPathFeedbackTimer: null,
    screenshotCopyPathInProgress: false,
    clearTimeout: () => {},
    setTimeout: (fn) => { timer = fn; return 1; },
  };
  vm.createContext(pathContext);
  const updateStart = source.indexOf('function updateScreenshotCopyPathButton()');
  const updateEnd = source.indexOf('// Keeps PNG images', updateStart);
  assert.ok(updateStart >= 0 && updateEnd > updateStart);
  vm.runInContext(source.slice(updateStart, updateEnd), pathContext);
  const handlerStart = source.indexOf("screenScreenshotCopyPathButton?.addEventListener('click'");
  const handlerEnd = source.indexOf("screenScreenshotDeleteSelectedButton?.addEventListener('click'", handlerStart);
  assert.ok(handlerStart >= 0 && handlerEnd > handlerStart);
  vm.runInContext(source.slice(handlerStart, handlerEnd), pathContext);
  click();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(copied, fullPath);
  assert.equal(button.textContent, 'コピーしました');
  assert.equal(button.disabled, false);
  timer();
  assert.equal(button.textContent, 'パスをコピー');
  let resolveWrite;
  let calls = 0;
  pathContext.writeClipboardText = (value) => {
    calls += 1;
    copied = value;
    return new Promise((resolve) => { resolveWrite = resolve; });
  };
  click();
  assert.equal(button.disabled, true);
  pathContext.screenScreenshotSelectElement.value = '/new/path.png';
  pathContext.updateScreenshotCopyPathButton();
  assert.equal(button.disabled, true);
  click();
  assert.equal(calls, 1);
  resolveWrite();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(button.disabled, false);
  copyFailure = true;
  pathContext.writeClipboardText = async () => { throw new Error('clipboard unavailable'); };
  click();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(button.textContent, 'コピー失敗');
  console.log('visible terminal text and full screenshot path copy tests passed');
})().catch((error) => { console.error(error); process.exitCode = 1; });

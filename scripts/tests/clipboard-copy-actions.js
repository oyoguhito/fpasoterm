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
    clearTimeout: () => {},
    setTimeout: (fn) => { timer = fn; return 1; },
  };
  vm.createContext(pathContext);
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
  copyFailure = true;
  click();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(button.textContent, 'コピー失敗');
  console.log('visible terminal text and full screenshot path copy tests passed');
})().catch((error) => { console.error(error); process.exitCode = 1; });

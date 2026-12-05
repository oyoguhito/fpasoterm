const assert = require('node:assert/strict');
const colors = require('../../src/renderer/terminal-buffer-colors.js');

const theme = {
  foreground: '#dddddd',
  background: '#101216',
  black: '#111111',
  red: '#aa0000',
  green: '#00aa00',
  yellow: '#aaaa00',
  blue: '#0000aa',
  magenta: '#aa00aa',
  cyan: '#00aaaa',
  white: '#eeeeee',
  brightBlack: '#555555',
  brightRed: '#ff3333',
  brightGreen: '#33ff33',
  brightYellow: '#ffff33',
  brightBlue: '#3333ff',
  brightMagenta: '#ff33ff',
  brightCyan: '#33ffff',
  brightWhite: '#ffffff',
};

function cell(values = {}) {
  return {
    isFgRGB: () => Boolean(values.fgRgb),
    isFgPalette: () => Boolean(values.fgPalette),
    getFgColor: () => values.fg,
    isBgRGB: () => Boolean(values.bgRgb),
    isBgPalette: () => Boolean(values.bgPalette),
    getBgColor: () => values.bg,
    isBold: () => Boolean(values.bold),
    isInverse: () => Boolean(values.inverse),
    isInvisible: () => Boolean(values.invisible),
  };
}

assert.equal(colors.paletteCssColor(1, theme, {}), '#aa0000');
assert.equal(colors.paletteCssColor(9, theme, {}), '#ff3333');
assert.equal(colors.paletteCssColor(196, theme, {}), 'rgb(255 0 0)');
assert.equal(colors.paletteCssColor(27, theme, {}), 'rgb(0 95 255)');
assert.equal(colors.paletteCssColor(244, theme, {}), 'rgb(128 128 128)');
assert.equal(colors.rgbCssColor(0x1234ab), 'rgb(18 52 171)');
assert.equal(colors.rgbCssColor(-1), undefined);

assert.equal(colors.bufferCellColor(cell({ fgPalette: true, fg: 1 }), true, { theme }), '#aa0000');
assert.equal(colors.bufferCellColor(cell({ fgPalette: true, fg: 1, bold: true }), true, {
  theme,
  useBrightBoldColors: true,
}), '#ff3333');
assert.equal(colors.bufferCellColor(cell({ fgRgb: true, fg: 0x1234ab }), true, { theme }), 'rgb(18 52 171)');
assert.equal(colors.bufferCellColor(cell({ bgPalette: true, bg: 27 }), false, { theme }), 'rgb(0 95 255)');
assert.deepEqual(colors.bufferCellStyle(cell({ fgPalette: true, fg: 1, bgPalette: true, bg: 4, inverse: true }), {
  theme,
}), {
  foreground: '#0000aa',
  background: '#aa0000',
  bold: false,
  invisible: false,
});
assert.equal(colors.sameCellStyle(
  { foreground: '#a', background: '#b', bold: false, invisible: false },
  { foreground: '#a', background: '#b', bold: false, invisible: false },
), true);
assert.equal(colors.sameCellStyle(
  { foreground: '#a', background: '#b', bold: false, invisible: false },
  { foreground: '#c', background: '#b', bold: false, invisible: false },
), false);

console.log('terminal buffer color tests passed');

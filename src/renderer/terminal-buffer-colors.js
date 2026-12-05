// Color helpers for the terminal-canvas screenshot/video fallback. This UMD
// wrapper keeps the logic usable both in the WebView and Node-based tests.
(function attachTerminalBufferColors(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.fpasotermTerminalBufferColors = api;
}(globalThis, () => {
  const ANSI_THEME_NAMES = [
    'black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white',
    'brightBlack', 'brightRed', 'brightGreen', 'brightYellow',
    'brightBlue', 'brightMagenta', 'brightCyan', 'brightWhite',
  ];
  const COLOR_CUBE = [0, 95, 135, 175, 215, 255];

  // Converts an xterm 0-255 palette entry to CSS. The 16 configurable ANSI
  // colors come from the active terminal theme; 16-255 use xterm's standard
  // 6x6x6 color cube and gray ramp.
  function paletteCssColor(value, theme, fallbackTheme) {
    const index = Number(value);
    if (!Number.isInteger(index) || index < 0 || index > 255) {
      return undefined;
    }
    if (index < ANSI_THEME_NAMES.length) {
      const name = ANSI_THEME_NAMES[index];
      return theme?.[name] || fallbackTheme?.[name];
    }
    if (index < 232) {
      const color = index - 16;
      const red = COLOR_CUBE[Math.floor(color / 36)];
      const green = COLOR_CUBE[Math.floor(color / 6) % 6];
      const blue = COLOR_CUBE[color % 6];
      return `rgb(${red} ${green} ${blue})`;
    }
    const gray = 8 + (index - 232) * 10;
    return `rgb(${gray} ${gray} ${gray})`;
  }

  function rgbCssColor(value) {
    const color = Number(value);
    if (!Number.isInteger(color) || color < 0 || color > 0xffffff) {
      return undefined;
    }
    return `rgb(${(color >>> 16) & 0xff} ${(color >>> 8) & 0xff} ${color & 0xff})`;
  }

  // Reads colors from the public xterm IBufferCell API. A cell retains its
  // ANSI, palette, or truecolor attributes even if a platform WebView cannot
  // copy the renderer canvas. Old xterm versions may omit an accessor, so
  // return the configured default rather than failing capture.
  function bufferCellColor(cell, foreground, options = {}) {
    const theme = options.theme || {};
    const fallbackTheme = options.fallbackTheme || {};
    const defaultColor = foreground
      ? (theme.foreground || fallbackTheme.foreground || '#ffffff')
      : (theme.background || fallbackTheme.background || '#000000');
    if (!cell) {
      return defaultColor;
    }
    const isRgb = foreground ? cell.isFgRGB?.() : cell.isBgRGB?.();
    const isPalette = foreground ? cell.isFgPalette?.() : cell.isBgPalette?.();
    const colorValue = foreground ? cell.getFgColor?.() : cell.getBgColor?.();
    if (isRgb) {
      return rgbCssColor(colorValue) || defaultColor;
    }
    if (isPalette) {
      let paletteIndex = Number(colorValue);
      if (foreground && options.useBrightBoldColors && cell.isBold?.()
          && paletteIndex >= 0 && paletteIndex < 8) {
        paletteIndex += 8;
      }
      return paletteCssColor(paletteIndex, theme, fallbackTheme) || defaultColor;
    }
    return defaultColor;
  }

  function bufferCellStyle(cell, options = {}) {
    let foreground = bufferCellColor(cell, true, options);
    let background = bufferCellColor(cell, false, options);
    if (cell?.isInverse?.()) {
      [foreground, background] = [background, foreground];
    }
    return {
      foreground,
      background,
      bold: Boolean(cell?.isBold?.()),
      invisible: Boolean(cell?.isInvisible?.()),
    };
  }

  function sameCellStyle(left, right) {
    return left.foreground === right.foreground
      && left.background === right.background
      && left.bold === right.bold
      && left.invisible === right.invisible;
  }

  return {
    paletteCssColor,
    rgbCssColor,
    bufferCellColor,
    bufferCellStyle,
    sameCellStyle,
  };
}));

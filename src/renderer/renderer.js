const terminalElement = document.getElementById('terminal');
const imePreeditElement = document.getElementById('ime-preedit');
const diagnosticsPanel = document.getElementById('diagnostics-panel');
const diagnosticsTitleElement = document.getElementById('diagnostics-title');
const diagnosticsElement = document.getElementById('diagnostics');
const screenMediaPreviewElement = document.getElementById('screen-media-preview');
const screenScreenshotPreviewElement = document.getElementById('screen-screenshot-preview');
const screenVideoPreviewElement = document.getElementById('screen-video-preview');
const fontGlyphPreviewElement = document.getElementById('font-glyph-preview');
const terminalCapabilityPreviewElement = document.getElementById('terminal-capability-preview');
const diagnosticsPathElement = document.getElementById('diagnostics-path');
const closeDiagnosticsButton = document.getElementById('close-diagnostics');
const terminalLogSelectElement = document.getElementById('terminal-log-select');
const screenScreenshotSelectElement = document.getElementById('screen-screenshot-select');
const screenVideoSelectElement = document.getElementById('screen-video-select');
const terminalLogSearchElement = document.getElementById('terminal-log-search');
const terminalLogSearchNextButton = document.getElementById('terminal-log-search-next');
const terminalLogSearchStatusElement = document.getElementById('terminal-log-search-status');
const diagnosticsFilterElement = document.getElementById('diagnostics-filter');
const diagnosticsFilterApplyButton = document.getElementById('diagnostics-filter-apply');
const diagnosticsFilterStatusElement = document.getElementById('diagnostics-filter-status');
const diagnosticsPauseButton = document.getElementById('diagnostics-pause');
const diagnosticsClearButton = document.getElementById('diagnostics-clear');
const diagnosticsCopyButton = document.getElementById('diagnostics-copy');
const pluginCatalogSearchElement = document.getElementById('plugin-catalog-search');
const pluginCatalogUpdatesOnlyButton = document.getElementById('plugin-catalog-updates-only');
const pluginCatalogSearchStatusElement = document.getElementById('plugin-catalog-search-status');
const terminalLogShowSelectedButton = document.getElementById('terminal-log-show-selected');
const screenScreenshotOpenSelectedButton = document.getElementById('screen-screenshot-open-selected');
const screenScreenshotCopyPathButton = document.getElementById('screen-screenshot-copy-path');
const screenScreenshotDeleteSelectedButton = document.getElementById('screen-screenshot-delete-selected');
const screenScreenshotDeleteAllButton = document.getElementById('screen-screenshot-delete-all');
const screenVideoOpenSelectedButton = document.getElementById('screen-video-open-selected');
const screenVideoOpenExternalButton = document.getElementById('screen-video-open-external');
const screenVideoDeleteSelectedButton = document.getElementById('screen-video-delete-selected');
const screenVideoDeleteAllButton = document.getElementById('screen-video-delete-all');
const screenMediaPreviewZoomOutButton = document.getElementById('screen-media-preview-zoom-out');
const screenMediaPreviewZoomResetButton = document.getElementById('screen-media-preview-zoom-reset');
const screenMediaPreviewZoomInButton = document.getElementById('screen-media-preview-zoom-in');
const screenMediaPreviewFitButton = document.getElementById('screen-media-preview-fit');
const screenMediaPreviewCloseButton = document.getElementById('screen-media-preview-close');
const terminalLogDeleteSelectedButton = document.getElementById('terminal-log-delete-selected');
const terminalLogDeleteAllButton = document.getElementById('terminal-log-delete-all');
const checkForUpdatesButton = document.getElementById('check-for-updates');
const updatesDownloadLink = document.getElementById('updates-download-link');
const terminalEncodingSelectElement = document.getElementById('terminal-encoding-select');
const terminalEncodingApplyButton = document.getElementById('terminal-encoding-apply');
const terminalLogConfirmElement = document.getElementById('terminal-log-confirm');
const terminalLogConfirmMessageElement = document.getElementById('terminal-log-confirm-message');
const terminalLogConfirmOkButton = document.getElementById('terminal-log-confirm-ok');
const terminalLogConfirmCancelButton = document.getElementById('terminal-log-confirm-cancel');
const closeWindowButton = document.getElementById('close-window');
const minimizeWindowButton = document.getElementById('minimize-window');
const maximizeWindowButton = document.getElementById('maximize-window');
const newWindowButton = document.getElementById('new-window');
const newWindowCwdButton = document.getElementById('new-window-cwd');
const arrangeWindowButton = document.getElementById('arrange-window');
const closeAllWindowsButton = document.getElementById('close-all-windows');
const keyboardShortcutsHelpButton = document.getElementById('keyboard-shortcuts-help');
const closeAllConfirmElement = document.getElementById('close-all-confirm');
const closeAllConfirmMessageElement = document.getElementById('close-all-confirm-message');
const closeAllConfirmOkButton = document.getElementById('close-all-confirm-ok');
const closeAllConfirmCancelButton = document.getElementById('close-all-confirm-cancel');
const closeAllConfirmUnmountButton = document.getElementById('close-all-confirm-unmount');
const windowMenu = document.getElementById('window-menu');
const windowMenuToggleButton = document.getElementById('window-menu-toggle');
const windowMenuItems = document.getElementById('window-menu-items');
const terminalGraphicsZoomElement = document.getElementById('terminal-graphics-zoom');
const terminalGraphicsZoomOutButton = document.getElementById('terminal-graphics-zoom-out');
const terminalGraphicsZoomToggleButton = document.getElementById('terminal-graphics-zoom-toggle');
const terminalGraphicsZoomInButton = document.getElementById('terminal-graphics-zoom-in');
const terminalGraphicsZoomPresets = document.getElementById('terminal-graphics-zoom-presets');
const terminalGraphicsZoom50Button = document.getElementById('terminal-graphics-zoom-50');
const terminalGraphicsZoom100Button = document.getElementById('terminal-graphics-zoom-100');
const pluginPanelsElement = document.getElementById('plugin-panels');
const pluginPanelsToggleButton = document.getElementById('plugin-panels-toggle');
const pluginPanelsItems = document.getElementById('plugin-panels-items');
const keybindingPrefixElement = document.getElementById('keybinding-prefix');
const terminalLogStatusElement = document.getElementById('terminal-log-status');
const screenVideoStatusElement = document.getElementById('screen-video-status');
const sshfsMountStatusElement = document.getElementById('sshfs-mount-status');
const imeStatusElement = document.getElementById('ime-status');
const logMenuToggleButton = document.getElementById('log-menu-toggle');
const logMenuItems = document.getElementById('log-menu-items');
const terminalLogToggleButton = document.getElementById('terminal-log-toggle');
const terminalLogShowButton = document.getElementById('terminal-log-show');
const screenScreenshotButton = document.getElementById('screen-screenshot');
const screenScreenshotShowButton = document.getElementById('screen-screenshot-show');
const screenVideoToggleButton = document.getElementById('screen-video-toggle');
const screenVideoShowButton = document.getElementById('screen-video-show');
const diagnosticsMenuToggleButton = document.getElementById('diagnostics-menu-toggle');
const diagnosticsMenuItems = document.getElementById('diagnostics-menu-items');
const languageMenuToggleButton = document.getElementById('language-menu-toggle');
const languageMenuItems = document.getElementById('language-menu-items');
const uiLocaleAutoButton = document.getElementById('ui-locale-auto');
const uiLocaleEnButton = document.getElementById('ui-locale-en');
const uiLocaleJaButton = document.getElementById('ui-locale-ja');
const diagnosticsLogButton = document.getElementById('diagnostics-log');
const fontGlyphTestButton = document.getElementById('font-glyph-test');
const terminalCapabilityTestButton = document.getElementById('terminal-capability-test');
const windowActionsMenuToggleButton = document.getElementById('window-actions-menu-toggle');
const windowActionsMenuItems = document.getElementById('window-actions-menu-items');
const pluginMenuSection = document.getElementById('plugin-menu-section');
const pluginMenuToggleButton = document.getElementById('plugin-menu-toggle');
const pluginCatalogButton = document.getElementById('plugin-catalog');
const pluginLoadedVersionsButton = document.getElementById('plugin-loaded-versions');
const terminalKillButton = document.getElementById('terminal-kill');
const terminalResetButton = document.getElementById('terminal-reset');
const terminalCopyButton = document.getElementById('terminal-copy');
const terminalCopyVisibleButton = document.getElementById('terminal-copy-visible');
const terminalPasteButton = document.getElementById('terminal-paste');
const terminalPasteLocalButton = document.getElementById('terminal-paste-local');
const terminalCopyLastOsc52Button = document.getElementById('terminal-copy-last-osc52');
const pluginCommandItems = document.getElementById('plugin-command-items');
const terminalBroadcastButton = document.getElementById('terminal-broadcast');
const terminalBroadcastDialog = document.getElementById('terminal-broadcast-dialog');
const terminalBroadcastTitle = document.getElementById('terminal-broadcast-title');
const terminalBroadcastText = document.getElementById('terminal-broadcast-text');
const terminalBroadcastControl = document.getElementById('terminal-broadcast-control');
const terminalBroadcastControlInsertButton = document.getElementById('terminal-broadcast-control-insert');
const terminalBroadcastControlStatus = document.getElementById('terminal-broadcast-control-status');
const terminalBroadcastFocusStatus = document.getElementById('terminal-broadcast-focus-status');
const terminalBroadcastTargetList = document.getElementById('terminal-broadcast-target-list');
const terminalBroadcastSelectAllButton = document.getElementById('terminal-broadcast-select-all');
const terminalBroadcastSelectNoneButton = document.getElementById('terminal-broadcast-select-none');
const terminalBroadcastSync = document.getElementById('terminal-broadcast-sync');
const terminalBroadcastSyncLabel = document.getElementById('terminal-broadcast-sync-label');
const terminalBroadcastSendButton = document.getElementById('terminal-broadcast-send');
const terminalBroadcastCancelButton = document.getElementById('terminal-broadcast-cancel');
const terminalBroadcastConfirmElement = document.getElementById('terminal-broadcast-confirm');
const terminalBroadcastConfirmMessageElement = document.getElementById('terminal-broadcast-confirm-message');
const terminalBroadcastConfirmOkButton = document.getElementById('terminal-broadcast-confirm-ok');
const terminalBroadcastConfirmCancelButton = document.getElementById('terminal-broadcast-confirm-cancel');
const terminalUrlDialog = document.getElementById('terminal-url-dialog');
const terminalUrlMessageElement = document.getElementById('terminal-url-message');
const terminalUrlCopyButton = document.getElementById('terminal-url-copy');
const terminalUrlOpenButton = document.getElementById('terminal-url-open');
const terminalUrlCancelButton = document.getElementById('terminal-url-cancel');
const windowTitleElement = document.getElementById('window-title');
const terminalActivityStatusElement = document.getElementById('terminal-activity-status');
const terminalMirrorElement = document.getElementById('terminal-mirror');
const terminalMirrorTextElement = document.getElementById('terminal-mirror-text');
const closeTerminalMirrorButton = document.getElementById('close-terminal-mirror');
const pluginCommandStatusElement = document.getElementById('plugin-command-status');
const pluginCommandStatusTextElement = document.getElementById('plugin-command-status-text');
const pluginCommandStatusCopyButton = document.getElementById('plugin-command-status-copy');
const closePluginCommandStatusButton = document.getElementById('close-plugin-command-status');
const pluginCommandRuntime = window.fpasotermPluginCommandRuntime;
let debugKeys = new URLSearchParams(window.location.search).has('debugKeys');
let pluginActivity = false;
const diagnosticLines = [];
const MAX_DIAGNOSTIC_LINES = 1000;
let diagnosticsFilterQuery = '';
let diagnosticRenderPending = false;
let diagnosticRenderScrollToEnd = false;
let diagnosticsPaused = false;
let diagnosticsPausedNewLines = 0;
let diagnosticsPausedSnapshot = null;
let diagnosticHistoryStartedAt = null;
let terminalMirrorText = '';
let terminalMirrorDismissed = false;
let pluginCommandStatusLines = [];
let lastOsc52ClipboardText = '';
// A keyboard-only terminal copy starts here. The visible one-cell xterm
// selection is intentional feedback that a mark has been set.
let terminalKeyboardCopyMark = null;
// An element-overlay plugin can claim the keyboard while its reviewed local UI
// is active. Register this before terminal/menu handlers so a WebView that
// routes keys directly to a canvas still has one deterministic host path.
let activePluginElementKeyCapture = null;
// Element overlays remain mounted while minimized so long-running RDP/VNC
// sessions keep their sockets, credentials, and remote desktop state.  The
// titlebar's Panels picker is the durable way to restore or switch them.
const pluginElementPanels = new Map();
let nextPluginElementPanelId = 1;

function setPluginPanelsOpen(open) {
  if (!pluginPanelsToggleButton || !pluginPanelsItems) return;
  const show = Boolean(open) && pluginElementPanels.size > 0;
  pluginPanelsItems.hidden = !show;
  pluginPanelsToggleButton.setAttribute('aria-expanded', show ? 'true' : 'false');
}

function refreshPluginPanels() {
  if (!pluginPanelsElement || !pluginPanelsToggleButton || !pluginPanelsItems) return;
  const panels = [...pluginElementPanels.values()];
  const hasPanels = panels.length > 0;
  // Keep a fixed titlebar slot even when no element plugin is active.  Hiding
  // this holder with display:none used to shift all adjacent window controls.
  pluginPanelsElement.dataset.empty = String(!hasPanels);
  pluginPanelsElement.setAttribute('aria-hidden', String(!hasPanels));
  pluginPanelsToggleButton.disabled = !hasPanels;
  pluginPanelsToggleButton.tabIndex = hasPanels ? 0 : -1;
  pluginPanelsToggleButton.textContent = `Panels (${panels.length})`;
  pluginPanelsToggleButton.setAttribute('aria-label', `Show ${panels.length} plugin panel${panels.length === 1 ? '' : 's'}`);
  if (panels.length === 0) {
    setPluginPanelsOpen(false);
    pluginPanelsItems.replaceChildren();
    return;
  }
  const entries = panels.map((panel) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.role = 'menuitem';
    button.textContent = panel.minimized ? `${panel.title} (minimized)` : panel.title;
    button.setAttribute('aria-label', panel.minimized ? `Restore ${panel.title}` : `Show ${panel.title}`);
    button.addEventListener('click', () => {
      for (const other of pluginElementPanels.values()) {
        if (other !== panel) other.minimize();
      }
      panel.restore();
      setPluginPanelsOpen(false);
    });
    return button;
  });
  pluginPanelsItems.replaceChildren(...entries);
}

function registerPluginElementPanel(panel) {
  // A newly opened remote surface becomes the foreground panel. Retain older
  // surfaces rather than stacking two full-window overlays on top of each
  // other; the Panels picker restores either one without reconnecting.
  for (const other of pluginElementPanels.values()) {
    other.minimize();
  }
  pluginElementPanels.set(panel.id, panel);
  refreshPluginPanels();
}

function unregisterPluginElementPanel(id) {
  pluginElementPanels.delete(id);
  refreshPluginPanels();
}

function dispatchPluginElementKeyCapture(event) {
  const capture = activePluginElementKeyCapture;
  if (!capture) return;
  // A keydown consumed by a plugin must keep its physical keyup out of the
  // underlying canvas as well. Sending only that keyup to noVNC corrupts its
  // pressed-key bookkeeping and can leave a remote macOS modifier stuck.
  if (event.type === 'keyup' && capture.capturedCodes.delete(event.code)) {
    event.preventDefault();
    event.stopImmediatePropagation();
    return;
  }
  try {
    if (capture.handler(event) === true) {
      if (event.type === 'keydown') capture.capturedCodes.add(event.code);
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  } catch (error) {
    showDiagnostic(`plugin element key capture failed: ${error}`);
  }
}
// A remote-desktop plugin must own both halves of a captured key. Otherwise a
// synthesized remote shortcut on keydown can be paired with a stray keyup in
// noVNC, leaving Control/Command state stuck on the remote desktop.
document.addEventListener('keydown', dispatchPluginElementKeyCapture, true);
document.addEventListener('keydown', (event) => {
  if (event.ctrlKey && !event.altKey && !event.metaKey && event.code === 'KeyQ'
      && !terminalGraphicsZoomElement.hidden) {
    // Do not consume Ctrl+Q: a live terminal-browser must receive it. If the
    // child has already exited but Herdr omitted its final graphics cleanup,
    // clear only fpasoterm's stale local placement and controls. Herdr's own
    // terminal modes are restored by the helper's post-exit VT cleanup.
    // Herdr may still have fragments of an already-produced Kitty frame in
    // its PTY queue. Those fragments can arrive after this reset and must not
    // make the controls reappear while terminal-browser is shutting down.
    // The next alternate-screen entry clears this suppression for a new app.
    terminalGraphicsControlsSuppressed = true;
    resetTerminalImageAddons();
    setTerminalGraphicsZoomVisible(false);
  }
}, true);
document.addEventListener('keyup', dispatchPluginElementKeyCapture, true);
let closeAllConfirmResolver = null;
let terminalBroadcastConfirmResolver = null;
const fallbackConfig = {
  window: {
    backgroundColor: 'rgba(0, 0, 0, 0)',
    title: 'fpasoterm',
    titlebarColor: '#1565c0',
    titleLocked: true,
  },
  ui: {
    locale: 'auto',
  },
  terminal: {
    allowTransparency: true,
    cursorBlink: true,
    cursorStyle: 'block',
    fontFamily: '"DejaVu Sans Mono", "Noto Sans Mono", "Noto Sans Mono CJK JP", "Noto Sans Mono CJK KR", "Noto Sans Mono CJK SC", "NanumGothicCoding", "BIZ UDGothic", "Symbols Nerd Font Mono", "Symbols Nerd Font", "JetBrainsMono Nerd Font", "Noto Sans CJK JP", "Noto Sans CJK KR", "Noto Sans CJK SC", "Noto Sans CJK TC", "Hiragino Kaku Gothic ProN", "Apple SD Gothic Neo", "Malgun Gothic", Meiryo, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    fontSize: 14,
    lineHeight: 1,
    minimumContrastRatio: 1,
    rescaleOverlappingGlyphs: false,
    backgroundOpacity: 0.65,
    scrollback: 10000,
    termName: 'xterm-256color',
    encoding: 'utf-8',
    theme: {
      background: 'rgba(16, 19, 23, 0.65)',
      foreground: '#e8edf2',
      cursor: '#f5d76e',
      selectionBackground: '#35506b',
      black: '#11151a',
      red: '#ff6b6b',
      green: '#8bd17c',
      yellow: '#f5d76e',
      blue: '#7bb7ff',
      magenta: '#d7a8ff',
      cyan: '#63d4d5',
      white: '#e8edf2',
      brightBlack: '#5d6978',
      brightRed: '#ff8f8f',
      brightGreen: '#ade89f',
      brightYellow: '#ffe08a',
      brightBlue: '#a4ceff',
      brightMagenta: '#e3c3ff',
      brightCyan: '#9de9ea',
      brightWhite: '#ffffff',
    },
  },
  keybindings: {
    prefix: 'Mod+Shift',
    copy: 'c',
    paste: 'v',
    menu: 'm',
    help: 'h',
    newWindow: 'n',
    openCwd: 'o',
    broadcast: 'b',
    kill: 'k',
    terminalReset: 'Ctrl+Shift+Digit0',
    tile: 't',
    closeAll: 'x',
  },
  plugins: {
    enabled: [],
  },
  sync: {
    enabled: false,
    provider: 'folder',
    path: '',
    channel: 'default',
    diagnostics: true,
    maxBytes: 1048576,
  },
  logging: {
    enabled: true,
    directory: '',
    autoStart: false,
    maxBytes: 10485760,
    videoMaxBytes: 2147483648,
  },
  security: {
    osc52: 'trusted',
    osc52MaxBytes: 65536,
    osc7: true,
    osc133: true,
    osc7501: true,
    osc8Open: false,
    oscNotifications: false,
    oscNotificationMinIntervalMs: 5000,
  },
};
let appConfig = fallbackConfig;
let activeConfigPath = '';
let pluginUrls = [];
const loadedPluginVersions = [];
let pendingPluginCommand = null;
let pluginVersion = 'unknown';
let pluginsReady = false;
let pluginReadyTimer = null;
let pluginReadyGeneration = 0;
const pluginReadyCallbacks = [];
const pluginCommands = new Map();
// WebKitGTK does not consistently retain navigator.userActivation through a
// nested menu callback. Keep this capability scoped to the registered command
// handler itself; a plugin startup script or timer still has no such access.
let pluginCommandInvocationDepth = 0;
let pluginCatalogEntries = [];
let pluginCatalogUpdatesOnly = false;
let term;
let fitAddon;
let imageAddon;
let sixelImageAddon;
let terminalWebLinksAddon = null;
let terminalPathLinkDisposable = null;
let terminalLinksSuspended = false;
let terminalBroadcastTargets = [];
let imePreeditClearTimer = null;
let imeTraceUntil = 0;
let imeInputGuard = null;
let imeCommitRouter = null;
let imeCommitTextareaClearTimer = null;
// Native xterm delivery is retained on Windows WebView2. Linux/ChromeOS uses
// the explicit final-commit router below because WebKitGTK can retain stale
// helper-textarea contents across composition cycles.
const EMPTY_IME_COMPOSITION_END_GRACE_MS = 90;
const EMPTY_IME_COMPOSITION_END_LATE_EVENT_MS = 350;
let pendingEmptyImeCompositionEnd = null;
const deferredImeCompositionEndEvents = new WeakSet();
let terminalModeSequenceTail = '';
let windowStateSaveTimer = null;
let terminalResizeTimer = null;
let terminalDeferredResizeTimer = null;
let terminalActivityStatusTimer = null;
let terminalActivityStatus = { active: false, kind: 'idle' };
let processTerminalActivityStatus = { active: false, kind: 'idle' };
let terminalActivityStatusAvailable = true;
let xtermOverlayObserver = null;
let pendingOscData = '';
let pendingOsc52 = null;
let pendingTerminalUrl = '';
let lastOscNotificationAt = 0;
// Program Status records are terminal-local, untrusted metadata. They never
// control commands or input, and are retained only for this renderer session.
const terminalProgramStatusRecords = new Map();
const OSC7501_MAX_REPORT_BYTES = 4096;
const OSC7501_MAX_RECORDS = 64;
// OSC 7/133 are metadata only. They never run shell commands or access paths.
const oscSessionMetadata = {
  cwd: '',
  cwdHost: '',
  commandState: 'unknown',
  lastExitCode: '',
  lastMarker: '',
  lastNotification: '',
};
let diagnosticsPanelMode = 'diagnostics';
let screenMediaPreviewZoom = 1;
let screenMediaPreviewFit = true;
let screenMediaPreviewRequest = 0;
// A user may close Diagnostics while background debug events continue. Keep the
// panel closed until they explicitly open a diagnostics view again.
let diagnosticsPanelDismissed = false;
let syncDiagnosticsEnabled = false;
let syncDiagnosticsTimer = null;
let terminalGraphicsHideTimer = null;
let terminalGraphicsControlsSuppressed = false;
let terminalLogSearchState = {
  query: '',
  text: '',
  matches: [],
  cursor: -1,
};
let terminalLogConfirmResolver = null;
let terminalLogConfirmReturnFocus = null;
// A screenshot is a one-shot PNG save rather than a recording. Keep the menu
// action disabled while its canvas serialization and native write complete so
// one click produces exactly one file and cannot queue unbounded PNG payloads.
let screenScreenshotSaving = false;
let screenScreenshotFeedback = '';
let screenScreenshotFeedbackTimer = null;
let screenshotCopyPathFeedbackTimer = null;
let screenshotCopyPathInProgress = false;
let terminalCopyVisibleFeedbackTimer = null;
// Screen video capture is intentionally separate from terminal text logging.
// MediaRecorder payloads are serialized by recordingWriteChain so native file
// writes remain ordered even when Blob conversion is asynchronous.
let screenVideoRecorder = null;
let screenVideoWriteChain = Promise.resolve();
let screenVideoStopping = false;
let screenVideoWriteError = null;
let screenVideoGifFrameQueued = false;
// Counts every non-empty MediaRecorder event.  A few WebKitGTK builds deliver
// the terminal stop event just before their final dataavailable task; the
// counter lets finalization wait for that last queued chunk.
let screenVideoChunkSequence = 0;
// `MediaRecorder.stop()` is asynchronous. In particular, WebKitGTK can emit
// its final dataavailable task after onstop, so closing the native file as
// soon as onstop runs loses a complete in-WebView canvas recording.
let screenVideoAwaitingFinalData = false;
// The terminal-canvas stream supplies a final redraw before a user-requested
// stop so output that appeared immediately before Video Stop is encoded too.
let screenVideoFlushFrame = null;
let screenVideoStarting = false;
let screenVideoFeedback = '';
let screenVideoFeedbackTimer = null;
// Shown while recording so a user can verify that an open RDP overlay rather
// than the terminal or an OS-selected display was selected.
let screenVideoCaptureSource = '';
let screenVideoRuntimePlatformPromise = null;
let screenVideoRuntimePlatformInfo = null;
// Canvas recording intentionally does not ask the OS to include its pointer.
// Keep the latest in-app pointer position so terminal and remote-plugin
// captures can show the action that led to a visual change. This is reset at
// the recording boundary and is only ever composited into fpasoterm-owned
// canvas surfaces.
const screenVideoPointer = {
  clientX: 0,
  clientY: 0,
  visible: false,
  pressed: false,
};

function resetScreenVideoPointer() {
  screenVideoPointer.visible = false;
  screenVideoPointer.pressed = false;
}

function trackScreenVideoPointer(event) {
  if (!screenVideoRecorder || screenVideoRecorder.state === 'inactive') {
    return;
  }
  const clientX = Number(event?.clientX);
  const clientY = Number(event?.clientY);
  if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) {
    return;
  }
  screenVideoPointer.clientX = clientX;
  screenVideoPointer.clientY = clientY;
  screenVideoPointer.visible = true;
  if (event.type === 'pointerup' || event.type === 'pointercancel') {
    screenVideoPointer.pressed = false;
  } else if (Number.isFinite(Number(event.buttons))) {
    screenVideoPointer.pressed = (Number(event.buttons) & 1) !== 0;
  }
}

function installScreenVideoPointerTracking() {
  // Capture phase observes events from a remote canvas even when its plugin
  // consumes them to forward input to RDP/noVNC.
  for (const eventName of ['pointermove', 'pointerdown', 'pointerup', 'pointercancel']) {
    window.addEventListener(eventName, trackScreenVideoPointer, true);
  }
  window.addEventListener('pointerout', (event) => {
    if (!event.relatedTarget) {
      resetScreenVideoPointer();
    }
  }, true);
  window.addEventListener('blur', resetScreenVideoPointer);
}

function setTerminalGraphicsZoomVisible(visible) {
  if (terminalGraphicsHideTimer !== null) {
    clearTimeout(terminalGraphicsHideTimer);
    terminalGraphicsHideTimer = null;
  }
  terminalGraphicsZoomElement.hidden = !visible;
  if (visible) suspendTerminalLinkHandlers();
  else resumeTerminalLinkHandlers();
  if (!visible) {
    terminalGraphicsZoomPresets.hidden = true;
    terminalGraphicsZoomToggleButton.setAttribute('aria-expanded', 'false');
  }
}

function handleTerminalGraphicsActiveChange(active) {
  if (active) {
    if (!terminalGraphicsControlsSuppressed) setTerminalGraphicsZoomVisible(true);
    return;
  }
  if (terminalGraphicsHideTimer !== null) clearTimeout(terminalGraphicsHideTimer);
  // Frame producers may delete the previous placement immediately before
  // transmitting its replacement. Avoid flashing the controls for that
  // transient empty state; explicit terminal reset/exit still calls the
  // immediate visibility setter above.
  terminalGraphicsHideTimer = setTimeout(() => {
    terminalGraphicsHideTimer = null;
    setTerminalGraphicsZoomVisible(false);
  }, 250);
}

// Kitty placements live in a DOM overlay and SIXEL images live in xterm's
// image storage. They have different renderers, but both must be cleared when
// an application exits, is killed, or leaves an alternate screen.
function resetTerminalImageAddons() {
  imageAddon?.reset?.();
  sixelImageAddon?.reset?.();
}

function sendTerminalGraphicsZoom(shortcut) {
  const sequence = window.fpasotermPluginTerminalInput.pluginTerminalShortcutSequence(shortcut);
  sendTerminalInput(sequence, `terminal graphics zoom ${shortcut}`);
  focusTerminalInput();
}

// Resolves a configurable shortcut. A single key inherits keybindings.prefix;
// full values such as Ctrl+Alt+KeyN override the prefix for that action.
function keybindingSpec(name) {
  const defaults = fallbackConfig.keybindings;
  const settings = appConfig.keybindings || {};
  const configured = String(settings[name] ?? defaults[name] ?? '').trim() || defaults[name];
  const prefix = configuredKeybindingPrefix();
  if (configured.includes('+')) {
    return isValidFullKeybinding(configured) ? configured : `${prefix}+${defaults[name]}`;
  }
  return `${prefix}+${configured}`;
}

// Only modifier names may be used in the shared prefix. Key names such as
// Escape belong to an action binding, for example "Ctrl+Alt+Escape".
function isKeybindingModifier(token) {
  return ['ctrl', 'control', 'alt', 'option', 'shift', 'meta', 'cmd', 'command', 'mod']
    .includes(token.toLowerCase());
}

function keybindingTokens(value) {
  return String(value).split('+').map((token) => token.trim()).filter(Boolean);
}

function isValidKeybindingPrefix(value) {
  const tokens = keybindingTokens(value);
  return tokens.length > 0 && tokens.every(isKeybindingModifier);
}

function isValidFullKeybinding(value) {
  const tokens = keybindingTokens(value);
  return tokens.length > 1
    && tokens.slice(0, -1).every(isKeybindingModifier)
    && !isKeybindingModifier(tokens[tokens.length - 1]);
}

function configuredKeybindingPrefix() {
  const configured = String(appConfig.keybindings?.prefix ?? '').trim();
  return isValidKeybindingPrefix(configured) ? configured : fallbackConfig.keybindings.prefix;
}

// Matches the configured shortcut by key value or a physical KeyN-style code.
function matchesKeybinding(event, name) {
  const tokens = keybindingSpec(name).split('+').map((token) => token.trim()).filter(Boolean);
  const key = tokens.pop();
  if (!key) {
    return false;
  }
  const modifiers = new Set(tokens.map((token) => token.toLowerCase()));
  const isMac = navigator.platform.toLowerCase().includes('mac');
  const wantsCtrl = modifiers.has('ctrl') || modifiers.has('control') || (modifiers.has('mod') && !isMac);
  const wantsMeta = modifiers.has('meta') || modifiers.has('cmd') || modifiers.has('command') || (modifiers.has('mod') && isMac);
  const wantsAlt = modifiers.has('alt') || modifiers.has('option');
  const wantsShift = modifiers.has('shift');
  if (event.ctrlKey !== wantsCtrl || event.metaKey !== wantsMeta || event.altKey !== wantsAlt || event.shiftKey !== wantsShift) {
    return false;
  }
  // Use event.code for layout-independent keys, including Space whose event.key
  // is a literal whitespace character and cannot be represented cleanly in TOML.
  const matches = /^(Key|Digit|Numpad|F\d|Arrow|Space$)/i.test(key)
    ? event.code.toLowerCase() === key.toLowerCase()
    : event.key.toLowerCase() === key.toLowerCase();
  if (matches && debugKeys && event.type === 'keydown') {
    showDebugDiagnostic(`shortcut matched action=${name} spec=${keybindingSpec(name)}`);
  }
  return matches;
}

// Produces the visible shortcut form used by menus and the Help panel.
function keybindingLabel(name) {
  return keybindingSpec(name)
    .replace(/\bMod\b/g, navigator.platform.toLowerCase().includes('mac') ? 'Cmd' : 'Ctrl')
    .replace(/\bDigit([0-9])\b/g, '$1')
    // A letter key is case-insensitive in fpasoterm's shortcut matcher. Show
    // it consistently in lowercase, including older full bindings such as
    // Ctrl+Shift+M retained in an existing config.toml.
    .replace(/([+^])([A-Z])$/, (_, separator, letter) => `${separator}${letter.toLowerCase()}`);
}

// Returns the compact action-key label used in the constrained titlebar menu.
function keybindingActionLabel(name) {
  const key = keybindingSpec(name).split('+').map((token) => token.trim()).filter(Boolean).pop() || '';
  const physicalLetter = /^Key([A-Z])$/i.exec(key);
  const physicalDigit = /^Digit([0-9])$/i.exec(key);
  return physicalLetter?.[1].toLowerCase() || physicalDigit?.[1] || key.toLowerCase();
}

// Resolves the common prefix separately so each menu item can stay compact.
function keybindingPrefixLabel() {
  const prefix = configuredKeybindingPrefix();
  return prefix.replace(/\bMod\b/g, navigator.platform.toLowerCase().includes('mac') ? 'Cmd' : 'Ctrl');
}

function normalizeUiLocale(value) {
  const locale = String(value || 'auto').trim().toLowerCase().replace('_', '-');
  if (!locale || locale === 'auto') return 'auto';
  if (locale === 'ja' || locale.startsWith('ja-')) return 'ja';
  if (locale === 'en' || locale.startsWith('en-')) return 'en';
  return 'auto';
}

function configuredUiLocale() {
  return normalizeUiLocale(appConfig?.ui?.locale);
}

function effectiveUiLocale() {
  const configured = configuredUiLocale();
  if (configured !== 'auto') return configured;
  const systemLocales = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language || 'en'];
  return systemLocales.some((locale) => String(locale).toLowerCase().startsWith('ja')) ? 'ja' : 'en';
}

function menuText() {
  if (effectiveUiLocale() === 'ja') {
    return {
      prefix: 'ショートカット prefix',
      invalidPrefix: '無効な prefix',
      menu: 'ウィンドウメニューを開く',
      panels: 'パネル',
      log: 'ログ',
      diagnostics: '診断',
      language: '表示言語',
      automatic: '自動（システム）',
      copy: 'コピー',
      copyVisible: '表示中のテキストをコピー',
      copyScreenshotPath: 'パスをコピー',
      paste: '貼り付け',
      pasteLocal: 'Linux / OS のクリップボードを貼り付け',
      plugins: 'プラグイン',
      catalog: 'プラグインカタログ',
      loadedPlugins: '読み込み済みプラグイン',
      window: 'ウィンドウ',
      newWindow: '新規',
      newCwd: '新規 CWD',
      broadcast: '一斉送信',
      tile: '整列',
      closeAll: 'すべて閉じる',
      help: 'ヘルプ',
      kill: '停止',
      reset: '表示をリセット',
      codexWorking: 'Codex が動作中',
      commandWorking: 'コマンドが動作中',
      codexBlocked: 'Codex が入力待ち',
      commandBlocked: 'コマンドが入力待ち',
      codexDone: 'Codex が完了',
      commandDone: 'コマンドが完了',
      codexError: 'Codex がエラーで停止',
      commandError: 'コマンドがエラーで停止',
    };
  }
  return {
    prefix: 'Shortcut prefix',
    invalidPrefix: 'Invalid prefix',
    menu: 'Open window menu',
    panels: 'Panels',
    log: 'Log',
    diagnostics: 'Diagnostics',
    language: 'Language',
    automatic: 'Automatic (System)',
    copy: 'Copy',
    copyVisible: 'Copy Visible Text',
    copyScreenshotPath: 'Copy Path',
    paste: 'Paste',
    pasteLocal: 'Paste local clipboard',
    plugins: 'Plugins',
    catalog: 'Plugin Catalog',
    loadedPlugins: 'Loaded Plugins',
    window: 'Window',
    newWindow: 'New',
    newCwd: 'New CWD',
    broadcast: 'Broadcast',
    tile: 'Tile',
    closeAll: 'Close All',
    help: 'Help',
    kill: 'Kill',
    reset: 'Display Reset',
    codexWorking: 'Codex is working',
    commandWorking: 'A command is running',
    codexBlocked: 'Codex is waiting for input',
    commandBlocked: 'A command is waiting for input',
    codexDone: 'Codex finished',
    commandDone: 'A command finished',
    codexError: 'Codex stopped with an error',
    commandError: 'A command stopped with an error',
  };
}

function applyUiLocale() {
  const locale = effectiveUiLocale();
  const configured = configuredUiLocale();
  const labels = menuText();
  document.documentElement.lang = locale;
  if (windowMenuToggleButton) windowMenuToggleButton.setAttribute('aria-label', labels.menu);
  if (pluginPanelsToggleButton) {
    pluginPanelsToggleButton.textContent = labels.panels;
    pluginPanelsToggleButton.setAttribute('aria-label', labels.panels);
  }
  if (logMenuToggleButton) logMenuToggleButton.textContent = labels.log;
  if (diagnosticsMenuToggleButton) diagnosticsMenuToggleButton.textContent = labels.diagnostics;
  if (languageMenuToggleButton) languageMenuToggleButton.textContent = labels.language;
  if (pluginMenuToggleButton) pluginMenuToggleButton.textContent = labels.plugins;
  if (pluginCatalogButton) pluginCatalogButton.textContent = labels.catalog;
  if (pluginLoadedVersionsButton) pluginLoadedVersionsButton.textContent = labels.loadedPlugins;
  if (terminalPasteLocalButton) terminalPasteLocalButton.textContent = labels.pasteLocal;
  if (terminalCopyVisibleButton) {
    terminalCopyVisibleButton.textContent = labels.copyVisible;
    terminalCopyVisibleButton.setAttribute('aria-label', labels.copyVisible);
  }
  if (screenScreenshotCopyPathButton) {
    screenScreenshotCopyPathButton.textContent = labels.copyScreenshotPath;
    screenScreenshotCopyPathButton.setAttribute('aria-label', labels.copyScreenshotPath);
  }
  if (windowActionsMenuToggleButton) windowActionsMenuToggleButton.textContent = labels.window;
  if (uiLocaleAutoButton) {
    uiLocaleAutoButton.textContent = labels.automatic;
    uiLocaleAutoButton.setAttribute('aria-checked', String(configured === 'auto'));
  }
  if (uiLocaleEnButton) uiLocaleEnButton.setAttribute('aria-checked', String(configured === 'en'));
  if (uiLocaleJaButton) uiLocaleJaButton.setAttribute('aria-checked', String(configured === 'ja'));
  applyKeybindingLabels();
  renderTerminalActivityStatus(terminalActivityStatus);
}

// Keeps menu labels and accessibility metadata aligned with config.toml.
function applyKeybindingLabels() {
  const labels = menuText();
  const items = [
    [terminalBroadcastButton, 'broadcast', labels.broadcast],
    [terminalKillButton, 'kill', labels.kill],
    [terminalResetButton, 'terminalReset', labels.reset],
    [terminalCopyButton, 'copy', labels.copy],
    [terminalPasteButton, 'paste', labels.paste],
    [newWindowButton, 'newWindow', labels.newWindow],
    [newWindowCwdButton, 'openCwd', labels.newCwd],
    [arrangeWindowButton, 'tile', labels.tile],
    [closeAllWindowsButton, 'closeAll', labels.closeAll],
    [keyboardShortcutsHelpButton, 'help', labels.help],
  ];
  for (const [element, action, label] of items) {
    if (!element) {
      continue;
    }
    const shortcut = keybindingLabel(action);
    element.setAttribute('aria-keyshortcuts', shortcut);
    if (element !== terminalLogToggleButton || element.dataset.active !== 'true') {
      element.textContent = `${label} (${keybindingActionLabel(action)})`;
    }
  }
  if (keybindingPrefixElement) {
    keybindingPrefixElement.textContent = `${labels.prefix}: ${keybindingPrefixLabel()}`;
    const configured = String(appConfig.keybindings?.prefix ?? '').trim();
    keybindingPrefixElement.title = configured && !isValidKeybindingPrefix(configured)
      ? `${labels.invalidPrefix} \"${configured}\"; ${effectiveUiLocale() === 'ja' ? '使用中' : 'using'} ${keybindingPrefixLabel()}`
      : '';
  }
  if (windowMenuToggleButton) {
    windowMenuToggleButton.setAttribute('aria-keyshortcuts', keybindingLabel('menu'));
  }
}

// Provides the renderer API shape expected by the rest of this file when the
// backend is injected by Tauri.
function installTauriApiAdapter() {
  if (window.fpasoterm || !window.__TAURI__) {
    return;
  }

  const { invoke } = window.__TAURI__.core;
  const { listen } = window.__TAURI__.event;
  window.fpasoterm = {
    startTerminal: (size) => invoke('terminal_start', { size }),
    writeTerminal: (data) => invoke('terminal_write', { data }),
    killTerminal: () => invoke('terminal_kill'),
    terminalActivityStatus: () => invoke('terminal_activity_status'),
    broadcastTerminal: (text, includeSync, targetInstanceIds, keyEvent) => invoke('terminal_broadcast', {
      request: { text, includeSync, targetInstanceIds, keyEvent },
    }),
    terminalBroadcastTargets: () => invoke('terminal_broadcast_targets'),
    resizeTerminal: (size) => invoke('terminal_resize', { size }),
    startTerminalLog: (path) => invoke('terminal_log_start', { request: { path: path || null } }),
    stopTerminalLog: () => invoke('terminal_log_stop'),
    terminalLogStatus: () => invoke('terminal_log_status'),
    listTerminalLogs: () => invoke('terminal_log_list'),
    showTerminalLog: (path) => invoke('terminal_log_show', { request: { path: path || null } }),
    clearTerminalLog: () => invoke('terminal_log_clear'),
    deleteTerminalLog: (path) => invoke('terminal_log_delete', { request: { path: path || null } }),
    saveScreenScreenshot: (dataBase64) => invoke('screen_screenshot_save', {
      request: { dataBase64 },
    }),
    listScreenScreenshots: () => invoke('screen_screenshot_list'),
    previewScreenScreenshot: (path) => invoke('screen_screenshot_preview', { request: { path: path || null } }),
    showScreenScreenshot: (path) => invoke('screen_screenshot_show', { request: { path: path || null } }),
    deleteScreenScreenshot: (path) => invoke('screen_screenshot_delete', { request: { path: path || null } }),
    clearScreenScreenshots: () => invoke('screen_screenshot_clear'),
    startScreenVideoRecording: (container, width = null, height = null, frameDelayCentiseconds = null) => invoke('screen_video_recording_start', {
      request: { container, width, height, frameDelayCentiseconds },
    }),
    captureScreenVideoWindowFrame: () => invoke('screen_video_recording_window_snapshot'),
    appendScreenVideoRecording: (dataBase64) => invoke('screen_video_recording_append', {
      chunk: { dataBase64 },
    }),
    stopScreenVideoRecording: () => invoke('screen_video_recording_stop'),
    abortScreenVideoRecording: () => invoke('screen_video_recording_abort'),
    listScreenVideoRecordings: () => invoke('screen_video_recording_list'),
    showScreenVideoRecording: (path) => invoke('screen_video_recording_show', { request: { path: path || null } }),
    previewScreenVideoRecording: (path) => invoke('screen_video_recording_preview', { request: { path: path || null } }),
    deleteScreenVideoRecording: (path) => invoke('screen_video_recording_delete', { request: { path: path || null } }),
    clearScreenVideoRecordings: () => invoke('screen_video_recording_clear'),
    runtimePlatform: () => invoke('runtime_platform'),
    onTerminalData: (callback) => {
      return listen('terminal:data', (event) => callback(event.payload));
    },
    onTerminalGraphicsFrame: (callback) => {
      return listen('terminal:graphics-frame', (event) => callback(event.payload));
    },
    onTerminalBroadcastKey: (callback) => {
      return listen('terminal:broadcast-key', (event) => callback(event.payload));
    },
    onTerminalExit: (callback) => {
      return listen('terminal:exit', (event) => callback(event.payload?.exitCode ?? 0));
    },
    onDiagnosticEvent: (callback) => {
      return listen('diagnostics:event', (event) => callback(event.payload));
    },
    copyDiagnostics: async () => {
      const text = await invoke('diagnostics_copy');
      return writeClipboardText(text);
    },
    getDiagnosticsPath: () => invoke('diagnostics_path'),
    logDiagnostic: (message) => invoke('diagnostics_log', { message }),
    readClipboard: () => invoke('clipboard_read'),
    writeClipboard: (text) => invoke('clipboard_write', { text }),
    writeOsc52Clipboard: (text) => invoke('clipboard_write_osc52', { text }),
    pluginWebPanelFrameUrl: (url) => invoke('plugin_web_panel_frame_url', { url }),
    pluginVncBridgeOpen: (target) => invoke('plugin_vnc_bridge_open', { request: { target } }),
    pluginRdpBridgeOpen: (target) => invoke('plugin_rdp_bridge_open', { request: { target } }),
    openExternalUrl: (url) => invoke('open_external_url', { url }),
    getAppVersion: () => invoke('app_version'),
    checkForUpdate: () => invoke('update_check'),
    getPluginCatalog: () => invoke('plugin_catalog'),
    getTerminalCapabilities: () => invoke('terminal_capabilities'),
    setTerminalEncoding: (encoding) => invoke('config_set_terminal_encoding', { encoding }),
    setUiLocale: (locale) => invoke('config_set_ui_locale', { locale }),
    getConfig: () => invoke('config_get'),
    applyConfigPath: (path) => invoke('config_apply_path', { path }),
    syncStatus: () => invoke('sync_status'),
    syncClean: () => invoke('sync_clean'),
    syncWriteDiagnostics: () => invoke('sync_write_diagnostics'),
    getSshfsStatus: () => invoke('sshfs_status'),
    mountSshfs: (request) => invoke('sshfs_mount', { request }),
    unmountSshfs: (mountName) => invoke('sshfs_unmount', { mountName }),
    unmountAllSshfs: () => invoke('sshfs_unmount_all'),
    forgetSshfs: (mountName) => invoke('sshfs_forget', { mountName }),
    closeWindow: () => invoke('window_close'),
    minimizeWindow: () => invoke('window_minimize'),
    toggleMaximizeWindow: () => invoke('window_toggle_maximize'),
    newWindow: () => invoke('window_new'),
    newWindowAtCwd: (cwd, host) => invoke('window_new_at_cwd', { cwd, host: host || null }),
    arrangeWindows: (screen) => invoke('window_arrange', { screen }),
    closeAllWindows: () => invoke('window_close_all'),
    closeAllConfirmed: (unmountSshfs) => invoke('window_close_all_confirmed', { unmountSshfs }),
    startWindowDrag: () => invoke('window_start_drag'),
    startWindowResizeDrag: (direction) => window.__TAURI__.window.getCurrentWindow().startResizeDragging(direction),
    saveWindowBounds: () => invoke('window_save_bounds'),
    getWindowBounds: () => invoke('window_get_bounds'),
    setWindowBounds: (bounds) => invoke('window_set_bounds', { bounds }),
  };
}

// Mirrors renderer exceptions to the main diagnostics pipeline via console capture.
window.addEventListener('error', (event) => {
  console.error(`renderer error: ${event.message} at ${event.filename}:${event.lineno}:${event.colno}`);
});

// Mirrors failed async work to diagnostics instead of failing silently.
window.addEventListener('unhandledrejection', (event) => {
  console.error(`renderer unhandled rejection: ${event.reason}`);
});

// Shows a compact titlebar indicator for managed SSHFS mounts without exposing remote credentials.
async function refreshSshfsMountStatus() {
  if (!sshfsMountStatusElement || !window.fpasoterm.getSshfsStatus) return;
  try {
    const status = await window.fpasoterm.getSshfsStatus();
    const count = Array.isArray(status.activeMountNames) ? status.activeMountNames.length : 0;
    sshfsMountStatusElement.hidden = count === 0;
    sshfsMountStatusElement.textContent = `SSHFS (${count})`;
  } catch (_) {
    sshfsMountStatusElement.hidden = true;
  }
}

// Keep enough space to start a selection before the first terminal cell.
function updateTerminalSelectionPadding() {
  const width = term?.dimensions?.css?.cell?.width;
  if (terminalElement && Number.isFinite(width) && width > 0) {
    terminalElement.style.setProperty('--terminal-selection-padding', `${Math.max(5, Math.ceil(width))}px`);
  }
}

// Fits xterm.js to the available element size and resizes the PTY.
function fitAndResize() {
  if (!fitAddon || !term) {
    return;
  }

  const beforeCols = term.cols;
  const beforeRows = term.rows;
  updateTerminalSelectionPadding();
  fitAddon.fit();
  const size = terminalPtySize();
  showDebugDiagnostic(
    `terminal fit cols=${beforeCols}->${size.cols} rows=${beforeRows}->${size.rows} ` +
      `pixels=${size.pixelWidth}x${size.pixelHeight}`,
  );
  window.fpasoterm.resizeTerminal(size).catch((error) => {
    showDiagnostic(`terminal resize failed: ${error}`);
  });
}

// Reports both the xterm grid and its rendered pixel extent to the PTY.
// Kitty-aware applications use the pixel fields from TIOCSWINSZ to size images.
function terminalPtySize() {
  const rect = terminalElement?.getBoundingClientRect();
  return {
    cols: Math.max(1, term?.cols || 80),
    rows: Math.max(1, term?.rows || 24),
    pixelWidth: Math.min(65535, Math.max(1, Math.round(rect?.width || 1))),
    pixelHeight: Math.min(65535, Math.max(1, Math.round(rect?.height || 1))),
  };
}

// Coalesces rapid webview resize events so shells do not redraw prompts repeatedly.
function scheduleFitAndResize() {
  if (terminalResizeTimer) {
    clearTimeout(terminalResizeTimer);
  }
  terminalResizeTimer = setTimeout(() => {
    fitAndResize();
  }, 80);
}

// Re-runs fit after layout-affecting runtime changes have settled in the webview.
function scheduleDeferredFitAndResize() {
  scheduleFitAndResize();
  if (terminalDeferredResizeTimer) {
    clearTimeout(terminalDeferredResizeTimer);
  }
  terminalDeferredResizeTimer = setTimeout(async () => {
    await afterNextPaint();
    fitAndResize();
  }, 220);
}

// Waits for the webview to finish layout before measuring the terminal.
function afterNextPaint() {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(resolve);
    });
  });
}

// Persists the current window size shortly after resize events settle.
function scheduleWindowStateSave() {
  if (windowStateSaveTimer) {
    clearTimeout(windowStateSaveTimer);
  }
  windowStateSaveTimer = setTimeout(() => {
    window.fpasoterm.saveWindowBounds?.().catch((error) => {
      showDiagnostic(`window state save failed: ${error}`);
    });
  }, 250);
}

// Focuses both xterm.js and its hidden helper textarea used for IME input.
function focusTerminalInput() {
  if (!terminalElement || !term) {
    return;
  }
  term.focus();

  const textarea = terminalElement.querySelector('.xterm-helper-textarea');
  if (textarea) {
    textarea.focus({ preventScroll: true });
  }
}

// Some supported WebViews keep marked text exclusively in xterm's hidden
// textarea. The overlay is visual-only and does not affect PTY input.
function needsImePreeditOverlay() {
  // macOS WebKit owns marked-text painting. A separate overlay can outlive a
  // composition there, so retain the fallback only for Windows/Linux webviews.
  return !/Mac/i.test(navigator.platform || navigator.userAgent || '');
}

// Keeps a platform-independent conversion indicator visible when a WebView
// declines to paint the terminal-area overlay.
function updateImeStatus(text) {
  if (!imeStatusElement) {
    return;
  }
  const value = String(text || '');
  imeStatusElement.textContent = value ? `IME: ${value}` : '';
  imeStatusElement.hidden = !value;
}

// Shows browser-owned marked IME text over the terminal without sending it to
// the PTY. Some macOS WebKit builds do not paint xterm's hidden textarea text.
function showImePreedit(text, showComposingFallback = false) {
  const value = String(text || '') || (showComposingFallback ? 'composing...' : '');
  if (!needsImePreeditOverlay() || !imePreeditElement || !value || !terminalElement) {
    return;
  }
  document.body.classList.add('ime-preedit-overlay');
  if (imePreeditClearTimer) {
    clearTimeout(imePreeditClearTimer);
    imePreeditClearTimer = null;
  }
  const terminalRect = terminalElement.getBoundingClientRect();
  const textarea = terminalElement.querySelector('.xterm-helper-textarea');
  const textareaRect = textarea?.getBoundingClientRect();
  const fontSize = Number(appConfig?.terminal?.fontSize) || fallbackConfig.terminal.fontSize;
  const lineHeight = Number(appConfig?.terminal?.lineHeight) || fallbackConfig.terminal.lineHeight;
  const withinTerminal = textareaRect
    && textareaRect.left >= terminalRect.left
    && textareaRect.left < terminalRect.right
    && textareaRect.top >= terminalRect.top
    && textareaRect.top < terminalRect.bottom;
  const left = withinTerminal ? textareaRect.left : terminalRect.left + 4;
  const top = withinTerminal ? textareaRect.top : terminalRect.bottom - fontSize * lineHeight - 8;
  imePreeditElement.style.left = `${Math.round(Math.max(terminalRect.left + 2, left))}px`;
  imePreeditElement.style.top = `${Math.round(Math.max(terminalRect.top + 2, top))}px`;
  imePreeditElement.style.fontFamily = appConfig?.terminal?.fontFamily || fallbackConfig.terminal.fontFamily;
  imePreeditElement.style.fontSize = `${fontSize}px`;
  imePreeditElement.style.lineHeight = String(lineHeight);
  imePreeditElement.textContent = value;
  imePreeditElement.hidden = false;
  updateImeStatus(value);
}

// Clears the visual-only preedit overlay after the committed terminal text can paint.
function clearImePreedit(delay = 0) {
  if (!imePreeditElement) {
    return;
  }
  if (imePreeditClearTimer) {
    clearTimeout(imePreeditClearTimer);
  }
  if (delay <= 0) {
    imePreeditClearTimer = null;
    imePreeditElement.hidden = true;
    imePreeditElement.textContent = '';
    document.body.classList.remove('ime-preedit-overlay');
    updateImeStatus('');
    return;
  }
  imePreeditClearTimer = setTimeout(() => {
    imePreeditClearTimer = null;
    imePreeditElement.hidden = true;
    imePreeditElement.textContent = '';
    document.body.classList.remove('ime-preedit-overlay');
    updateImeStatus('');
  }, delay);
}

// Stores the latest in-progress composition text from the helper textarea.
function trackCompositionUpdate(event) {
  const value = event.data || event.target?.value || '';
  showDebugDiagnostic(`renderer ime compositionupdate data=${JSON.stringify(event.data || '')} value=${JSON.stringify(event.target?.value || '')}`);
  if (value) {
    showImePreedit(value);
  }
}

// Records native composition ordering without changing browser or xterm input.
function traceImeEvent(name, event) {
  showDebugDiagnostic(`renderer ime ${name} data=${JSON.stringify(event.data || '')} value=${JSON.stringify(event.target?.value || '')} inputType=${event.inputType || ''}`);
}

// Retains a short trace window after commit so the next ordinary key can be
// correlated with delayed composition delivery without changing either input.
function extendImeTraceWindow() {
  imeTraceUntil = Date.now() + 800;
}

// ChromeOS keeps committed text in xterm's hidden helper textarea. A new
// composition has not inserted its marked text at compositionstart, so clear
// the stale helper value there without changing terminal or PTY text.
function clearStaleImeTextareaAtCompositionStart(textarea) {
  if (!/Linux/.test(navigator.platform || navigator.userAgent || '') || !textarea.value) {
    return;
  }
  const staleValue = textarea.value;
  textarea.value = '';
  showDebugDiagnostic(`renderer ime cleared stale helper at compositionstart value=${JSON.stringify(staleValue)}`);
}

function clearPendingEmptyImeCompositionEnd() {
  const pending = pendingEmptyImeCompositionEnd;
  if (!pending) return;
  if (pending.releaseTimer) clearTimeout(pending.releaseTimer);
  if (pending.lateEventTimer) clearTimeout(pending.lateEventTimer);
  pendingEmptyImeCompositionEnd = null;
}

// Releases an intercepted empty compositionend back to xterm without making
// up or writing any text. xterm retains ownership of the helper textarea and
// therefore derives exactly the same payload it would have received natively.
function releaseEmptyImeCompositionEnd(pending) {
  if (pendingEmptyImeCompositionEnd !== pending) return;
  pending.releaseTimer = null;
  pending.released = true;
  const deferredEvent = new CompositionEvent('compositionend', {
    bubbles: true,
    cancelable: true,
    data: '',
  });
  deferredImeCompositionEndEvents.add(deferredEvent);
  pending.textarea.dispatchEvent(deferredEvent);
  pending.lateEventTimer = setTimeout(() => {
    if (pendingEmptyImeCompositionEnd === pending) {
      pendingEmptyImeCompositionEnd = null;
    }
  }, EMPTY_IME_COMPOSITION_END_LATE_EVENT_MS);
}

function deferEmptyImeCompositionEnd(textarea) {
  clearPendingEmptyImeCompositionEnd();
  const pending = {
    textarea,
    releaseTimer: null,
    lateEventTimer: null,
    released: false,
  };
  pending.releaseTimer = setTimeout(
    () => releaseEmptyImeCompositionEnd(pending),
    EMPTY_IME_COMPOSITION_END_GRACE_MS,
  );
  pendingEmptyImeCompositionEnd = pending;
}

// Returns true only when an original populated compositionend arrived after a
// delayed empty event was already handed to xterm. It must not finalize the
// same helper text a second time.
function settleEmptyImeCompositionEnd(textarea) {
  const pending = pendingEmptyImeCompositionEnd;
  if (!pending || pending.textarea !== textarea) return false;
  const wasReleased = pending.released;
  clearPendingEmptyImeCompositionEnd();
  return wasReleased;
}

function isLinuxPlatform() {
  return /Linux/i.test(navigator.platform || navigator.userAgent || '');
}

// `platform` is the safe default: Linux/ChromeOS gets one explicit owner for
// IME commits, while Windows WebView2 and macOS retain native xterm delivery.
// `native` is retained as an escape hatch for an unusual Linux IME.
function usesImeCommitDelivery() {
  const delivery = String(appConfig?.ime?.delivery || 'platform').toLowerCase();
  return delivery === 'commit' || (delivery !== 'native' && isLinuxPlatform());
}

// Installs the native duplicate guard for Windows/macOS and the explicit
// final-commit router for Linux/ChromeOS.
function configureImeInputGuard() {
  const imeConfig = appConfig.ime || {};
  imeInputGuard = window.fpasotermImeInputGuard?.createImeInputGuard({
    enabled: imeConfig.duplicateGuard !== false,
    windowMs: imeConfig.duplicateWindowMs,
  }) || null;
  imeCommitRouter = usesImeCommitDelivery()
    ? window.fpasotermImeCommitRouter?.createImeCommitRouter({
      duplicateWindowMs: imeConfig.duplicateWindowMs,
    }) || null
    : null;
}

function clearScheduledImeCommitTextarea() {
  if (imeCommitTextareaClearTimer !== null) {
    clearTimeout(imeCommitTextareaClearTimer);
    imeCommitTextareaClearTimer = null;
  }
}

function scheduleImeCommitTextareaClear(textarea) {
  clearScheduledImeCommitTextarea();
  // Let the browser finish its final beforeinput/input pair, then remove the
  // helper value so xterm cannot inherit it in a future native event.
  imeCommitTextareaClearTimer = setTimeout(() => {
    imeCommitTextareaClearTimer = null;
    if (usesImeCommitDelivery() && textarea?.value) textarea.value = '';
  }, 0);
}

function consumeImeCommitDecision(event, decision, textarea, stage) {
  if (!decision?.suppress) return false;
  event.stopImmediatePropagation();
  showDebugDiagnostic(`renderer ime ${stage} ${decision.action}`);
  if (decision.commit) {
    imeInputGuard?.clear();
    sendTerminalInput(decision.commit, 'IME commit');
    scheduleImeCommitTextareaClear(textarea);
  }
  return true;
}

// Some WebView implementations dispatch composition events above xterm's
// hidden textarea. Observe the document capture path for display only.
function isTerminalImeEvent(event) {
  return Boolean(
    terminalElement?.contains(event.target)
    || terminalElement?.contains(document.activeElement),
  );
}

function installImeVisualFallback() {
  document.addEventListener('keydown', (event) => {
    if (isTerminalImeEvent(event) && (event.isComposing || event.keyCode === 229)) {
      traceImeEvent('document-keydown', event);
      showImePreedit(event.target?.value || document.activeElement?.value, true);
    }
  }, true);
  document.addEventListener('compositionstart', (event) => {
    if (isTerminalImeEvent(event)) {
      traceImeEvent('document-compositionstart', event);
      showImePreedit(event.data || event.target?.value, true);
    }
  }, true);
  document.addEventListener('compositionupdate', (event) => {
    if (isTerminalImeEvent(event)) {
      traceImeEvent('document-compositionupdate', event);
      showImePreedit(event.data || event.target?.value, true);
    }
  }, true);
  document.addEventListener('compositionend', (event) => {
    if (isTerminalImeEvent(event)) {
      traceImeEvent('document-compositionend', event);
      showImePreedit(event.data || event.target?.value, true);
      clearImePreedit(180);
    }
  }, true);
}

// Linux/ChromeOS uses a single explicit composition-commit path: marked
// candidate updates never reach xterm, and the final text is written once at
// compositionend (or the matching insertFromComposition fallback). Other
// platforms retain xterm's native composition path with its narrow guard.
function installCompositionObserver() {
  const textarea = terminalElement.querySelector('.xterm-helper-textarea');
  if (!textarea) {
    return;
  }

  // xterm registers capture listeners on its helper textarea while it opens.
  // Observe the parent capture phase instead: it runs before those listeners,
  // which is required for Linux candidate keys/input to stay out of xterm.
  terminalElement.addEventListener('keydown', (event) => {
    if (event.isComposing || event.keyCode === 229 || Date.now() < imeTraceUntil) {
      traceImeEvent('keydown', event);
    }
    if (event.isComposing || event.keyCode === 229) {
      showImePreedit(textarea.value, true);
    }
    if (imeCommitRouter?.captureKey(event)) {
      event.stopImmediatePropagation();
      showDebugDiagnostic('renderer ime keydown held for composition commit');
    }
  }, true);

  terminalElement.addEventListener('compositionstart', (event) => {
    clearScheduledImeCommitTextarea();
    extendImeTraceWindow();
    traceImeEvent('compositionstart', event);
    clearImePreedit();
    clearStaleImeTextareaAtCompositionStart(textarea);
    showImePreedit(event.target?.value, true);
    if (imeCommitRouter) {
      clearPendingEmptyImeCompositionEnd();
      consumeImeCommitDecision(event, imeCommitRouter.compositionStart(), textarea, 'compositionstart');
      return;
    }
    // A new native composition supersedes an empty-end grace period. The
    // normal populated completion path below handles the common WebView2
    // empty-end/real-end pair without delaying the newly started conversion.
    clearPendingEmptyImeCompositionEnd();
    imeInputGuard?.compositionStart();
  }, true);
  terminalElement.addEventListener('compositionupdate', (event) => {
    extendImeTraceWindow();
    trackCompositionUpdate(event);
    if (imeCommitRouter) {
      consumeImeCommitDecision(event, imeCommitRouter.compositionUpdate(), textarea, 'compositionupdate');
    }
  }, true);
  terminalElement.addEventListener('beforeinput', (event) => {
    const isCompositionInput = event.isComposing || event.inputType === 'insertCompositionText' || event.inputType === 'insertFromComposition';
    if (isCompositionInput || Date.now() < imeTraceUntil) {
      traceImeEvent('beforeinput', event);
    }
    if (event.inputType === 'insertCompositionText') {
      trackCompositionUpdate(event);
    }
    if (imeCommitRouter) {
      consumeImeCommitDecision(event, imeCommitRouter.compositionInput(event), textarea, 'beforeinput');
    }
  }, true);
  terminalElement.addEventListener('compositionend', (event) => {
    if (imeCommitRouter) {
      extendImeTraceWindow();
      traceImeEvent('compositionend', event);
      const committedValue = event.data || event.target?.value || '';
      showImePreedit(event.data || committedValue, true);
      clearImePreedit(180);
      consumeImeCommitDecision(
        event,
        // Do not substitute the helper value here: an empty preliminary end
        // must wait for the actual final composition event/input payload.
        imeCommitRouter.compositionEnd(event.data || ''),
        textarea,
        'compositionend',
      );
      return;
    }
    const isDeferredEmptyEnd = deferredImeCompositionEndEvents.has(event);
    if (!isDeferredEmptyEnd) {
      if (settleEmptyImeCompositionEnd(textarea)) {
        showDebugDiagnostic('renderer ime suppressed late compositionend after deferred empty end');
        event.stopImmediatePropagation();
        return;
      }
      if (!event.data) {
        // Do not let xterm finalize from an old helper value before the real
        // Windows compositionend carrying the commit follows this event.
        deferEmptyImeCompositionEnd(textarea);
        showDebugDiagnostic('renderer ime deferred preliminary empty compositionend');
        event.stopImmediatePropagation();
        return;
      }
    }
    // Capture runs before xterm's own bubble listener, so the following
    // term.onData callback can be compared to this composition commit.
    imeInputGuard?.compositionEnd(event.data || event.target?.value || '');
    extendImeTraceWindow();
    traceImeEvent('compositionend', event);
    const committedValue = event.target?.value || event.data || '';
    showImePreedit(event.data || committedValue, true);
    clearImePreedit(180);
  }, true);
  terminalElement.addEventListener('input', (event) => {
    const isCompositionInput = event.isComposing || event.inputType === 'insertCompositionText' || event.inputType === 'insertFromComposition';
    if (isCompositionInput || Date.now() < imeTraceUntil) {
      traceImeEvent('input', event);
    }
    if (imeCommitRouter) {
      consumeImeCommitDecision(event, imeCommitRouter.compositionInput(event), textarea, 'input');
    }
  }, true);
}

// Returns the diagnostics history, optionally narrowed by a literal
// case-insensitive substring. This deliberately behaves like a lightweight
// grep: punctuation in a query has no special meaning.
function filteredDiagnosticLines() {
  const source = diagnosticsPaused && diagnosticsPausedSnapshot
    ? diagnosticsPausedSnapshot
    : diagnosticLines;
  return diagnosticsFilterQuery
    ? source.filter((line) => line.toLocaleLowerCase().includes(diagnosticsFilterQuery))
    : source;
}

function updateDiagnosticsFilterStatus(lines = filteredDiagnosticLines()) {
  if (!diagnosticsFilterStatusElement) {
    return;
  }
  const sourceCount = diagnosticsPaused && diagnosticsPausedSnapshot
    ? diagnosticsPausedSnapshot.length
    : diagnosticLines.length;
  const count = diagnosticsFilterQuery
    ? `Matches ${lines.length}/${sourceCount}`
    : `Showing ${sourceCount}`;
  const history = diagnosticHistoryStartedAt
    ? `Runtime events since ${diagnosticHistoryStartedAt.toLocaleTimeString()}`
    : 'Waiting for a runtime event';
  const pause = diagnosticsPaused
    ? `Display frozen${diagnosticsPausedNewLines > 0 ? ` (saved while frozen +${diagnosticsPausedNewLines})` : ''}`
    : '';
  diagnosticsFilterStatusElement.textContent = [history, pause, count].filter(Boolean).join(' · ');
}

function renderDiagnosticLines({ scrollToEnd = false } = {}) {
  const lines = filteredDiagnosticLines();
  diagnosticsElement.value = lines.length > 0
    ? lines.join('\n')
    : diagnosticsFilterQuery
      ? '(No diagnostics match this filter.)'
      : '';
  updateDiagnosticsFilterStatus(lines);
  if (scrollToEnd) {
    diagnosticsElement.scrollTop = diagnosticsElement.scrollHeight;
  }
}

// Terminal output and key diagnostics can arrive much faster than the UI can
// repaint a 1,000-line textarea. Coalesce display work to one repaint per
// frame so diagnostics never delay terminal input handling.
function scheduleDiagnosticRender({ scrollToEnd = false } = {}) {
  diagnosticRenderScrollToEnd = diagnosticRenderScrollToEnd || scrollToEnd;
  if (diagnosticRenderPending) {
    return;
  }
  diagnosticRenderPending = true;
  requestAnimationFrame(() => {
    diagnosticRenderPending = false;
    const follow = diagnosticRenderScrollToEnd;
    diagnosticRenderScrollToEnd = false;
    if (diagnosticsPaused) {
      updateDiagnosticsFilterStatus();
      return;
    }
    renderDiagnosticLines({ scrollToEnd: follow });
  });
}

// Filtering a large live diagnostic history is deliberately explicit. Typing
// changes only the pending query; click Filter or press Enter to scan lines.
function applyDiagnosticsFilter() {
  diagnosticsFilterQuery = String(diagnosticsFilterElement?.value || '').trim().toLocaleLowerCase();
  renderDiagnosticLines();
  diagnosticsElement.scrollTop = 0;
}

// Freeze only the display, not runtime-event collection or the terminal.
// This keeps a stable snapshot available for search/copy while new events
// continue to enter the bounded in-memory history.
function setDiagnosticsPaused(paused) {
  const nextPaused = Boolean(paused);
  if (nextPaused && !diagnosticsPaused) {
    diagnosticsPausedSnapshot = diagnosticLines.slice();
  }
  diagnosticsPaused = nextPaused;
  if (!diagnosticsPaused) {
    diagnosticsPausedNewLines = 0;
    diagnosticsPausedSnapshot = null;
  }
  if (diagnosticsPauseButton) {
    diagnosticsPauseButton.setAttribute('aria-pressed', String(diagnosticsPaused));
    diagnosticsPauseButton.textContent = diagnosticsPaused ? 'Show live' : 'Freeze display';
    diagnosticsPauseButton.setAttribute(
      'aria-label',
      diagnosticsPaused
        ? 'Show the newest saved runtime events'
        : 'Freeze only this display. Runtime events keep being saved',
    );
    diagnosticsPauseButton.setAttribute(
      'title',
      diagnosticsPaused
        ? 'Show the newest saved runtime events'
        : 'Freeze only this display. Runtime events keep being saved',
    );
  }
  diagnosticRenderScrollToEnd = false;
  renderDiagnosticLines({ scrollToEnd: !diagnosticsPaused });
}

function clearDiagnosticsView() {
  diagnosticLines.length = 0;
  diagnosticHistoryStartedAt = null;
  diagnosticsPausedNewLines = 0;
  diagnosticsPausedSnapshot = null;
  diagnosticsPaused = false;
  if (diagnosticsPauseButton) {
    diagnosticsPauseButton.setAttribute('aria-pressed', 'false');
    diagnosticsPauseButton.textContent = 'Freeze display';
    diagnosticsPauseButton.setAttribute('aria-label', 'Freeze only this display. Runtime events keep being saved');
    diagnosticsPauseButton.setAttribute('title', 'Freeze only this display. Runtime events keep being saved');
  }
  diagnosticRenderScrollToEnd = false;
  renderDiagnosticLines();
  diagnosticsElement.scrollTop = 0;
}

// Writes a diagnostic line to the optional in-window diagnostics panel. The
// shared panel also hosts Plugin Catalog, terminal logs, and capability views;
// background diagnostics must not steal those explicit views.
function appendDiagnosticLine(message) {
  if (!debugKeys) {
    return;
  }

  if (!diagnosticHistoryStartedAt) {
    diagnosticHistoryStartedAt = new Date();
  }
  diagnosticLines.push(message);
  if (diagnosticLines.length > MAX_DIAGNOSTIC_LINES) {
    diagnosticLines.shift();
  }
  if (diagnosticsPanelMode !== 'diagnostics') {
    return;
  }
  if (diagnosticsPaused) {
    diagnosticsPausedNewLines += 1;
    updateDiagnosticsFilterStatus();
    return;
  }
  // The Diagnostics view already owns these controls.  Toggling `hidden` on
  // the filter for every incoming line blurs it in WebView2, making a live
  // diagnostics search impossible to type.  Visibility is established when
  // the view is explicitly opened or switched, never by a background update.
  scheduleDiagnosticRender({ scrollToEnd: true });
  if (!diagnosticsPanelDismissed) {
    diagnosticsPanel.hidden = false;
  }
}

// Opens the shared Diagnostics panel only for an explicit user-facing view.
function showDiagnosticsPanel() {
  diagnosticsPanelDismissed = false;
  diagnosticsPanel.hidden = false;
}

// Reopens the live Diagnostics view explicitly after the shared panel has been
// used for Plugin Catalog or another diagnostics mode.
function showLiveDiagnosticsView() {
  diagnosticsPanelMode = 'diagnostics';
  setTerminalLogPickerVisible(false);
  setTerminalEncodingControlsVisible(false);
  showDiagnosticsTextArea();
  setDiagnosticsFilterVisible(true);
  setDiagnosticsLiveControlsVisible(true);
  setDiagnosticsCopyVisible(true);
  if (diagnosticsTitleElement) {
    diagnosticsTitleElement.textContent = 'Diagnostics';
  }
  renderDiagnosticLines({ scrollToEnd: true });
  diagnosticsPathElement.textContent = '';
  showDiagnosticsPanel();
  setWindowMenuOpen(false);
  diagnosticsFilterElement?.focus({ preventScroll: true });
}

// Hides the panel without discarding collected diagnostics. Background events
// remain recorded, but must not immediately undo the user's Close action.
function closeDiagnosticsPanel() {
  screenMediaPreviewRequest += 1;
  diagnosticsPanelDismissed = true;
  hideScreenMediaPreview();
  diagnosticsPanel.hidden = true;
  focusTerminalInput();
}

function setScreenMediaPreviewControlsVisible(visible) {
  for (const element of [
    screenMediaPreviewZoomOutButton,
    screenMediaPreviewZoomResetButton,
    screenMediaPreviewZoomInButton,
    screenMediaPreviewFitButton,
    screenMediaPreviewCloseButton,
  ]) {
    if (element) element.hidden = !visible;
  }
}

function updateScreenMediaPreviewZoom() {
  if (screenMediaPreviewElement) {
    screenMediaPreviewElement.classList.toggle('is-fit', screenMediaPreviewFit);
    screenMediaPreviewElement.style.setProperty(
      '--screen-media-preview-zoom',
      String(screenMediaPreviewZoom),
    );
  }
  if (screenVideoPreviewElement && !screenVideoPreviewElement.hidden) {
    if (screenMediaPreviewFit || !screenVideoPreviewElement.videoWidth || !screenVideoPreviewElement.videoHeight) {
      screenVideoPreviewElement.style.removeProperty('width');
      screenVideoPreviewElement.style.removeProperty('height');
    } else {
      screenVideoPreviewElement.style.width = `${screenVideoPreviewElement.videoWidth}px`;
      screenVideoPreviewElement.style.height = `${screenVideoPreviewElement.videoHeight}px`;
    }
  }
  if (screenMediaPreviewZoomResetButton) {
    screenMediaPreviewZoomResetButton.setAttribute('aria-pressed', String(!screenMediaPreviewFit && screenMediaPreviewZoom === 1));
  }
  if (screenMediaPreviewFitButton) {
    screenMediaPreviewFitButton.setAttribute('aria-pressed', String(screenMediaPreviewFit));
  }
}

// Releases the data URL and returns the shared Diagnostics panel to its usual
// compact layout. This is also used before switching between preview types.
function hideScreenMediaPreview() {
  if (screenScreenshotPreviewElement) {
    screenScreenshotPreviewElement.hidden = true;
    screenScreenshotPreviewElement.removeAttribute('src');
  }
  if (screenVideoPreviewElement) {
    screenVideoPreviewElement.pause();
    screenVideoPreviewElement.hidden = true;
    screenVideoPreviewElement.removeAttribute('src');
    screenVideoPreviewElement.style.removeProperty('width');
    screenVideoPreviewElement.style.removeProperty('height');
    screenVideoPreviewElement.load();
  }
  if (screenMediaPreviewElement) {
    screenMediaPreviewElement.hidden = true;
    screenMediaPreviewElement.classList.remove('is-fit');
    screenMediaPreviewElement.style.removeProperty('--screen-media-preview-zoom');
  }
  diagnosticsPanel?.classList.remove('media-preview-expanded');
  setScreenMediaPreviewControlsVisible(false);
  screenMediaPreviewFit = true;
  screenMediaPreviewZoom = 1;
}

// Returns from an expanded preview to the selector that opened it. This keeps
// the saved path and the selected item available without making the user open
// Screenshot Show or Video Show from the menu again.
function returnScreenMediaPreviewToList() {
  if (!screenMediaPreviewElement || screenMediaPreviewElement.hidden) {
    return false;
  }
  if (diagnosticsPanelMode === 'screen-screenshot') {
    renderScreenScreenshotViewer();
  } else if (diagnosticsPanelMode === 'screen-video') {
    renderScreenVideoViewer();
  } else {
    hideScreenMediaPreview();
    diagnosticsElement.hidden = false;
    showDiagnosticsPanel();
  }
  return true;
}

// Displays a screenshot, GIF, WebM, or MP4 directly inside fpasoterm. The
// surrounding panel expands to use the application window; Fit and zoom
// controls stay in its toolbar so the user never needs an external browser.
function showScreenMediaPreview({ kind, mimeType, dataBase64 }) {
  if (!screenMediaPreviewElement || !screenScreenshotPreviewElement || !screenVideoPreviewElement) {
    throw new Error('media preview elements are unavailable');
  }
  const source = `data:${mimeType};base64,${dataBase64}`;
  hideScreenMediaPreview();
  diagnosticsElement.hidden = true;
  screenMediaPreviewElement.hidden = false;
  diagnosticsPanel?.classList.add('media-preview-expanded');
  screenMediaPreviewFit = true;
  screenMediaPreviewZoom = 1;
  if (kind === 'image') {
    screenScreenshotPreviewElement.src = source;
    screenScreenshotPreviewElement.hidden = false;
  } else if (kind === 'video') {
    screenVideoPreviewElement.src = source;
    screenVideoPreviewElement.hidden = false;
  } else {
    throw new Error('unsupported in-window media preview type');
  }
  setScreenMediaPreviewControlsVisible(true);
  updateScreenMediaPreviewZoom();
  requestAnimationFrame(() => screenMediaPreviewElement.focus({ preventScroll: true }));
}

screenScreenshotPreviewElement?.addEventListener('load', () => {
  if (!screenScreenshotPreviewElement.hidden && diagnosticsPanelMode === 'screen-video') {
    setScreenVideoFeedback('Video preview ready');
  } else if (!screenScreenshotPreviewElement.hidden && diagnosticsPanelMode === 'screen-screenshot') {
    setScreenScreenshotFeedback('Screenshot preview ready');
  }
});

screenScreenshotPreviewElement?.addEventListener('error', () => {
  if (screenScreenshotPreviewElement.hidden || !screenScreenshotPreviewElement.getAttribute('src')) return;
  if (diagnosticsPanelMode === 'screen-video') {
    const path = screenVideoSelectElement?.value || '(none)';
    renderScreenVideoViewer();
    diagnosticsElement.value = `Cannot decode this recording in fpasoterm.\n\nChoose Open in Default Player to play this file outside fpasoterm.\n\npath: ${path}`;
    setScreenVideoFeedback('Preview unavailable');
  } else if (diagnosticsPanelMode === 'screen-screenshot') {
    const path = screenScreenshotSelectElement?.value || '(none)';
    renderScreenScreenshotViewer();
    diagnosticsElement.value = `Cannot decode this screenshot in fpasoterm.\n\npath: ${path}`;
    setScreenScreenshotFeedback('Preview unavailable');
  }
});

screenVideoPreviewElement?.addEventListener('loadedmetadata', () => {
  updateScreenMediaPreviewZoom();
  if (!screenVideoPreviewElement.hidden) setScreenVideoFeedback('Video preview ready');
});

screenVideoPreviewElement?.addEventListener('error', () => {
  if (screenVideoPreviewElement.hidden || !screenVideoPreviewElement.getAttribute('src')) return;
  renderScreenVideoViewer();
  diagnosticsElement.value = `Cannot decode this recording in fpasoterm.\n\nChoose Open in Default Player to play this file outside fpasoterm.\n\npath: ${screenVideoSelectElement?.value || '(none)'}`;
  setScreenVideoFeedback('Preview unavailable');
});

// Restores the shared panel's regular text body after another diagnostics view.
function showDiagnosticsTextArea() {
  screenMediaPreviewRequest += 1;
  diagnosticsElement.hidden = false;
  hideScreenMediaPreview();
  setDiagnosticsFilterVisible(false);
  setDiagnosticsLiveControlsVisible(false);
  setDiagnosticsCopyVisible(false);
  setPluginCatalogSearchVisible(false);
  setScreenScreenshotPickerVisible(false);
  setScreenVideoPickerVisible(false);
  setTerminalEncodingControlsVisible(false);
  if (checkForUpdatesButton) {
    checkForUpdatesButton.hidden = true;
  }
  if (updatesDownloadLink) {
    updatesDownloadLink.hidden = true;
  }
  if (fontGlyphPreviewElement) {
    fontGlyphPreviewElement.hidden = true;
  }
  if (terminalCapabilityPreviewElement) {
    terminalCapabilityPreviewElement.hidden = true;
  }
}

// Diagnostics are intentionally retained for the current launch; the filter
// is visible only for the live diagnostics view, not unrelated panel modes.
function setDiagnosticsFilterVisible(visible) {
  if (diagnosticsFilterElement) diagnosticsFilterElement.hidden = !visible;
  if (diagnosticsFilterApplyButton) diagnosticsFilterApplyButton.hidden = !visible;
  if (diagnosticsFilterStatusElement) diagnosticsFilterStatusElement.hidden = !visible;
}

function setDiagnosticsLiveControlsVisible(visible) {
  if (diagnosticsPauseButton) diagnosticsPauseButton.hidden = !visible;
  if (diagnosticsClearButton) diagnosticsClearButton.hidden = !visible;
}

// Copies backend-retained diagnostics without selecting text in the panel or
// triggering the terminal's Copy shortcut. This is intentionally limited to
// the live Diagnostics view; logs and catalog text retain their own actions.
function setDiagnosticsCopyVisible(visible) {
  if (diagnosticsCopyButton) diagnosticsCopyButton.hidden = !visible;
}

// Keeps public port filtering separate from terminal-log search controls.
function setPluginCatalogSearchVisible(visible) {
  if (pluginCatalogSearchElement) pluginCatalogSearchElement.hidden = !visible;
  if (pluginCatalogUpdatesOnlyButton) pluginCatalogUpdatesOnlyButton.hidden = !visible;
  if (pluginCatalogSearchStatusElement) pluginCatalogSearchStatusElement.hidden = !visible;
}

// Keeps the Catalog's explicit update-only control synchronized for mouse,
// keyboard, and assistive-technology users.
function setPluginCatalogUpdatesOnly(enabled) {
  pluginCatalogUpdatesOnly = Boolean(enabled);
  if (!pluginCatalogUpdatesOnlyButton) return;
  pluginCatalogUpdatesOnlyButton.setAttribute('aria-pressed', String(pluginCatalogUpdatesOnly));
  pluginCatalogUpdatesOnlyButton.classList.toggle('is-active', pluginCatalogUpdatesOnly);
  pluginCatalogUpdatesOnlyButton.textContent = pluginCatalogUpdatesOnly
    ? 'Updates only: On'
    : 'Updates only';
}

// Produces a concise local-versus-catalog status without having the renderer
// infer versions itself. The native command reads only User/plugins and the
// configured enabled list, then provides the comparison fields with the
// public INDEX entry.
function pluginCatalogEntryStatus(entry) {
  if (!entry.installedVersion) return 'status: not installed';
  const activation = entry.installedEnabled ? 'enabled' : 'disabled';
  if (entry.updateAvailable) {
    return `status: update available (installed ${entry.installedVersion}, ${activation}; catalog ${entry.version})`;
  }
  if (entry.localBuildNewer) {
    return `status: installed version is newer than catalog (${entry.installedVersion}, ${activation})`;
  }
  if (!entry.versionComparisonAvailable) {
    return `status: installed ${entry.installedVersion} (${activation}; version comparison unavailable)`;
  }
  return `status: up to date (${entry.installedVersion}, ${activation})`;
}

function pluginCatalogSuggestedCommand(entry) {
  if (entry.updateAvailable) {
    return `update: fpasoterm --plugin-install ${entry.id} --enable --force`;
  }
  if (entry.installedVersion && !entry.installedEnabled) {
    return `enable: fpasoterm --plugin-enable ${entry.installPath}`;
  }
  return `install: fpasoterm --plugin-install ${entry.id} --enable`;
}

// Renders catalog entries already fetched from the official INDEX without another request.
function renderPluginCatalog(query = '') {
  const needle = String(query).trim().toLowerCase();
  const entries = pluginCatalogEntries.filter((entry) => [
    entry.id,
    entry.name,
    entry.author,
    entry.description,
    entry.version,
    entry.installedVersion,
    pluginCatalogEntryStatus(entry),
  ].some((value) => String(value || '').toLowerCase().includes(needle))
    && (!pluginCatalogUpdatesOnly || entry.updateAvailable));
  const installedCount = pluginCatalogEntries.filter((entry) => entry.installedVersion).length;
  const enabledCount = pluginCatalogEntries.filter((entry) => entry.installedEnabled).length;
  const updateCount = pluginCatalogEntries.filter((entry) => entry.updateAvailable).length;
  const summary = [
    'Public Plugin Catalog',
    `installed: ${installedCount} | enabled: ${enabledCount} | updates available: ${updateCount}`,
    pluginCatalogUpdatesOnly ? 'filter: updates available only' : 'filter: all plugins',
    ...(updateCount > 0 ? ['update all available: fpasoterm --plugin-update-all'] : []),
    'Version state compares User/plugins with the official catalog. Restart fpasoterm after an install or update.',
  ].join('\n');
  diagnosticsElement.value = entries.length === 0
    ? `${summary}\n\nNo public plugins match this search.\n`
    : `${summary}\n\n${entries.map((entry) => [
      `${entry.id} (${entry.name} ${entry.version})`,
      pluginCatalogEntryStatus(entry),
      `${entry.description}`,
      `author: ${entry.author}`,
      `requires: fpasoterm >= ${entry.minFpasotermVersion}`,
      pluginCatalogSuggestedCommand(entry),
    ].join('\n')).join('\n\n')}`;
  diagnosticsElement.scrollTop = 0;
  if (pluginCatalogSearchStatusElement) {
    const filterLabel = pluginCatalogUpdatesOnly ? ' updates only' : '';
    pluginCatalogSearchStatusElement.textContent = `${entries.length}/${pluginCatalogEntries.length}${filterLabel}`;
  }
}

// Shows debug messages locally and mirrors renderer diagnostics to the backend.
function showDiagnostic(message) {
  console.error(message);
  window.fpasoterm?.logDiagnostic?.(message).catch(() => {});
  appendDiagnosticLine(message);
  scheduleSyncDiagnosticsWrite();
}

// Emits verbose diagnostics only when key/debug logging is enabled.
function showDebugDiagnostic(message) {
  if (debugKeys) {
    showDiagnostic(message);
  }
}

// Keeps a renderer-visible trace above plugin overlays. Unlike Diagnostics,
// this is not hidden by a modal and is also retained after an exception.
function showPluginCommandStatus(message, state = 'progress') {
  const diagnostic = `plugin activity: ${message}`;
  console.error(diagnostic);
  window.fpasoterm?.logDiagnostic?.(diagnostic).catch(() => {});
  if (!pluginActivity && state !== 'error') return;
  if (!pluginCommandStatusElement || !pluginCommandStatusTextElement) return;
  const timestamp = new Date().toLocaleTimeString();
  const wasAtBottom =
    pluginCommandStatusTextElement.scrollTop + pluginCommandStatusTextElement.clientHeight >=
    pluginCommandStatusTextElement.scrollHeight - 8;
  pluginCommandStatusLines.push(`[${timestamp}] ${message}`);
  // Keep enough history for an investigation without unbounded renderer memory.
  if (pluginCommandStatusLines.length > 1000) pluginCommandStatusLines.shift();
  pluginCommandStatusElement.dataset.state = state;
  pluginCommandStatusTextElement.textContent = pluginCommandStatusLines.join('\n');
  pluginCommandStatusElement.hidden = false;
  // Follow new activity only while the user has not intentionally scrolled up.
  if (wasAtBottom) pluginCommandStatusTextElement.scrollTop = pluginCommandStatusTextElement.scrollHeight;
}

pluginCommandStatusCopyButton?.addEventListener('click', async () => {
  const text = pluginCommandStatusLines.join('\n');
  if (!text) return;
  try {
    // The shared clipboard helper writes through both the WebView and native
    // paths; the latter alone is not always visible to the host chat client.
    await writeClipboardText(text);
    pluginCommandStatusCopyButton.textContent = 'Copied';
  } catch (error) {
    pluginCommandStatusCopyButton.textContent = 'Copy failed';
    console.error(`plugin activity copy failed: ${error}`);
  }
  setTimeout(() => {
    pluginCommandStatusCopyButton.textContent = 'Copy';
  }, 1400);
});

// The activity panel is intentionally retained after a plugin error, but it
// must never trap the user above the terminal. Closing it preserves its log
// lines until the next activity update and returns keyboard input to xterm.
closePluginCommandStatusButton?.addEventListener('click', () => {
  pluginCommandRuntime.closePluginCommandStatus(pluginCommandStatusElement, focusTerminalInput);
});

// Converts control characters into visible markers for diagnostics output.
function printableDiagnosticData(data) {
  return data
    .replace(/\x1b/g, '<ESC>')
    .replace(/\r/g, '<CR>')
    .replace(/\n/g, '<LF>\n')
    .replace(/\t/g, '<TAB>');
}

// Composes decomposed kana marks without changing half-width kana characters.
function normalizeJapaneseTerminalText(data) {
  return String(data || '').normalize('NFC');
}

// ncurses switches to DEC special graphics while drawing /usr/games/worm and
// returns with an alternate-screen reset (DECSET 47/1047/1049). Its normal exit
// sequence does not explicitly restore G0/SGR afterwards. xterm restores this
// state with the saved screen, but some WebKit/xterm.js combinations retain the
// graphics charset or attributes. Restore only renderer display state after the
// application's output has been parsed; no bytes are sent back to the PTY.
function normalizeTerminalStateAfterAlternateScreenExit(data) {
  const combined = terminalModeSequenceTail + data;
  terminalModeSequenceTail = combined.slice(-16);
  if (/\x1b\[\?(?:47|1047|1049)h/.test(combined)) {
    terminalGraphicsControlsSuppressed = false;
  }
  if (!/\x1b\[\?(?:47|1047|1049)l/.test(combined)) {
    return data;
  }
  // Full-screen graphics applications such as terminal-browser draw Kitty
  // placements over xterm.js. Their process can exit normally while the last
  // placement remains visible, because restoring the alternate screen does
  // not itself delete custom Kitty placements. Clear only the graphics layer
  // when the alternate screen is left so the restored shell is visible.
  terminalKittyDiagnosticPayload = false;
  terminalSixelDiagnosticPayload = false;
  terminalFpasotermGraphicsDiagnosticPayload = false;
  pendingFpasotermGraphicsOsc.length = 0;
  resetTerminalImageAddons();
  setTerminalGraphicsZoomVisible(false);
  showDebugDiagnostic('renderer normalized terminal state after alternate-screen exit');
  return `${data}\x1b(B\x1b[0m\x1b[?25h`;
}

let terminalKittyDiagnosticPayload = false;
let terminalSixelDiagnosticPayload = false;
let terminalFpasotermGraphicsDiagnosticPayload = false;
const pendingFpasotermGraphicsOsc = [];

// PTY reads may split one Kitty APC across hundreds of chunks. Track whether
// the current chunk is inside ESC_G ... ESC\\ instead of checking only for
// the introducer in each individual read.
function containsKittyGraphicsPayload(data) {
  let containsGraphics = terminalKittyDiagnosticPayload;
  let offset = 0;
  while (offset < data.length) {
    if (terminalKittyDiagnosticPayload) {
      containsGraphics = true;
      const end = data.indexOf('\x1b\\', offset);
      if (end < 0) break;
      terminalKittyDiagnosticPayload = false;
      offset = end + 2;
      continue;
    }
    const start = data.indexOf('\x1b_G', offset);
    if (start < 0) break;
    containsGraphics = true;
    terminalKittyDiagnosticPayload = true;
    offset = start + 3;
  }
  return containsGraphics;
}

// SIXEL uses DCS q ... ST. The payload can be split across PTY reads just as
// Kitty APC data can, so retain parser state only for diagnostics suppression.
// Actual decoding stays inside the vendored xterm image addon.
function containsSixelGraphicsPayload(data) {
  let containsGraphics = terminalSixelDiagnosticPayload;
  let offset = 0;
  while (offset < data.length) {
    if (terminalSixelDiagnosticPayload) {
      containsGraphics = true;
      const escTerminator = data.indexOf('\x1b\\', offset);
      const c1Terminator = data.indexOf('\x9c', offset);
      const terminator = [escTerminator, c1Terminator]
        .filter((value) => value >= 0)
        .sort((left, right) => left - right)[0];
      if (terminator === undefined) break;
      terminalSixelDiagnosticPayload = false;
      offset = terminator + (terminator === escTerminator ? 2 : 1);
      continue;
    }
    const start = data.indexOf('\x1bPq', offset);
    if (start < 0) break;
    containsGraphics = true;
    terminalSixelDiagnosticPayload = true;
    offset = start + 3;
  }
  return containsGraphics;
}

// This legacy private OSC 777 envelope is retained for older experimental
// clients. Current Windows fpasobrowser uses the authenticated native IPC
// bridge instead. Keep its payload out of ordinary diagnostic/canvas work just
// like native Kitty chunks; OSC may be split across PTY reads.
function containsFpasotermGraphicsPayload(data) {
  let containsGraphics = terminalFpasotermGraphicsDiagnosticPayload;
  let offset = 0;
  const prefix = '\x1b]777;graphics;v=1;';
  while (offset < data.length) {
    if (terminalFpasotermGraphicsDiagnosticPayload) {
      containsGraphics = true;
      const bell = data.indexOf('\x07', offset);
      const st = data.indexOf('\x1b\\', offset);
      const end = [bell, st].filter((value) => value >= 0).sort((left, right) => left - right)[0];
      if (end === undefined) break;
      terminalFpasotermGraphicsDiagnosticPayload = false;
      offset = end + (end === bell ? 1 : 2);
      continue;
    }
    const start = data.indexOf(prefix, offset);
    if (start < 0) break;
    containsGraphics = true;
    terminalFpasotermGraphicsDiagnosticPayload = true;
    offset = start + prefix.length;
  }
  return containsGraphics;
}

function containsTerminalGraphicsPayload(data) {
  return containsKittyGraphicsPayload(data)
    || containsSixelGraphicsPayload(data)
    || containsFpasotermGraphicsPayload(data);
}

// Restores local xterm display state after a full-screen program leaves the
// primary screen in DEC graphics or a non-default SGR state. The display reset
// is local, then Ctrl+L asks the interactive shell to redraw its prompt.
function resetTerminalDisplayState() {
  if (!term) {
    return;
  }
  terminalModeSequenceTail = '';
  terminalKittyDiagnosticPayload = false;
  terminalSixelDiagnosticPayload = false;
  terminalFpasotermGraphicsDiagnosticPayload = false;
  pendingFpasotermGraphicsOsc.length = 0;
  resetTerminalImageAddons();
  setTerminalGraphicsZoomVisible(false);
  clearImePreedit();
  const textarea = terminalElement.querySelector('.xterm-helper-textarea');
  // Blur first to cancel a pending browser composition (for example GTK's
  // Ctrl+Shift+U Unicode input) before returning keyboard focus to xterm.
  textarea?.blur();
  if (textarea) {
    textarea.value = '';
  }
  // A forced kill can interrupt a Kitty APC/OSC payload halfway through.
  // Resetting only with CSI bytes is insufficient because xterm.js may still
  // be inside that parser state and treat the reset as image payload. Reset
  // the parser/buffer first, then send the screen-mode cleanup sequence.
  term.reset();
  term.write('\x18\x1a\x1b[?1049l\x1b[?1047l\x1b[?47l\x1b(B\x1b[0m\x1b[2J\x1b[H\x1b[?25h', () => {
    focusTerminalInput();
    sendTerminalInput('\x0c', 'terminal display reset prompt redraw');
  });
  showDiagnostic('terminal display state reset and screen cleared; requested shell prompt redraw');
}

function queueTerminalOutput(data) {
  const normalizedData = normalizeTerminalStateAfterAlternateScreenExit(normalizeJapaneseTerminalText(data));
  // A terminal-browser frame arrives as many large Kitty APC chunks. Logging
  // every base64 chunk and running canvas diagnostics for each one can become
  // more expensive than rendering the frame itself under --console-diagnostics.
  const containsTerminalGraphics = containsTerminalGraphicsPayload(normalizedData);
  // Controls are shown by handleTerminalGraphicsActiveChange only after the
  // addon has created a real placement. A capability query is also a Kitty APC
  // but must not suspend terminal link handling or leave an orphaned Zoom UI.
  if (!containsTerminalGraphics) {
    showDebugDiagnostic(`renderer terminal data bytes=${normalizedData.length} preview=${printableDiagnosticData(normalizedData).slice(0, 160)}`);
  }
  processRuntimeOsc(normalizedData);
  mirrorTerminalData(normalizedData);
  term.write(normalizedData, () => {
    // The OSC bridge's placement is anchored at the terminal cursor. Run it
    // after xterm has consumed the adjacent CSI H rather than before this
    // queued write, otherwise a frame can inherit the previous status row.
    flushFpasotermGraphicsOsc();
    removeXtermVisualOverlays();
    if (!containsTerminalGraphics) {
      logXtermCanvasDiagnostics();
      logXtermTextDiagnostics();
      showDebugDiagnostic(`renderer terminal write parsed bytes=${normalizedData.length}`);
    }
    schedulePluginsReadyAfterTerminalOutput(180);
  });
}

// Mirrors PTY output outside xterm.js so renderer delivery can be verified.
function mirrorTerminalData(data) {
  if (!debugKeys || !terminalMirrorElement || !terminalMirrorTextElement) {
    return;
  }

  terminalMirrorText += printableDiagnosticData(data);
  if (terminalMirrorText.length > 6000) {
    terminalMirrorText = terminalMirrorText.slice(-6000);
  }
  terminalMirrorTextElement.textContent = terminalMirrorText;
  terminalMirrorTextElement.scrollTop = terminalMirrorTextElement.scrollHeight;
  if (!terminalMirrorDismissed) {
    terminalMirrorElement.hidden = false;
  }
}

// Writes a visible startup error into the terminal area when the backend fails.
function showTerminalError(message) {
  console.error(message);
  if (term) {
    term.writeln('');
    term.writeln(message);
    return;
  }

  terminalElement.textContent = message;
  terminalElement.classList.add('terminal-error');
}

// Sends terminal input as emitted by xterm.js. A very narrow IME guard handles
// only a confirmed duplicate directly following a composition commit.
function sendTerminalInput(data, source = 'input') {
  const guardResult = source === 'input'
    ? (imeInputGuard?.filterTerminalInput(data) || { data, action: 'pass' })
    : { data, action: 'pass' };
  if (!guardResult.data) {
    showDiagnostic(`renderer suppressed IME ${guardResult.action}`);
    return;
  }
  if (guardResult.action !== 'pass') {
    showDiagnostic(`renderer corrected IME ${guardResult.action}`);
  }
  // A real user action acknowledges a retained OSC 7501 done/error report.
  // Protocol replies use writeTerminal directly and never reach this path.
  acknowledgeOsc7501Completion();
  showDebugDiagnostic(`renderer terminal ${source} bytes=${guardResult.data.length} data=${JSON.stringify(guardResult.data)} codepoints=${Array.from(guardResult.data).map((character) => `U+${character.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`).join(',')}`);
  window.fpasoterm.writeTerminal(guardResult.data).catch((error) => {
    showTerminalError(`terminal write failed: ${error}`);
  });
}

// Converts OS clipboard text into terminal paste input.
function normalizePasteText(text) {
  return String(text || '').replace(/\r\n/g, '\r').replace(/\n/g, '\r');
}

// Uses the native pasteboard on macOS because it preserves UTF-8 text more
// reliably than some WebKit clipboard bridges for Japanese filenames.
function isMacPlatform() {
  return /Mac/i.test(navigator.platform || navigator.userAgent || '');
}

// Reads the OS clipboard in a user-triggered event and sends it to the shell.
// On Linux/ChromeOS, use the shared WebView clipboard first and fall back to
// the native X11/Wayland reader only if the WebView clipboard is unavailable.
// The known-issues clipboard matrix documents the currently unresolved herdr
// native-copy case; do not change this order without updating that matrix.
async function pasteClipboardToTerminal({ localOnly = false } = {}) {
  const errors = [];
  let text = '';
  let source = '';
  const readers = localOnly
    ? [['local OS clipboard', async () => window.fpasoterm.readClipboard()]]
    : isMacPlatform()
    ? [
      ['native macOS clipboard', async () => window.fpasoterm.readClipboard()],
      ['WebView clipboard fallback', async () => navigator.clipboard?.readText?.() || ''],
    ]
    : [
      ['shared WebView clipboard', async () => navigator.clipboard?.readText?.() || ''],
      ['native X11/Wayland clipboard fallback', async () => window.fpasoterm.readClipboard()],
    ];
  for (const [readerSource, read] of readers) {
    if (text) {
      break;
    }
    try {
      text = await read();
      if (text) {
        source = readerSource;
      }
    } catch (error) {
      errors.push(`${readerSource}: ${error}`);
    }
  }

  if (!text) {
    if (errors.length) {
      showDiagnostic(`terminal paste failed: ${errors.join('; ')}`);
    }
    showDiagnostic('terminal paste skipped: clipboard is empty');
    if (localOnly) throw new Error(errors.join('; ') || 'Local clipboard is empty');
    return;
  }
  // Do not log clipboard content. The source and byte count are sufficient to
  // distinguish stale local selections from the shared desktop clipboard.
  showDiagnostic(`terminal paste source=${source} bytes=${text.length}`);
  sendTerminalInput(normalizePasteText(text), 'paste');
}

// Writes text through the WebView clipboard path used by the host desktop.
async function writeBrowserClipboardText(text) {
  if (!navigator.clipboard) {
    throw new Error('navigator.clipboard is unavailable');
  }
  if (typeof navigator.clipboard.write === 'function' && typeof window.ClipboardItem === 'function') {
    const item = new window.ClipboardItem({
      'text/plain': new Blob([text], { type: 'text/plain' }),
    });
    await navigator.clipboard.write([item]);
    return;
  }
  await navigator.clipboard.writeText(text);
}

// Writes text to both host WebView and backend clipboard paths when possible.
async function writeClipboardText(text) {
  const value = String(text || '');
  if (!value) {
    return 0;
  }

  const errors = [];
  let wrote = false;
  if (isMacPlatform()) {
    try {
      await window.fpasoterm.writeClipboard(value);
      return value.length;
    } catch (error) {
      throw new Error(`macOS pasteboard write failed: ${error}`);
    }
  }
  try {
    await writeBrowserClipboardText(value);
    wrote = true;
  } catch (browserError) {
    errors.push(`browser clipboard: ${browserError}`);
    showDiagnostic(`browser clipboard write failed: ${browserError}`);
  }

  try {
    await window.fpasoterm.writeClipboard(value);
    wrote = true;
  } catch (backendError) {
    errors.push(`backend clipboard: ${backendError}`);
    showDiagnostic(`backend clipboard write failed: ${backendError}`);
  }

  if (!wrote) {
    throw new Error(errors.join('; '));
  }
  return value.length;
}

// Returns the current selected terminal text, if any.
function selectedTerminalText() {
  if (!term || typeof term.hasSelection !== 'function' || !term.hasSelection()) {
    return '';
  }
  return term.getSelection();
}

// Returns diagnostics/log text when the panel has a focused text selection.
function selectedDiagnosticsClipboardText() {
  if (diagnosticsPanel.hidden) {
    return '';
  }
  const start = diagnosticsElement.selectionStart;
  const end = diagnosticsElement.selectionEnd;
  if (!Number.isInteger(start) || !Number.isInteger(end) || end <= start) {
    return '';
  }
  return diagnosticsElement.value.slice(start, end);
}

// Selects the text source that should be copied by a user copy gesture.
function selectedClipboardText() {
  return selectedDiagnosticsClipboardText() || selectedTerminalText();
}

// Returns a stable absolute xterm buffer position rather than a viewport row.
// baseY changes while terminal output scrolls, whereas the selection API uses
// absolute buffer rows.
function terminalCursorBufferPosition() {
  const buffer = term?.buffer?.active;
  if (!buffer || !Number.isInteger(buffer.cursorX) || !Number.isInteger(buffer.cursorY) || !term?.cols) {
    return null;
  }
  return {
    column: Math.max(0, Math.min(buffer.cursorX, term.cols - 1)),
    row: Math.max(0, buffer.baseY + buffer.cursorY),
    columns: term.cols,
  };
}

// Marks the terminal cursor for keyboard-only selection. Selecting one cell
// makes the mark visible without adding a second cursor or modifying PTY data.
function setTerminalKeyboardCopyMark() {
  const position = terminalCursorBufferPosition();
  if (!position || typeof term.select !== 'function') {
    showDiagnostic('terminal keyboard copy mark skipped: terminal buffer is unavailable');
    return false;
  }
  terminalKeyboardCopyMark = position;
  term.select(position.column, position.row, 1);
  showDiagnostic(`terminal keyboard copy mark set row=${position.row} column=${position.column}`);
  return true;
}

// Converts the marked/cursor endpoints to xterm's linear selection length.
// xterm select() accepts a range spanning wrapped and physical buffer lines.
function selectTerminalKeyboardCopyRange() {
  const mark = terminalKeyboardCopyMark;
  const cursor = terminalCursorBufferPosition();
  if (!mark || !cursor || mark.columns !== cursor.columns || typeof term.select !== 'function') {
    return false;
  }
  const markIndex = mark.row * mark.columns + mark.column;
  const cursorIndex = cursor.row * cursor.columns + cursor.column;
  const start = markIndex <= cursorIndex ? mark : cursor;
  const length = Math.abs(cursorIndex - markIndex) + 1;
  term.select(start.column, start.row, length);
  terminalKeyboardCopyMark = null;
  showDiagnostic(`terminal keyboard copy range selected cells=${length}`);
  return true;
}

// Copies the current xterm.js selection to the OS clipboard.
async function copyTerminalSelection() {
  const text = selectedClipboardText();
  if (!text) {
    showDiagnostic('terminal copy skipped: no selection');
    return 0;
  }
  const copiedLength = await writeClipboardText(text);
  showDiagnostic(`selection copied bytes=${copiedLength}`);
  return copiedLength;
}

// Copy exactly the current viewport, including alternate-screen TUIs such as
// coding agents. Soft-wrapped rows are joined; off-screen scrollback is not
// included. A user gesture is required before writing to the host clipboard.
function visibleTerminalText(terminal) {
  const buffer = terminal?.buffer?.active;
  if (!buffer || !Number.isInteger(terminal.rows) || terminal.rows < 1) return '';
  const first = Number.isInteger(buffer.viewportY) ? buffer.viewportY : buffer.baseY;
  if (!Number.isInteger(first) || first < 0) return '';
  const lines = [];
  for (let row = 0; row < terminal.rows; row += 1) {
    const line = buffer.getLine(first + row);
    if (!line) continue;
    const next = buffer.getLine(first + row + 1);
    const wraps = row + 1 < terminal.rows && next?.isWrapped;
    // A width-two glyph that cannot fit in the final column wraps with an
    // empty placeholder cell. Preserve real spaces (whose getChars() is " ").
    const lastCell = wraps ? line.getCell?.(terminal.cols - 1) : null;
    const nextCell = wraps ? next.getCell?.(0) : null;
    const widePlaceholder = lastCell?.getChars() === '' && lastCell?.getWidth() === 1
      && nextCell?.getWidth() === 2;
    const content = widePlaceholder
      ? line.translateToString(false, 0, terminal.cols - 1)
      : line.translateToString(!wraps);
    if (line.isWrapped && lines.length) lines[lines.length - 1] += content;
    else lines.push(content);
  }
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  return lines.join('\n');
}

async function copyVisibleTerminalText() {
  const value = visibleTerminalText(term);
  if (!value.trim()) throw new Error('No visible terminal text to copy');
  const length = await writeClipboardText(value);
  showDiagnostic(`visible terminal text copied bytes=${length}`);
  return length;
}

// Copies a terminal link without opening it. This keeps OSC 8 URLs and paths
// usable in remote sessions without delegating untrusted output to the browser.
async function copyTerminalLink(text, kind = 'link') {
  const value = String(text || '').trim();
  if (!value) {
    return;
  }
  try {
    await writeClipboardText(value);
    showDiagnostic(`${kind} copied: ${value}`);
  } catch (error) {
    showDiagnostic(`${kind} copy failed: ${error}`);
  }
}

// Only HTTP(S) links can reach the explicit external-browser action.
function isExternalHttpUrl(value) {
  try {
    const url = new URL(String(value || '').trim());
    return (url.protocol === 'http:' || url.protocol === 'https:') && Boolean(url.host);
  } catch (_) {
    return false;
  }
}

// Keeps keyboard navigation inside the confirmation dialog.
function terminalUrlFocusItems() {
  if (!terminalUrlDialog || terminalUrlDialog.hidden) {
    return [];
  }
  return [terminalUrlCopyButton, terminalUrlOpenButton, terminalUrlCancelButton]
    .filter((element) => element && !element.hidden && !element.disabled);
}

function closeTerminalUrlDialog() {
  if (terminalUrlDialog) {
    terminalUrlDialog.hidden = true;
  }
  pendingTerminalUrl = '';
  focusTerminalInput();
}

// Opens a confirmation dialog for terminal-provided URLs instead of navigating automatically.
function showTerminalUrlDialog(value, kind = 'URL') {
  const url = String(value || '').trim();
  if (terminalLinksSuspended || !terminalGraphicsZoomElement.hidden) {
    focusTerminalInput();
    return;
  }
  if (!isExternalHttpUrl(url) || !terminalUrlDialog || !terminalUrlMessageElement) {
    copyTerminalLink(url, kind);
    return;
  }
  pendingTerminalUrl = url;
  const openingEnabled = oscSecurityConfig().osc8Open === true;
  terminalUrlMessageElement.textContent = openingEnabled
    ? `${kind} from terminal output:\n${url}\n\nCopy it, or explicitly open it in the external browser.`
    : `${kind} from terminal output:\n${url}\n\nExternal opening is disabled by [security] osc8Open = false. You can still copy the URL.`;
  terminalUrlOpenButton.hidden = !openingEnabled;
  terminalUrlDialog.hidden = false;
  terminalUrlCopyButton.focus({ preventScroll: true });
}

async function openPendingTerminalUrl() {
  const url = pendingTerminalUrl;
  if (!url || oscSecurityConfig().osc8Open !== true) {
    showDiagnostic('external URL open skipped because security.osc8Open is disabled');
    return;
  }
  try {
    await window.fpasoterm.openExternalUrl(url);
    showDiagnostic(`external URL opened after confirmation: ${url}`);
    closeTerminalUrlDialog();
  } catch (error) {
    showDiagnostic(`external URL open failed: ${error}`);
  }
}

// Registers local absolute and home-relative paths that are not covered by
// the URL addon. The terminal buffer uses 1-based link positions.
function installTerminalPathLinks() {
  if (!term || terminalLinksSuspended || terminalPathLinkDisposable
      || typeof term.registerLinkProvider !== 'function') {
    return;
  }
  const pathPattern = /(?:~\/|\/(?:[^\s'"`<>()[\]{}|]+)|[A-Za-z]:\\(?:[^\s'"`<>()[\]{}|]+))/g;
  terminalPathLinkDisposable = term.registerLinkProvider({
    provideLinks(y, callback) {
      const line = term.buffer.active.getLine(y - 1);
      const lineText = line?.translateToString(true) || '';
      const links = [];
      for (const match of lineText.matchAll(pathPattern)) {
        const text = match[0].replace(/[),;]+$/, '');
        if (!text) {
          continue;
        }
        const start = Number(match.index || 0);
        links.push({
          text,
          range: {
            start: { x: start + 1, y },
            end: { x: start + text.length, y },
          },
          activate: () => copyTerminalLink(text, 'path'),
        });
      }
      callback(links);
    },
  });
}

// Installs plain URL and OSC 8 handlers. Browser navigation is always explicit.
function installTerminalLinkHandlers() {
  if (!term || terminalLinksSuspended) {
    return;
  }
  if (!terminalWebLinksAddon && window.WebLinksAddon?.WebLinksAddon) {
    terminalWebLinksAddon = new window.WebLinksAddon.WebLinksAddon((_, uri) => {
      showTerminalUrlDialog(uri, 'URL');
    });
    term.loadAddon(terminalWebLinksAddon);
  } else if (!terminalWebLinksAddon && !window.WebLinksAddon?.WebLinksAddon) {
    showDiagnostic('xterm web links addon is unavailable');
  }
  installTerminalPathLinks();
}

function suspendTerminalLinkHandlers() {
  if (terminalLinksSuspended) return;
  terminalLinksSuspended = true;
  terminalWebLinksAddon?.dispose?.();
  terminalWebLinksAddon = null;
  terminalPathLinkDisposable?.dispose?.();
  terminalPathLinkDisposable = null;
  if (terminalUrlDialog && !terminalUrlDialog.hidden) closeTerminalUrlDialog();
}

function resumeTerminalLinkHandlers() {
  if (!terminalLinksSuspended) return;
  terminalLinksSuspended = false;
  installTerminalLinkHandlers();
}

// Returns true for editable UI controls other than xterm's hidden IME textarea.
// The xterm textarea must be treated as terminal focus so paste reaches the PTY.
function isNonTerminalEditableControl(element) {
  const terminalTextarea = terminalElement.querySelector('.xterm-helper-textarea');
  return (
    Boolean(element) &&
    element !== terminalTextarea &&
    element.matches?.('input, textarea, select, button, [contenteditable="true"]')
  );
}

// Global shortcuts must not consume ordinary text typed into dialogs or panels.
function isTextEntryControl(element) {
  const terminalTextarea = terminalElement.querySelector('.xterm-helper-textarea');
  return (
    Boolean(element) &&
    element !== terminalTextarea &&
    element.matches?.('input, textarea, select, [contenteditable="true"]')
  );
}

// Installs explicit paste handling for desktop webviews where xterm defaults can be skipped.
function installTerminalPasteHandlers() {
  let terminalPasteFallbackTimer = null;

  // Keep Ctrl+C available when a terminal graphics layer has displaced xterm focus.
  // Normal xterm input handles it while the helper textarea owns focus, so this
  // capture listener only provides the otherwise-unreachable fallback path.
  window.addEventListener('keydown', (event) => {
    const isInterrupt =
      event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      !event.metaKey &&
      event.key.toLowerCase() === 'c';
    if (!isInterrupt) {
      return;
    }

    const textarea = terminalElement.querySelector('.xterm-helper-textarea');
    if (document.activeElement === textarea) {
      return;
    }

    const activeElement = document.activeElement;
    if (isNonTerminalEditableControl(activeElement)) {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
    sendTerminalInput('\x03', 'interrupt fallback');
    setTimeout(focusTerminalInput, 0);
  }, true);

  // Let the native WebView create a paste event first. Some WebKitGTK builds do
  // not dispatch it for Ctrl+Shift+V, so use the API fallback only after a short
  // wait. The paste handler below validates through the native selection before
  // accepting clipboardData because an X11 owner can be newer than WebKitGTK.
  window.addEventListener('keydown', (event) => {
    const isPaste = matchesKeybinding(event, 'paste');
    if (!isPaste) {
      return;
    }
    const activeElement = document.activeElement;
    if (isNonTerminalEditableControl(activeElement)) {
      return;
    }
    if (terminalPasteFallbackTimer) {
      clearTimeout(terminalPasteFallbackTimer);
    }
    terminalPasteFallbackTimer = setTimeout(() => {
      terminalPasteFallbackTimer = null;
      pasteClipboardToTerminal().catch((error) => {
        showDiagnostic(`terminal paste fallback failed: ${error}`);
      });
      focusTerminalInput();
    }, 120);
  }, true);

  const handleTerminalPaste = (event) => {
    if (terminalPasteFallbackTimer) {
      clearTimeout(terminalPasteFallbackTimer);
      terminalPasteFallbackTimer = null;
    }
    const activeElement = document.activeElement;
    if (isNonTerminalEditableControl(activeElement)) {
      return;
    }
    event.preventDefault();
    // Do not trust an already-created WebView paste payload here: after a local
    // terminal copy it can contain the previous host clipboard value. The native
    // reader checks X11 UTF8_STRING first and falls back to WebView clipboard.
    event.stopImmediatePropagation();
    pasteClipboardToTerminal().catch((error) => {
      showDiagnostic(`terminal paste failed: ${error}`);
    });
  };
  // Capture at the window so paste still works if a visual layer displaced focus.
  window.addEventListener('paste', handleTerminalPaste, true);

  terminalElement.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    if (term?.hasSelection?.()) {
      copyTerminalSelection().catch((error) => {
        showDiagnostic(`terminal context copy failed: ${error}`);
      });
      return;
    }
    pasteClipboardToTerminal().catch((error) => {
      showDiagnostic(`terminal context paste failed: ${error}`);
    });
  });

  // xterm can consume its target-phase key event before a bubbling window
  // listener sees it. Capture Copy at the window just like Paste, so the
  // configured Ctrl+Shift+C shortcut reaches the same clipboard path as the
  // visible menu action on every WebView platform.
  window.addEventListener('keydown', (event) => {
    const isKeyboardCopyMark =
      event.ctrlKey &&
      event.shiftKey &&
      !event.altKey &&
      !event.metaKey &&
      event.code === 'Space';
    if (isKeyboardCopyMark) {
      if (isTextEntryControl(event.target) || !diagnosticsPanel.hidden) {
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      setTerminalKeyboardCopyMark();
      focusTerminalInput();
      return;
    }

    const isCopyShortcut = matchesKeybinding(event, 'copy');
    if (isCopyShortcut && terminalKeyboardCopyMark) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (selectTerminalKeyboardCopyRange()) {
        copyTerminalSelection().catch((error) => {
          showDiagnostic(`terminal keyboard range copy failed: ${error}`);
        });
      } else {
        showDiagnostic('terminal keyboard range copy skipped: mark is no longer available');
      }
      return;
    }
    if (isCopyShortcut && selectedClipboardText()) {
      event.preventDefault();
      // The clipboard write is started directly from this trusted key gesture.
      // Do not let xterm subsequently consume or forward Ctrl+Shift+C to the
      // shell after the host copy has already been requested.
      event.stopImmediatePropagation();
      copyTerminalSelection().catch((error) => {
        showDiagnostic(`terminal copy failed: ${error}`);
      });
      return;
    }

    if (isTextEntryControl(event.target)) {
      return;
    }

    const isNewWindowShortcut = matchesKeybinding(event, 'newWindow');
    if (isNewWindowShortcut) {
      event.preventDefault();
      event.stopPropagation();
      window.fpasoterm.newWindow?.().catch((error) => showDiagnostic(`new window failed: ${error}`));
      return;
    }

    if (matchesKeybinding(event, 'openCwd')) {
      event.preventDefault();
      event.stopPropagation();
      openWindowAtCurrentDirectory();
      return;
    }

    const isArrangeShortcut = matchesKeybinding(event, 'tile');
    if (isArrangeShortcut) {
      event.preventDefault();
      event.stopPropagation();
      window.fpasoterm.arrangeWindows?.(getAvailableScreenBounds())
        .then((message) => showDiagnostic(message))
        .catch((error) => showDiagnostic(`window arrange failed: ${error}`));
      return;
    }

    const isBroadcastShortcut = matchesKeybinding(event, 'broadcast');
    if (isBroadcastShortcut) {
      event.preventDefault();
      event.stopPropagation();
      openTerminalBroadcastDialog().catch((error) => showDiagnostic(`terminal broadcast dialog failed: ${error}`));
      return;
    }

    const isKillShortcut = matchesKeybinding(event, 'kill');
    if (isKillShortcut) {
      event.preventDefault();
      event.stopPropagation();
      window.fpasoterm.killTerminal().then(() => {
        resetTerminalDisplayState();
        showDiagnostic('terminal kill requested');
      }).catch((error) => {
        showDiagnostic(`terminal kill failed: ${error}`);
      });
      return;
    }

    if (matchesKeybinding(event, 'terminalReset')) {
      event.preventDefault();
      event.stopPropagation();
      resetTerminalDisplayState();
      return;
    }

    const isCloseAllShortcut = matchesKeybinding(event, 'closeAll');
    if (isCloseAllShortcut) {
      event.preventDefault();
      event.stopPropagation();
      requestCloseAllWindows();
      return;
    }

    const isPasteShortcut = matchesKeybinding(event, 'paste');
    if (!isPasteShortcut) {
      return;
    }
    // The capture handler schedules a fallback. Do not cancel the native paste
    // action here or ChromeOS cannot provide event.clipboardData to the terminal.
  }, true);

  window.addEventListener('copy', (event) => {
    const text = selectedClipboardText();
    if (!text) {
      return;
    }
    event.preventDefault();
    event.clipboardData?.setData('text/plain', text);
    event.clipboardData?.setData('text', text);
    // Keep ordinary browser copy gestures on the exact same browser-plus-native
    // route as Ctrl+Shift+C and the toolbar Copy action.
    writeClipboardText(text).then(() => {
      showDiagnostic(`selection copied via copy event bytes=${text.length}`);
    }).catch((error) => {
      showDiagnostic(`copy event clipboard write failed: ${error}`);
    });
  });
}

// Resolves OSC controls without accepting unsupported values from terminal output.
function oscSecurityConfig() {
  return mergeConfig(fallbackConfig.security, appConfig.security || {});
}

// OSC 7501 is an advisory status protocol. Accepting a report changes only
// the local titlebar marker; it never causes a command, notification, or
// terminal input other than the fixed capability-query reply.
function osc7501Enabled() {
  return oscSecurityConfig().osc7501 !== false;
}

// Decodes the protocol's optional base64 text fields. Their content is
// untrusted, so malformed UTF-8 and every control character reject the whole
// report before it can affect the displayed state.
function decodeOsc7501Text(value, maximumBytes) {
  const encoded = String(value || '').trim();
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(encoded)) {
    return null;
  }
  const unpadded = encoded.replace(/=+$/, '');
  if (unpadded.length % 4 === 1) {
    return null;
  }
  try {
    const binary = atob(`${unpadded}${'='.repeat((4 - (unpadded.length % 4)) % 4)}`);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    if (bytes.length > maximumBytes) {
      return null;
    }
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return /[\u0000-\u001f\u007f-\u009f]/.test(text) ? null : text;
  } catch (_) {
    return null;
  }
}

// Parses one OSC 7501 report without trusting any presentation field. Unknown
// pairs are intentionally ignored so later protocol revisions remain safe.
function parseOsc7501Report(payload) {
  const text = String(payload || '');
  if (new TextEncoder().encode(text).length > OSC7501_MAX_REPORT_BYTES) {
    return null;
  }
  const fields = {};
  for (const pair of text.split(':')) {
    const separator = pair.indexOf('=');
    if (separator === -1) {
      continue;
    }
    const key = pair.slice(0, separator).trim();
    const value = pair.slice(separator + 1).trim();
    if (key === 'id' && !/^[A-Za-z0-9_.-]{1,32}(?:\/[A-Za-z0-9_.-]{1,32}){0,7}$/.test(value)) {
      return null;
    }
    if ((key === 'title' || key === 'msg') && decodeOsc7501Text(value, key === 'title' ? 192 : 2048) === null) {
      return null;
    }
    if (!/^[a-z]{1,16}$/.test(key) || !/^[A-Za-z0-9_.,+/=-]*$/.test(value)) {
      continue;
    }
    fields[key] = value;
  }
  const state = fields.state;
  if (!['idle', 'working', 'blocked', 'done', 'error', 'clear'].includes(state)) {
    return null;
  }
  const id = fields.id || '';
  if (id && !/^[A-Za-z0-9_.-]{1,32}(?:\/[A-Za-z0-9_.-]{1,32}){0,7}$/.test(id)) {
    return null;
  }
  if (state === 'clear') {
    return { state, id };
  }
  const app = fields.app || '';
  if (app && !/^[A-Za-z0-9_.+-]{1,32}$/.test(app)) {
    return null;
  }
  const kind = ['permission', 'question', 'auth'].includes(fields.kind) ? fields.kind : '';
  const progress = /^(?:0|[1-9]\d?|100)$/.test(fields.progress || '')
    ? Number(fields.progress)
    : null;
  const title = fields.title === undefined ? '' : decodeOsc7501Text(fields.title, 192);
  const message = fields.msg === undefined ? '' : decodeOsc7501Text(fields.msg, 2048);
  if (title === null || message === null) {
    return null;
  }
  return { state, id, app, kind, progress, title, message };
}

// Removes invisible direction controls before an untrusted status is used in a
// tooltip. The titlebar never inserts terminal-provided status with HTML.
function safeOsc7501DisplayText(value, maximumLength = 256) {
  return String(value || '')
    .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maximumLength);
}

function clearOsc7501ProgramStatus(id = '') {
  if (!id) {
    terminalProgramStatusRecords.clear();
    return;
  }
  const prefix = `${id}/`;
  for (const recordId of terminalProgramStatusRecords.keys()) {
    if (recordId === id || recordId.startsWith(prefix)) {
      terminalProgramStatusRecords.delete(recordId);
    }
  }
}

function rememberOsc7501ProgramStatus(report) {
  if (!terminalProgramStatusRecords.has(report.id)
    && terminalProgramStatusRecords.size >= OSC7501_MAX_RECORDS) {
    const oldest = terminalProgramStatusRecords.keys().next().value;
    if (oldest !== undefined) {
      terminalProgramStatusRecords.delete(oldest);
    }
  }
  terminalProgramStatusRecords.delete(report.id);
  terminalProgramStatusRecords.set(report.id, report);
}

// Child records inherit an app identifier from their nearest parent, matching
// the protocol's grouping rule without exposing that identifier to the UI.
function osc7501RecordApp(record) {
  let id = record.id;
  while (true) {
    const candidate = terminalProgramStatusRecords.get(id);
    if (candidate?.app) {
      return candidate.app;
    }
    const separator = id.lastIndexOf('/');
    if (separator === -1) {
      return '';
    }
    id = id.slice(0, separator);
  }
}

// Chooses the most actionable report. A reported idle state still takes
// precedence over process polling, so an agent can explicitly clear "working".
function osc7501TerminalActivityStatus() {
  if (!osc7501Enabled() || terminalProgramStatusRecords.size === 0) {
    return null;
  }
  const priority = { idle: 1, done: 2, working: 3, blocked: 4, error: 5 };
  let selected = null;
  for (const record of terminalProgramStatusRecords.values()) {
    if (!selected || priority[record.state] >= priority[selected.state]) {
      selected = record;
    }
  }
  if (!selected) {
    return null;
  }
  const app = osc7501RecordApp(selected);
  return {
    active: selected.state !== 'idle',
    kind: app.toLowerCase() === 'codex' ? 'codex' : 'command',
    state: selected.state,
    source: 'osc7501',
    message: safeOsc7501DisplayText(selected.message),
    title: safeOsc7501DisplayText(selected.title, 96),
  };
}

// Replies only to the fixed OSC 7501 capability query. No report field is
// reflected into PTY input, preventing terminal output from becoming a command
// or data exfiltration channel.
function replyToOsc7501Query() {
  window.fpasoterm?.writeTerminal?.(
    '\x1b]7501;?:states=idle,working,done,blocked,error:kinds=permission,question,auth\x1b\\',
  ).catch((error) => {
    showDiagnostic(`OSC 7501 query reply failed: ${error}`);
  });
}

function renderOsc7501OrProcessActivity(fallback = processTerminalActivityStatus) {
  renderTerminalActivityStatus(osc7501TerminalActivityStatus() || fallback);
}

function applyOsc7501ProgramStatus(value) {
  if (!osc7501Enabled()) {
    return;
  }
  if (String(value || '').trim() === '?') {
    replyToOsc7501Query();
    return;
  }
  const report = parseOsc7501Report(value);
  if (!report) {
    showDebugDiagnostic('ignored malformed OSC 7501 program-status report');
    return;
  }
  if (report.state === 'clear') {
    clearOsc7501ProgramStatus(report.id);
  } else {
    rememberOsc7501ProgramStatus(report);
  }
  renderOsc7501OrProcessActivity();
  showDebugDiagnostic(`OSC 7501 state=${report.state}${report.id ? ` id=${report.id}` : ''}`);
}

// A prompt proves that work or an input wait is over. Completion and error
// reports deliberately remain visible until the user next sends terminal input.
function clearVolatileOsc7501ProgramStatus() {
  let changed = false;
  for (const [id, report] of terminalProgramStatusRecords.entries()) {
    if (report.state === 'working' || report.state === 'blocked' || report.state === 'idle') {
      terminalProgramStatusRecords.delete(id);
      changed = true;
    }
  }
  if (changed) {
    renderOsc7501OrProcessActivity();
  }
}

function acknowledgeOsc7501Completion() {
  let changed = false;
  for (const [id, report] of terminalProgramStatusRecords.entries()) {
    if (report.state === 'done' || report.state === 'error' || report.state === 'idle') {
      terminalProgramStatusRecords.delete(id);
      changed = true;
    }
  }
  if (changed) {
    renderOsc7501OrProcessActivity();
  }
}

// Limits OSC 52 payloads before base64 decoding to avoid clipboard abuse.
function osc52MaximumBytes() {
  const configured = Number(oscSecurityConfig().osc52MaxBytes);
  return Number.isFinite(configured) ? Math.max(0, Math.min(1048576, configured)) : 65536;
}

// Decodes the base64 payload used by terminal OSC 52 clipboard commands.
function decodeOsc52Text(encodedText) {
  const binary = atob(String(encodedText || ''));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

// OSC 52 arrives as terminal output, not a WebView user gesture. WebKit may
// keep navigator.clipboard.write() pending for such requests, which would
// prevent the native clipboard fallback from ever running. Use the native
// command/GTK path directly; it is deliberately used for trusted OSC output.
async function writeOsc52ClipboardText(text) {
  const value = String(text || '');
  if (!value) {
    return 0;
  }
  await window.fpasoterm.writeOsc52Clipboard(value);
  return value.length;
}

// ChromeOS Terminal accepts OSC 52 directly, while a GUI app's asynchronous
// terminal output does not carry a browser user activation. Preserve trusted
// OSC 52 text so an explicit menu click can use the host WebView clipboard
// route without changing the terminal or multiplexer copy operation.
async function copyLastOsc52ToHostClipboard() {
  const value = lastOsc52ClipboardText;
  if (!value || oscSecurityConfig().osc52 !== 'trusted' || new TextEncoder().encode(value).length > osc52MaximumBytes()) {
    clearLastOsc52ClipboardText();
    throw new Error('no trusted OSC 52 clipboard text is available');
  }
  await writeBrowserClipboardText(value);
  showDiagnostic(`latest OSC 52 text copied to host clipboard bytes=${value.length}`);
}

function clearLastOsc52ClipboardText() {
  lastOsc52ClipboardText = '';
  if (terminalCopyLastOsc52Button) terminalCopyLastOsc52Button.disabled = true;
}

// Applies terminal OSC 52 clipboard write requests from tools such as multiplexers.
function applyOsc52Clipboard(selection, encodedText) {
  if (encodedText === '?') return;
  clearLastOsc52ClipboardText();
  if (!encodedText) {
    return;
  }
  const security = oscSecurityConfig();
  if (security.osc52 !== 'trusted') {
    showDebugDiagnostic('ignored OSC 52 clipboard request because security.osc52 is disabled');
    return;
  }
  const maxBytes = osc52MaximumBytes();
  // Base64 takes at least four characters per three decoded bytes.
  if (String(encodedText).length > Math.ceil(maxBytes / 3) * 4 + 4) {
    showDiagnostic(`ignored OSC 52 clipboard request exceeding ${maxBytes} bytes`);
    return;
  }
  try {
    const text = decodeOsc52Text(encodedText);
    if (new TextEncoder().encode(text).length > maxBytes) {
      showDiagnostic(`ignored OSC 52 clipboard request exceeding ${maxBytes} bytes`);
      return;
    }
    lastOsc52ClipboardText = text;
    if (terminalCopyLastOsc52Button) {
      terminalCopyLastOsc52Button.disabled = false;
    }
    showDiagnostic(`OSC 52 clipboard received bytes=${text.length} selection=${selection || 'clipboard'}`);
    writeOsc52ClipboardText(text).then(() => {
      showDiagnostic(`OSC 52 clipboard wrote bytes=${text.length} selection=${selection || 'clipboard'}`);
    }).catch((error) => {
      showDiagnostic(`OSC 52 clipboard write failed: ${error}`);
    });
  } catch (error) {
    showDiagnostic(`OSC 52 clipboard decode failed: ${error}`);
  }
}

// Records a shell-reported working directory without opening or inspecting it.
function applyOsc7WorkingDirectory(value) {
  if (oscSecurityConfig().osc7 !== true) {
    return;
  }
  try {
    const uri = new URL(String(value || ''));
    if (uri.protocol !== 'file:') {
      return;
    }
    const path = decodeURIComponent(uri.pathname || '');
    if (!path || path.length > 4096) {
      return;
    }
    oscSessionMetadata.cwd = path;
    oscSessionMetadata.cwdHost = uri.hostname || '';
    showDebugDiagnostic(`OSC 7 cwd updated: ${oscSessionMetadata.cwd}`);
  } catch (_) {
    showDebugDiagnostic('ignored malformed OSC 7 working-directory report');
  }
}

// Opens a separate terminal only after OSC 7 supplied a local working directory.
function openWindowAtCurrentDirectory() {
  const cwd = String(oscSessionMetadata.cwd || '').trim();
  if (!cwd) {
    showTerminalError('New CWD is unavailable until the shell reports its current directory. Wait for the prompt, then try again.');
    showDiagnostic('new CWD window skipped: no local OSC 7 current directory was reported by the shell');
    return;
  }
  window.fpasoterm.newWindowAtCwd(cwd, oscSessionMetadata.cwdHost)
    .then((message) => showDiagnostic(message))
    .catch((error) => showDiagnostic(`new CWD window failed: ${error}`));
}

// Tracks OSC 133 shell integration markers for diagnostics and future log views.
function applyOsc133ShellIntegration(value) {
  if (oscSecurityConfig().osc133 !== true) {
    return;
  }
  const [marker, detail = ''] = String(value || '').split(';', 2);
  const normalized = marker.trim().toUpperCase();
  if (!['A', 'B', 'C', 'D', 'E', 'F', 'G'].includes(normalized)) {
    return;
  }
  oscSessionMetadata.lastMarker = normalized;
  if (normalized === 'C') {
    oscSessionMetadata.commandState = 'running';
    oscSessionMetadata.lastExitCode = '';
  } else if (normalized === 'D') {
    oscSessionMetadata.commandState = 'idle';
    oscSessionMetadata.lastExitCode = detail.trim();
  } else if (normalized === 'A') {
    oscSessionMetadata.commandState = 'prompt';
    clearVolatileOsc7501ProgramStatus();
  }
  showDebugDiagnostic(`OSC 133 marker=${normalized}${detail ? ` detail=${detail}` : ''}`);
}

// Limits OSC 9/99 notifications because terminal output is not a trusted UI channel.
function oscNotificationMinimumInterval() {
  const configured = Number(oscSecurityConfig().oscNotificationMinIntervalMs);
  return Number.isFinite(configured) ? Math.max(1000, Math.min(60000, configured)) : 5000;
}

function normalizedOscNotificationText(value) {
  return String(value || '')
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 512);
}

// Sends an opt-in, rate-limited desktop notification for OSC 9/99 output.
async function applyOscNotification(sequence, value) {
  if (oscSecurityConfig().oscNotifications !== true) {
    return;
  }
  const text = normalizedOscNotificationText(value);
  if (!text) {
    return;
  }
  const now = Date.now();
  if (now - lastOscNotificationAt < oscNotificationMinimumInterval()) {
    showDebugDiagnostic(`ignored OSC ${sequence} notification due to rate limit`);
    return;
  }
  const notification = window.__TAURI__?.notification;
  if (!notification?.isPermissionGranted || !notification?.requestPermission || !notification?.sendNotification) {
    showDiagnostic(`OSC ${sequence} notification is unavailable in this runtime`);
    return;
  }
  try {
    let granted = await notification.isPermissionGranted();
    if (!granted) {
      granted = (await notification.requestPermission()) === 'granted';
    }
    if (!granted) {
      showDiagnostic(`OSC ${sequence} notification permission was not granted`);
      return;
    }
    await notification.sendNotification({ title: 'fpasoterm', body: text });
    lastOscNotificationAt = now;
    oscSessionMetadata.lastNotification = new Date(now).toISOString();
    showDebugDiagnostic(`OSC ${sequence} notification delivered`);
  } catch (error) {
    showDiagnostic(`OSC ${sequence} notification failed: ${error}`);
  }
}

// Deep-merges renderer fallback settings with main-process settings.
function mergeConfig(base, override) {
  if (!override || typeof override !== 'object' || Array.isArray(override)) {
    return base;
  }

  const merged = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const baseValue = base[key];
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      baseValue &&
      typeof baseValue === 'object' &&
      !Array.isArray(baseValue)
    ) {
      merged[key] = mergeConfig(baseValue, value);
    } else {
      merged[key] = value;
    }
  }
  return merged;
}

// Fetches the resolved config and plugin URLs exposed by the backend API.
async function loadRuntimeConfig() {
  try {
    const runtimeConfig = await window.fpasoterm.getConfig();
    appConfig = mergeConfig(fallbackConfig, runtimeConfig.config || {});
    activeConfigPath = String(runtimeConfig.configPath || '');
    debugKeys = debugKeys || runtimeConfig.diagnostics?.debugKeys || runtimeConfig.diagnostics?.consoleDiagnostics;
    pluginActivity = pluginActivity || runtimeConfig.diagnostics?.pluginActivity === true;
    if (pluginActivity) {
      showPluginCommandStatus('plugin activity enabled');
    }
    pluginUrls = Array.isArray(runtimeConfig.pluginUrls) ? runtimeConfig.pluginUrls : [];
    pendingPluginCommand = normalizePluginCommandRequest(runtimeConfig.pluginCommand);
    applyUiLocale();
    showDiagnostic(`renderer loaded config ${runtimeConfig.configPath}`);
    showDiagnostic(
      `renderer resolved config title=${appConfig.window?.title || ''} titlebarColor=${appConfig.window?.titlebarColor || ''} shell=${appConfig.terminal?.shell || ''}`,
    );
  } catch (error) {
    console.error(`renderer failed to load config: ${error.stack || error.message || error}`);
    appConfig = fallbackConfig;
    pluginUrls = [];
  }
}

// The launcher/backend validates this request first.  The renderer still
// accepts only an ID that a trusted local plugin registered after loading.
function normalizePluginCommandRequest(value) {
  const id = String(value?.id || '').trim();
  if (!isPluginCommandSelector(id)) return null;
  return { id, args: value.args === undefined ? null : value.args };
}

function isPluginCommandSelector(value) {
  return /^[A-Za-z][A-Za-z0-9._:-]{0,79}$/.test(value)
    || /^[A-Za-z0-9][A-Za-z0-9._-]*(?:\/[A-Za-z0-9][A-Za-z0-9._-]*)+(?::[A-Za-z][A-Za-z0-9._:-]{0,79})?$/.test(value);
}

// Applies window-level visual settings that affect the renderer surface.
function applyWindowAppearance() {
  const windowConfig = appConfig.window || {};
  document.documentElement.classList.toggle('frameless-window', windowConfig.frame === false);
  const background = windowConfig.backgroundColor || fallbackConfig.window.backgroundColor;
  const title = windowConfig.title || fallbackConfig.window.title;
  const titlebarColor = windowConfig.titlebarColor || fallbackConfig.window.titlebarColor;
  document.documentElement.style.background = background;
  document.body.style.background = background;
  updateTerminalGutterBackground();
  document.title = title;
  if (windowTitleElement) {
    windowTitleElement.textContent = title;
  }
  document.documentElement.style.setProperty('--titlebar-background', titlebarColor);
  showDebugDiagnostic(`renderer applied window title=${title} titlebarColor=${titlebarColor}`);
}

// Normalizes opacity values to the CSS alpha range.
function normalizeOpacity(value) {
  const opacity = Number(value);
  if (!Number.isFinite(opacity)) {
    return undefined;
  }
  return Math.max(0, Math.min(1, opacity));
}

// Returns a color with the requested alpha for common rgb/rgba/hex config values.
function colorWithOpacity(color, opacity) {
  const alpha = normalizeOpacity(opacity);
  const source = String(color || '').trim();
  if (alpha === undefined || !source) {
    return source;
  }

  const rgbMatch = source.match(/^rgba?\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)(?:\s*,\s*[0-9.]+)?\s*\)$/i);
  if (rgbMatch) {
    return `rgba(${Number(rgbMatch[1])}, ${Number(rgbMatch[2])}, ${Number(rgbMatch[3])}, ${alpha})`;
  }

  const shortHex = source.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i);
  if (shortHex) {
    const red = parseInt(`${shortHex[1]}${shortHex[1]}`, 16);
    const green = parseInt(`${shortHex[2]}${shortHex[2]}`, 16);
    const blue = parseInt(`${shortHex[3]}${shortHex[3]}`, 16);
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
  }

  const hex = source.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (hex) {
    return `rgba(${parseInt(hex[1], 16)}, ${parseInt(hex[2], 16)}, ${parseInt(hex[3], 16)}, ${alpha})`;
  }

  return source;
}

// Builds a terminal theme whose background alpha follows terminal.backgroundOpacity.
function terminalThemeWithOpacity(terminalConfig) {
  const theme = { ...(terminalConfig.theme || {}) };
  if (terminalConfig.backgroundOpacity !== undefined && theme.background) {
    theme.background = colorWithOpacity(theme.background, terminalConfig.backgroundOpacity);
  }
  return theme;
}

function updateTerminalGutterBackground() {
  const theme = terminalThemeWithOpacity(appConfig.terminal || {});
  document.documentElement.style.setProperty(
    '--terminal-gutter-background',
    theme.background || fallbackConfig.terminal.theme.background,
  );
}

// Applies runtime terminal options that xterm.js supports changing after open.
function applyTerminalAppearance() {
  if (!term) {
    return;
  }

  const terminalConfig = appConfig.terminal || {};
  for (const key of [
    'cursorBlink',
    'cursorStyle',
    'fontFamily',
    'fontSize',
    'lineHeight',
    'minimumContrastRatio',
    'rescaleOverlappingGlyphs',
    'scrollback',
  ]) {
    if (terminalConfig[key] !== undefined) {
      term.options[key] = terminalConfig[key];
    }
  }
  term.options.theme = terminalThemeWithOpacity(terminalConfig);
  updateTerminalGutterBackground();
  scheduleDeferredFitAndResize();
}

// Applies a freshly loaded config to the live window and terminal.
async function applyRuntimeConfig(runtimeConfig) {
  appConfig = mergeConfig(fallbackConfig, runtimeConfig.config || {});
  activeConfigPath = String(runtimeConfig.configPath || activeConfigPath);
  configureImeInputGuard();
  applyUiLocale();
  pluginUrls = Array.isArray(runtimeConfig.pluginUrls) ? runtimeConfig.pluginUrls : [];
  applyWindowAppearance();
  applyTerminalAppearance();

  const width = Number(appConfig.window?.width);
  const height = Number(appConfig.window?.height);
  if (Number.isInteger(width) && Number.isInteger(height) && width > 0 && height > 0) {
    await window.fpasoterm.setWindowBounds({ width, height });
    await afterNextPaint();
    fitAndResize();
    scheduleWindowStateSave();
  }

  showDiagnostic(`runtime config applied ${runtimeConfig.configPath}`);
}

// Loads and applies a config.toml path while the current terminal session keeps running.
async function applyRuntimeConfigPath(configPath) {
  const normalizedPath = String(configPath || '').trim();
  if (!normalizedPath) {
    showDiagnostic('ignored empty runtime config path');
    return;
  }

  try {
    const runtimeConfig = await window.fpasoterm.applyConfigPath(normalizedPath);
    await applyRuntimeConfig(runtimeConfig);
  } catch (error) {
    showDiagnostic(`runtime config apply failed path=${normalizedPath}: ${error}`);
  }
}

// Updates both the browser document title and the visible custom titlebar text.
function setRuntimeWindowTitle(title, options = {}) {
  const normalizedTitle = String(title || '').trim();
  if (!normalizedTitle) {
    return;
  }
  if (appConfig.window?.titleLocked && !options.force) {
    showDebugDiagnostic(`ignored shell title change while title is locked: ${normalizedTitle}`);
    return;
  }

  document.title = normalizedTitle;
  if (windowTitleElement) {
    windowTitleElement.textContent = normalizedTitle;
  }
}

// Applies a runtime titlebar color when the value is a valid CSS color.
function setRuntimeTitlebarColor(color) {
  const normalizedColor = String(color || '').trim();
  if (!normalizedColor || !CSS.supports('color', normalizedColor)) {
    showDiagnostic(`ignored invalid titlebar color: ${normalizedColor}`);
    return;
  }

  document.documentElement.style.setProperty('--titlebar-background', normalizedColor);
}

// Applies fpasoterm-specific OSC 777 commands emitted by shell scripts.
function applyFpasotermOsc(command) {
  const fields = String(command || '').split(';');
  const values = {};
  for (const field of fields) {
    const separator = field.indexOf('=');
    if (separator === -1) {
      continue;
    }

    const key = field.slice(0, separator).trim();
    const value = field.slice(separator + 1).trim();
    values[key] = value;
    if (key === 'title') {
      setRuntimeWindowTitle(value, { force: true });
    } else if (key === 'titlebarColor') {
      setRuntimeTitlebarColor(value);
    } else if (key === 'opacity' || key === 'backgroundOpacity' || key === 'terminalOpacity') {
      const opacity = normalizeOpacity(value);
      if (opacity === undefined) {
        showDiagnostic(`ignored invalid terminal opacity: ${value}`);
      } else {
        appConfig = mergeConfig(appConfig, { terminal: { backgroundOpacity: opacity } });
        applyTerminalAppearance();
      }
    } else if (key === 'config' || key === 'configPath') {
      applyRuntimeConfigPath(value);
    }
  }

  if (values.log === 'start') {
    startTerminalOutputLog(values.logPath || values.path || '').catch((error) => {
      showDiagnostic(`terminal log start failed: ${error}`);
    });
  } else if (values.log === 'stop') {
    stopTerminalOutputLog().catch((error) => {
      showDiagnostic(`terminal log stop failed: ${error}`);
    });
  }
}

// Watches PTY output for runtime OSC commands before xterm draws it.
function processRuntimeOsc(data) {
  // Incomplete OSC 52 payloads can be large. Keep their chunks and scan
  // only incoming text; join once when a terminator arrives.
  if (pendingOsc52) {
    let chunk = String(data);
    if (!chunk) return;
    const append = (part) => {
      if (part) { pendingOsc52.parts.push(part); pendingOsc52.length += part.length; }
    };
    const finish = (suffix, rest) => {
      const sequence = pendingOsc52.parts.join('') + suffix;
      pendingOsc52 = null;
      processRuntimeOsc(sequence + rest);
    };
    const interrupt = (rest) => {
      pendingOsc52 = null;
      clearLastOsc52ClipboardText();
      processRuntimeOsc(rest);
    };
    if (pendingOsc52.escaped) {
      pendingOsc52.escaped = false;
      if (chunk[0] === '\\') { finish('\x1b\\', chunk.slice(1)); return; }
      if (chunk[0] === ']' || chunk[0] === 'c') { interrupt('\x1b' + chunk); return; }
      append('\x1b');
    }
    let cursor = 0;
    for (;;) {
      const bell = chunk.indexOf('\x07', cursor);
      const escape = chunk.indexOf('\x1b', cursor);
      if (bell !== -1 && (escape === -1 || bell < escape)) {
        append(chunk.slice(0, bell));
        finish('\x07', chunk.slice(bell + 1));
        return;
      }
      if (escape === -1) { append(chunk); break; }
      if (escape + 1 === chunk.length) {
        append(chunk.slice(0, escape));
        pendingOsc52.escaped = true;
        break;
      }
      if (chunk[escape + 1] === '\\') {
        append(chunk.slice(0, escape));
        finish('\x1b\\', chunk.slice(escape + 2));
        return;
      }
      if (chunk[escape + 1] === ']' || chunk[escape + 1] === 'c') {
        interrupt(chunk.slice(escape));
        return;
      }
      cursor = escape + 1;
    }
    if (pendingOsc52.length > Math.ceil(osc52MaximumBytes() / 3) * 4 + 64) {
      const trailingEscape = pendingOsc52.escaped;
      pendingOsc52 = null;
      clearLastOsc52ClipboardText();
      pendingOscData = trailingEscape ? '\x1b' : '';
    }
    return;
  }
  pendingOscData = `${pendingOscData}${data}`;
  // An interrupted OSC must not consume a later OSC's terminator.
  // ESC ] cannot occur in an OSC 52 base64 payload.
  const oscPattern = /\x1bc|\x1b\](\d+);((?:(?!\x1b\])[\s\S])*?)(?:\x07|\x1b\\)/g;
  let match;
  let lastMatchEnd = 0;
  while ((match = oscPattern.exec(pendingOscData)) !== null) {
    // A later complete OSC may already be matched while the interrupted
    // OSC 52 is still in the skipped prefix. Clear before slicing it away.
    if (pendingOscData.slice(lastMatchEnd, match.index).includes('\x1b]52;')) {
      clearLastOsc52ClipboardText();
    }
    if (match[0] === '\x1bc') {
      clearOsc7501ProgramStatus();
      renderOsc7501OrProcessActivity();
    } else if (match[1] === '777') {
      if (String(match[2]).startsWith('graphics;v=1;')) {
        pendingFpasotermGraphicsOsc.push(match[2]);
      } else {
        applyFpasotermOsc(match[2]);
      }
    } else if (match[1] === '52') {
      const separator = match[2].indexOf(';');
      if (separator !== -1) {
        applyOsc52Clipboard(match[2].slice(0, separator), match[2].slice(separator + 1));
      }
    } else if (match[1] === '7') {
      applyOsc7WorkingDirectory(match[2]);
    } else if (match[1] === '133') {
      applyOsc133ShellIntegration(match[2]);
    } else if (match[1] === '7501') {
      applyOsc7501ProgramStatus(match[2]);
    } else if (match[1] === '9' || match[1] === '99') {
      applyOscNotification(match[1], match[2]);
    }
    lastMatchEnd = oscPattern.lastIndex;
  }

  if (lastMatchEnd > 0) {
    pendingOscData = pendingOscData.slice(lastMatchEnd);
  }
  // OSC 52 payloads are base64 and may span many PTY chunks. Keep the
  // incomplete sequence up to the configured decoded-byte limit rather than
  // applying the much smaller limit used for ordinary runtime commands.
  let osc52Start = pendingOscData.lastIndexOf('\x1b]52;');
  const firstOsc52Start = pendingOscData.indexOf('\x1b]52;');
  if (firstOsc52Start !== -1 && firstOsc52Start < osc52Start) {
    clearLastOsc52ClipboardText();
  }
  if (osc52Start !== -1) {
    const nextOsc = pendingOscData.indexOf('\x1b]', osc52Start + 2);
    if (nextOsc !== -1) {
      clearLastOsc52ClipboardText();
      pendingOscData = pendingOscData.slice(nextOsc);
      osc52Start = pendingOscData.lastIndexOf('\x1b]52;');
    }
  }
  if (osc52Start !== -1) {
    pendingOscData = pendingOscData.slice(osc52Start);
    const maxOsc52Characters = Math.ceil(osc52MaximumBytes() / 3) * 4 + 64;
    if (pendingOscData.length > maxOsc52Characters) {
      clearLastOsc52ClipboardText();
      pendingOscData = pendingOscData.slice(-64);
    } else {
      const escaped = pendingOscData.endsWith('\x1b');
      const initial = escaped ? pendingOscData.slice(0, -1) : pendingOscData;
      pendingOsc52 = { parts: [initial], length: initial.length, escaped };
      pendingOscData = '';
    }
  } else if (pendingOscData.length > 8192 || !/\x1b\](777|52|7|133|7501|9|99);/.test(pendingOscData)) {
    pendingOscData = pendingOscData.slice(-64);
  }
}

function flushFpasotermGraphicsOsc() {
  if (!pendingFpasotermGraphicsOsc.length) return;
  const pending = pendingFpasotermGraphicsOsc.splice(0);
  for (const command of pending) {
    if (!imageAddon?.receiveFpasotermOsc?.(command)) {
      showDiagnostic('fpasoterm graphics bridge is unavailable; use --backend half-block');
      break;
    }
  }
}

// Removes xterm.js visual-only overlay DOM that can appear as fixed garbled text on macOS.
function removeXtermVisualOverlays() {
  if (!terminalElement) {
    return;
  }

  for (const element of terminalElement.querySelectorAll('.xterm-accessibility, .xterm-message')) {
    element.remove();
  }
}

// Emits canvas layout information when key/debug diagnostics are enabled.
function logXtermCanvasDiagnostics() {
  if (!debugKeys || !terminalElement) {
    return;
  }

  const canvases = [...terminalElement.querySelectorAll('canvas')].map((canvas, index) => {
    const rect = canvas.getBoundingClientRect();
    const style = window.getComputedStyle(canvas);
    return [
      `canvas[${index}]`,
      `class=${canvas.className || '(none)'}`,
      `width=${canvas.width}`,
      `height=${canvas.height}`,
      `rect=${Math.round(rect.width)}x${Math.round(rect.height)}@${Math.round(rect.left)},${Math.round(rect.top)}`,
      `display=${style.display}`,
      `visibility=${style.visibility}`,
      `opacity=${style.opacity}`,
      `z=${style.zIndex}`,
    ].join(' ');
  });
  showDebugDiagnostic(`xterm canvas diagnostics count=${canvases.length} ${canvases.join(' | ')}`);
}

// Emits visible DOM nodes containing repeated W text when diagnostics are enabled.
function logXtermTextDiagnostics() {
  if (!debugKeys || !terminalElement) {
    return;
  }

  const matches = [];
  const walker = document.createTreeWalker(terminalElement, NodeFilter.SHOW_TEXT);
  while (matches.length < 12) {
    const node = walker.nextNode();
    if (!node) {
      break;
    }
    const text = node.textContent || '';
    if (!/W{3,}/.test(text)) {
      continue;
    }
    const parent = node.parentElement;
    const rect = parent?.getBoundingClientRect();
    const style = parent ? window.getComputedStyle(parent) : undefined;
    matches.push([
      `tag=${parent?.tagName || '(none)'}`,
      `class=${parent?.className || '(none)'}`,
      `text=${text.slice(0, 80)}`,
      `rect=${rect ? `${Math.round(rect.width)}x${Math.round(rect.height)}@${Math.round(rect.left)},${Math.round(rect.top)}` : '(none)'}`,
      `display=${style?.display || '(none)'}`,
      `visibility=${style?.visibility || '(none)'}`,
      `opacity=${style?.opacity || '(none)'}`,
      `z=${style?.zIndex || '(none)'}`,
    ].join(' '));
  }
  showDebugDiagnostic(`xterm text diagnostics repeated-w count=${matches.length} ${matches.join(' | ')}`);
}

// Keeps xterm accessibility/message overlays out of the DOM if xterm recreates them.
function installXtermOverlayPruner() {
  removeXtermVisualOverlays();
  if (!terminalElement || xtermOverlayObserver) {
    return;
  }

  xtermOverlayObserver = new MutationObserver(() => {
    removeXtermVisualOverlays();
  });
  xtermOverlayObserver.observe(terminalElement, {
    childList: true,
    subtree: true,
  });
}

// Creates xterm.js using the resolved terminal settings.
function createTerminal() {
  if (!terminalElement) {
    return;
  }

  const terminalOptions = { ...appConfig.terminal };
  delete terminalOptions.kittyKeyboard;

  term = new Terminal({
    ...terminalOptions,
    theme: terminalThemeWithOpacity(appConfig.terminal || {}),
    screenReaderMode: false,
    // Keep this opt-in until it is verified not to interfere with IME input.
    vtExtensions: { kittyKeyboard: appConfig.terminal?.kittyKeyboard === true },
    linkHandler: {
      activate: (_, uri) => {
        if (terminalLinksSuspended || !terminalGraphicsZoomElement.hidden) {
          focusTerminalInput();
          return;
        }
        showTerminalUrlDialog(uri, 'OSC 8 link');
      },
    },
  });
  if (typeof term.onTitleChange === 'function') {
    term.onTitleChange((title) => setRuntimeWindowTitle(title));
  }
  fitAddon = new FitAddon.FitAddon();
  term.loadAddon(fitAddon);
  const imageConfig = appConfig.terminal?.images || {};
  term.open(terminalElement);
  const graphicsEnabled = imageConfig.enabled !== false;
  const kittyGraphicsEnabled = graphicsEnabled && imageConfig.kittySupport !== false;
  const sixelGraphicsEnabled = graphicsEnabled && imageConfig.sixelSupport !== false;
  if (kittyGraphicsEnabled && window.FpasotermKittyGraphics?.KittyGraphicsAddon) {
    try {
      imageAddon = new window.FpasotermKittyGraphics.KittyGraphicsAddon({
        limits: {
          maxEncodedBytes: Math.ceil((Number(imageConfig.kittySizeLimit) || 8 * 1024 * 1024) * 4 / 3),
          maxDecodedBytes: Number(imageConfig.kittySizeLimit) || 8 * 1024 * 1024,
          maxImages: Math.min(16, Math.max(1, Number(imageConfig.storageLimit) || 8)),
          maxPlacements: Math.min(16, Math.max(1, Number(imageConfig.storageLimit) || 8)),
        },
        onDiagnostic: (message) => showDebugDiagnostic(message),
        onFrameDiagnostic: (message) => showDiagnostic(message),
        onErrorDiagnostic: (message) => showDiagnostic(message),
        onActiveChange: handleTerminalGraphicsActiveChange,
      });
      term.loadAddon(imageAddon);
      showDiagnostic('experimental bounded Kitty graphics renderer enabled (raw RGBA uses direct canvas)');
    } catch (error) {
      imageAddon = undefined;
      showDiagnostic(`Kitty graphics renderer unavailable: ${error?.message || error}`);
    }
  } else if (kittyGraphicsEnabled) {
    showDiagnostic('Kitty graphics renderer script is unavailable; terminal graphics are disabled');
  }
  if (sixelGraphicsEnabled && window.ImageAddon?.ImageAddon) {
    try {
      // The vendored addon-image SIXEL decoder is kept separate from the
      // fpasoterm Kitty overlay. Do not enable its Kitty/IIP handlers: the
      // bounded fpasoterm implementation remains authoritative for those
      // protocols, while this addon owns DCS q (SIXEL) only.
      sixelImageAddon = new window.ImageAddon.ImageAddon({
        sixelSupport: true,
        sixelSizeLimit: Math.min(
          32 * 1024 * 1024,
          Math.max(64 * 1024, Number(imageConfig.sixelSizeLimit) || 8 * 1024 * 1024),
        ),
        sixelPaletteLimit: 256,
        pixelLimit: 4 * 1024 * 1024,
        storageLimit: Math.min(16, Math.max(1, Number(imageConfig.storageLimit) || 8)),
        iipSupport: false,
        kittySupport: false,
      });
      term.loadAddon(sixelImageAddon);
      showDiagnostic('bounded SIXEL graphics renderer enabled');
    } catch (error) {
      sixelImageAddon = undefined;
      showDiagnostic(`SIXEL graphics renderer unavailable: ${error?.message || error}`);
    }
  } else if (sixelGraphicsEnabled) {
    showDiagnostic('SIXEL graphics renderer script is unavailable; SIXEL is disabled');
  }
  installTerminalLinkHandlers();
  installXtermOverlayPruner();
  logXtermCanvasDiagnostics();
  logXtermTextDiagnostics();
  showDebugDiagnostic(`terminal opened cols=${term.cols} rows=${term.rows}`);
}

// Converts a trusted file URL from the config resolver into Tauri's scoped
// asset protocol URL. This keeps local plugins compatible with the WebView CSP.
function pluginScriptSource(plugin) {
  const fileUrl = String(plugin?.url || '');
  const convertFileSrc = window.__TAURI__?.core?.convertFileSrc;
  if (!fileUrl.startsWith('file:') || typeof convertFileSrc !== 'function') {
    return fileUrl;
  }
  try {
    let filePath = decodeURIComponent(new URL(fileUrl).pathname);
    if (/^\/[A-Za-z]:\//.test(filePath)) {
      filePath = filePath.slice(1);
    }
    return convertFileSrc(filePath);
  } catch (error) {
    showDiagnostic(`plugin URL conversion failed for ${plugin?.name || 'unknown'}: ${error?.message || error}`);
    return fileUrl;
  }
}

const pluginAssetMaxBytes = 64 * 1024 * 1024;
let pluginNativePickerCount = 0;

function pluginUserActivationError(apiName) {
  return new Error(`${apiName} must be called directly from a user-initiated plugin action`);
}

function requirePluginUserActivation(apiName) {
  if (pluginCommandInvocationDepth > 0) {
    return;
  }
  if (navigator.userActivation?.isActive === false) {
    throw pluginUserActivationError(apiName);
  }
}

// Lets a reviewed plugin prepare visible input at the active prompt without
// executing it. Control characters (including Enter and Escape) are rejected,
// so the user always gets a chance to review the text before submitting it.
function insertPluginTerminalText(text) {
  requirePluginUserActivation('insertTerminalText');
  const value = window.fpasotermPluginTerminalInput.normalizePluginTerminalText(text);
  sendTerminalInput(value, 'plugin insert');
  term.focus();
}

function sendPluginTerminalShortcut(shortcut) {
  requirePluginUserActivation('sendTerminalShortcut');
  const sequence = window.fpasotermPluginTerminalInput.pluginTerminalShortcutSequence(shortcut);
  sendTerminalInput(sequence, `plugin shortcut ${shortcut}`);
  term.focus();
}

function pluginAssetAcceptValue(accept) {
  if (!Array.isArray(accept)) return '';
  return accept
    .filter((value) => typeof value === 'string' && /^\.?[A-Za-z0-9][A-Za-z0-9.+/*-]{0,63}$/.test(value))
    .slice(0, 24)
    .join(',');
}

// Opens the platform file chooser only while the user is acting on a plugin
// command. It intentionally returns bytes and metadata, never a filesystem
// path, directory handle, or reusable read capability.
function selectPluginLocalAsset(options = {}) {
  try {
    requirePluginUserActivation('selectLocalAsset');
  } catch (error) {
    return Promise.reject(error);
  }
  const resolvedOptions = options && typeof options === 'object' ? options : {};
  const requestedMaxBytes = Number(resolvedOptions.maxBytes);
  const maxBytes = Number.isSafeInteger(requestedMaxBytes) && requestedMaxBytes > 0
    ? Math.min(requestedMaxBytes, pluginAssetMaxBytes) : pluginAssetMaxBytes;
  const accept = pluginAssetAcceptValue(resolvedOptions.accept);
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    const focusBeforePicker = document.activeElement;
    let cleaned = false;
    let pickerWasShown = false;
    const cancelAfterNativePickerReturns = () => {
      // Some WebKit native choosers do not dispatch `cancel`. When focus comes
      // back and no file was selected, complete the request as a cancellation.
      setTimeout(() => {
        if (pickerWasShown && input.isConnected && !input.files?.length) cancel();
      }, 0);
    };
    input.type = 'file';
    input.accept = accept;
    input.tabIndex = -1;
    input.style.cssText = 'position:fixed;left:-10000px;top:-10000px;width:1px;height:1px;opacity:0;';
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      window.removeEventListener('focus', cancelAfterNativePickerReturns);
      pluginNativePickerCount = Math.max(0, pluginNativePickerCount - 1);
      input.remove();
      if (focusBeforePicker instanceof HTMLElement && focusBeforePicker.isConnected) {
        queueMicrotask(() => focusBeforePicker.focus({ preventScroll: true }));
      }
    };
    const cancel = () => {
      cleanup();
      resolve(null);
    };
    input.addEventListener('cancel', cancel, { once: true });
    input.addEventListener('change', async () => {
      const file = input.files?.[0];
      cleanup();
      if (!file) {
        resolve(null);
        return;
      }
      if (file.size > maxBytes) {
        reject(new Error(`selected asset is ${file.size} bytes; maximum is ${maxBytes} bytes`));
        return;
      }
      try {
        resolve({
          name: file.name,
          mediaType: file.type || 'application/octet-stream',
          size: file.size,
          bytes: await file.arrayBuffer(),
        });
      } catch (error) {
        reject(new Error(`could not read selected asset: ${error?.message || error}`));
      }
    }, { once: true });
    document.body.append(input);
    pluginNativePickerCount += 1;
    try {
      input.click();
      setTimeout(() => {
        if (input.isConnected) {
          pickerWasShown = true;
          window.addEventListener('focus', cancelAfterNativePickerReturns, { once: true });
        }
      }, 0);
    } catch (error) {
      cleanup();
      reject(new Error(`could not open file chooser: ${error?.message || error}`));
    }
  });
}

function openPluginCanvasOverlay(options = {}) {
  const resolvedOptions = options && typeof options === 'object' ? options : {};
  const title = typeof resolvedOptions.title === 'string' && resolvedOptions.title.trim()
    ? resolvedOptions.title.trim().slice(0, 120) : 'Plugin canvas';
  const clampSize = (value, fallback) => {
    const number = Number(value);
    return Number.isSafeInteger(number) ? Math.min(2048, Math.max(160, number)) : fallback;
  };
  const width = clampSize(resolvedOptions.width, 640);
  const height = clampSize(resolvedOptions.height, 400);
  const confirmClose = resolvedOptions.confirmClose === true;
  const overlay = document.createElement('div');
  const dialog = document.createElement('section');
  const header = document.createElement('header');
  const heading = document.createElement('h2');
  const closeButton = document.createElement('button');
  const canvas = document.createElement('canvas');
  const closeConfirmation = document.createElement('section');
  const closeConfirmationMessage = document.createElement('p');
  const closeConfirmationCancelButton = document.createElement('button');
  const closeConfirmationOkButton = document.createElement('button');
  let closed = false;
  overlay.className = 'fpasoterm-plugin-canvas-overlay';
  dialog.className = 'fpasoterm-plugin-canvas-dialog';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', title);
  heading.textContent = title;
  closeButton.type = 'button';
  closeButton.textContent = 'Close';
  // Remote desktop navigation owns Tab while this canvas is active. Keep the
  // explicit mouse Close control out of that navigation order.
  closeButton.tabIndex = -1;
  canvas.width = width;
  canvas.height = height;
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label', title);
  closeConfirmation.className = 'fpasoterm-plugin-canvas-close-confirmation';
  closeConfirmation.hidden = true;
  closeConfirmation.setAttribute('role', 'alertdialog');
  closeConfirmation.setAttribute('aria-modal', 'true');
  closeConfirmation.setAttribute('aria-label', `Close ${title}`);
  closeConfirmationMessage.textContent = `Close ${title}?`;
  closeConfirmationCancelButton.type = 'button';
  closeConfirmationCancelButton.textContent = 'Cancel';
  closeConfirmationOkButton.type = 'button';
  closeConfirmationOkButton.textContent = 'Close';
  const closeImmediately = () => {
    if (closed) return;
    closed = true;
    overlay.remove();
    term.focus();
  };
  const close = () => {
    if (closed) return;
    if (!confirmClose) {
      closeImmediately();
      return;
    }
    closeConfirmation.hidden = false;
    dialog.classList.add('is-confirming');
    closeConfirmationCancelButton.focus();
  };
  closeButton.addEventListener('click', close);
  closeConfirmationCancelButton.addEventListener('click', () => {
    closeConfirmation.hidden = true;
    dialog.classList.remove('is-confirming');
    canvas.focus();
  });
  closeConfirmationOkButton.addEventListener('click', closeImmediately);
  // A plugin canvas can represent a remote desktop. Escape, Tab, arrows, and
  // background clicks are all meaningful input there, so closing this surface
  // is deliberately an explicit click on its Close control only. In
  // particular, do not install a modal Tab trap before the canvas receives
  // the event; it would steal remote keyboard navigation.
  dialog.addEventListener('focusout', () => {
    queueMicrotask(() => {
      // The native chooser is outside this dialog in the WebView's document.
      // Do not reclaim focus while it owns keyboard navigation; restore the
      // canvas only after the chooser's change/cancel cleanup completes.
      if (!closed && pluginNativePickerCount === 0 && !dialog.contains(document.activeElement)) canvas.focus();
    });
  });
  const style = document.createElement('style');
  style.textContent = [
    '.fpasoterm-plugin-canvas-overlay { position: fixed; inset: 0; z-index: 12000; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .58); }',
    '.fpasoterm-plugin-canvas-dialog { position: relative; width: min(100%, calc(100vw - 32px)); max-height: calc(100vh - 32px); overflow: auto; box-sizing: border-box; padding: 14px; border: 1px solid #5a7088; border-radius: 6px; background: #17212b; color: #edf5fc; box-shadow: 0 18px 48px rgba(0, 0, 0, .48); font: 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }',
    '.fpasoterm-plugin-canvas-dialog header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 10px; }',
    '.fpasoterm-plugin-canvas-dialog h2 { margin: 0; font-size: 16px; }',
    '.fpasoterm-plugin-canvas-dialog button { padding: 7px 9px; border: 1px solid #59738c; border-radius: 4px; background: #263b4e; color: inherit; font: inherit; cursor: pointer; }',
    '.fpasoterm-plugin-canvas-dialog canvas { display: block; max-width: 100%; max-height: calc(100vh - 116px); background: #000; image-rendering: pixelated; outline: none; }',
    '.fpasoterm-plugin-canvas-dialog.is-confirming > header > button { display: none; }',
    '.fpasoterm-plugin-canvas-close-confirmation { display: flex; align-items: center; gap: 8px; margin-left: auto; padding: 7px 9px; border: 1px solid #b98c3c; border-radius: 4px; background: #30281a; }',
    '.fpasoterm-plugin-canvas-close-confirmation[hidden] { display: none !important; }',
    '.fpasoterm-plugin-canvas-close-confirmation p { flex: 1; margin: 0; }',
    '.fpasoterm-plugin-canvas-dialog button:focus, .fpasoterm-plugin-canvas-dialog canvas:focus { outline: 4px solid #ffdb4d; outline-offset: 4px; box-shadow: 0 0 0 8px rgba(0, 0, 0, .72); }',
  ].join('');
  closeConfirmation.append(closeConfirmationMessage, closeConfirmationCancelButton, closeConfirmationOkButton);
  header.append(heading, closeButton, closeConfirmation);
  dialog.append(header, canvas);
  overlay.append(style, dialog);
  document.body.append(overlay);
  canvas.focus();
  return Object.freeze({ canvas, close, focus: () => canvas.focus() });
}

// Remote panel origins are a small application policy, not a plugin-controlled
// list. A plugin must declare a subset in its metadata before it receives the
// capability for that origin. Add new origins only with matching CSP review.
const supportedPluginPanelOrigins = new Set([
  'https://www.youtube.com',
  'https://www.youtube-nocookie.com',
]);

// Opens a local DOM host for reviewed plugins whose renderer needs more than a
// canvas (for example, the noVNC RFB library). It deliberately provides no
// navigation or browser/network capability.
function openPluginElementOverlay(options = {}) {
  const resolved = options && typeof options === 'object' ? options : {};
  const title = typeof resolved.title === 'string' && resolved.title.trim() ? resolved.title.trim().slice(0, 120) : 'Plugin panel';
  const size = (value, fallback) => Number.isSafeInteger(Number(value)) ? Math.min(2048, Math.max(320, Number(value))) : fallback;
  const overlay = document.createElement('div');
  const dialog = document.createElement('section');
  const header = document.createElement('header');
  const heading = document.createElement('h2');
  const actions = document.createElement('div');
  const minimizeButton = document.createElement('button');
  const closeButton = document.createElement('button');
  const content = document.createElement('div');
  const onClose = typeof resolved.onClose === 'function' ? resolved.onClose : null;
  let closed = false;
  let minimized = false;
  let capturedKeyHandler = null;
  let capturedKeyToken = null;
  const visibilityListeners = new Set();
  const panelId = nextPluginElementPanelId++;
  const keyCaptureOwner = Symbol('plugin-element-key-capture');
  const releaseActiveKeyCapture = () => {
    if (activePluginElementKeyCapture?.owner === keyCaptureOwner) {
      activePluginElementKeyCapture = null;
    }
  };
  const activateKeyCapture = () => {
    if (closed || minimized || !capturedKeyHandler) return;
    activePluginElementKeyCapture = {
      owner: keyCaptureOwner,
      handler: capturedKeyHandler,
      capturedCodes: new Set(),
    };
  };
  const captureKeys = (handler) => {
    releaseActiveKeyCapture();
    if (typeof handler !== 'function') {
      capturedKeyHandler = null;
      capturedKeyToken = null;
      return () => {};
    }
    const token = Symbol('plugin-element-key-registration');
    capturedKeyHandler = handler;
    capturedKeyToken = token;
    activateKeyCapture();
    return () => {
      if (capturedKeyToken !== token) return;
      releaseActiveKeyCapture();
      capturedKeyHandler = null;
      capturedKeyToken = null;
    };
  };
  const notifyVisibility = (visible) => {
    for (const listener of visibilityListeners) {
      try { listener(visible); } catch (error) { recordPluginActivity(`plugin overlay visibility callback failed: ${error}`); }
    }
  };
  overlay.className = 'fpasoterm-plugin-element-overlay';
  dialog.className = 'fpasoterm-plugin-element-dialog';
  dialog.style.width = `${size(resolved.width, 960)}px`;
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', title);
  heading.textContent = title;
  minimizeButton.type = 'button';
  minimizeButton.textContent = 'Minimize';
  closeButton.type = 'button';
  closeButton.textContent = 'Close';
  // A remote canvas or DOM renderer must retain its Tab sequence. The title
  // bar controls remain clickable, but are not Tab destinations.
  minimizeButton.tabIndex = -1;
  closeButton.tabIndex = -1;
  content.className = 'fpasoterm-plugin-element-content';
  content.tabIndex = 0;
  content.style.height = `${size(resolved.height, 600)}px`;
  const minimize = () => {
    if (closed || minimized) return;
    minimized = true;
    // Do not let an invisible desktop keep receiving keyboard shortcuts.
    // Keep the registered handler, however, so restore is seamless.
    releaseActiveKeyCapture();
    overlay.hidden = true;
    notifyVisibility(false);
    refreshPluginPanels();
    focusTerminalInput();
  };
  const restore = () => {
    if (closed) return;
    minimized = false;
    overlay.hidden = false;
    activateKeyCapture();
    notifyVisibility(true);
    refreshPluginPanels();
    content.focus({ preventScroll: true });
  };
  const onVisibilityChange = (listener) => {
    if (typeof listener !== 'function') return () => {};
    visibilityListeners.add(listener);
    queueMicrotask(() => {
      if (!closed && visibilityListeners.has(listener)) {
        try { listener(!minimized); } catch (error) { recordPluginActivity(`plugin overlay visibility callback failed: ${error}`); }
      }
    });
    return () => visibilityListeners.delete(listener);
  };
  const close = () => {
    if (closed) return;
    closed = true;
    releaseActiveKeyCapture();
    capturedKeyHandler = null;
    capturedKeyToken = null;
    notifyVisibility(false);
    visibilityListeners.clear();
    unregisterPluginElementPanel(panelId);
    if (onClose) {
      try { onClose(); } catch (error) { recordPluginActivity(`plugin overlay close callback failed: ${error}`); }
    }
    overlay.remove();
    term.focus();
  };
  const panel = Object.freeze({
    id: panelId,
    title,
    get minimized() { return minimized; },
    minimize,
    restore,
  });
  minimizeButton.addEventListener('click', minimize);
  closeButton.addEventListener('click', close);
  // Remote plugins own their keyboard input while this surface is focused.
  // Do not turn Escape, Tab, arrows, or a click on the surrounding dimmer
  // into a host-side close/focus action. The explicit Close button is the
  // sole way this overlay is dismissed.
  actions.append(minimizeButton, closeButton);
  header.append(heading, actions);
  dialog.append(header, content);
  overlay.append(dialog);
  document.body.append(overlay);
  registerPluginElementPanel(panel);
  content.focus();
  return Object.freeze({
    element: content,
    close,
    minimize,
    restore,
    focus: restore,
    isMinimized: () => minimized,
    onVisibilityChange,
    captureKeys,
  });
}

function pluginModalPrompt({ title, message, inputType = null, approve = 'Continue', cancel = 'Cancel', scope = '' }) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    const dialog = document.createElement('section');
    const heading = document.createElement('h2');
    const text = document.createElement('p');
    const input = inputType ? document.createElement('input') : null;
    const actions = document.createElement('div');
    const cancelButton = document.createElement('button');
    const approveButton = document.createElement('button');
    let done = false;
    overlay.className = 'fpasoterm-plugin-prompt-overlay';
    dialog.className = 'fpasoterm-plugin-prompt-dialog';
    dialog.setAttribute('role', 'dialog'); dialog.setAttribute('aria-modal', 'true'); dialog.setAttribute('aria-label', title);
    heading.textContent = title; text.textContent = message;
    cancelButton.type = 'button'; cancelButton.textContent = cancel;
    approveButton.type = 'button'; approveButton.textContent = approve;
    if (input) {
      input.type = inputType;
      input.autocomplete = inputType === 'password' ? 'new-password' : 'username';
      input.spellcheck = false;
      input.setAttribute('aria-label', inputType === 'password' ? 'Password' : 'Credential');
    }
    const dismiss = (event) => {
      if (!scope || event.detail?.scope === scope) finish(null);
    };
    const finish = (value) => {
      if (done) return;
      done = true;
      document.removeEventListener('fpasoterm:plugin-prompt-dismiss', dismiss);
      overlay.remove();
      resolve(value);
    };
    cancelButton.addEventListener('click', () => finish(null));
    approveButton.addEventListener('click', () => finish(input ? input.value : true));
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { event.preventDefault(); finish(null); }
      if (event.key === 'Enter' && input && document.activeElement === input) { event.preventDefault(); finish(input.value); }
    });
    document.addEventListener('fpasoterm:plugin-prompt-dismiss', dismiss);
    actions.append(cancelButton, approveButton);
    dialog.append(heading, text);
    if (input) dialog.append(input);
    dialog.append(actions); overlay.append(dialog); document.body.append(overlay);
    (input || approveButton).focus();
  });
}

function dismissPluginPrompts(scope) {
  document.dispatchEvent(new CustomEvent('fpasoterm:plugin-prompt-dismiss', { detail: { scope } }));
}

async function openPluginTcpBridge(options, declaredTargets, bridgeName, actionName, openBridge) {
  showPluginCommandStatus(`${bridgeName} bridge: checking user action and target policy`);
  requirePluginUserActivation(actionName);
  const target = String(options?.target || '').trim();
  if (!Array.isArray(declaredTargets) || !declaredTargets.includes(target)) {
    throw new Error(`${bridgeName} bridge target is not permitted: ${target || '(empty)'}`);
  }
  const protocol = target.split('://', 1)[0];
  const warning = protocol === 'tcp'
    ? 'This opens a raw TCP connection. Continue only on a trusted network.'
    : 'The TLS certificate and host name will be verified before connecting.';
  const approved = await pluginModalPrompt({ title: `Connect ${bridgeName}`, message: `${target}\n${warning}`, approve: 'Connect' });
  if (!approved) throw new Error(`${bridgeName} connection cancelled`);
  const url = await openBridge(target);
  showPluginCommandStatus(`${bridgeName} bridge: loopback WebSocket opened for ${target}`);
  return url;
}

function openPluginVncBridge(options = {}, declaredTargets = []) {
  return openPluginTcpBridge(options, declaredTargets, 'VNC', 'openVncBridge',
    (target) => window.fpasoterm.pluginVncBridgeOpen(target));
}

function openPluginRdpBridge(options = {}, declaredTargets = []) {
  return openPluginTcpBridge(options, declaredTargets, 'RDP', 'openRdpBridge',
    (target) => window.fpasoterm.pluginRdpBridgeOpen(target));
}

function openPluginWebPanel(options = {}, declaredOrigins = []) {
  showPluginCommandStatus('web panel: checking user action and origin policy');
  requirePluginUserActivation('openWebPanel');
  const resolvedOptions = options && typeof options === 'object' ? options : {};
  const title = typeof resolvedOptions.title === 'string' && resolvedOptions.title.trim()
    ? resolvedOptions.title.trim().slice(0, 120) : 'Plugin web panel';
  let url;
  try {
    url = new URL(String(resolvedOptions.url || ''));
  } catch {
    throw new Error('openWebPanel requires a valid HTTPS URL');
  }
  const grantedOrigins = new Set(Array.isArray(declaredOrigins) ? declaredOrigins : []);
  if (url.protocol !== 'https:' || url.username || url.password
    || !grantedOrigins.has(url.origin) || !supportedPluginPanelOrigins.has(url.origin)) {
    throw new Error(`web panel origin is not permitted: ${url.origin}`);
  }
  showPluginCommandStatus(`web panel: policy accepted for ${url.origin}`);
  const clampSize = (value, fallback) => {
    const number = Number(value);
    return Number.isSafeInteger(number) ? Math.min(2048, Math.max(320, number)) : fallback;
  };
  const width = clampSize(resolvedOptions.width, 960);
  const height = clampSize(resolvedOptions.height, 600);
  const overlay = document.getElementById('plugin-web-panel-host');
  if (!overlay) {
    throw new Error('web panel host is unavailable');
  }
  const dialog = document.createElement('section');
  const header = document.createElement('header');
  const heading = document.createElement('h2');
  const loadButton = document.createElement('button');
  const closeButton = document.createElement('button');
  const status = document.createElement('p');
  const frame = document.createElement('iframe');
  let closed = false;
  let remoteContentLoaded = false;
  dialog.className = 'fpasoterm-plugin-web-dialog';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', title);
  heading.textContent = title;
  loadButton.type = 'button';
  loadButton.textContent = 'Load content';
  closeButton.type = 'button';
  closeButton.textContent = 'Close';
  // Keep iframe navigation inside its content instead of sending a final Tab
  // to Close. The title-bar control remains an explicit mouse action.
  closeButton.tabIndex = -1;
  status.className = 'fpasoterm-plugin-web-status';
  // An iframe failure is intentionally not allowed to turn this into an
  // indistinguishable black surface.  The embedded page is cross-origin, so
  // its response body is not inspectable, but its load lifecycle still gives
  // users an unambiguous indication that the panel itself is alive.
  // Do not load the remote document until this local dialog has painted.  In
  // particular, a WebKit/media failure must not make an otherwise useful
  // close/status surface look like a blank application window.
  status.textContent = `Ready to load ${url.origin}.`;
  frame.width = String(width);
  frame.height = String(height);
  frame.hidden = true;
  frame.tabIndex = 0;
  frame.title = title;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
  frame.setAttribute('allowfullscreen', '');
  frame.addEventListener('load', () => {
    status.textContent = `Loaded ${url.origin}. Use the content inside this panel.`;
    showPluginCommandStatus(`web panel: iframe load event received for ${url.origin}`);
  });
  frame.addEventListener('error', () => {
    status.textContent = `Could not load ${url.origin}. Check the Diagnostics command for details.`;
    showPluginCommandStatus(`web panel: iframe error event from ${url.origin}`, 'error');
  });
  loadButton.addEventListener('click', async () => {
    if (remoteContentLoaded) return;
    remoteContentLoaded = true;
    loadButton.disabled = true;
    loadButton.hidden = true;
    frame.hidden = false;
    status.textContent = `Loading ${url.origin}…`;
    showPluginCommandStatus(`web panel: iframe navigation started for ${url.origin}`);
    try {
      const isYoutubeEmbed = /^https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\//.test(url.toString());
      if (isYoutubeEmbed) {
        const wrapperUrl = await window.fpasoterm.pluginWebPanelFrameUrl(url.toString());
        showPluginCommandStatus(`web panel: local YouTube wrapper ready at ${new URL(wrapperUrl).origin}`);
        frame.src = wrapperUrl;
      } else {
        frame.src = url.toString();
      }
    } catch (error) {
      frame.hidden = true;
      loadButton.hidden = false;
      loadButton.disabled = false;
      remoteContentLoaded = false;
      status.textContent = `Could not create the local YouTube frame: ${error}`;
      showPluginCommandStatus(`web panel: loopback wrapper failed: ${error}`, 'error');
      return;
    }
    frame.focus();
  });
  const close = () => {
    if (closed) return;
    closed = true;
    overlay.onclick = null;
    overlay.replaceChildren();
    overlay.hidden = true;
    term.focus();
  };
  closeButton.addEventListener('click', close);
  // Plugin panels must not consume navigation keys from their content or
  // close on Escape/a backdrop click. Closing is intentionally explicit.
  const actions = document.createElement('div');
  actions.append(loadButton, closeButton);
  header.append(heading, actions);
  dialog.append(header, status, frame);
  overlay.replaceChildren(dialog);
  overlay.hidden = false;
  showPluginCommandStatus('web panel: local host displayed; select Load content to start the iframe');
  closeButton.focus();
  return Object.freeze({ close, focus: () => frame.focus() });
}

// Publishes the plugin API and loads enabled user plugins in order.
async function loadPlugins() {
  const pluginApi = (plugin) => Object.freeze({
    version: pluginVersion,
    capabilities: Object.freeze({
      terminalGraphics: Boolean(imageAddon || sixelImageAddon),
    }),
    terminal: term,
    fitAddon,
    imageAddon,
    sixelImageAddon,
    config: appConfig,
    // Plugin Activity is the user-facing execution trace. Mirror explicit
    // plugin logs there as well as Diagnostics so runtime progress is visible
    // even while an element overlay covers the terminal.
    log: (message) => {
      const text = String(message);
      showDiagnostic(`plugin: ${text}`);
      showPluginCommandStatus(`plugin: ${text}`);
    },
    // Plugins use the same combined WebView + native clipboard path as the
    // terminal itself.  Calling only the native backend here caused remote
    // desktop ports to observe a stale X11/Wayland selection on some hosts.
    // Clipboard access remains available only to a reviewed, enabled plugin.
    readClipboard: async () => {
      const readers = isMacPlatform()
        ? [
          async () => window.fpasoterm.readClipboard(),
          async () => navigator.clipboard?.readText?.() || '',
        ]
        : [
          async () => navigator.clipboard?.readText?.() || '',
          async () => window.fpasoterm.readClipboard(),
        ];
      const errors = [];
      for (const read of readers) {
        try {
          const value = await read();
          if (value) return String(value);
        } catch (error) {
          errors.push(String(error));
        }
      }
      if (errors.length) throw new Error(`clipboard read failed: ${errors.join('; ')}`);
      return '';
    },
    writeClipboard: async (text) => {
      await writeClipboardText(String(text || ''));
    },
    insertTerminalText: (text) => insertPluginTerminalText(text),
    sendTerminalShortcut: (shortcut) => sendPluginTerminalShortcut(shortcut),
    selectLocalAsset: (options) => selectPluginLocalAsset(options),
    openCanvasOverlay: (options) => openPluginCanvasOverlay(options),
    openElementOverlay: (options) => openPluginElementOverlay(options),
    openWebPanel: (options) => openPluginWebPanel(options, plugin?.allowedOrigins),
    openVncBridge: (options) => openPluginVncBridge(options, plugin?.allowedTcpTargets),
    openRdpBridge: (options) => openPluginRdpBridge(options, plugin?.allowedTcpTargets),
    promptSecret: (options = {}) => pluginModalPrompt({
      title: typeof options.title === 'string' && options.title.trim() ? options.title.trim().slice(0, 120) : 'Credential required',
      message: typeof options.message === 'string' ? options.message.slice(0, 500) : 'Enter the credential for this connection.',
      inputType: 'password',
      approve: typeof options.approve === 'string' && options.approve.trim() ? options.approve.trim().slice(0, 40) : 'Continue',
      scope: plugin?.name || '',
    }),
    // Credentials are returned to the calling trusted plugin only and are not
    // retained by fpasoterm, configuration, or diagnostics.
    promptText: (options = {}) => pluginModalPrompt({
      title: typeof options.title === 'string' && options.title.trim() ? options.title.trim().slice(0, 120) : 'Credential required',
      message: typeof options.message === 'string' ? options.message.slice(0, 500) : 'Enter the credential for this connection.',
      inputType: 'text',
      approve: typeof options.approve === 'string' && options.approve.trim() ? options.approve.trim().slice(0, 40) : 'Continue',
      scope: plugin?.name || '',
    }),
    // A confirmation deliberately has no text field.  Use it when a reviewed
    // plugin needs an explicit, one-time user decision rather than a value.
    promptConfirm: (options = {}) => pluginModalPrompt({
      title: typeof options.title === 'string' && options.title.trim() ? options.title.trim().slice(0, 120) : 'Confirmation required',
      message: typeof options.message === 'string' ? options.message.slice(0, 500) : 'Continue?',
      approve: typeof options.approve === 'string' && options.approve.trim() ? options.approve.trim().slice(0, 40) : 'Continue',
      cancel: typeof options.cancel === 'string' && options.cancel.trim() ? options.cancel.trim().slice(0, 40) : 'Cancel',
      scope: plugin?.name || '',
    }).then((result) => result === true),
    /** Closes only this plugin's outstanding credential prompts. */
    dismissPrompts: () => dismissPluginPrompts(plugin?.name || ''),
    // Sync folder paths, HMAC command signing, configuration, and SSHFS
    // process/drive ownership stay in the native host. Trusted plugins receive
    // only these reviewed operations; they never receive the command secret or
    // filesystem handles.
    getSyncStatus: () => window.fpasoterm.syncStatus(),
    cleanSync: () => window.fpasoterm.syncClean(),
    getSshfsStatus: () => window.fpasoterm.getSshfsStatus(),
    mountSshfs: (request) => window.fpasoterm.mountSshfs(request),
    unmountSshfs: (mountName) => window.fpasoterm.unmountSshfs(mountName),
    unmountAllSshfs: () => window.fpasoterm.unmountAllSshfs(),
    forgetSshfs: (mountName) => window.fpasoterm.forgetSshfs(mountName),
    getOfficialPluginIndex: () => window.fpasoterm.getPluginCatalog(),
    // Plugins may only open an HTTP(S) URL after an explicit user action.
    openExternalUrl: (url) => window.fpasoterm.openExternalUrl(url),
    onReady: registerPluginReadyCallback,
    registerCommand: (id, title, handler) => registerPluginCommand(id, title, handler, plugin?.name),
  });

  for (const plugin of pluginUrls) {
    await new Promise((resolve) => {
      const commandCountBeforeLoad = pluginCommands.size;
      const script = document.createElement('script');
      showPluginCommandStatus(
        `plugin metadata: ${plugin.name} allowed origins=${(plugin.allowedOrigins || []).join(',') || '(none)'} allowed TCP targets=${(plugin.allowedTcpTargets || []).join(',') || '(none)'}`,
      );
      window.fpasotermPluginApi = pluginApi(plugin);
      const source = pluginScriptSource(plugin);
      script.src = source;
      script.async = false;
      script.onload = () => {
        const registeredCommandCount = pluginCommands.size - commandCountBeforeLoad;
        loadedPluginVersions.push({ name: plugin.name, version: plugin.version || '(not declared)', fingerprint: plugin.fingerprint || '' });
        showDiagnostic(`plugin loaded ${plugin.name} commands=${registeredCommandCount} source=${source}`);
        resolve();
      };
      script.onerror = () => {
        const message = `failed to load plugin ${plugin.name} source=${source}`;
        console.error(message);
        showDiagnostic(message);
        resolve();
      };
      document.head.appendChild(script);
    });
  }
  updatePluginMenuVisibility();
}

// Keeps the built-in catalog available even before users install a plugin.
// Loading a plugin alone still does not create a command because it has no handler.
function updatePluginMenuVisibility() {
  if (!pluginMenuSection || !pluginCommandItems) {
    return;
  }
  pluginMenuSection.hidden = false;
}

// Registers work that needs a successfully started PTY instead of only xterm.
function registerPluginReadyCallback(callback) {
  if (typeof callback !== 'function') {
    throw new TypeError('plugin onReady callback must be a function');
  }
  if (pluginsReady) {
    queueMicrotask(() => runPluginReadyCallback(callback));
    return;
  }
  pluginReadyCallbacks.push(callback);
}

// Runs one plugin callback without allowing a plugin error to stop the renderer.
function runPluginReadyCallback(callback) {
  Promise.resolve()
    .then(callback)
    .catch((error) => showDiagnostic(`plugin onReady failed: ${error?.stack || error}`));
}

// Schedules plugin startup after terminal output has become idle and painted.
// Shell initialization can clear the terminal after startTerminal() resolves,
// so notifying plugins directly at that point can erase their first writeln().
function schedulePluginsReadyAfterTerminalOutput(delayMs = 180) {
  if (pluginsReady) {
    return;
  }
  const generation = ++pluginReadyGeneration;
  if (pluginReadyTimer) {
    clearTimeout(pluginReadyTimer);
  }
  pluginReadyTimer = setTimeout(() => {
    pluginReadyTimer = null;
    afterNextPaint().then(() => {
      if (generation === pluginReadyGeneration) {
        notifyPluginsReady();
      }
    });
  }, delayMs);
}

// Delivers the terminal-ready lifecycle event once after initial PTY output settles.
function notifyPluginsReady() {
  if (pluginsReady) {
    return;
  }
  pluginsReady = true;
  for (const callback of pluginReadyCallbacks.splice(0)) {
    runPluginReadyCallback(callback);
  }
}

// Adds a trusted plugin action to the existing keyboard-accessible window menu.
function registerPluginCommand(id, title, handler, pluginName = '') {
  const commandId = String(id || '').trim();
  const commandTitle = String(title || '').trim();
  if (!/^[A-Za-z][A-Za-z0-9._:-]{0,79}$/.test(commandId)) {
    throw new Error('plugin command id must start with a letter and use letters, numbers, ., _, :, or -');
  }
  if (!commandTitle || commandTitle.length > 80) {
    throw new Error('plugin command title must contain 1 to 80 characters');
  }
  if (typeof handler !== 'function') {
    throw new TypeError('plugin command handler must be a function');
  }
  if (pluginCommands.has(commandId)) {
    throw new Error(`plugin command is already registered: ${commandId}`);
  }
  if (!pluginMenuSection || !pluginCommandItems) {
    throw new Error('plugin command menu is unavailable');
  }

  const button = document.createElement('button');
  button.type = 'button';
  button.role = 'menuitem';
  button.textContent = commandTitle;
  button.dataset.pluginCommand = commandId;
  button.addEventListener('click', () => runPluginCommand(commandId));
  pluginCommands.set(commandId, { handler, button, pluginName: normalizePluginCommandOwner(pluginName) });
  pluginCommandItems.appendChild(button);
  updatePluginMenuVisibility();
  showDiagnostic(`plugin command registered id=${commandId}`);
}

function normalizePluginCommandOwner(name) {
  return String(name || '')
    .replace(/^plugins\//, '')
    .replace(/\.(?:js|ts)$/i, '');
}

function resolvePluginCommand(selector) {
  if (!selector.includes('/')) {
    const command = pluginCommands.get(selector);
    return command ? { id: selector, command } : { error: `CLI plugin command is not registered: ${selector}` };
  }
  const [owner, requestedId] = selector.split(/:(.*)/, 2);
  const matches = [...pluginCommands.entries()]
    .filter(([, command]) => command.pluginName === owner)
    .filter(([id]) => !requestedId || id === requestedId);
  if (matches.length === 1) return { id: matches[0][0], command: matches[0][1] };
  if (matches.length === 0) {
    return { error: `CLI plugin command is not registered: ${selector}` };
  }
  const choices = matches.map(([id]) => `${owner}:${id}`).join(', ');
  return { error: `CLI plugin selector is ambiguous: ${selector}. Choose one of: ${choices}` };
}

// Invokes a registered command and reports plugin failures without closing the app.
async function runPluginCommand(commandId, args) {
  return pluginCommandRuntime.runPluginCommand({
    commandId,
    args,
    commands: pluginCommands,
    closeMenu: () => setWindowMenuOpen(false),
    showStatus: showPluginCommandStatus,
    showDiagnostic,
    begin: () => {
      pluginCommandInvocationDepth += 1;
    },
    finish: () => {
      pluginCommandInvocationDepth = Math.max(0, pluginCommandInvocationDepth - 1);
    },
  });
}

// Runs a one-shot local CLI request after every enabled plugin had the chance
// to register its command.  This is command dispatch, never CLI JavaScript.
async function runRequestedPluginCommand() {
  const request = pendingPluginCommand;
  pendingPluginCommand = null;
  if (!request) return;
  const resolved = resolvePluginCommand(request.id);
  if (resolved.error) {
    showPluginCommandStatus(resolved.error, 'error');
    showDiagnostic(resolved.error);
    return;
  }
  showPluginCommandStatus(`CLI requested plugin command: ${request.id} -> ${resolved.id}`);
  await runPluginCommand(resolved.id, request.args);
}

// Returns true when sync-folder features are enabled in the resolved config.
function syncEnabled() {
  const sync = appConfig.sync || {};
  return sync.enabled === true && sync.provider === 'folder' && Boolean(String(sync.path || '').trim());
}

// Remote Broadcast needs both an explicit opt-in and a secret shared by trusted devices.
function syncCommandsEnabled() {
  const sync = appConfig.sync || {};
  return syncEnabled() && sync.commands === true && String(sync.commandSecret || '').length >= 32;
}

// Publishes the backend diagnostics ring buffer without creating a feedback loop.
async function writeDiagnosticsSnapshot() {
  if (!syncDiagnosticsEnabled || !window.fpasoterm?.syncWriteDiagnostics) {
    return;
  }
  const item = await window.fpasoterm.syncWriteDiagnostics();
  console.error(`sync diagnostics auto-wrote bytes=${item.text.length} channel=${item.channel}`);
}

// Debounces diagnostics writes so sync folders are not updated on every line.
function scheduleSyncDiagnosticsWrite(delayMs = 1200) {
  if (!syncDiagnosticsEnabled) {
    return;
  }
  if (syncDiagnosticsTimer) {
    clearTimeout(syncDiagnosticsTimer);
  }
  syncDiagnosticsTimer = setTimeout(() => {
    writeDiagnosticsSnapshot().catch((error) => {
      console.error(`sync diagnostics auto-write failed: ${error}`);
    });
  }, delayMs);
}

// Enables automatic diagnostics sync only when [sync] is configured.
async function installSyncControls() {
  syncDiagnosticsEnabled = false;
  if (!syncEnabled()) {
    return;
  }

  const status = await window.fpasoterm.syncStatus();
  if (!status.enabled) {
    showDiagnostic(`sync disabled: ${status.message}`);
    return;
  }

  syncDiagnosticsEnabled = true;
  showDiagnostic(`sync folder enabled channel=${status.channel} path=${status.path}`);
  scheduleSyncDiagnosticsWrite(0);
}

// Updates the terminal output log button label from backend state.
async function refreshTerminalLogControl() {
  if (!terminalLogToggleButton || !terminalLogStatusElement) {
    return;
  }
  const status = await window.fpasoterm.terminalLogStatus();
  terminalLogToggleButton.hidden = status.enabled === false;
  terminalLogShowButton.hidden = status.enabled === false;
  terminalLogToggleButton.textContent = status.active
    ? (effectiveUiLocale() === 'ja' ? 'ログを停止' : 'Log Stop')
    : (effectiveUiLocale() === 'ja' ? 'ログを開始' : 'Log Start');
  terminalLogToggleButton.dataset.active = status.active ? 'true' : 'false';
  terminalLogStatusElement.hidden = !status.active;
}

// Shows a small titlebar marker while a foreground terminal job is running.
// The marker has no glyph, so it stays readable on hosts without icon fonts.
function renderTerminalActivityStatus(status) {
  terminalActivityStatus = {
    active: status?.active === true,
    kind: status?.kind === 'codex' ? 'codex' : 'command',
    state: ['working', 'blocked', 'done', 'error', 'idle'].includes(status?.state)
      ? status.state
      : (status?.active === true ? 'working' : 'idle'),
    source: status?.source === 'osc7501' ? 'osc7501' : 'process',
    message: safeOsc7501DisplayText(status?.message),
    title: safeOsc7501DisplayText(status?.title, 96),
  };
  if (!terminalActivityStatusElement) {
    return;
  }
  const labels = menuText();
  const active = terminalActivityStatus.active;
  terminalActivityStatusElement.hidden = !active;
  terminalActivityStatusElement.dataset.kind = terminalActivityStatus.kind;
  terminalActivityStatusElement.dataset.state = terminalActivityStatus.state;
  const prefix = terminalActivityStatus.kind === 'codex' ? 'codex' : 'command';
  const statusKey = terminalActivityStatus.state === 'blocked'
    ? `${prefix}Blocked`
    : terminalActivityStatus.state === 'done'
      ? `${prefix}Done`
      : terminalActivityStatus.state === 'error'
        ? `${prefix}Error`
        : `${prefix}Working`;
  const label = labels[statusKey];
  const detail = terminalActivityStatus.message || terminalActivityStatus.title;
  const accessibleLabel = detail ? `${label}: ${detail}` : label;
  terminalActivityStatusElement.setAttribute('aria-label', active ? accessibleLabel : '');
  terminalActivityStatusElement.title = active ? accessibleLabel : '';
}

async function refreshTerminalActivityStatus() {
  if (!terminalActivityStatusAvailable || !window.fpasoterm?.terminalActivityStatus) {
    return;
  }
  try {
    const processStatus = await window.fpasoterm.terminalActivityStatus();
    processTerminalActivityStatus = processStatus;
    renderTerminalActivityStatus(osc7501TerminalActivityStatus() || processTerminalActivityStatus);
  } catch (_) {
    // A renderer from a newer bundle may briefly run against an older native
    // binary during an upgrade. Keep the titlebar quiet rather than logging a
    // repeated error every second.
    terminalActivityStatusAvailable = false;
    processTerminalActivityStatus = { active: false, kind: 'idle' };
    renderTerminalActivityStatus(osc7501TerminalActivityStatus() || processTerminalActivityStatus);
    if (terminalActivityStatusTimer !== null) {
      window.clearInterval(terminalActivityStatusTimer);
      terminalActivityStatusTimer = null;
    }
  }
}

function startTerminalActivityStatusPolling() {
  if (terminalActivityStatusTimer !== null) {
    window.clearInterval(terminalActivityStatusTimer);
  }
  terminalActivityStatusAvailable = true;
  refreshTerminalActivityStatus();
  terminalActivityStatusTimer = window.setInterval(refreshTerminalActivityStatus, 1000);
}

// Returns nested menu sections with their disclosure control and child actions.
function windowMenuSubmenus() {
  return [
    { name: 'log', toggle: logMenuToggleButton, items: logMenuItems },
    { name: 'diagnostics', toggle: diagnosticsMenuToggleButton, items: diagnosticsMenuItems },
    { name: 'language', toggle: languageMenuToggleButton, items: languageMenuItems },
    { name: 'plugins', toggle: pluginMenuToggleButton, items: pluginCommandItems },
    { name: 'window', toggle: windowActionsMenuToggleButton, items: windowActionsMenuItems },
  ].filter((submenu) => submenu.toggle && submenu.items);
}

// Expands one menu section and optionally focuses a visible action inside it.
function setWindowMenuSubmenuOpen(name, open, focusTarget) {
  const submenu = windowMenuSubmenus().find((candidate) => candidate.name === name);
  if (!submenu) {
    return;
  }
  submenu.items.hidden = !open;
  submenu.toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  fitWindowMenuToViewport();
  if (open && focusTarget && !focusTarget.hidden && !focusTarget.disabled) {
    focusTarget.focus({ preventScroll: true });
  }
}

// Collapses sections whenever the parent popup is closed or reopened.
function closeWindowMenuSubmenus() {
  for (const submenu of windowMenuSubmenus()) {
    submenu.items.hidden = true;
    submenu.toggle.setAttribute('aria-expanded', 'false');
  }
}

// Finds the nested section containing a menu item, if any.
function windowMenuSubmenuForElement(element) {
  const container = element?.closest?.('[data-menu-submenu]');
  if (!container) {
    return undefined;
  }
  return windowMenuSubmenus().find((submenu) => container.dataset.menuSubmenu === submenu.name);
}

// Moves keyboard focus inside the compact window menu.
function focusWindowMenuItem(delta) {
  if (!windowMenuItems || windowMenuItems.hidden) {
    return;
  }
  const items = Array.from(windowMenuItems.querySelectorAll('button:not([hidden]):not(:disabled)'))
    .filter((item) => item.getClientRects().length > 0);
  if (items.length === 0) {
    return;
  }
  const currentIndex = items.indexOf(document.activeElement);
  const nextIndex = currentIndex < 0 ? 0 : (currentIndex + delta + items.length) % items.length;
  items[nextIndex].focus();
}

// Keeps the popup within the actual WebView viewport. CSS viewport units alone
// can be stale briefly after a native resize on WebKitGTK.
function fitWindowMenuToViewport() {
  if (!windowMenuItems || windowMenuItems.hidden) {
    return;
  }
  const top = windowMenuItems.getBoundingClientRect().top;
  const maximumHeight = Math.max(48, Math.floor(window.innerHeight - top - 8));
  windowMenuItems.style.maxHeight = `${maximumHeight}px`;
}

// Lets a panel move within the current window without changing its saved bounds.
function enableFloatingPanelDrag(panel, handle) {
  if (!panel || !handle) {
    return;
  }
  handle.addEventListener('pointerdown', (event) => {
    if (panel.classList.contains('media-preview-expanded')) {
      return;
    }
    if (event.button !== 0 || event.target.closest('button, input, select, textarea, label')) {
      return;
    }
    const bounds = panel.getBoundingClientRect();
    const offsetX = event.clientX - bounds.left;
    const offsetY = event.clientY - bounds.top;
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
    panel.style.left = `${Math.max(0, bounds.left)}px`;
    panel.style.top = `${Math.max(0, bounds.top)}px`;
    const move = (moveEvent) => {
      const current = panel.getBoundingClientRect();
      const left = Math.max(0, Math.min(window.innerWidth - current.width, moveEvent.clientX - offsetX));
      const top = Math.max(0, Math.min(window.innerHeight - current.height, moveEvent.clientY - offsetY));
      panel.style.left = `${Math.round(left)}px`;
      panel.style.top = `${Math.round(top)}px`;
    };
    const stop = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop, { once: true });
    window.addEventListener('pointercancel', stop, { once: true });
    event.preventDefault();
  });
}

enableFloatingPanelDrag(diagnosticsPanel, diagnosticsPanel?.querySelector('[data-panel-drag-handle]'));
enableFloatingPanelDrag(terminalBroadcastDialog, terminalBroadcastTitle);
enableFloatingPanelDrag(
  terminalMirrorElement,
  terminalMirrorElement?.querySelector('[data-panel-drag-handle]'),
);
enableFloatingPanelDrag(
  pluginCommandStatusElement,
  pluginCommandStatusElement?.querySelector('[data-panel-drag-handle]'),
);

closeTerminalMirrorButton?.addEventListener('click', () => {
  terminalMirrorDismissed = true;
  terminalMirrorElement.hidden = true;
  focusTerminalInput();
});

// WebView checkbox keyboard activation differs on Windows. Keep Space and Enter
// consistent for Broadcast target controls and preserve their normal change event.
function enableCheckboxKeyboardToggle(checkbox) {
  checkbox?.addEventListener('keydown', (event) => {
    if (event.isComposing || event.repeat || ![' ', 'Enter'].includes(event.key)) {
      return;
    }
    event.preventDefault();
    checkbox.click();
  });
}

enableCheckboxKeyboardToggle(terminalBroadcastSync);

// Returns focusable controls in the visible Broadcast dialog, including its
// dynamically rendered local-window target checkboxes.
function terminalBroadcastFocusItems() {
  if (!terminalBroadcastDialog || terminalBroadcastDialog.hidden) {
    return [];
  }
  if (terminalBroadcastConfirmElement && !terminalBroadcastConfirmElement.hidden) {
    return [
      terminalBroadcastConfirmOkButton,
      terminalBroadcastConfirmCancelButton,
    ].filter((element) => element && !element.hidden && !element.disabled);
  }
  const targets = [...terminalBroadcastTargetList.querySelectorAll('input[type="checkbox"]')];
  return [
    terminalBroadcastText,
    terminalBroadcastControl,
    terminalBroadcastControlInsertButton,
    ...targets,
    terminalBroadcastSelectAllButton,
    terminalBroadcastSelectNoneButton,
    terminalBroadcastSyncLabel?.hidden ? null : terminalBroadcastSync,
    terminalBroadcastSendButton,
    terminalBroadcastCancelButton,
  ].filter((element) => element && !element.hidden && !element.disabled && element.getClientRects().length > 0);
}

// Describes the active Broadcast control so keyboard navigation remains visible.
function terminalBroadcastFocusLabel(element) {
  if (element === terminalBroadcastText) {
    return 'Input';
  }
  if (element === terminalBroadcastControl) {
    return 'Control byte';
  }
  if (element === terminalBroadcastControlInsertButton) {
    return 'Insert control byte';
  }
  if (element === terminalBroadcastSync) {
    return 'Include synced channel';
  }
  if (element?.matches?.('#terminal-broadcast-target-list input[type="checkbox"]')) {
    return element.closest('label')?.textContent?.trim() || 'Local window';
  }
  return element?.getAttribute?.('aria-label') || element?.textContent?.trim() || 'Control';
}

// Updates the visible focus indicator after a keyboard or pointer focus change.
function updateTerminalBroadcastFocusStatus(element) {
  terminalBroadcastDialog?.querySelectorAll('.keyboard-focus').forEach((focusElement) => {
    focusElement.classList.remove('keyboard-focus');
  });
  element?.classList?.add('keyboard-focus');
  if (element?.matches?.('#terminal-broadcast-target-list input[type="checkbox"]')) {
    element.closest('label')?.classList.add('keyboard-focus');
  }
  element?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  if (terminalBroadcastFocusStatus) {
    terminalBroadcastFocusStatus.textContent = `Keyboard focus: ${terminalBroadcastFocusLabel(element)}`;
  }
}

// Cycles focus within Broadcast so Tab never falls through to xterm.js.
function focusTerminalBroadcastItem(delta) {
  const items = terminalBroadcastFocusItems();
  if (items.length === 0) {
    return;
  }
  const currentIndex = items.indexOf(document.activeElement);
  const nextIndex = currentIndex < 0 ? 0 : (currentIndex + delta + items.length) % items.length;
  items[nextIndex].focus({ preventScroll: true });
  updateTerminalBroadcastFocusStatus(items[nextIndex]);
}

// Returns focusable controls in the visible diagnostics/log panel.
function diagnosticsPanelFocusItems() {
  if (!diagnosticsPanel || diagnosticsPanel.hidden) {
    return [];
  }
  if (terminalLogConfirmElement && !terminalLogConfirmElement.hidden) {
    return [
      terminalLogConfirmOkButton,
      terminalLogConfirmCancelButton,
    ].filter((element) => element && !element.hidden && !element.disabled);
  }
  return [
    terminalLogSelectElement,
    screenScreenshotSelectElement,
    screenVideoSelectElement,
    terminalLogSearchElement,
    terminalLogSearchNextButton,
    diagnosticsFilterElement,
    diagnosticsFilterApplyButton,
    diagnosticsPauseButton,
    diagnosticsClearButton,
    diagnosticsCopyButton,
    pluginCatalogSearchElement,
    pluginCatalogUpdatesOnlyButton,
    terminalLogShowSelectedButton,
    screenScreenshotOpenSelectedButton,
    screenScreenshotCopyPathButton,
    screenScreenshotDeleteSelectedButton,
    screenScreenshotDeleteAllButton,
    screenVideoOpenSelectedButton,
    screenVideoOpenExternalButton,
    screenVideoDeleteSelectedButton,
    screenVideoDeleteAllButton,
    screenMediaPreviewZoomOutButton,
    screenMediaPreviewZoomResetButton,
    screenMediaPreviewZoomInButton,
    screenMediaPreviewFitButton,
    screenMediaPreviewCloseButton,
    screenMediaPreviewElement,
    terminalLogDeleteSelectedButton,
    terminalLogDeleteAllButton,
    checkForUpdatesButton,
    terminalEncodingSelectElement,
    terminalEncodingApplyButton,
    closeDiagnosticsButton,
    diagnosticsElement,
    fontGlyphPreviewElement,
    terminalCapabilityPreviewElement,
  ].filter((element) => element && !element.hidden && !element.disabled);
}

// Moves focus inside the diagnostics/log panel without returning it to xterm.
function focusDiagnosticsPanelItem(delta) {
  const items = diagnosticsPanelFocusItems();
  if (items.length === 0) {
    return;
  }
  const currentIndex = items.indexOf(document.activeElement);
  const nextIndex = currentIndex < 0 ? 0 : (currentIndex + delta + items.length) % items.length;
  items[nextIndex].focus({ preventScroll: true });
}

// Focuses the first useful log panel control after opening or refreshing logs.
function focusTerminalLogPanel() {
  if (!diagnosticsPanel || diagnosticsPanel.hidden) {
    return;
  }
  const preferred = terminalLogSelectElement && !terminalLogSelectElement.hidden
    ? terminalLogSelectElement
    : closeDiagnosticsButton;
  preferred?.focus({ preventScroll: true });
}

// Focuses the recording selector after explicitly opening Video Show.
function focusScreenVideoPanel() {
  if (!diagnosticsPanel || diagnosticsPanel.hidden) {
    return;
  }
  const preferred = screenVideoSelectElement && !screenVideoSelectElement.hidden
    ? screenVideoSelectElement
    : closeDiagnosticsButton;
  preferred?.focus({ preventScroll: true });
}

// Keeps Screenshot Show keyboard behavior aligned with Log Show and Video
// Show: selecting an item is the first useful action after opening the panel.
function focusScreenScreenshotPanel() {
  if (!diagnosticsPanel || diagnosticsPanel.hidden) {
    return;
  }
  const preferred = screenScreenshotSelectElement && !screenScreenshotSelectElement.hidden
    ? screenScreenshotSelectElement
    : closeDiagnosticsButton;
  preferred?.focus({ preventScroll: true });
}

// Selects the next or previous occurrence of the search text in the visible log textarea.
function scrollDiagnosticsSelectionIntoView(index) {
  const textBeforeMatch = diagnosticsElement.value.slice(0, index);
  const lineNumber = textBeforeMatch.split('\n').length - 1;
  const computedStyle = window.getComputedStyle(diagnosticsElement);
  const fontSize = Number.parseFloat(computedStyle.fontSize) || 12;
  const lineHeight = Number.parseFloat(computedStyle.lineHeight) || fontSize * 1.2;
  const targetTop = Math.max(0, lineNumber * lineHeight - diagnosticsElement.clientHeight / 2);
  diagnosticsElement.scrollTop = targetTop;
}

function searchTerminalLogText(direction = 1) {
  const query = String(terminalLogSearchElement?.value || '');
  if (!query) {
    terminalLogSearchState = { query: '', text: '', matches: [], cursor: -1 };
    if (terminalLogSearchStatusElement) {
      terminalLogSearchStatusElement.textContent = '';
    }
    terminalLogSearchElement?.focus({ preventScroll: true });
    return false;
  }

  const text = diagnosticsElement.value || '';
  const normalizedQuery = query.toLowerCase();
  const normalizedText = text.toLowerCase();
  const sameSearch =
    terminalLogSearchState.query === normalizedQuery &&
    terminalLogSearchState.text === normalizedText;

  if (!sameSearch) {
    const matches = [];
    let start = 0;
    while (start <= normalizedText.length) {
      const index = normalizedText.indexOf(normalizedQuery, start);
      if (index === -1) {
        break;
      }
      matches.push(index);
      start = index + Math.max(1, normalizedQuery.length);
    }
    terminalLogSearchState = {
      query: normalizedQuery,
      text: normalizedText,
      matches,
      cursor: -1,
    };
  }

  if (terminalLogSearchState.matches.length === 0) {
    terminalLogSearchState.cursor = -1;
    if (terminalLogSearchStatusElement) {
      terminalLogSearchStatusElement.textContent = '0/0';
    }
    showDiagnostic(`terminal log search not found: ${query}`);
    terminalLogSearchElement?.focus({ preventScroll: true });
    return false;
  }

  const delta = direction < 0 ? -1 : 1;
  terminalLogSearchState.cursor =
    (terminalLogSearchState.cursor + delta + terminalLogSearchState.matches.length) %
    terminalLogSearchState.matches.length;
  const index = terminalLogSearchState.matches[terminalLogSearchState.cursor];
  diagnosticsElement.focus({ preventScroll: true });
  diagnosticsElement.setSelectionRange(index, index + query.length);
  scrollDiagnosticsSelectionIntoView(index);
  if (terminalLogSearchStatusElement) {
    terminalLogSearchStatusElement.textContent = `${terminalLogSearchState.cursor + 1}/${terminalLogSearchState.matches.length}`;
  }
  showDiagnostic(`terminal log search matched: ${query} ${terminalLogSearchState.cursor + 1}/${terminalLogSearchState.matches.length}`);
  return true;
}

// Restores focus to a log-panel control after native confirmation dialogs close.
function restoreLogPanelFocus(element, options = {}) {
  if (!diagnosticsPanel || diagnosticsPanel.hidden) {
    return;
  }
  const fallback = terminalLogSelectElement?.options?.length > 0 ? terminalLogSelectElement : closeDiagnosticsButton;
  const target = element && !element.hidden && !element.disabled ? element : fallback;
  const focusTarget = () => {
    if (diagnosticsPanel.hidden) {
      return;
    }
    diagnosticsPanel.focus({ preventScroll: true });
    target?.focus({ preventScroll: true });
  };

  focusTarget();

  if (!options.repeat) {
    return;
  }

  afterNextPaint().then(() => {
    focusTarget();
  });
  for (const delay of [0, 50, 120, 240]) {
    setTimeout(focusTarget, delay);
  }
}

// Closes the in-panel confirmation dialog and resolves the pending action.
function resolveTerminalLogConfirm(confirmed) {
  if (!terminalLogConfirmElement || terminalLogConfirmElement.hidden) {
    return;
  }
  terminalLogConfirmElement.hidden = true;
  const resolver = terminalLogConfirmResolver;
  const returnFocus = terminalLogConfirmReturnFocus;
  terminalLogConfirmResolver = null;
  terminalLogConfirmReturnFocus = null;
  restoreLogPanelFocus(returnFocus, { repeat: true });
  resolver?.(confirmed);
}

// Shows an in-panel confirmation dialog so focus stays within the log panel.
function confirmTerminalLogAction(message, returnFocus) {
  if (!terminalLogConfirmElement || !terminalLogConfirmMessageElement || !terminalLogConfirmOkButton) {
    showDiagnostic('terminal log confirmation UI is unavailable');
    return Promise.resolve(false);
  }

  if (terminalLogConfirmResolver) {
    resolveTerminalLogConfirm(false);
  }

  terminalLogConfirmMessageElement.textContent = message;
  terminalLogConfirmReturnFocus = returnFocus;
  terminalLogConfirmElement.hidden = false;
  terminalLogConfirmOkButton.focus({ preventScroll: true });
  return new Promise((resolve) => {
    terminalLogConfirmResolver = resolve;
  });
}

// Keeps Close All confirmation inside the invoking window on every platform.
// This gives Windows, macOS, and Linux the same focus and keyboard behavior.
function focusCloseAllConfirmation() {
  if (closeAllConfirmElement.hidden) return;
  closeAllConfirmCancelButton.focus({ preventScroll: true });
}

// WebViews can restore xterm focus while an overlay is first painted. Retry
// briefly so the initial keyboard target is consistently the Cancel button.
function scheduleCloseAllConfirmationFocus() {
  requestAnimationFrame(focusCloseAllConfirmation);
  for (const delay of [0, 50, 120, 240]) {
    setTimeout(focusCloseAllConfirmation, delay);
  }
}

async function confirmCloseAllWindows() {
  if (!closeAllConfirmElement || !closeAllConfirmMessageElement || !closeAllConfirmOkButton) {
    showDiagnostic('close all confirmation UI is unavailable');
    return { confirmed: false, unmountSshfs: false };
  }
  let status = null;
  if (typeof window.fpasoterm.getSshfsStatus === 'function') {
    status = await window.fpasoterm.getSshfsStatus().catch(() => null);
  }
  const mountCount = Array.isArray(status?.mounts) ? status.mounts.length : 0;
  closeAllConfirmMessageElement.textContent = mountCount
    ? `Close all running fpasoterm windows?\n\n${mountCount} SSHFS mount(s) will remain active unless you choose Unmount & Close.`
    : 'Close all running fpasoterm windows?\n\nThis will terminate every fpasoterm window.';
  closeAllConfirmUnmountButton.hidden = mountCount === 0;
  closeAllConfirmElement.hidden = false;
  scheduleCloseAllConfirmationFocus();
  return new Promise((resolve) => {
    closeAllConfirmResolver = resolve;
  });
}

// Resolves and hides the close-all confirmation dialog.
function resolveCloseAllWindows(confirmed, unmountSshfs = false) {
  if (!closeAllConfirmElement || closeAllConfirmElement.hidden) {
    return;
  }
  closeAllConfirmElement.hidden = true;
  closeAllConfirmUnmountButton.hidden = true;
  const resolver = closeAllConfirmResolver;
  closeAllConfirmResolver = null;
  closeAllWindowsButton.focus({ preventScroll: true });
  resolver?.({ confirmed, unmountSshfs });
}

// Asks for confirmation before closing all application instances.
async function requestCloseAllWindows() {
  const result = await confirmCloseAllWindows();
  if (!result.confirmed) return;
  window.fpasoterm.closeAllConfirmed(result.unmountSshfs).catch((error) => {
    showDiagnostic(`close all confirmation failed: ${error}`);
  });
}

// Starts or stops terminal output logging from both button clicks and shortcuts.
function toggleTerminalOutputLog() {
  const active = terminalLogToggleButton.dataset.active === 'true';
  const action = active ? stopTerminalOutputLog() : startTerminalOutputLog();
  action.catch((error) => {
    terminalLogToggleButton.textContent = 'Error';
    setTimeout(() => refreshTerminalLogControl().catch(() => {}), 1400);
    showDiagnostic(`terminal log toggle failed: ${error}`);
  }).finally(() => setWindowMenuOpen(false));
}

// Opens the terminal log viewer from both button clicks and shortcuts.
function showTerminalOutputLogFromMenu() {
  showTerminalOutputLog().catch((error) => {
    terminalLogShowButton.textContent = 'Error';
    setTimeout(() => {
      terminalLogShowButton.textContent = 'Log Show';
    }, 1400);
    showDiagnostic(`terminal log show failed: ${error}`);
  }).finally(() => setWindowMenuOpen(false));
}

// Renders checkboxes for the live local terminals that can receive broadcast input.
function renderTerminalBroadcastTargets(targets) {
  terminalBroadcastTargets = Array.isArray(targets) ? targets : [];
  terminalBroadcastTargetList.replaceChildren();
  for (const target of terminalBroadcastTargets) {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = true;
    checkbox.dataset.instanceId = target.id;
    checkbox.addEventListener('change', refreshTerminalBroadcastSyncOption);
    enableCheckboxKeyboardToggle(checkbox);
    label.append(checkbox, document.createTextNode(`${target.title} (pid ${target.pid})`));
    terminalBroadcastTargetList.append(label);
  }
  if (!terminalBroadcastTargets.length) {
    terminalBroadcastTargetList.textContent = 'No running local windows were found.';
  }
  refreshTerminalBroadcastSyncOption();
}

// Returns selected local IDs. An empty list deliberately means every instance.
function selectedTerminalBroadcastTargetIds() {
  const selected = [...terminalBroadcastTargetList.querySelectorAll('input[type="checkbox"]:checked')]
    .map((checkbox) => checkbox.dataset.instanceId)
    .filter(Boolean);
  return selected.length === terminalBroadcastTargets.length ? [] : selected;
}

// Allows sync delivery only when every local target is selected, so a local
// subset cannot unexpectedly be interpreted as a remote target subset.
function refreshTerminalBroadcastSyncOption() {
  const selectedCount = terminalBroadcastTargetList.querySelectorAll('input[type="checkbox"]:checked').length;
  const allSelected = terminalBroadcastTargets.length > 0 && selectedCount === terminalBroadcastTargets.length;
  const canSync = syncCommandsEnabled() && allSelected;
  terminalBroadcastSync.disabled = !canSync;
  terminalBroadcastSyncLabel.hidden = !syncEnabled();
  if (!canSync) {
    terminalBroadcastSync.checked = false;
  }
  terminalBroadcastSyncLabel.title = !syncCommandsEnabled()
    ? 'Run fpasoterm --setup-sync to configure a shared command secret.'
    : allSelected
      ? ''
      : 'Select all local windows before including the synced channel.';
}

// Shows a focused input dialog for selecting local targets and sending one command.
async function openTerminalBroadcastDialog() {
  if (!terminalBroadcastDialog || !terminalBroadcastText) {
    showDiagnostic('terminal broadcast dialog is unavailable');
    return;
  }
  setWindowMenuOpen(false);
  terminalBroadcastSync.checked = false;
  terminalBroadcastControl.value = '';
  terminalBroadcastControlStatus.textContent = '';
  updateTerminalBroadcastFocusStatus(terminalBroadcastText);
  terminalBroadcastTargetList.textContent = 'Loading local windows...';
  terminalBroadcastDialog.hidden = false;
  terminalBroadcastText.focus({ preventScroll: true });
  try {
    renderTerminalBroadcastTargets(await window.fpasoterm.terminalBroadcastTargets());
  } catch (error) {
    terminalBroadcastTargets = [];
    terminalBroadcastTargetList.textContent = `Could not list local windows: ${error}`;
    refreshTerminalBroadcastSyncOption();
  }
}

// Hides the broadcast dialog and restores direct terminal input focus.
function closeTerminalBroadcastDialog() {
  if (terminalBroadcastDialog) {
    terminalBroadcastDialog.hidden = true;
  }
  focusTerminalInput();
}

// Converts visible Broadcast control notation back into its terminal byte.
function decodeTerminalBroadcastControls(text) {
  const controls = {
    '\\x0d': '\r',
    '\\x1b': '\x1b',
    '\\x09': '\t',
    '\\x01': '\x01',
    '\\x02': '\x02',
    '\\x03': '\x03',
    '\\x04': '\x04',
    '\\x18': '\x18',
    '\\x1a': '\x1a',
  };
  return String(text || '').replace(/\\x(?:0d|1b|09|01|02|03|04|18|1a)/gi, (match) => controls[match.toLowerCase()] || match);
}

// Extracts one trailing semantic key marker. Keeping the marker visible in the
// dialog lets a control prefix such as Ctrl+B be inspected before it is sent.
function extractTerminalBroadcastKeyEvent(text) {
  const value = String(text || '');
  const match = value.match(/\\key\[(ArrowUp|ArrowDown|ArrowLeft|ArrowRight)\]$/i);
  if (!match) {
    return { text: value, keyEvent: null };
  }
  const key = match[1];
  return {
    text: value.slice(0, -match[0].length),
    keyEvent: { key, code: key, shiftKey: false },
  };
}

// Uses xterm's active keyboard encoder instead of guessing a byte sequence.
// This preserves a target TUI's negotiated input protocol, including CSI-u.
function terminalBroadcastSubmitKeyEvent() {
  return { key: 'Enter', code: 'Enter', shiftKey: false };
}

// A control-byte-only broadcast is used for actions such as Ctrl+C. Appending
// Enter would perform a second, unrelated action in the target application.
function shouldAppendTerminalBroadcastEnter(text) {
  const value = String(text || '');
  return !value.endsWith('\r') && /[^\x00-\x1f\x7f]/.test(value);
}

// Delivers a semantic key press through xterm so its current keyboard mode
// produces the exact PTY sequence expected by the target application.
function dispatchTerminalBroadcastKey(keyEvent) {
  if (!keyEvent || !term?._core || typeof term._core._keyDown !== 'function') {
    showDiagnostic('terminal broadcast key event is unavailable');
    return;
  }
  const key = String(keyEvent.key || '');
  const keyCodes = {
    Enter: 13,
    ArrowUp: 38,
    ArrowDown: 40,
    ArrowLeft: 37,
    ArrowRight: 39,
  };
  const event = {
    type: 'keydown',
    key,
    code: String(keyEvent.code || key),
    keyCode: keyCodes[key] || 0,
    shiftKey: keyEvent.shiftKey === true,
    altKey: false,
    ctrlKey: false,
    metaKey: false,
    repeat: false,
    preventDefault() {},
    stopPropagation() {},
    getModifierState() { return false; },
  };
  term._core._keyDown(event);
}

// Inserts visible notation for a terminal control byte, avoiding browser keys
// such as Escape and Tab while keeping pending Broadcast text inspectable.
function insertTerminalBroadcastControl() {
  const control = String(terminalBroadcastControl?.value || '');
  const controls = {
    enter: { text: '\\x0D', label: 'Enter / CR (0x0D)' },
    tab: { text: '\\x09', label: 'Tab (0x09)' },
    'ctrl-a': { text: '\\x01', label: 'Ctrl+A (0x01)' },
    'ctrl-b': { text: '\\x02', label: 'Ctrl+B (0x02)' },
    'ctrl-c': { text: '\\x03', label: 'Ctrl+C (0x03)' },
    'ctrl-d': { text: '\\x04', label: 'Ctrl+D (0x04)' },
    'ctrl-x': { text: '\\x18', label: 'Ctrl+X (0x18)' },
    'ctrl-z': { text: '\\x1A', label: 'Ctrl+Z (0x1A)' },
    'arrow-up': { text: '\\key[ArrowUp]', label: 'Arrow Up' },
    'arrow-down': { text: '\\key[ArrowDown]', label: 'Arrow Down' },
    'arrow-left': { text: '\\key[ArrowLeft]', label: 'Arrow Left' },
    'arrow-right': { text: '\\key[ArrowRight]', label: 'Arrow Right' },
    'alt-prefix': { text: '\\x1B', label: 'Alt prefix / Esc (0x1B)' },
  };
  const selected = controls[control];
  if (!selected || !terminalBroadcastText) {
    terminalBroadcastControlStatus.textContent = 'Select a control byte first.';
    return;
  }
  terminalBroadcastText.setRangeText(
    selected.text,
    terminalBroadcastText.selectionStart,
    terminalBroadcastText.selectionEnd,
    'end',
  );
  terminalBroadcastControlStatus.textContent = `Inserted ${selected.label}.`;
  terminalBroadcastControl.value = '';
  terminalBroadcastText.focus({ preventScroll: true });
}

// Identifies commands that are destructive enough to warrant a second click.
// This is a convenience warning, not a shell parser or a security boundary.
function dangerousBroadcastCommandLabels(text) {
  const command = String(text || '');
  const checks = [
    ['rm', /(?:^|[;|&\n]\s*)(?:sudo\s+)?(?:\S+\/)?rm(?:\s|$)/im],
    ['find -delete', /\bfind\b[^\r\n;|&]*\s-delete\b/i],
    ['git reset --hard', /\bgit\s+reset\s+(?:--hard|-H)\b/i],
    ['git clean -f', /\bgit\s+clean\b[^\r\n;|&]*(?:\s-f|--force)\b/i],
    ['filesystem formatting', /\b(?:mkfs(?:\.[A-Za-z0-9_-]+)?|wipefs)\b/i],
    ['dd output device', /\bdd\b[^\r\n;|&]*\bof=/i],
    ['truncate or shred', /\b(?:truncate|shred)\b/i],
    ['system shutdown', /\b(?:shutdown|poweroff|reboot|halt)\b/i],
  ];
  return checks.filter(([, pattern]) => pattern.test(command)).map(([label]) => label);
}

// Presents a focused confirmation before a potentially destructive Broadcast.
function confirmDangerousBroadcast(labels, text, targetCount, includesSync) {
  if (!terminalBroadcastConfirmElement || !terminalBroadcastConfirmMessageElement || !terminalBroadcastConfirmOkButton) {
    showDiagnostic('broadcast confirmation UI is unavailable');
    return Promise.resolve(false);
  }
  terminalBroadcastConfirmMessageElement.textContent = [
    'Potentially destructive command detected.',
    `Matches: ${labels.join(', ')}`,
    `Targets: ${targetCount} local window${targetCount === 1 ? '' : 's'}${includesSync ? ' and the synced channel' : ''}`,
    '',
    'Command:',
    text,
  ].join('\n');
  terminalBroadcastConfirmElement.hidden = false;
  terminalBroadcastConfirmOkButton.focus({ preventScroll: true });
  return new Promise((resolve) => {
    terminalBroadcastConfirmResolver = resolve;
  });
}

// Closes the Broadcast confirmation and returns focus to its editable command.
function resolveDangerousBroadcastConfirmation(confirmed) {
  if (!terminalBroadcastConfirmElement || terminalBroadcastConfirmElement.hidden) {
    return;
  }
  terminalBroadcastConfirmElement.hidden = true;
  const resolver = terminalBroadcastConfirmResolver;
  terminalBroadcastConfirmResolver = null;
  terminalBroadcastText?.focus({ preventScroll: true });
  resolver?.(confirmed);
}

// Writes the dialog text to local windows and optionally the configured sync channel.
async function sendTerminalBroadcast() {
  const rawText = String(terminalBroadcastText?.value || '');
  const decodedText = decodeTerminalBroadcastControls(normalizePasteText(rawText).replace(/\r+$/, ''));
  const { text, keyEvent: selectedKeyEvent } = extractTerminalBroadcastKeyEvent(decodedText);
  const keyEvent = selectedKeyEvent || (shouldAppendTerminalBroadcastEnter(text)
    ? terminalBroadcastSubmitKeyEvent()
    : null);
  if (!text && !keyEvent) {
    showDiagnostic('terminal broadcast skipped: input is empty');
    terminalBroadcastText?.focus({ preventScroll: true });
    return;
  }
  const selectedCount = terminalBroadcastTargetList.querySelectorAll('input[type="checkbox"]:checked').length;
  if (!selectedCount) {
    showDiagnostic('terminal broadcast skipped: select at least one local window');
    return;
  }
  const warnings = dangerousBroadcastCommandLabels(rawText);
  if (warnings.length > 0) {
    const confirmed = await confirmDangerousBroadcast(
      warnings,
      rawText,
      selectedCount,
      Boolean(terminalBroadcastSync?.checked),
    );
    if (!confirmed) {
      showDiagnostic(`terminal broadcast cancelled: potentially destructive command (${warnings.join(', ')})`);
      return;
    }
  }
  const targetInstanceIds = selectedTerminalBroadcastTargetIds();
  const result = await window.fpasoterm.broadcastTerminal(
    text,
    Boolean(terminalBroadcastSync?.checked),
    targetInstanceIds,
    keyEvent,
  );
  showDiagnostic(result.message || `terminal broadcast requested bytes=${text.length}`);
  terminalBroadcastText.value = '';
  closeTerminalBroadcastDialog();
}

// Starts terminal output logging to the configured or requested file.
async function startTerminalOutputLog(path = '') {
  const status = await window.fpasoterm.startTerminalLog(path);
  await refreshTerminalLogControl();
  showDiagnostic(`terminal log started path=${status.path}`);
  return status;
}

// Stops terminal output logging and reports the final byte count.
async function stopTerminalOutputLog() {
  const status = await window.fpasoterm.stopTerminalLog();
  await refreshTerminalLogControl();
  showDiagnostic(`terminal log stopped path=${status.path} bytes=${status.bytesWritten}`);
  return status;
}

function refreshScreenScreenshotControl() {
  if (!screenScreenshotButton) {
    return;
  }
  screenScreenshotButton.disabled = screenScreenshotSaving;
  screenScreenshotButton.textContent = screenScreenshotSaving
    ? 'Saving Screenshot…'
    : (screenScreenshotFeedback || 'Screenshot');
  screenScreenshotButton.setAttribute(
    'aria-label',
    screenScreenshotSaving
      ? 'Saving a PNG screenshot of the visible terminal or plugin canvas'
      : 'Save a PNG screenshot of the visible terminal or plugin canvas',
  );
  if (screenScreenshotShowButton) {
    screenScreenshotShowButton.disabled = screenScreenshotSaving;
  }
}

function setScreenScreenshotFeedback(message) {
  screenScreenshotFeedback = message;
  if (screenScreenshotFeedbackTimer !== null) {
    clearTimeout(screenScreenshotFeedbackTimer);
  }
  screenScreenshotFeedbackTimer = window.setTimeout(() => {
    screenScreenshotFeedback = '';
    screenScreenshotFeedbackTimer = null;
    refreshScreenScreenshotControl();
  }, 2600);
  refreshScreenScreenshotControl();
}

// Saves only pixels already rendered inside fpasoterm: the front RDP/noVNC
// canvas when one is visible, otherwise the terminal canvas. This intentionally
// avoids an OS display picker and cannot capture another application window.
async function saveScreenScreenshot() {
  if (screenScreenshotSaving) {
    return null;
  }
  if (!window.fpasoterm?.saveScreenScreenshot) {
    throw new Error('native screenshot save support is unavailable');
  }
  screenScreenshotSaving = true;
  refreshScreenScreenshotControl();
  let capture = null;
  try {
    const pluginCanvas = visiblePluginCanvasVideoTarget();
    capture = createPreferredVideoCanvasSurface(false, pluginCanvas);
    // Match the completed terminal-video frame rather than copying WebKit's
    // semi-transparent xterm canvases.  The latter are composited by the
    // WebView differently when drawn into another canvas, which made PNG
    // screenshots appreciably darker and less saturated than the terminal
    // the user sees.  drawFrame keeps terminal-graphics layers on top of the
    // reconstructed text buffer, so Kitty/SIXEL images remain part of a
    // terminal screenshot.
    capture.drawFrame({ preferBufferText: !pluginCanvas });
    const dataBase64 = await canvasPngBase64(capture.canvas);
    const status = await window.fpasoterm.saveScreenScreenshot(dataBase64);
    showDiagnostic(`screen screenshot saved source=${capture.source} path=${status.path} bytes=${status.bytesWritten}`);
    setScreenScreenshotFeedback('Screenshot Saved');
    return status;
  } finally {
    capture?.cleanup?.();
    screenScreenshotSaving = false;
    refreshScreenScreenshotControl();
  }
}

// Chooses a supported video container explicitly so the native side can use
// a matching file extension. WebKit-based views often provide an MP4 recorder
// but no WebM recorder, while Chromium normally provides VP8/VP9 WebM.
function screenVideoFormat() {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return null;
  }
  return [
    { mimeType: 'video/webm;codecs=vp9', container: 'webm' },
    { mimeType: 'video/webm;codecs=vp8', container: 'webm' },
    { mimeType: 'video/webm', container: 'webm' },
    { mimeType: 'video/mp4;codecs=avc1.42E01E', container: 'mp4' },
    { mimeType: 'video/mp4', container: 'mp4' },
  ].find((candidate) => MediaRecorder.isTypeSupported(candidate.mimeType)) || null;
}

// Converts one bounded binary chunk to a stable IPC-safe representation.
function screenVideoBlobToBase64(blob) {
  const encode = (buffer) => {
    const bytes = new Uint8Array(buffer);
    const step = 0x8000;
    let binary = '';
    for (let offset = 0; offset < bytes.length; offset += step) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + step));
    }
    return btoa(binary);
  };
  if (typeof blob?.arrayBuffer === 'function') {
    return blob.arrayBuffer().then(encode);
  }
  if (typeof FileReader !== 'undefined') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(reader.error || new Error('could not read video frame blob'));
      reader.onload = () => resolve(encode(reader.result));
      reader.readAsArrayBuffer(blob);
    });
  }
  return Promise.reject(new Error('this WebView cannot read a recorded video frame'));
}

// Releases every capture track.  This also turns off the OS sharing indicator
// when a display capture was used, and stops the canvas compositor when the
// embedded WebView had to use the terminal-surface fallback.
function stopScreenVideoTracks(stream, cleanup = null) {
  cleanup?.();
  for (const track of stream?.getTracks?.() || []) {
    track.stop();
  }
}

function setScreenVideoFeedback(message) {
  screenVideoFeedback = message;
  if (screenVideoFeedbackTimer !== null) {
    clearTimeout(screenVideoFeedbackTimer);
  }
  screenVideoFeedbackTimer = window.setTimeout(() => {
    screenVideoFeedback = '';
    screenVideoFeedbackTimer = null;
    refreshScreenVideoControl();
  }, 4500);
}

// Keeps the titlebar status and the menu action truthful while a capture is
// active or its final WebM chunks are still being written.
function refreshScreenVideoControl() {
  if (!screenVideoToggleButton || !screenVideoStatusElement) {
    return;
  }
  const active = Boolean(screenVideoRecorder && screenVideoRecorder.state !== 'inactive');
  const saving = screenVideoStopping;
  const starting = screenVideoStarting;
  screenVideoToggleButton.disabled = saving || starting;
  if (screenVideoShowButton) {
    screenVideoShowButton.disabled = active || saving || starting;
  }
  screenVideoToggleButton.textContent = saving
    ? 'Video Saving…'
    : starting
      ? 'Video Starting…'
      : active
        ? 'Video Stop'
        : 'Video Start';
  screenVideoToggleButton.setAttribute(
    'aria-label',
    saving
      ? 'Saving screen video recording'
      : starting
        ? 'Starting screen video recording'
        : active
          ? 'Stop screen video recording'
          : 'Start screen video recording',
  );
  screenVideoStatusElement.hidden = !active && !saving && !starting && !screenVideoFeedback;
  screenVideoStatusElement.textContent = screenVideoFeedback
    || (saving ? 'Saving video' : starting ? 'Preparing video'
      : `Recording${screenVideoCaptureSource ? `: ${screenVideoCaptureSource}` : ''}`);
}

// Returns only actually visible xterm canvas layers. In particular, do not
// turn an opacity of 0 into 1: WebKitGTK can retain a hidden, opaque backing
// canvas behind the text layer, which otherwise composites as a black frame.
function visibleTerminalCanvasLayers() {
  if (!terminalElement) {
    return [];
  }
  return [...terminalElement.querySelectorAll('canvas')].filter((source) => {
    if (!source.width || !source.height) {
      return false;
    }
    const style = window.getComputedStyle(source);
    const opacity = Number.parseFloat(style.opacity);
    const rect = source.getBoundingClientRect();
    return style.display !== 'none'
      && style.visibility !== 'hidden'
      && (!Number.isFinite(opacity) || opacity > 0.01)
      && rect.width > 0
      && rect.height > 0;
  });
}

// Plugins render inside a reviewed fpasoterm-owned overlay.  In particular,
// the local RDP bridge paints the remote desktop into one of these canvases.
// A visible plugin canvas is safe to record without invoking the operating
// system's display picker: it is already pixels inside this WebView, not an
// arbitrary desktop window or a cross-origin iframe.
function isCanvasVideoTarget(value) {
  // Plugin source normally runs in this document, but a canvas can be adopted
  // from another realm by a reviewed local plugin.  `instanceof` would reject
  // that otherwise valid target, so retain a deliberately narrow structural
  // test instead.
  return value !== null
    && typeof value === 'object'
    && String(value.nodeName || '').toLowerCase() === 'canvas'
    && Number.isFinite(Number(value.width))
    && Number.isFinite(Number(value.height))
    && typeof value.getBoundingClientRect === 'function';
}

function canvasIsVisibleForVideo(canvas) {
  if (!isCanvasVideoTarget(canvas) || canvas.width <= 0 || canvas.height <= 0) {
    return false;
  }
  const style = window.getComputedStyle(canvas);
  const rect = canvas.getBoundingClientRect();
  return style.display !== 'none'
    && style.visibility !== 'hidden'
    && Number.parseFloat(style.opacity || '1') > 0.01
    && rect.width > 0
    && rect.height > 0;
}

// Prefer a plugin-declared remote surface first. This lets a reviewed plugin
// keep its canvas capture stable even when a platform WebView changes the
// overlay structure or reparents its dialog. The broad overlay scan below is
// retained for existing plugins that do not declare a target yet.
function visiblePluginCanvasVideoTarget() {
  const explicitCandidates = [...document.querySelectorAll(
    'canvas[data-fpasoterm-video-capture="front"]',
  )].filter((canvas) => canvasIsVisibleForVideo(canvas));
  if (explicitCandidates.length > 0) {
    explicitCandidates.sort((left, right) => {
      const leftRect = left.getBoundingClientRect();
      const rightRect = right.getBoundingClientRect();
      return (rightRect.width * rightRect.height) - (leftRect.width * leftRect.height);
    });
    return explicitCandidates[0];
  }

  // Prefer the topmost overlay, then its largest visible canvas. This avoids
  // a small control canvas appended after the remote desktop stealing capture
  // merely because it happens to be last in document order.
  const overlays = [...document.querySelectorAll(
    '.fpasoterm-plugin-element-overlay, .fpasoterm-plugin-canvas-overlay',
  )];
  for (let overlayIndex = overlays.length - 1; overlayIndex >= 0; overlayIndex -= 1) {
    const overlay = overlays[overlayIndex];
    const candidates = [...overlay.querySelectorAll('canvas')]
      .filter((canvas) => canvasIsVisibleForVideo(canvas));
    if (candidates.length === 0) {
      continue;
    }
    candidates.sort((left, right) => {
      const leftRect = left.getBoundingClientRect();
      const rightRect = right.getBoundingClientRect();
      return (rightRect.width * rightRect.height) - (leftRect.width * leftRect.height);
    });
    return candidates[0];
  }
  return null;
}

// Tests a bounded sample rather than reading every pixel on every capture
// frame. It detects the all-dark frame produced by some WebKitGTK canvas
// layers while keeping the 30fps MediaRecorder fallback responsive.
function captureCanvasHasLegiblePixels(context, canvas) {
  try {
    const width = Math.max(1, canvas.width);
    const height = Math.max(1, canvas.height);
    const pixels = context.getImageData(0, 0, width, height).data;
    const xStep = Math.max(1, Math.floor(width / 180));
    const yStep = Math.max(1, Math.floor(height / 120));
    for (let y = 0; y < height; y += yStep) {
      for (let x = 0; x < width; x += xStep) {
        const offset = (y * width + x) * 4;
        const red = pixels[offset];
        const green = pixels[offset + 1];
        const blue = pixels[offset + 2];
        if (pixels[offset + 3] > 0 && (Math.max(red, green, blue) > 70
          || Math.max(red, green, blue) - Math.min(red, green, blue) > 24)) {
          return true;
        }
      }
    }
  } catch (_) {
    // Reading a canvas can fail transiently while a WebView renderer is
    // recreated. Preserve the normal canvas composition in that case.
    return true;
  }
  return false;
}

// Converts a browser pointer location to the full-resolution capture canvas.
// A remote canvas commonly uses `object-fit: contain`; in that case its CSS
// rectangle includes letterbox space which has no corresponding remote pixel.
// The input bridge already removes that space before sending RDP coordinates,
// and video capture must make the identical conversion to draw at the same
// point. Terminal surfaces and normal stretched canvases retain the direct
// CSS-to-capture scale.
function screenVideoPointerCapturePosition(sourceRect, captureCanvas, sourceCanvas = null) {
  const { clientX, clientY } = screenVideoPointer;
  const localX = clientX - sourceRect.left;
  const localY = clientY - sourceRect.top;
  const direct = () => ({
    x: localX * captureCanvas.width / sourceRect.width,
    y: localY * captureCanvas.height / sourceRect.height,
  });
  if (!sourceCanvas || !Number.isFinite(Number(sourceCanvas.width))
      || !Number.isFinite(Number(sourceCanvas.height))
      || sourceCanvas.width <= 0 || sourceCanvas.height <= 0) {
    return direct();
  }

  let objectFit = 'fill';
  try {
    objectFit = window.getComputedStyle(sourceCanvas).objectFit || 'fill';
  } catch (_) {
    return direct();
  }
  if (!['contain', 'cover', 'none', 'scale-down'].includes(objectFit)) {
    return direct();
  }

  const sourceWidth = Number(sourceCanvas.width);
  const sourceHeight = Number(sourceCanvas.height);
  const containScale = Math.min(sourceRect.width / sourceWidth, sourceRect.height / sourceHeight);
  const scale = objectFit === 'cover'
    ? Math.max(sourceRect.width / sourceWidth, sourceRect.height / sourceHeight)
    : objectFit === 'none'
      ? 1
      : objectFit === 'scale-down'
        ? Math.min(1, containScale)
        : containScale;
  if (!Number.isFinite(scale) || scale <= 0) return direct();

  const renderedWidth = sourceWidth * scale;
  const renderedHeight = sourceHeight * scale;
  // `object-position` defaults to 50% 50%, which is also the position used
  // by the built-in RDP canvas. A custom position retains the direct mapping
  // rather than guessing a non-default CSS position.
  const computedPosition = window.getComputedStyle(sourceCanvas).objectPosition || '50% 50%';
  if (computedPosition !== '50% 50%' && computedPosition !== 'center center') return direct();
  const insetX = (sourceRect.width - renderedWidth) / 2;
  const insetY = (sourceRect.height - renderedHeight) / 2;
  const imageX = localX - insetX;
  const imageY = localY - insetY;
  if (objectFit !== 'cover'
      && (imageX < 0 || imageY < 0 || imageX >= renderedWidth || imageY >= renderedHeight)) {
    return null;
  }
  return {
    x: imageX / scale * captureCanvas.width / sourceWidth,
    y: imageY / scale * captureCanvas.height / sourceHeight,
  };
}

// Adds a small high-contrast cursor after the source pixels have been copied.
// It has no effect outside the source rectangle, so a terminal recording does
// not reveal pointer activity in the titlebar or other app chrome. The arrow
// is drawn by us rather than relying on browser/OS cursor capture because RDP
// canvases and CanvasCaptureMediaStream do not include an OS cursor reliably.
function drawScreenVideoPointer(context, sourceRect, captureCanvas, sourceCanvas = null) {
  if (!screenVideoPointer.visible || !sourceRect || !captureCanvas
      || sourceRect.width <= 0 || sourceRect.height <= 0) {
    return;
  }
  const { clientX, clientY } = screenVideoPointer;
  if (clientX < sourceRect.left || clientX >= sourceRect.right
      || clientY < sourceRect.top || clientY >= sourceRect.bottom) {
    return;
  }
  const position = screenVideoPointerCapturePosition(sourceRect, captureCanvas, sourceCanvas);
  if (!position) return;
  const { x, y } = position;
  const scaleX = captureCanvas.width / sourceRect.width;
  const scaleY = captureCanvas.height / sourceRect.height;
  const scale = Math.max(1, Math.min(scaleX, scaleY));
  const size = 16 * scale;

  context.save();
  context.translate(x, y);
  context.lineJoin = 'round';
  context.lineWidth = Math.max(1.25, 1.75 * scale);
  context.strokeStyle = '#111';
  context.fillStyle = screenVideoPointer.pressed ? '#f5d76e' : '#fff';
  context.shadowColor = 'rgba(0, 0, 0, 0.72)';
  context.shadowBlur = Math.max(1, 1.5 * scale);
  context.shadowOffsetX = Math.max(1, scale);
  context.shadowOffsetY = Math.max(1, scale);
  context.beginPath();
  context.moveTo(0, 0);
  context.lineTo(0, size);
  context.lineTo(4.5 * scale, 11 * scale);
  context.lineTo(8.5 * scale, 17 * scale);
  context.lineTo(12 * scale, 14.5 * scale);
  context.lineTo(8 * scale, 8.5 * scale);
  context.lineTo(size, 8 * scale);
  context.closePath();
  context.fill();
  context.stroke();
  context.restore();
}

// Last-resort rasterizer for WebViews whose visible xterm backing canvases are
// blank when copied into another canvas. It uses xterm's visible buffer rather
// than terminal output history, retaining each cell's ANSI/256/truecolor
// foreground and background instead of flattening all output to one color.
// Normal canvas layers are always preferred because they also preserve
// selections, images, exact glyph shaping, and terminal decorations.
function drawTerminalBufferTextFallback(context, terminalRect) {
  const buffer = term?.buffer?.active;
  const cols = Number(term?.cols || 0);
  const rows = Number(term?.rows || 0);
  if (!buffer || cols <= 0 || rows <= 0) {
    return false;
  }
  const terminalConfig = appConfig?.terminal || {};
  const screenRect = terminalElement.querySelector('.xterm-screen')?.getBoundingClientRect();
  const screenUsable = screenRect && screenRect.width > 0 && screenRect.height > 0;
  const screenLeft = screenUsable ? screenRect.left - terminalRect.left : 0;
  const screenTop = screenUsable ? screenRect.top - terminalRect.top : 0;
  const cellHeight = (screenUsable ? screenRect.height : terminalRect.height) / rows;
  const fontSize = Math.max(7, Math.min(
    Number(terminalConfig.fontSize) || cellHeight * 0.78,
    cellHeight * 0.9,
  ));
  const fontFamily = String(terminalConfig.fontFamily || fallbackConfig.terminal.fontFamily);
  const theme = terminalConfig.theme || fallbackConfig.terminal.theme;
  // A screenshot canvas has no window behind it.  Applying the configured
  // terminal background alpha here would blend it with canvas black a second
  // time, even though the visible terminal was already composited by the
  // WebView.  Render the configured RGB background opaquely instead; this is
  // the same final-buffer path used while flushing terminal video frames.
  const captureTheme = {
    ...theme,
    background: colorWithOpacity(
      theme.background || fallbackConfig.terminal.theme.background,
      1,
    ),
  };
  const captureFallbackTheme = {
    ...fallbackConfig.terminal.theme,
    background: colorWithOpacity(fallbackConfig.terminal.theme.background, 1),
  };
  const cellWidth = (screenUsable ? screenRect.width : terminalRect.width) / cols;
  const firstRow = Number.isFinite(buffer.viewportY) ? buffer.viewportY : (buffer.baseY || 0);
  const reusableCell = buffer.getNullCell?.();
  const colorHelpers = globalThis.fpasotermTerminalBufferColors;
  if (!reusableCell || !colorHelpers?.bufferCellStyle || !colorHelpers?.sameCellStyle) {
    return false;
  }
  const colorOptions = {
    theme: captureTheme,
    fallbackTheme: captureFallbackTheme,
    useBrightBoldColors: term?.options?.drawBoldTextInBrightColors !== false,
  };
  context.save();
  context.globalAlpha = 1;
  context.textBaseline = 'alphabetic';
  for (let row = 0; row < rows; row += 1) {
    const line = buffer.getLine(firstRow + row);
    if (!line) {
      continue;
    }
    const baseline = screenTop + (row + 1) * cellHeight - Math.max(1, (cellHeight - fontSize) / 2);
    let column = 0;
    while (column < cols) {
      const cell = line.getCell(column, reusableCell);
      if (!cell) {
        break;
      }
      const initialWidth = Math.max(1, Number(cell.getWidth?.()) || 1);
      const style = colorHelpers.bufferCellStyle(cell, colorOptions);
      const startColumn = column;
      let runColumns = 0;
      let text = '';
      while (column < cols) {
        const next = line.getCell(column, reusableCell);
        if (!next) {
          break;
        }
        const width = Number(next.getWidth?.()) || 1;
        if (width === 0) {
          column += 1;
          continue;
        }
        const nextStyle = colorHelpers.bufferCellStyle(next, colorOptions);
        if (runColumns > 0 && !colorHelpers.sameCellStyle(style, nextStyle)) {
          break;
        }
        const chars = next.getChars?.() || '';
        text += chars || ' ';
        const occupied = Math.min(Math.max(1, width), cols - column);
        runColumns += occupied;
        column += occupied;
      }
      // getCell returns a mutable reusable cell. If a malformed line had no
      // usable cell width, advance one column to guarantee forward progress.
      if (runColumns === 0) {
        column = Math.min(cols, startColumn + initialWidth);
        continue;
      }
      const x = screenLeft + startColumn * cellWidth;
      const y = screenTop + row * cellHeight;
      const width = runColumns * cellWidth;
      context.fillStyle = style.background;
      context.fillRect(x, y, width, cellHeight);
      if (!style.invisible && text.trimEnd().length > 0) {
        context.save();
        context.beginPath();
        context.rect(x, y, width, cellHeight);
        context.clip();
        context.fillStyle = style.foreground;
        context.font = `${style.bold ? 'bold ' : ''}${fontSize}px ${fontFamily}`;
        context.fillText(text, x, baseline);
        context.restore();
      }
    }
  }
  context.restore();
  return true;
}

// Kitty graphics are rendered in a separate DOM overlay and SIXEL uses the
// xterm image layers.  Text screenshots deliberately rebuild the xterm buffer
// for stable colors, then copy only these image-specific layers so that an
// opaque text reconstruction never removes an inline browser/image frame.
function drawTerminalGraphicsOverlays(context, terminalRect) {
  if (!terminalElement) return;
  const overlays = terminalElement.querySelectorAll(
    '.fpasoterm-kitty-placement, .xterm-image-layer-top, .xterm-image-layer-bottom',
  );
  for (const source of overlays) {
    const sourceRect = source.getBoundingClientRect?.();
    if (!sourceRect || sourceRect.width <= 0 || sourceRect.height <= 0
        || sourceRect.right <= terminalRect.left || sourceRect.bottom <= terminalRect.top
        || sourceRect.left >= terminalRect.right || sourceRect.top >= terminalRect.bottom) {
      continue;
    }
    try {
      const style = window.getComputedStyle(source);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const opacity = Number.parseFloat(style.opacity);
      context.globalAlpha = Number.isFinite(opacity) ? opacity : 1;
      context.drawImage(
        source,
        sourceRect.left - terminalRect.left,
        sourceRect.top - terminalRect.top,
        sourceRect.width,
        sourceRect.height,
      );
    } catch (_) {
      // A graphics placement can be replaced while a frame is captured. The
      // next screenshot/video frame will use its replacement.
    }
  }
  context.globalAlpha = 1;
}

// Composites the canvases xterm already renders into an offscreen canvas. It
// is intentionally not an OS-screen capture: only the fpasoterm terminal view
// is recorded, so it needs no permission prompt and cannot capture other apps.
function createTerminalCanvasSurface(fixedGeometry = false) {
  if (!terminalElement) {
    throw new Error('the terminal view is not available for video capture');
  }
  const captureCanvas = document.createElement('canvas');
  const context = captureCanvas.getContext('2d', { alpha: false });
  if (!context) {
    throw new Error('this WebView cannot create a terminal video canvas');
  }

  let initialized = false;
  const drawFrame = ({ preferBufferText = false } = {}) => {
    const terminalRect = terminalElement.getBoundingClientRect();
    const scale = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    const rawWidth = Math.max(1, Math.round(terminalRect.width * scale));
    const rawHeight = Math.max(1, Math.round(terminalRect.height * scale));
    // The Linux native WebM VP8 encoder consumes planar 4:2:0 pixels, which
    // require even dimensions. Fixed-geometry raster recordings can safely
    // crop one trailing pixel; non-recording canvas-stream capture is kept
    // untouched for platform MediaRecorder compatibility.
    const width = fixedGeometry ? Math.max(2, rawWidth - (rawWidth % 2)) : rawWidth;
    const height = fixedGeometry ? Math.max(2, rawHeight - (rawHeight % 2)) : rawHeight;
    if ((!fixedGeometry || !initialized)
        && (captureCanvas.width !== width || captureCanvas.height !== height)) {
      captureCanvas.width = width;
      captureCanvas.height = height;
    }
    if (!captureCanvas.width || !captureCanvas.height) {
      captureCanvas.width = width;
      captureCanvas.height = height;
    }
    initialized = true;
    context.save();
    context.fillStyle = colorWithOpacity(
      appConfig?.terminal?.theme?.background || '#101216',
      1,
    );
    context.fillRect(0, 0, captureCanvas.width, captureCanvas.height);
    context.scale(
      captureCanvas.width / Math.max(1, terminalRect.width),
      captureCanvas.height / Math.max(1, terminalRect.height),
    );
    if (!preferBufferText) {
      for (const source of visibleTerminalCanvasLayers()) {
        const sourceRect = source.getBoundingClientRect();
        const left = sourceRect.left - terminalRect.left;
        const top = sourceRect.top - terminalRect.top;
        if (sourceRect.right <= terminalRect.left || sourceRect.bottom <= terminalRect.top
            || left >= terminalRect.width || top >= terminalRect.height) {
          continue;
        }
        try {
          const opacity = Number.parseFloat(window.getComputedStyle(source).opacity);
          context.globalAlpha = Number.isFinite(opacity) ? opacity : 1;
          context.drawImage(source, left, top, sourceRect.width, sourceRect.height);
        } catch (_) {
          // A transiently recreated renderer canvas can be skipped for one frame.
        }
      }
    }
    context.restore();
    if (preferBufferText || !captureCanvasHasLegiblePixels(context, captureCanvas)) {
      context.save();
      context.scale(
        captureCanvas.width / Math.max(1, terminalRect.width),
        captureCanvas.height / Math.max(1, terminalRect.height),
      );
      drawTerminalBufferTextFallback(context, terminalRect);
      drawTerminalGraphicsOverlays(context, terminalRect);
      context.restore();
    }
    drawScreenVideoPointer(context, terminalRect, captureCanvas);
  };
  drawFrame();
  const timer = window.setInterval(drawFrame, 1000 / 30);
  return {
    canvas: captureCanvas,
    drawFrame,
    cleanup: () => window.clearInterval(timer),
    source: 'terminal canvas',
  };
}

// Rasterizes one visible plugin canvas at its own pixel resolution.  This is
// intentionally narrower than a DOM screenshot: it includes the remote RDP
// desktop but not fpasoterm chrome, another application, credentials prompt,
// or a plugin's surrounding controls.  A fixed size lets the native WebM/MP4
// encoders keep accepting frames if the remote desktop later resizes.
function createPluginCanvasSurface(sourceCanvas, fixedGeometry = false) {
  if (!isCanvasVideoTarget(sourceCanvas)) {
    throw new Error('the visible plugin canvas is not available for video capture');
  }
  const captureCanvas = document.createElement('canvas');
  const context = captureCanvas.getContext('2d', { alpha: false });
  if (!context) {
    throw new Error('this WebView cannot create a plugin video canvas');
  }
  let initialized = false;
  const drawFrame = () => {
    const rawWidth = Math.max(1, Math.round(sourceCanvas.width));
    const rawHeight = Math.max(1, Math.round(sourceCanvas.height));
    const width = fixedGeometry ? Math.max(2, rawWidth - (rawWidth % 2)) : rawWidth;
    const height = fixedGeometry ? Math.max(2, rawHeight - (rawHeight % 2)) : rawHeight;
    if ((!fixedGeometry || !initialized)
        && (captureCanvas.width !== width || captureCanvas.height !== height)) {
      captureCanvas.width = width;
      captureCanvas.height = height;
    }
    if (!captureCanvas.width || !captureCanvas.height) {
      captureCanvas.width = width;
      captureCanvas.height = height;
    }
    initialized = true;
    context.save();
    context.fillStyle = '#000';
    context.fillRect(0, 0, captureCanvas.width, captureCanvas.height);
    try {
      context.drawImage(sourceCanvas, 0, 0, captureCanvas.width, captureCanvas.height);
    } catch (_) {
      // A remote-session renderer can recreate its source canvas while a
      // reconnect is in progress. Keep the previous black frame for this one
      // sample; the next timer tick will retry against the same live canvas.
    }
    context.restore();
    drawScreenVideoPointer(
      context,
      sourceCanvas.getBoundingClientRect(),
      captureCanvas,
      sourceCanvas,
    );
  };
  drawFrame();
  const timer = window.setInterval(drawFrame, 1000 / 30);
  return {
    canvas: captureCanvas,
    drawFrame,
    cleanup: () => window.clearInterval(timer),
    source: 'front plugin canvas',
  };
}

function createPreferredVideoCanvasSurface(fixedGeometry = false, pluginCanvas = null) {
  const visiblePluginCanvas = pluginCanvas || visiblePluginCanvasVideoTarget();
  return visiblePluginCanvas
    ? createPluginCanvasSurface(visiblePluginCanvas, fixedGeometry)
    : createTerminalCanvasSurface(fixedGeometry);
}

function canvasPngBase64(canvas) {
  if (typeof canvas?.toBlob === 'function') {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) {
          screenVideoBlobToBase64(blob).then(resolve, reject);
        } else {
          reject(new Error('terminal canvas PNG encoding returned no frame'));
        }
      }, 'image/png');
    });
  }
  // Older WebKitGTK builds can omit toBlob while still implementing the
  // synchronous PNG serializer. Keep this path as the final recording
  // fallback; it has the same canvas-only privacy boundary as toBlob.
  if (typeof canvas?.toDataURL === 'function') {
    try {
      const value = canvas.toDataURL('image/png');
      const marker = 'data:image/png;base64,';
      if (value.startsWith(marker) && value.length > marker.length) {
        return Promise.resolve(value.slice(marker.length));
      }
      return Promise.reject(new Error('terminal canvas PNG data URL was invalid'));
    } catch (error) {
      return Promise.reject(new Error(`terminal canvas PNG encoding failed: ${error}`));
    }
  }
  return Promise.reject(new Error('this WebView cannot encode a terminal canvas as PNG'));
}

// WebKitGTK builds used on Linux/ChromeOS can omit getDisplayMedia while still
// exposing canvas.captureStream and MediaRecorder. Use the canvas as a stream
// on those builds.
function createTerminalCanvasVideoCapture(pluginCanvas = null) {
  const capture = createPreferredVideoCanvasSurface(false, pluginCanvas);
  if (typeof capture.canvas.captureStream !== 'function') {
    capture.cleanup();
    throw new Error('this WebView cannot stream a terminal canvas to MediaRecorder');
  }
  // WebKitGTK can accept a nonzero captureStream rate but emit only its first
  // canvas frame.  Prefer explicit frame requests when the track supports
  // them, so a terminal recording continues to receive refreshed frames for
  // its complete lifetime. Engines without requestFrame retain the standard
  // automatic 30fps canvas stream.
  const stream = capture.canvas.captureStream(0);
  const videoTrack = stream.getVideoTracks?.()[0];
  if (typeof videoTrack?.requestFrame === 'function') {
    const requestFrame = (preferBufferText = false) => {
      // Draw immediately before asking the track for a frame. WebKitGTK does
      // not consistently notice an offscreen canvas mutation made by another
      // timer, so coupling them here keeps terminal updates in the stream.
      capture.drawFrame({ preferBufferText });
      try {
        videoTrack.requestFrame();
      } catch (_) {
        // The track may have stopped while the recorder is finalizing.
      }
    };
    requestFrame();
    const frameTimer = window.setInterval(requestFrame, 1000 / 20);
    return {
      ...capture,
      stream,
      flushFrame: () => new Promise((resolve) => {
        // The xterm render canvas may lag its live buffer by one paint. Force
        // the exact terminal buffer into the final image and keep it alive for
        // several capture frames so output just printed before Video Stop is
        // visible in the completed recording.
        requestFrame(true);
        window.setTimeout(() => {
          requestFrame(true);
          window.setTimeout(() => {
            requestFrame(true);
            resolve();
          }, 120);
        }, 120);
      }),
      cleanup: () => {
        clearInterval(frameTimer);
        capture.cleanup();
      },
    };
  }
  // captureStream(0) disables automatic frame production, so replace it with
  // an automatic stream for engines that implement no manual frame API.
  for (const track of stream.getTracks?.() || []) {
    track.stop();
  }
  return {
    ...capture,
    stream: capture.canvas.captureStream(30),
    flushFrame: () => new Promise((resolve) => {
      capture.drawFrame({ preferBufferText: true });
      window.requestAnimationFrame(() => {
        capture.drawFrame({ preferBufferText: true });
        window.setTimeout(() => {
          capture.drawFrame({ preferBufferText: true });
          resolve();
        }, 180);
      });
    }),
  };
}

// Queues native writes in event order.  This avoids both a memory-sized final
// Blob and out-of-order writes when Blob.arrayBuffer resolves at different
// times for two MediaRecorder events.
function appendScreenVideoChunk(recorder, blob) {
  if (!blob || blob.size === 0) {
    return screenVideoWriteChain;
  }
  if (screenVideoRecorder === recorder && screenVideoAwaitingFinalData
      && recorder.state === 'inactive') {
    screenVideoAwaitingFinalData = false;
  }
  screenVideoChunkSequence += 1;
  screenVideoWriteChain = screenVideoWriteChain
    .then(async () => {
      if (screenVideoWriteError) {
        return;
      }
      const dataBase64 = await screenVideoBlobToBase64(blob);
      await window.fpasoterm.appendScreenVideoRecording(dataBase64);
    })
    .catch((error) => {
      if (!screenVideoWriteError) {
        screenVideoWriteError = error;
        showDiagnostic(`screen video recording write failed: ${error}`);
      }
      if (screenVideoRecorder === recorder && recorder.state !== 'inactive') {
        screenVideoStopping = true;
        refreshScreenVideoControl();
        try {
          screenVideoAwaitingFinalData = true;
          recorder.stop();
        } catch (_) {
          // The onstop handler will finalize an already-stopping recorder.
        }
      }
    });
  return screenVideoWriteChain;
}

// WebViews without a reliable MediaRecorder can still provide canvas PNGs.
// Queue every raster source at a deliberately modest 5fps: terminal/plugin
// canvas frames and native macOS-window PNGs share the same bounded writer.
function appendTerminalRasterFrame(recorder, canvas, label, frameProvider = null) {
  // Do not accumulate snapshots when an older PNG conversion or native GIF
  // write is still in flight. Dropping an intermediate frame keeps memory
  // bounded and preserves interaction responsiveness on slower WebViews.
  if (screenVideoGifFrameQueued || screenVideoWriteError) {
    return;
  }
  screenVideoGifFrameQueued = true;
  screenVideoWriteChain = screenVideoWriteChain
    .then(async () => {
      if (screenVideoWriteError) {
        return;
      }
      const dataBase64 = frameProvider
        ? await frameProvider()
        : await canvasPngBase64(canvas);
      if (typeof dataBase64 !== 'string' || !dataBase64) {
        throw new Error(`${label} recording frame is unavailable`);
      }
      await window.fpasoterm.appendScreenVideoRecording(dataBase64);
    })
    .catch((error) => {
      if (!screenVideoWriteError) {
        screenVideoWriteError = error;
        showDiagnostic(`${label} recording write failed: ${error}`);
        setScreenVideoFeedback('Video recording failed');
      }
      if (screenVideoRecorder === recorder && recorder.state !== 'inactive') {
        screenVideoStopping = true;
        refreshScreenVideoControl();
        recorder.stop();
      }
    })
    .finally(() => {
      screenVideoGifFrameQueued = false;
    });
}

// A rejected picker can mean an explicit user cancellation, which must not
// silently start another capture. WebKitGTK otherwise maps missing portals or
// devices inconsistently, so every other failure falls back to the terminal
// surface requested by the original Video Start action.
function displayCaptureIsUnavailable(error) {
  const name = String(error?.name || '');
  const message = String(error?.message || '').toLowerCase();
  if (name === 'AbortError') {
    return false;
  }
  return !(name === 'NotAllowedError'
    && /(cancel|denied|permission)/.test(message));
}

async function startTerminalRasterRecording(
  container,
  label,
  pluginCanvas = null,
  frameProvider = null,
) {
  if (screenVideoFeedbackTimer !== null) {
    clearTimeout(screenVideoFeedbackTimer);
    screenVideoFeedbackTimer = null;
  }
  screenVideoFeedback = '';
  screenVideoCaptureSource = '';
  screenVideoAwaitingFinalData = false;
  screenVideoFlushFrame = null;
  screenVideoStarting = true;
  refreshScreenVideoControl();
  let capture = null;
  let recorder = null;
  let initialFrame = null;
  try {
    // Fixed geometry gives every raster frame the same size. On terminal
    // resize the live terminal is scaled into that recording canvas instead
    // of making the native encoder reject a frame-size change.
    // Keep the target selected in the Video Start activation.  In particular,
    // an Intel macOS AVFoundation start reaches this asynchronous routine
    // after menu/focus work can change the overlay tree; re-querying there
    // could silently fall back to the terminal even though the RDP canvas was
    // visibly in front when the user started recording.
    if (frameProvider) {
      initialFrame = await frameProvider();
      if (!Number.isInteger(initialFrame?.width) || !Number.isInteger(initialFrame?.height)
          || initialFrame.width <= 0 || initialFrame.height <= 0
          || initialFrame.width % 2 !== 0 || initialFrame.height % 2 !== 0
          || typeof initialFrame.dataBase64 !== 'string' || !initialFrame.dataBase64) {
        throw new Error('native fpasoterm window capture returned an invalid PNG frame');
      }
    } else {
      capture = createPreferredVideoCanvasSurface(true, pluginCanvas);
    }
    const captureWidth = initialFrame?.width || capture.canvas.width;
    const captureHeight = initialFrame?.height || capture.canvas.height;
    const captureSource = frameProvider ? 'fpasoterm window' : capture.source;
    const status = await window.fpasoterm.startScreenVideoRecording(
      container,
      captureWidth,
      captureHeight,
      20,
    );
    let timer = null;
    recorder = {
      state: 'recording',
      onstop: null,
      requestData: () => {
        if (!frameProvider) {
          appendTerminalRasterFrame(recorder, capture.canvas, label);
          return;
        }
        const frame = initialFrame;
        initialFrame = null;
        appendTerminalRasterFrame(
          recorder,
          null,
          label,
          async () => (frame || await frameProvider()).dataBase64,
        );
      },
      stop: () => {
        if (recorder.state === 'inactive') {
          return;
        }
        // Include a frame sampled at Video Stop. This matters most for the
        // native macOS window source because plugin controls can change after
        // the previous five-fps timer tick.
        recorder.requestData();
        recorder.state = 'inactive';
        if (timer !== null) {
          clearInterval(timer);
          timer = null;
        }
        recorder.onstop?.();
      },
    };
    screenVideoRecorder = recorder;
    resetScreenVideoPointer();
    screenVideoCaptureSource = captureSource;
    screenVideoWriteChain = Promise.resolve();
    screenVideoWriteError = null;
    screenVideoGifFrameQueued = false;
    screenVideoStopping = false;
    recorder.onstop = () => {
      finalizeScreenVideoRecording(recorder, null, capture?.cleanup).catch((error) => {
        showDiagnostic(`${label} recording stop failed: ${error}`);
      });
    };
    recorder.requestData();
    timer = window.setInterval(() => recorder.requestData(), 200);
    screenVideoStarting = false;
    refreshScreenVideoControl();
    showDiagnostic(`${captureSource} ${label} recording started path=${status.path} maxBytes=${status.maxBytes}`);
    return status;
  } catch (error) {
    capture?.cleanup();
    screenVideoStarting = false;
    screenVideoStopping = false;
    if (screenVideoRecorder === recorder) {
      screenVideoRecorder = null;
      resetScreenVideoPointer();
      screenVideoCaptureSource = '';
    }
    await window.fpasoterm.abortScreenVideoRecording?.().catch(() => {});
    throw error;
  } finally {
    if (screenVideoStarting) {
      screenVideoStarting = false;
      refreshScreenVideoControl();
    }
  }
}

function startTerminalGifRecording(pluginCanvas = null) {
  return startTerminalRasterRecording('gif', 'GIF', pluginCanvas);
}

// WebKitGTK's CanvasCaptureMediaStream can freeze on the first xterm canvas
// paint even when MediaRecorder reports a valid WebM. ChromeOS/Linux instead
// sends the proven PNG snapshots to the in-process GStreamer WebM encoder.
// The native command is intentionally attempted only on Linux; macOS and
// Windows retain their browser/MediaRecorder path.
function shouldUseNativeTerminalWebmRecording() {
  const platform = `${navigator.userAgent || ''} ${navigator.platform || ''}`;
  return /linux/i.test(platform);
}

// The browser UA reports `MacIntel` for both Intel and Apple Silicon, so ask
// the trusted native runtime for the actual architecture while the application
// starts. Do not await this from Video Start: getDisplayMedia must execute in
// the original user-activation task or the operating-system picker is denied.
function primeScreenVideoRuntimePlatform() {
  if (screenVideoRuntimePlatformPromise === null) {
    screenVideoRuntimePlatformPromise = Promise.resolve(
      window.fpasoterm?.runtimePlatform?.(),
    ).then((platform) => {
      screenVideoRuntimePlatformInfo = platform || null;
      return screenVideoRuntimePlatformInfo;
    }).catch(() => null);
  }
  return screenVideoRuntimePlatformPromise;
}

// Intel macOS WKWebView can advertise an MP4 MediaRecorder while its
// CanvasCapture stream produces an entirely black movie. Apple Silicon has
// been observed to produce a valid WebM through the ordinary MediaRecorder
// path, so this workaround must be x86_64-specific rather than applying to
// every macOS runtime. A PNG snapshot has a reliable pixel path and macOS
// AVFoundation can turn it into a playable H.264 MP4 without canvas capture.
function shouldUseReliableMacTerminalRasterRecording() {
  return isMacPlatform()
    && screenVideoRuntimePlatformInfo?.os === 'macos'
    && screenVideoRuntimePlatformInfo.architecture === 'x86_64';
}

async function startTerminalNativeWebmRecording(pluginCanvas = null) {
  try {
    return await startTerminalRasterRecording('webm-gstreamer', 'native WebM', pluginCanvas);
  } catch (error) {
    // A minimal Linux image can omit the GStreamer appsrc/VP8 plugins. GIF is
    // still a complete recording in that case and makes the fallback explicit.
    showDiagnostic(`native WebM recording unavailable; using GIF fallback: ${error}`);
    return startTerminalGifRecording(pluginCanvas);
  }
}

// AVFoundation is present on every supported macOS installation. It consumes
// the same trusted PNG terminal frames as the GIF fallback, but writes H.264
// into an MP4 container without depending on WKWebView MediaRecorder.
async function startTerminalNativeMp4Recording(pluginCanvas = null) {
  try {
    return await startTerminalRasterRecording('mp4-avfoundation', 'native MP4', pluginCanvas);
  } catch (error) {
    showDiagnostic(`native MP4 recording unavailable; using GIF fallback: ${error}`);
    return startTerminalGifRecording(pluginCanvas);
  }
}

// WKWebView can omit getDisplayMedia entirely. In that case a native snapshot
// of fpasoterm's own NSWindow is the only route that retains later changes
// between terminal and plugin UI; it never asks the renderer to capture a
// desktop or a foreign window.
async function captureNativeMacWindowFrame() {
  const frame = await window.fpasoterm.captureScreenVideoWindowFrame();
  if (!frame || typeof frame.dataBase64 !== 'string'
      || !Number.isInteger(frame.width) || !Number.isInteger(frame.height)
      || frame.width <= 0 || frame.height <= 0) {
    throw new Error('macOS native window capture returned no PNG data');
  }
  return frame;
}

// Draws a trusted PNG returned by the narrow native self-window command. A
// data URL keeps this independent of fetch/CORS support in older WKWebViews;
// the pixels never leave the local fpasoterm process.
function nativeMacWindowFrameImage(dataBase64) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('macOS native window PNG could not be decoded'));
    image.src = `data:image/png;base64,${dataBase64}`;
  });
}

// Apple Silicon WKWebView can make a usable WebM from a CanvasCapture stream
// even when it does not expose getDisplayMedia. Feed that stream with native
// snapshots of fpasoterm's own NSWindow, rather than reverting to the terminal
// canvas. Thus later terminal/plugin/popup changes are retained while keeping
// the established arm64 WebM output path.
async function createNativeMacWindowCanvasVideoCapture() {
  const initialFrame = await captureNativeMacWindowFrame();
  const canvas = document.createElement('canvas');
  canvas.width = initialFrame.width - (initialFrame.width % 2);
  canvas.height = initialFrame.height - (initialFrame.height % 2);
  if (canvas.width < 2 || canvas.height < 2) {
    throw new Error('macOS native window capture returned invalid dimensions');
  }
  const context = canvas.getContext('2d', { alpha: false });
  if (!context || typeof canvas.captureStream !== 'function') {
    throw new Error('this WebView cannot stream native macOS window frames to MediaRecorder');
  }

  let disposed = false;
  let drawing = null;
  const drawFrame = async (frame = null) => {
    if (disposed) {
      return;
    }
    const nextFrame = frame || await captureNativeMacWindowFrame();
    const image = await nativeMacWindowFrameImage(nextFrame.dataBase64);
    if (disposed) {
      return;
    }
    context.fillStyle = '#000';
    context.fillRect(0, 0, canvas.width, canvas.height);
    // Keep a stable stream geometry if the user resizes the native window
    // during recording. Native encoders and MediaRecorder both require it.
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
  };
  const refresh = (frame = null) => {
    if (drawing || disposed) {
      return drawing || Promise.resolve();
    }
    drawing = drawFrame(frame)
      .catch((error) => {
        if (!disposed) {
          showDiagnostic(`native macOS fpasoterm-window frame refresh failed: ${error}`);
        }
        throw error;
      })
      .finally(() => {
        drawing = null;
      });
    return drawing;
  };
  await refresh(initialFrame);
  // requestFrame() is used when supplied to avoid emitting only the initial
  // canvas paint on WebKit builds. Other engines repaint at a conservative
  // rate, matching the five-fps native PNG recording path.
  const stream = canvas.captureStream(0);
  const videoTrack = stream.getVideoTracks?.()[0];
  const requestFrame = () => {
    refresh().then(() => {
      try {
        // Request only after the asynchronous native PNG has been painted;
        // requesting first would repeatedly encode the preceding frame.
        videoTrack?.requestFrame?.();
      } catch (_) {
        // The stream can be stopped while Video Stop is finalizing.
      }
    }).catch(() => {});
  };
  requestFrame();
  const timer = window.setInterval(requestFrame, 200);
  if (typeof videoTrack?.requestFrame !== 'function') {
    for (const track of stream.getTracks?.() || []) {
      track.stop();
    }
    const automaticStream = canvas.captureStream(30);
    return {
      stream: automaticStream,
      flushFrame: () => refresh(),
      cleanup: () => {
        disposed = true;
        clearInterval(timer);
      },
      source: 'fpasoterm window',
    };
  }
  return {
    stream,
    flushFrame: () => refresh(),
    cleanup: () => {
      disposed = true;
      clearInterval(timer);
    },
    source: 'fpasoterm window',
  };
}

async function startNativeMacWindowRecording(pluginCanvas = null) {
  try {
    return await startTerminalRasterRecording(
      'mp4-avfoundation',
      'native macOS window',
      null,
      captureNativeMacWindowFrame,
    );
  } catch (error) {
    showDiagnostic(
      `native macOS fpasoterm-window capture unavailable; using ${pluginCanvas ? 'plugin canvas' : 'terminal canvas'} fallback: ${error}`,
    );
    return startTerminalNativeMp4Recording(pluginCanvas);
  }
}

function startTerminalFallbackRecording(pluginCanvas = null) {
  if (shouldUseReliableMacTerminalRasterRecording()) {
    return startTerminalNativeMp4Recording(pluginCanvas);
  }
  return shouldUseNativeTerminalWebmRecording()
    ? startTerminalNativeWebmRecording(pluginCanvas)
    : startTerminalGifRecording(pluginCanvas);
}

// Saves the end of a recording after every queued chunk has reached the
// native file.  A write failure still preserves any valid prefix for recovery.
async function finalizeScreenVideoRecording(recorder, stream, cleanup) {
  let status = null;
  try {
    await screenVideoWriteChain;
    status = await window.fpasoterm.stopScreenVideoRecording();
    const detail = `path=${status.path || '(none)'} bytes=${status.bytesWritten}`;
    if (screenVideoWriteError) {
      showDiagnostic(`screen video recording saved partial file ${detail}: ${screenVideoWriteError}`);
    } else {
      showDiagnostic(`screen video recording saved ${detail}`);
    }
  } catch (error) {
    showDiagnostic(`screen video recording finalization failed: ${error}`);
  } finally {
    stopScreenVideoTracks(stream, cleanup);
    if (screenVideoRecorder === recorder) {
      screenVideoRecorder = null;
      resetScreenVideoPointer();
      screenVideoWriteChain = Promise.resolve();
      screenVideoStopping = false;
      screenVideoWriteError = null;
      screenVideoGifFrameQueued = false;
      screenVideoChunkSequence = 0;
      screenVideoAwaitingFinalData = false;
      screenVideoFlushFrame = null;
      screenVideoCaptureSource = '';
      refreshScreenVideoControl();
    }
  }
  return status;
}

// Web standards queue the final dataavailable event before stop.  Some older
// WebKitGTK builds reverse those two callbacks for a canvas stream, however.
// Wait for two quiet turns before closing the native file, then await the
// write chain. This preserves the last WebM cluster instead of truncating a
// recording at its first timeslice.
function finalizeScreenVideoRecordingAfterFinalData(recorder, stream, cleanup) {
  let observedSequence = screenVideoChunkSequence;
  let quietChecks = 0;
  const finalDataDeadline = Date.now() + 3000;
  const settle = () => {
    if (screenVideoRecorder !== recorder) {
      return;
    }
    if (screenVideoAwaitingFinalData) {
      if (Date.now() < finalDataDeadline) {
        window.setTimeout(settle, 75);
        return;
      }
      // Preserve any earlier chunks, but make a missing final payload
      // diagnosable instead of reporting an empty recording as successful.
      screenVideoAwaitingFinalData = false;
      screenVideoWriteError ||= new Error('MediaRecorder did not deliver final video data before the 3s timeout');
    }
    if (screenVideoChunkSequence !== observedSequence) {
      observedSequence = screenVideoChunkSequence;
      quietChecks = 0;
    } else {
      quietChecks += 1;
    }
    if (quietChecks < 2) {
      window.setTimeout(settle, 75);
      return;
    }
    finalizeScreenVideoRecording(recorder, stream, cleanup).catch((error) => {
      showDiagnostic(`screen video recording stop failed: ${error}`);
    });
  };
  window.setTimeout(settle, 75);
}

// Starts a capture from a direct menu click. On macOS, every Video Start uses
// the system display picker when possible: this is the only browser-independent
// way to retain one complete fpasoterm window stream while its foreground
// changes between the terminal, plugin controls, native select popups, and a
// remote canvas. The user must select the fpasoterm window in that picker. A
// declared plugin canvas remains the private fallback for WebViews without
// display capture.
async function startScreenVideoRecording() {
  if (screenVideoRecorder || screenVideoStopping || screenVideoStarting) {
    throw new Error('screen video recording is already active');
  }
  if (!window.fpasoterm?.startScreenVideoRecording
      || !window.fpasoterm?.appendScreenVideoRecording
      || !window.fpasoterm?.stopScreenVideoRecording) {
    throw new Error('native screen video recording support is unavailable');
  }
  const frontPluginCanvas = visiblePluginCanvasVideoTarget();
  if (frontPluginCanvas) {
    const explicitlyDeclared = frontPluginCanvas.getAttribute('data-fpasoterm-video-capture') === 'front';
    showDiagnostic(
      `screen video selected ${explicitlyDeclared ? 'declared' : 'detected'} plugin canvas pixels=${frontPluginCanvas.width}x${frontPluginCanvas.height}`,
    );
  }
  const format = screenVideoFormat();
  const getDisplayMedia = navigator.mediaDevices?.getDisplayMedia;
  let wholeWindowDisplayStream = null;
  let nativeMacWindowCapture = null;
  let macNativeWindowCaptureNeeded = isMacPlatform()
    && (!format || typeof getDisplayMedia !== 'function');
  // WKWebView cannot turn arbitrary DOM controls into pixels with a canvas
  // snapshot. Requesting a user-approved fpasoterm window display at every
  // macOS start lets a later terminal-to-plugin or plugin-to-terminal change
  // remain in one recording. Do this before any await so WebKit keeps the
  // original Video Start user activation for the system picker.
  if (isMacPlatform() && format && typeof getDisplayMedia === 'function') {
    screenVideoFeedback = 'Select the fpasoterm window to record current and later plugin views';
    screenVideoStarting = true;
    refreshScreenVideoControl();
    try {
      wholeWindowDisplayStream = await getDisplayMedia.call(navigator.mediaDevices, {
        video: { frameRate: { ideal: 30, max: 30 } },
        audio: false,
      });
      if (!wholeWindowDisplayStream.getVideoTracks?.().length) {
        stopScreenVideoTracks(wholeWindowDisplayStream);
        wholeWindowDisplayStream = null;
        throw new Error('macOS window capture returned no video track');
      }
      showDiagnostic('macOS screen video selected a user-approved fpasoterm window/display; terminal-to-plugin changes, controls, and popups are included');
    } catch (error) {
      screenVideoStarting = false;
      screenVideoFeedback = '';
      refreshScreenVideoControl();
      if (!displayCaptureIsUnavailable(error)) {
        throw error;
      }
      macNativeWindowCaptureNeeded = true;
      showDiagnostic(`macOS whole-window capture unavailable; using ${frontPluginCanvas ? 'plugin canvas' : 'terminal canvas'} fallback: ${error}`);
    }
  }
  if (!wholeWindowDisplayStream && macNativeWindowCaptureNeeded) {
    // Intel WKWebView cannot reliably encode any CanvasCapture stream, so it
    // must use AVFoundation directly. Apple Silicon retains its normal WebM
    // route by copying the native fpasoterm-window PNGs into that canvas
    // stream. Both paths include whatever is foremost in this app window.
    if (!format || shouldUseReliableMacTerminalRasterRecording()) {
      showDiagnostic('macOS display picker is unavailable; starting native fpasoterm-window MP4 capture');
      return startNativeMacWindowRecording(frontPluginCanvas);
    }
    try {
      nativeMacWindowCapture = await createNativeMacWindowCanvasVideoCapture();
      showDiagnostic('macOS display picker is unavailable; using native fpasoterm-window PNG frames in the WebM recorder');
    } catch (error) {
      showDiagnostic(`native macOS fpasoterm-window WebM capture unavailable; using AVFoundation fallback: ${error}`);
      return startNativeMacWindowRecording(frontPluginCanvas);
    }
  }
  // Do this before probing MediaRecorder or getDisplayMedia. WKWebView's MP4
  // CanvasCapture path can complete successfully while all encoded pixels are
  // black; a later fallback cannot repair the already-written movie.
  if (!wholeWindowDisplayStream && !nativeMacWindowCapture && shouldUseReliableMacTerminalRasterRecording()) {
    showDiagnostic('Intel macOS WKWebView video capture uses PNG/AVFoundation canvas frames to avoid blank MP4 recordings');
    return startTerminalNativeMp4Recording(frontPluginCanvas);
  }
  // WebKitGTK/ChromeOS can paint a plugin canvas correctly while its
  // CanvasCaptureMediaStream fails to emit a final MediaRecorder payload. The
  // in-process PNG→WebM writer already used for terminal recordings is more
  // reliable and automatically retains the currently visible RDP/noVNC canvas.
  if (frontPluginCanvas && shouldUseNativeTerminalWebmRecording()) {
    showDiagnostic('front plugin canvas uses native WebM recording to preserve final video frames');
    return startTerminalNativeWebmRecording(frontPluginCanvas);
  }
  // Some WebKitGTK builds expose neither MediaRecorder nor canvas.captureStream.
  // They can nevertheless encode the canvas to PNG, which is enough for the
  // built-in native GIF fallback below.
  if (!format) {
    return startTerminalFallbackRecording(frontPluginCanvas);
  }
  const supportsCanvasStream = typeof HTMLCanvasElement !== 'undefined'
    && typeof HTMLCanvasElement.prototype?.captureStream === 'function';
  if (!nativeMacWindowCapture && typeof getDisplayMedia !== 'function' && !supportsCanvasStream) {
    return startTerminalFallbackRecording(frontPluginCanvas);
  }
  if (screenVideoFeedbackTimer !== null) {
    clearTimeout(screenVideoFeedbackTimer);
    screenVideoFeedbackTimer = null;
  }
  screenVideoFeedback = '';
  screenVideoCaptureSource = '';
  screenVideoAwaitingFinalData = false;
  screenVideoStarting = true;
  refreshScreenVideoControl();
  let stream = null;
  let cleanup = null;
  let flushFrame = null;
  let source = 'display';
  try {
    if (wholeWindowDisplayStream) {
      stream = wholeWindowDisplayStream;
      source = 'fpasoterm window display';
    } else if (nativeMacWindowCapture) {
      stream = nativeMacWindowCapture.stream;
      cleanup = nativeMacWindowCapture.cleanup;
      flushFrame = nativeMacWindowCapture.flushFrame || null;
      source = nativeMacWindowCapture.source;
    } else if (frontPluginCanvas) {
      try {
        const fallback = createTerminalCanvasVideoCapture(frontPluginCanvas);
        stream = fallback.stream;
        cleanup = fallback.cleanup;
        flushFrame = fallback.flushFrame || null;
        source = fallback.source;
      } catch (error) {
        // A plugin canvas can be paintable yet live in a WebView without
        // CanvasCaptureMediaStream. The native PNG path still records that
        // same visible plugin surface, so do not discard the user-selected
        // front surface merely because MediaRecorder is unavailable.
        showDiagnostic(`front plugin canvas media capture unavailable; using native canvas recording: ${error}`);
        screenVideoStarting = false;
        refreshScreenVideoControl();
        return startTerminalFallbackRecording(frontPluginCanvas);
      }
    } else if (typeof getDisplayMedia === 'function') {
      // This call must stay before the first await: browser engines require its
      // permission picker to begin in the user-activation scope of Video Start.
      try {
        stream = await getDisplayMedia.call(navigator.mediaDevices, {
          video: { frameRate: { ideal: 30, max: 30 } },
          audio: false,
        });
      } catch (error) {
        if (displayCaptureIsUnavailable(error)) {
          if (shouldUseNativeTerminalWebmRecording()) {
            showDiagnostic(
              `screen capture unavailable; using native terminal WebM recording: ${error}`,
            );
            screenVideoStarting = false;
            refreshScreenVideoControl();
            return startTerminalNativeWebmRecording();
          }
          // A missing ScreenCast portal must not discard MediaRecorder.  In
          // particular, WebKitGTK on ChromeOS can reject getDisplayMedia yet
          // still encode a terminal canvas as WebM.  Preserve the preferred
          // video container whenever that capability exists; GIF is only the
          // last fallback for a WebView without a usable video encoder.
          showDiagnostic(
            `screen capture unavailable; trying terminal canvas ${format.container.toUpperCase()} recording: ${error}`,
          );
          try {
            const fallback = createTerminalCanvasVideoCapture();
            stream = fallback.stream;
            cleanup = fallback.cleanup;
            flushFrame = fallback.flushFrame || null;
            source = fallback.source;
          } catch (fallbackError) {
            showDiagnostic(
              `terminal canvas ${format.container.toUpperCase()} capture unavailable; using GIF fallback: ${fallbackError}`,
            );
            screenVideoStarting = false;
            refreshScreenVideoControl();
            return startTerminalFallbackRecording();
          }
        } else {
          throw error;
        }
      }
      if (!stream.getVideoTracks().length) {
        stopScreenVideoTracks(stream);
        throw new Error('screen capture returned no video track');
      }
    } else {
      const fallback = createTerminalCanvasVideoCapture();
      stream = fallback.stream;
      cleanup = fallback.cleanup;
      flushFrame = fallback.flushFrame || null;
      source = fallback.source;
    }

    let recorder;
    try {
      recorder = new MediaRecorder(stream, { mimeType: format.mimeType, videoBitsPerSecond: 4_000_000 });
    } catch (error) {
      // A canvas stream alone does not guarantee that its WebView can encode
      // the selected container.  Fall back to native GIF assembly instead of
      // surfacing Video unavailable when PNG canvas frames are supported.
      stopScreenVideoTracks(stream, cleanup);
      stream = null;
      cleanup = null;
      showDiagnostic(
        `could not create a ${format.container.toUpperCase()} MediaRecorder; using GIF fallback: ${error}`,
      );
      screenVideoStarting = false;
      refreshScreenVideoControl();
      return startTerminalFallbackRecording(frontPluginCanvas);
    }

    const status = await window.fpasoterm.startScreenVideoRecording(format.container);
    screenVideoRecorder = recorder;
    resetScreenVideoPointer();
    screenVideoCaptureSource = source;
    screenVideoWriteChain = Promise.resolve();
    screenVideoWriteError = null;
    screenVideoStopping = false;
    screenVideoChunkSequence = 0;
    screenVideoFlushFrame = flushFrame;
    recorder.ondataavailable = (event) => appendScreenVideoChunk(recorder, event.data);
    recorder.onerror = (event) => {
      screenVideoWriteError ||= event.error || new Error('MediaRecorder reported an unknown error');
      showDiagnostic(`screen video recorder error: ${screenVideoWriteError}`);
    };
    recorder.onstop = () => {
      finalizeScreenVideoRecordingAfterFinalData(recorder, stream, cleanup);
    };
    for (const track of stream.getVideoTracks()) {
      track.addEventListener('ended', () => {
        if (screenVideoRecorder === recorder && recorder.state !== 'inactive') {
          screenVideoStopping = true;
          refreshScreenVideoControl();
          screenVideoAwaitingFinalData = true;
          recorder.stop();
        }
      }, { once: true });
    }
    if (source !== 'display') {
      // WebKitGTK can produce a complete WebM document for each timeslice.
      // Appending those documents lets a player see only the first fragment.
      // A single final Blob is a valid self-contained WebM, so use it for an
      // in-WebView canvas source even though it temporarily buffers one
      // recording in the WebView until Video Stop.
      recorder.start();
    } else {
      // OS-authorized display capture uses bounded chunks to avoid retaining a
      // long desktop recording in WebView memory.
      recorder.start(1000);
    }
    screenVideoStarting = false;
    refreshScreenVideoControl();
    showDiagnostic(`screen video recording started source=${source} container=${format.container} path=${status.path} maxBytes=${status.maxBytes}`);
    return status;
  } catch (error) {
    stopScreenVideoTracks(stream, cleanup);
    screenVideoStarting = false;
    screenVideoStopping = false;
    if (screenVideoRecorder) {
      screenVideoRecorder = null;
      resetScreenVideoPointer();
    }
    screenVideoFlushFrame = null;
    screenVideoCaptureSource = '';
    await window.fpasoterm.abortScreenVideoRecording?.().catch(() => {});
    throw error;
  } finally {
    if (screenVideoStarting) {
      screenVideoStarting = false;
      refreshScreenVideoControl();
    }
  }
}

// Requests a final chunk and lets the recorder's onstop handler do the native
// flush.  The button remains disabled until that handler completes.
async function stopScreenVideoRecording() {
  const recorder = screenVideoRecorder;
  if (!recorder) {
    return Promise.resolve(null);
  }
  if (recorder.state === 'inactive') {
    return Promise.resolve(null);
  }
  screenVideoStopping = true;
  refreshScreenVideoControl();
  try {
    await screenVideoFlushFrame?.();
    // `stop()` itself is required to emit the terminal dataavailable event.
    // Calling requestData immediately beforehand triggers a WebKitGTK ordering
    // race in which the native destination can be finalized before the actual
    // final cluster reaches the renderer.
    screenVideoAwaitingFinalData = true;
    recorder.stop();
  } catch (error) {
    return Promise.reject(error);
  }
  return Promise.resolve(null);
}

// Starts/stops video from the one explicit Log menu action.  It deliberately
// has no terminal shortcut so terminal programs retain their key bindings.
function toggleScreenVideoRecording() {
  const action = screenVideoRecorder && !screenVideoStopping
    ? stopScreenVideoRecording()
    : startScreenVideoRecording();
  action.catch((error) => {
    showDiagnostic(`screen video recording failed: ${error}`);
    setScreenVideoFeedback('Video unavailable');
    refreshScreenVideoControl();
  }).finally(() => setWindowMenuOpen(false));
}

// Opens the Video Show panel. The selected bounded, validated recording is
// played in the expanded in-window preview after the user presses Preview.
async function showScreenVideoRecording() {
  await refreshScreenVideoList();
  renderScreenVideoViewer();
}

// Shows or hides the log picker controls in the diagnostics toolbar.
function setTerminalLogPickerVisible(visible) {
  for (const element of [
    terminalLogSelectElement,
    terminalLogSearchElement,
    terminalLogSearchNextButton,
    terminalLogSearchStatusElement,
    terminalLogShowSelectedButton,
    terminalLogDeleteSelectedButton,
    terminalLogDeleteAllButton,
  ]) {
    if (element) {
      element.hidden = !visible;
    }
  }
}

// Shows the recording selector only for the Video Show panel. It shares the
// accessible Diagnostics surface with Log Show and keeps binary media behind
// one explicit Preview Selected action.
function setScreenVideoPickerVisible(visible) {
  for (const element of [
    screenVideoSelectElement,
    screenVideoOpenSelectedButton,
    screenVideoOpenExternalButton,
    screenVideoDeleteSelectedButton,
    screenVideoDeleteAllButton,
  ]) {
    if (element) {
      element.hidden = !visible;
    }
  }
}

// Screenshots are separate PNG files. Keeping their selector isolated from
// Video Show prevents a binary media action from displaying or deleting a
// screenshot, and makes the available action clear to keyboard users.
function setScreenScreenshotPickerVisible(visible) {
  diagnosticsElement?.classList.toggle('wrap-long-paths', visible);
  for (const element of [
    screenScreenshotSelectElement,
    screenScreenshotOpenSelectedButton,
    screenScreenshotCopyPathButton,
    screenScreenshotDeleteSelectedButton,
    screenScreenshotDeleteAllButton,
  ]) {
    if (element) {
      element.hidden = !visible;
    }
  }
}

// Shows the persistent decoder selector only in the capability diagnostics view.
function setTerminalEncodingControlsVisible(visible) {
  for (const element of [terminalEncodingSelectElement, terminalEncodingApplyButton]) {
    if (element) {
      element.hidden = !visible;
    }
  }
}

// Displays representative glyphs using the same configured font values as xterm.js.
function showFontGlyphTest() {
  if (!fontGlyphPreviewElement) {
    showDiagnostic('font glyph diagnostics panel is unavailable');
    return;
  }
  const terminalConfig = appConfig.terminal || {};
  const fontFamily = String(terminalConfig.fontFamily || fallbackConfig.terminal.fontFamily);
  const fontSize = Number(terminalConfig.fontSize) || fallbackConfig.terminal.fontSize;
  const lineHeight = Number(terminalConfig.lineHeight) || fallbackConfig.terminal.lineHeight;

  diagnosticsPanelMode = 'font-glyph-test';
  setTerminalLogPickerVisible(false);
  setTerminalEncodingControlsVisible(false);
  setWindowMenuOpen(false);
  diagnosticsTitleElement.textContent = 'Font / Glyph Diagnostics';
  diagnosticsElement.hidden = true;
  hideScreenMediaPreview();
  fontGlyphPreviewElement.hidden = false;
  if (terminalCapabilityPreviewElement) {
    terminalCapabilityPreviewElement.hidden = true;
  }
  fontGlyphPreviewElement.style.fontFamily = fontFamily;
  fontGlyphPreviewElement.style.fontSize = `${fontSize}px`;
  fontGlyphPreviewElement.style.lineHeight = String(lineHeight);
  fontGlyphPreviewElement.textContent = [
    'Configured terminal font',
    `fontFamily: ${fontFamily}`,
    `fontSize: ${fontSize}`,
    `lineHeight: ${lineHeight}`,
    '',
    'CJK: 日本語 漢字 ひらがな カタカナ 中文 한국어',
    'Half-width kana: ｱｲｳｴｵ ｶｯﾁｮｲ ﾊﾝｶｸ ｶﾀｶﾅ ｰﾞﾟ',
    'Baseline / underscore: _ _ _   g q y p j',
    'Box drawing: ┌─┬─┐ │ │ │ ├─┼─┤ │ │ │ └─┴─┘  ╔═╦═╗ ║ ║ ║ ╚═╩═╝',
    'Symbols: ← → ↑ ↓ ⇄ ✓ ✗ ★ ☆ ◆ ◇ ● ○ ± ≠ ≤ ≥',
    'Nerd Font (Powerline):   ',
    'Nerd Font (icons):  󰆍 󰘧 󰊢',
    'Nerd Font code points: U+E0A0 U+E0B0 U+E0B2 U+F423 U+F010D U+F0627 U+F02A2',
  ].join('\n');
  diagnosticsPathElement.textContent = `Config: ${activeConfigPath || '(default runtime config)'}`;
  showDiagnosticsPanel();
  fontGlyphPreviewElement.focus({ preventScroll: true });
}

// Shows the terminal environment and documented protocol behavior without
// emitting control sequences into the user's active shell session.
async function showTerminalCapabilityTest() {
  if (!terminalCapabilityPreviewElement) {
    showDiagnostic('terminal capability diagnostics panel is unavailable');
    return;
  }
  const capabilities = await window.fpasoterm.getTerminalCapabilities();
  diagnosticsPanelMode = 'terminal-capability-test';
  setTerminalLogPickerVisible(false);
  setTerminalEncodingControlsVisible(true);
  setWindowMenuOpen(false);
  diagnosticsTitleElement.textContent = 'Terminal Capability Diagnostics';
  diagnosticsElement.hidden = true;
  hideScreenMediaPreview();
  fontGlyphPreviewElement.hidden = true;
  terminalCapabilityPreviewElement.hidden = false;
  terminalCapabilityPreviewElement.textContent = [
    'Terminal environment',
    `TERM: ${capabilities.term}`,
    `COLORTERM: ${capabilities.colorterm}`,
    `locale: ${capabilities.locale}`,
    `output encoding: ${capabilities.encoding || 'utf-8'}`,
    `shell: ${capabilities.shell}`,
    '',
    'Truecolor: advertised (xterm.js renderer)',
    "Test in terminal: printf '\\033[38;2;255;80;80mred \\033[38;2;80;220;140mgreen \\033[38;2;90;150;255mblue\\033[0m\\n'",
    'Expected: three visibly different RGB color words.',
    '',
    'OSC 52 clipboard: received trusted text is written to the Linux clipboard. Use Copy Last OSC 52 from the window menu when an explicit host clipboard copy is needed.',
    `OSC 52 safety: ${oscSecurityConfig().osc52}; maximum payload: ${osc52MaximumBytes()} bytes.`,
    `OSC 8 hyperlink: click a URL to show copy/open confirmation; external opening: ${oscSecurityConfig().osc8Open === true ? 'enabled' : 'disabled'}.`,
    `OSC 9/99 notifications: ${oscSecurityConfig().oscNotifications === true ? `enabled; minimum interval ${oscNotificationMinimumInterval()} ms` : 'disabled'}${oscSessionMetadata.lastNotification ? `; last: ${oscSessionMetadata.lastNotification}` : ''}.`,
    `OSC 7 current directory: ${oscSessionMetadata.cwd || '(not reported by shell)'}.`,
    `OSC 133 shell integration: ${oscSessionMetadata.commandState}; last marker: ${oscSessionMetadata.lastMarker || '(none)'}${oscSessionMetadata.lastExitCode ? `; exit: ${oscSessionMetadata.lastExitCode}` : ''}.`,
    `OSC 7501 program status: ${osc7501Enabled() ? 'enabled; reports override process detection for this terminal' : 'disabled'}.`,
    'Bracketed paste: xterm.js input supports bracketed paste; shell/TUI enables it with DECSET 2004.',
    'Bell: BEL is passed to xterm.js; audible/visual feedback depends on OS and webview settings.',
    '',
    'Output encoding: select UTF-8, Shift_JIS, or EUC-JP above. Saving updates config.toml; restart this window before the decoder and shell locale change.',
  ].join('\n');
  if (terminalEncodingSelectElement) {
    terminalEncodingSelectElement.value = capabilities.encoding || 'utf-8';
  }
  diagnosticsPathElement.textContent = `Config: ${activeConfigPath || '(default runtime config)'}`;
  showDiagnosticsPanel();
  terminalCapabilityPreviewElement.focus({ preventScroll: true });
}

// Displays the application keyboard shortcuts in the existing accessible panel.
async function showKeyboardShortcutsHelp() {
  const version = await window.fpasoterm?.getAppVersion?.().catch(() => 'unknown') || 'unknown';
  diagnosticsPanelMode = 'keyboard-shortcuts';
  setTerminalLogPickerVisible(false);
  showDiagnosticsTextArea();
  setWindowMenuOpen(false);
  diagnosticsTitleElement.textContent = 'Keyboard Shortcuts';
  diagnosticsElement.value = [
    `fpasoterm ${version}`,
    `Config: ${activeConfigPath || 'unknown'}`,
    '',
    'Log Start / Log Stop / Log Show / Screenshot / Screenshot Show  Available from the titlebar Log menu (no keyboard shortcut)',
    `${keybindingLabel('copy')}  Copy selected terminal or log text`,
    `${keybindingLabel('paste')}  Paste clipboard text into the terminal`,
    `${keybindingLabel('menu')}  Open or close the window menu`,
    `${keybindingLabel('help')}  Show this keyboard shortcut list`,
    `${keybindingLabel('newWindow')}  Open a new terminal window`,
    `${keybindingLabel('openCwd')}  Open a new terminal window in the OSC 7 current directory`,
    `${keybindingLabel('broadcast')}  Broadcast input to local windows or the synced channel`,
    `${keybindingLabel('kill')}  Kill the running terminal command and keep its shell open`,
    `${keybindingLabel('terminalReset')}  Clear screen and reset local terminal display state after garbled text`,
    `${keybindingLabel('tile')}  Tile all fpasoterm windows`,
    `${keybindingLabel('closeAll')}  Close all fpasoterm windows after confirmation`,
    'Check for Updates  Compare this build with the npm latest release',
    'Escape        Close the current menu or panel',
  ].join('\n');
  diagnosticsElement.scrollTop = 0;
  diagnosticsPathElement.textContent = '';
  showDiagnosticsPanel();
  if (checkForUpdatesButton) {
    checkForUpdatesButton.hidden = false;
    checkForUpdatesButton.disabled = false;
    checkForUpdatesButton.textContent = 'Check for Updates';
    checkForUpdatesButton.focus({ preventScroll: true });
    if (updatesDownloadLink) {
      updatesDownloadLink.hidden = false;
    }
  } else {
    closeDiagnosticsButton.focus({ preventScroll: true });
  }
}

// Formats one log item for the selector dropdown.
function terminalLogOptionLabel(item) {
  const size = Number(item.bytes || 0);
  const kib = Math.max(1, Math.ceil(size / 1024));
  return `${item.active ? '[active] ' : ''}${item.name || item.path} (${kib} KiB)`;
}

// Formats a finalized recording without pretending that binary video is a
// terminal-output log. The extension keeps GIF, WebM, and MP4 visible before
// the user opens the in-window preview.
function screenVideoOptionLabel(item) {
  const size = Number(item.bytes || 0);
  const kib = Math.max(1, Math.ceil(size / 1024));
  return `${item.name || item.path} (${kib} KiB)`;
}

// Reloads completed recordings and preserves the current selector value.
async function refreshScreenVideoList(selectedPath = '') {
  if (!window.fpasoterm?.listScreenVideoRecordings || !screenVideoSelectElement) {
    throw new Error('native screen video list support is unavailable');
  }
  const items = await window.fpasoterm.listScreenVideoRecordings();
  const previous = selectedPath || screenVideoSelectElement.value || '';
  screenVideoSelectElement.replaceChildren();
  for (const item of items) {
    const option = document.createElement('option');
    option.value = item.path;
    option.textContent = screenVideoOptionLabel(item);
    screenVideoSelectElement.appendChild(option);
  }
  if (items.some((item) => item.path === previous)) {
    screenVideoSelectElement.value = previous;
  }
  return items;
}

// Uses the shared panel in the same style as Log Show while keeping completed
// media inside fpasoterm's own preview surface.
function renderScreenVideoViewer() {
  diagnosticsPanelMode = 'screen-video';
  setTerminalLogPickerVisible(false);
  showDiagnosticsTextArea();
  setScreenVideoPickerVisible(true);
  if (diagnosticsTitleElement) {
    diagnosticsTitleElement.textContent = 'Screen Video';
  }
  const path = screenVideoSelectElement?.value || '';
  const hasRecordings = (screenVideoSelectElement?.options?.length || 0) > 0;
  diagnosticsElement.value = path
    ? `Select a completed screen recording and choose Preview Selected.\n\npath: ${path}`
    : 'No completed screen video recordings were found. Use Log → Video Start, then Video Stop before opening Video Show.';
  diagnosticsElement.scrollTop = 0;
  diagnosticsPathElement.textContent = path;
  if (screenVideoOpenSelectedButton) {
    screenVideoOpenSelectedButton.disabled = !path;
  }
  if (screenVideoOpenExternalButton) {
    screenVideoOpenExternalButton.disabled = !path;
  }
  if (screenVideoDeleteSelectedButton) {
    screenVideoDeleteSelectedButton.disabled = !path;
  }
  if (screenVideoDeleteAllButton) {
    screenVideoDeleteAllButton.disabled = !hasRecordings;
  }
  showDiagnosticsPanel();
  focusScreenVideoPanel();
}

// Previews exactly the currently listed recording in the expanded in-window
// media view. The Rust command revalidates its directory, filename, size, and
// container before returning any bytes to the renderer.
async function openSelectedScreenVideoRecording() {
  const path = screenVideoSelectElement?.value || '';
  if (!path) {
    throw new Error('no completed screen video recording was selected');
  }
  if (!window.fpasoterm?.previewScreenVideoRecording) {
    throw new Error('native screen video preview support is unavailable');
  }
  const request = ++screenMediaPreviewRequest;
  let preview;
  try {
    preview = await window.fpasoterm.previewScreenVideoRecording(path);
  } catch (error) {
    if (request !== screenMediaPreviewRequest) return null;
    throw error;
  }
  if (request !== screenMediaPreviewRequest || diagnosticsPanel.hidden || diagnosticsPanelMode !== 'screen-video' || screenVideoSelectElement?.value !== path) return null;
  const kind = preview.mimeType === 'image/gif' ? 'image' : 'video';
  showScreenMediaPreview({
    kind,
    mimeType: preview.mimeType,
    dataBase64: preview.dataBase64,
  });
  if (diagnosticsTitleElement) {
    diagnosticsTitleElement.textContent = 'Video Preview';
  }
  setScreenVideoFeedback('Loading video preview');
  diagnosticsPathElement.textContent = preview.path;
  showDiagnostic(`screen video recording previewed path=${preview.path} bytes=${preview.bytesWritten}`);
  return preview;
}

// Keeps an explicit OS-player fallback for recordings that exceed the bounded
// in-window preview limit or use a platform media codec the WebView cannot
// decode. The native command repeats the safe selected-path validation.
async function openSelectedScreenVideoRecordingExternally() {
  const path = screenVideoSelectElement?.value || '';
  if (!path) {
    throw new Error('no completed screen video recording was selected');
  }
  if (!window.fpasoterm?.showScreenVideoRecording) {
    throw new Error('native external screen video support is unavailable');
  }
  const status = await window.fpasoterm.showScreenVideoRecording(path);
  setScreenVideoFeedback('Video opened in default player');
  diagnosticsPathElement.textContent = status.path;
  showDiagnostic(`screen video recording opened externally path=${status.path} bytes=${status.bytesWritten}`);
  return status;
}

// Deletes one finalized binary recording after an explicit in-panel
// confirmation. The backend revalidates both filename and logging-directory
// containment, mirroring the safe Preview Selected path.
async function deleteSelectedScreenVideoRecording() {
  const path = screenVideoSelectElement?.value || '';
  if (!path) {
    showDiagnostic('screen video delete skipped: no recording selected');
    return null;
  }
  const confirmed = await confirmTerminalLogAction(
    `Delete the selected screen video recording?\n\n${path}\n\nThis cannot be undone.`,
    screenVideoDeleteSelectedButton,
  );
  if (!confirmed) {
    showDiagnostic('screen video delete canceled');
    restoreLogPanelFocus(screenVideoDeleteSelectedButton, { repeat: true });
    return null;
  }
  if (!window.fpasoterm?.deleteScreenVideoRecording) {
    throw new Error('native screen video delete support is unavailable');
  }
  const status = await window.fpasoterm.deleteScreenVideoRecording(path);
  await refreshScreenVideoList();
  renderScreenVideoViewer();
  const remainingPath = screenVideoSelectElement?.value || '';
  diagnosticsElement.value = remainingPath
    ? `${status.message}\npath: ${status.path}\n\nSelect another recording and choose Preview Selected or Delete Selected.`
    : `${status.message}\npath: ${status.path}\n\nNo completed screen video recordings remain.`;
  diagnosticsPathElement.textContent = remainingPath;
  showDiagnostic(`screen video recording deleted path=${status.path}`);
  restoreLogPanelFocus(remainingPath ? screenVideoSelectElement : closeDiagnosticsButton, { repeat: true });
  return status;
}

// Removes all finalized recordings only after an explicit confirmation. Active
// capture is rejected by the native command, and terminal text logs are never
// part of this operation.
async function clearScreenVideoRecordings() {
  const count = screenVideoSelectElement?.options?.length || 0;
  if (count === 0) {
    showDiagnostic('screen video clear skipped: no completed recordings');
    return null;
  }
  const confirmed = await confirmTerminalLogAction(
    `Delete all ${count} completed screen video recording${count === 1 ? '' : 's'}?\n\nThis cannot be undone. Terminal text logs will not be removed.`,
    screenVideoDeleteAllButton,
  );
  if (!confirmed) {
    showDiagnostic('screen video clear canceled');
    restoreLogPanelFocus(screenVideoDeleteAllButton, { repeat: true });
    return null;
  }
  if (!window.fpasoterm?.clearScreenVideoRecordings) {
    throw new Error('native screen video clear support is unavailable');
  }
  const status = await window.fpasoterm.clearScreenVideoRecordings();
  await refreshScreenVideoList();
  renderScreenVideoViewer();
  diagnosticsElement.value = `${status.message}\n\nNo completed screen video recordings remain.`;
  diagnosticsPathElement.textContent = '';
  showDiagnostic(`screen video recordings cleared: ${status.message}`);
  restoreLogPanelFocus(closeDiagnosticsButton, { repeat: true });
  return status;
}

function screenScreenshotOptionLabel(item) {
  const size = Number(item.bytes || 0);
  const kib = Math.max(1, Math.ceil(size / 1024));
  return `${item.name || item.path} (${kib} KiB)`;
}

async function refreshScreenScreenshotList(selectedPath = '') {
  if (!window.fpasoterm?.listScreenScreenshots || !screenScreenshotSelectElement) {
    throw new Error('native screenshot list support is unavailable');
  }
  const items = await window.fpasoterm.listScreenScreenshots();
  const previous = selectedPath || screenScreenshotSelectElement.value || '';
  screenScreenshotSelectElement.replaceChildren();
  for (const item of items) {
    const option = document.createElement('option');
    option.value = item.path;
    option.textContent = screenScreenshotOptionLabel(item);
    screenScreenshotSelectElement.appendChild(option);
  }
  if (items.some((item) => item.path === previous)) {
    screenScreenshotSelectElement.value = previous;
  }
  return items;
}

function updateScreenshotCopyPathButton() {
  if (screenScreenshotCopyPathButton) {
    screenScreenshotCopyPathButton.disabled = screenshotCopyPathInProgress || !screenScreenshotSelectElement?.value;
  }
}

// Keeps PNG images inside fpasoterm rather than opening a file:// URL in an
// external browser. ChromeOS cannot always reopen Crostini/FUSE paths there.
function renderScreenScreenshotViewer() {
  diagnosticsPanelMode = 'screen-screenshot';
  setTerminalLogPickerVisible(false);
  showDiagnosticsTextArea();
  setScreenScreenshotPickerVisible(true);
  if (diagnosticsTitleElement) {
    diagnosticsTitleElement.textContent = 'Screenshots';
  }
  const path = screenScreenshotSelectElement?.value || '';
  const hasScreenshots = (screenScreenshotSelectElement?.options?.length || 0) > 0;
  diagnosticsElement.value = path
    ? `Select a saved PNG screenshot and choose Preview Selected.\n\npath: ${path}`
    : 'No screenshots were found. Choose Log → Screenshot to save the visible terminal or plugin canvas.';
  diagnosticsElement.scrollTop = 0;
  diagnosticsPathElement.textContent = path;
  if (screenScreenshotOpenSelectedButton) {
    screenScreenshotOpenSelectedButton.disabled = !path;
  }
  updateScreenshotCopyPathButton();
  if (screenScreenshotDeleteSelectedButton) {
    screenScreenshotDeleteSelectedButton.disabled = !path;
  }
  if (screenScreenshotDeleteAllButton) {
    screenScreenshotDeleteAllButton.disabled = !hasScreenshots;
  }
  showDiagnosticsPanel();
  focusScreenScreenshotPanel();
}

async function showScreenScreenshots() {
  await refreshScreenScreenshotList();
  renderScreenScreenshotViewer();
}

async function openSelectedScreenScreenshot() {
  const path = screenScreenshotSelectElement?.value || '';
  if (!path) {
    throw new Error('no screenshot was selected');
  }
  if (!window.fpasoterm?.previewScreenScreenshot) {
    throw new Error('native screenshot preview support is unavailable');
  }
  const request = ++screenMediaPreviewRequest;
  let preview;
  try {
    preview = await window.fpasoterm.previewScreenScreenshot(path);
  } catch (error) {
    if (request !== screenMediaPreviewRequest) return null;
    throw error;
  }
  if (request !== screenMediaPreviewRequest || diagnosticsPanel.hidden || diagnosticsPanelMode !== 'screen-screenshot' || screenScreenshotSelectElement?.value !== path) return null;
  showScreenMediaPreview({
    kind: 'image',
    mimeType: 'image/png',
    dataBase64: preview.dataBase64,
  });
  if (diagnosticsTitleElement) {
    diagnosticsTitleElement.textContent = 'Screenshot Preview';
  }
  diagnosticsPathElement.textContent = preview.path;
  showDiagnostic(`screen screenshot previewed path=${preview.path} bytes=${preview.bytesWritten}`);
  return preview;
}

async function deleteSelectedScreenScreenshot() {
  const path = screenScreenshotSelectElement?.value || '';
  if (!path) {
    showDiagnostic('screenshot delete skipped: no screenshot selected');
    return null;
  }
  const confirmed = await confirmTerminalLogAction(
    `Delete the selected screenshot?\n\n${path}\n\nThis cannot be undone.`,
    screenScreenshotDeleteSelectedButton,
  );
  if (!confirmed) {
    showDiagnostic('screenshot delete canceled');
    restoreLogPanelFocus(screenScreenshotDeleteSelectedButton, { repeat: true });
    return null;
  }
  if (!window.fpasoterm?.deleteScreenScreenshot) {
    throw new Error('native screenshot delete support is unavailable');
  }
  const status = await window.fpasoterm.deleteScreenScreenshot(path);
  await refreshScreenScreenshotList();
  renderScreenScreenshotViewer();
  const remainingPath = screenScreenshotSelectElement?.value || '';
  diagnosticsElement.value = remainingPath
    ? `${status.message}\npath: ${status.path}\n\nSelect another screenshot and choose Preview Selected or Delete Selected.`
    : `${status.message}\npath: ${status.path}\n\nNo saved screenshots remain.`;
  diagnosticsPathElement.textContent = remainingPath;
  showDiagnostic(`screen screenshot deleted path=${status.path}`);
  restoreLogPanelFocus(remainingPath ? screenScreenshotSelectElement : closeDiagnosticsButton, { repeat: true });
  return status;
}

async function clearScreenScreenshots() {
  const count = screenScreenshotSelectElement?.options?.length || 0;
  if (count === 0) {
    showDiagnostic('screenshot clear skipped: no saved screenshots');
    return null;
  }
  const confirmed = await confirmTerminalLogAction(
    `Delete all ${count} saved screenshot${count === 1 ? '' : 's'}?\n\nThis cannot be undone. Terminal logs and video recordings will not be removed.`,
    screenScreenshotDeleteAllButton,
  );
  if (!confirmed) {
    showDiagnostic('screenshot clear canceled');
    restoreLogPanelFocus(screenScreenshotDeleteAllButton, { repeat: true });
    return null;
  }
  if (!window.fpasoterm?.clearScreenScreenshots) {
    throw new Error('native screenshot clear support is unavailable');
  }
  const status = await window.fpasoterm.clearScreenScreenshots();
  await refreshScreenScreenshotList();
  renderScreenScreenshotViewer();
  diagnosticsElement.value = `${status.message}\n\nNo saved screenshots remain.`;
  diagnosticsPathElement.textContent = '';
  showDiagnostic(`screen screenshots cleared: ${status.message}`);
  restoreLogPanelFocus(closeDiagnosticsButton, { repeat: true });
  return status;
}

// Reloads the selector dropdown and keeps the previous selection when possible.
async function refreshTerminalLogList(selectedPath = '') {
  const items = await window.fpasoterm.listTerminalLogs();
  const previous = selectedPath || terminalLogSelectElement?.value || '';
  terminalLogSelectElement.replaceChildren();
  for (const item of items) {
    const option = document.createElement('option');
    option.value = item.path;
    option.textContent = terminalLogOptionLabel(item);
    terminalLogSelectElement.appendChild(option);
  }
  if (items.some((item) => item.path === previous)) {
    terminalLogSelectElement.value = previous;
  }
  return items;
}

// Renders a terminal log preview into the diagnostics panel.
function renderTerminalLogPreview(preview) {
  diagnosticsPanelMode = 'terminal-log';
  setTerminalLogPickerVisible(true);
  showDiagnosticsTextArea();
  if (diagnosticsTitleElement) {
    diagnosticsTitleElement.textContent = 'Terminal Log';
  }
  const lines = [];
  if (preview.message) {
    lines.push(preview.message);
  }
  if (preview.path) {
    lines.push(`path: ${preview.path}`);
  }
  if (preview.bytes === 0) {
    lines.push('No terminal output has been captured yet. Use Log Start/Stop from the titlebar Log menu, run commands, then use Log Show.');
  }
  if (preview.truncated) {
    lines.push('The log is truncated in this view; showing the latest part only.');
  }
  if (preview.text) {
    lines.push('', preview.text);
  }
  showDiagnosticsPanel();
  diagnosticsElement.value = lines.join('\n') || 'No terminal output log found.';
  diagnosticsElement.scrollTop = 0;
  diagnosticsPathElement.textContent = preview.path || '';
  terminalLogSearchState = { query: '', text: '', matches: [], cursor: -1 };
  if (terminalLogSearchStatusElement) {
    terminalLogSearchStatusElement.textContent = '';
  }
  focusTerminalLogPanel();
}

// Displays the active or most recent terminal output log in the diagnostics panel.
async function showTerminalOutputLog(path = '') {
  await refreshTerminalLogList(path);
  const selectedPath = path || terminalLogSelectElement?.value || '';
  const preview = await window.fpasoterm.showTerminalLog(selectedPath);
  if (preview.path && terminalLogSelectElement) {
    terminalLogSelectElement.value = preview.path;
  }
  renderTerminalLogPreview(preview);
  const message = `terminal log shown path=${preview.path || '(none)'} bytes=${preview.bytes || 0} truncated=${preview.truncated ? 'true' : 'false'}`;
  console.error(message);
  window.fpasoterm?.logDiagnostic?.(message).catch(() => {});
}

// Clears all terminal output logs after explicit confirmation.
async function clearTerminalOutputLog() {
  const confirmed = await confirmTerminalLogAction(
    'Clear all terminal output logs?\n\nThis will empty the active log file and delete all stopped terminal-*.log files in the configured log directory. This cannot be undone.',
    terminalLogDeleteAllButton,
  );
  if (!confirmed) {
    showDiagnostic('terminal log clear canceled');
    restoreLogPanelFocus(terminalLogDeleteAllButton, { repeat: true });
    return null;
  }

  const status = await window.fpasoterm.clearTerminalLog();
  diagnosticsPanelMode = 'terminal-log';
  showDiagnosticsTextArea();
  if (diagnosticsTitleElement) {
    diagnosticsTitleElement.textContent = 'Terminal Log';
  }
  showDiagnosticsPanel();
  diagnosticsElement.value = `${status.message}\npath: ${status.path || '(none)'}\nbytes: ${status.bytesWritten || 0}`;
  diagnosticsPathElement.textContent = status.path || '';
  await refreshTerminalLogList(status.path || '');
  await refreshTerminalLogControl();
  showDiagnostic(`terminal log cleared path=${status.path || '(none)'} bytes=${status.bytesWritten || 0}`);
  restoreLogPanelFocus(terminalLogDeleteAllButton, { repeat: true });
  return status;
}

// Deletes the currently selected stopped log after confirmation.
async function deleteSelectedTerminalOutputLog() {
  const path = terminalLogSelectElement?.value || '';
  if (!path) {
    showDiagnostic('terminal log delete skipped: no log selected');
    return null;
  }
  const confirmed = await confirmTerminalLogAction(
    `Delete the selected terminal output log?\n\n${path}\n\nThis cannot be undone.`,
    terminalLogDeleteSelectedButton,
  );
  if (!confirmed) {
    showDiagnostic('terminal log delete canceled');
    restoreLogPanelFocus(terminalLogDeleteSelectedButton, { repeat: true });
    return null;
  }
  const status = await window.fpasoterm.deleteTerminalLog(path);
  await refreshTerminalLogList();
  showDiagnosticsTextArea();
  diagnosticsElement.value = `${status.message}\npath: ${status.path || '(none)'}`;
  diagnosticsPathElement.textContent = status.path || '';
  showDiagnostic(`terminal log deleted path=${status.path || '(none)'}`);
  restoreLogPanelFocus(terminalLogSelectElement?.options?.length > 0 ? terminalLogSelectElement : closeDiagnosticsButton, {
    repeat: true,
  });
  return status;
}

// Hides the diagnostics/log panel when it blocks the terminal view.
closeDiagnosticsButton.addEventListener('click', () => {
  closeDiagnosticsPanel();
});

diagnosticsCopyButton?.addEventListener('click', async () => {
  if (diagnosticsPanelMode !== 'diagnostics') {
    return;
  }
  const originalLabel = diagnosticsCopyButton.textContent;
  diagnosticsCopyButton.disabled = true;
  try {
    const copied = await window.fpasoterm.copyDiagnostics();
    if (!copied) {
      throw new Error('there are no diagnostics to copy');
    }
    diagnosticsCopyButton.textContent = 'Copied';
  } catch (error) {
    diagnosticsCopyButton.textContent = 'Copy failed';
    showDiagnostic(`diagnostics copy failed: ${error}`);
  }
  window.setTimeout(() => {
    diagnosticsCopyButton.textContent = originalLabel;
    diagnosticsCopyButton.disabled = false;
  }, 1600);
});

terminalLogToggleButton.addEventListener('click', () => {
  toggleTerminalOutputLog();
});

terminalLogShowButton.addEventListener('click', () => {
  showTerminalOutputLogFromMenu();
});

screenScreenshotButton?.addEventListener('click', () => {
  saveScreenScreenshot()
    .catch((error) => {
      showDiagnostic(`screen screenshot save failed: ${error}`);
      setScreenScreenshotFeedback('Screenshot Unavailable');
    })
    .finally(() => setWindowMenuOpen(false));
});

screenScreenshotShowButton?.addEventListener('click', () => {
  showScreenScreenshots()
    .catch((error) => showDiagnostic(`screen screenshot show failed: ${error}`))
    .finally(() => setWindowMenuOpen(false));
});

screenVideoToggleButton.addEventListener('click', () => {
  toggleScreenVideoRecording();
});

screenVideoShowButton?.addEventListener('click', () => {
  showScreenVideoRecording()
    .catch((error) => {
      showDiagnostic(`screen video show failed: ${error}`);
      setScreenVideoFeedback(String(error).includes('no completed') ? 'No video found' : 'Video unavailable');
    })
    .finally(() => setWindowMenuOpen(false));
});

fontGlyphTestButton.addEventListener('click', () => {
  showFontGlyphTest();
});

terminalCapabilityTestButton.addEventListener('click', () => {
  showTerminalCapabilityTest().catch((error) => showDiagnostic(`terminal capability diagnostics failed: ${error}`));
});

terminalEncodingApplyButton?.addEventListener('click', () => {
  const encoding = terminalEncodingSelectElement?.value || 'utf-8';
  window.fpasoterm.setTerminalEncoding(encoding).then((configPath) => {
    showDiagnostic(`terminal encoding ${encoding} saved to ${configPath}; restart this window to apply it`);
    return showTerminalCapabilityTest();
  }).catch((error) => {
    showDiagnostic(`terminal encoding save failed: ${error}`);
  });
});

logMenuToggleButton.addEventListener('click', () => {
  setWindowMenuSubmenuOpen('log', logMenuItems.hidden);
});

diagnosticsMenuToggleButton.addEventListener('click', () => {
  setWindowMenuSubmenuOpen('diagnostics', diagnosticsMenuItems.hidden);
});

languageMenuToggleButton?.addEventListener('click', () => {
  setWindowMenuSubmenuOpen('language', languageMenuItems.hidden);
});

function saveUiLocale(locale) {
  window.fpasoterm.setUiLocale(locale).then((configPath) => {
    appConfig = mergeConfig(appConfig, { ui: { locale } });
    applyUiLocale();
    refreshTerminalLogControl();
    showDiagnostic(`UI locale ${locale} saved to ${configPath}; new terminal windows inherit FPASOTERM_LOCALE`);
    setWindowMenuOpen(false);
  }).catch((error) => {
    showDiagnostic(`UI locale save failed: ${error}`);
  });
}

uiLocaleAutoButton?.addEventListener('click', () => saveUiLocale('auto'));
uiLocaleEnButton?.addEventListener('click', () => saveUiLocale('en'));
uiLocaleJaButton?.addEventListener('click', () => saveUiLocale('ja'));

diagnosticsLogButton.addEventListener('click', () => {
  showLiveDiagnosticsView();
});

pluginMenuToggleButton.addEventListener('click', () => {
  setWindowMenuSubmenuOpen('plugins', pluginCommandItems.hidden);
});

// Report only scripts successfully loaded by this window, with the version
// captured when that script was cached; an updated file requires a restart.
pluginLoadedVersionsButton?.addEventListener('click', () => {
  const japanese = effectiveUiLocale() === 'ja';
  diagnosticsPanelMode = 'loaded-plugins';
  setTerminalLogPickerVisible(false);
  showDiagnosticsTextArea();
  diagnosticsTitleElement.textContent = menuText().loadedPlugins;
  diagnosticsElement.value = loadedPluginVersions.length
    ? loadedPluginVersions.map((plugin) => `${plugin.name}  —  ${plugin.version}\n  SHA-256: ${plugin.fingerprint || '(unavailable)'}`).join('\n\n')
    : (japanese ? '読み込み済みのプラグインはありません。' : 'No plugins are loaded.');
  diagnosticsElement.scrollTop = 0;
  diagnosticsPathElement.textContent = japanese
    ? 'このウィンドウの起動時に読み込まれたバージョンです。更新後は再起動してください。'
    : 'Versions loaded when this window started. Restart after updating plugins.';
  showDiagnosticsPanel();
  setWindowMenuOpen(false);
  diagnosticsElement.focus({ preventScroll: true });
});

pluginPanelsToggleButton?.addEventListener('click', () => {
  setPluginPanelsOpen(pluginPanelsItems?.hidden !== false);
});

// Displays public port metadata without installing or enabling unreviewed code.
pluginCatalogButton.addEventListener('click', () => {
  window.fpasoterm.getPluginCatalog().then((catalog) => {
    diagnosticsPanelMode = 'plugin-catalog';
    setTerminalLogPickerVisible(false);
    showDiagnosticsTextArea();
    pluginCatalogEntries = Array.isArray(catalog) ? catalog : [];
    if (pluginCatalogSearchElement) pluginCatalogSearchElement.value = '';
    setPluginCatalogUpdatesOnly(false);
    setPluginCatalogSearchVisible(true);
    diagnosticsTitleElement.textContent = 'Plugin Catalog';
    showDiagnosticsPanel();
    renderPluginCatalog();
    setWindowMenuOpen(false);
    pluginCatalogSearchElement?.focus({ preventScroll: true });
  }).catch((error) => {
    showDiagnostic(`plugin catalog failed: ${error}`);
    setWindowMenuOpen(false);
  });
});

pluginCatalogSearchElement.addEventListener('input', () => {
  renderPluginCatalog(pluginCatalogSearchElement.value);
});

pluginCatalogUpdatesOnlyButton.addEventListener('click', () => {
  setPluginCatalogUpdatesOnly(!pluginCatalogUpdatesOnly);
  renderPluginCatalog(pluginCatalogSearchElement?.value || '');
});

pluginCatalogSearchElement.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    pluginCatalogSearchElement.value = '';
    setPluginCatalogUpdatesOnly(false);
    renderPluginCatalog();
  }
});

windowActionsMenuToggleButton.addEventListener('click', () => {
  setWindowMenuSubmenuOpen('window', windowActionsMenuItems.hidden);
});

terminalLogShowSelectedButton.addEventListener('click', () => {
  showTerminalOutputLog(terminalLogSelectElement?.value || '').catch((error) => {
    showDiagnostic(`terminal log selected show failed: ${error}`);
  });
});

screenScreenshotOpenSelectedButton?.addEventListener('click', () => {
  openSelectedScreenScreenshot().catch((error) => {
    showDiagnostic(`screen screenshot selected open failed: ${error}`);
  });
});

screenScreenshotCopyPathButton?.addEventListener('click', () => {
  const path = screenScreenshotSelectElement?.value || '';
  if (!path || screenshotCopyPathInProgress) return;
  const button = screenScreenshotCopyPathButton;
  screenshotCopyPathInProgress = true;
  updateScreenshotCopyPathButton();
  writeClipboardText(path).then(() => {
    button.textContent = effectiveUiLocale() === 'ja' ? 'コピーしました' : 'Copied';
  }).catch((error) => {
    button.textContent = effectiveUiLocale() === 'ja' ? 'コピー失敗' : 'Copy failed';
    showDiagnostic(`screenshot path copy failed: ${error}`);
  }).finally(() => {
    screenshotCopyPathInProgress = false;
    updateScreenshotCopyPathButton();
    clearTimeout(screenshotCopyPathFeedbackTimer);
    screenshotCopyPathFeedbackTimer = setTimeout(() => {
      button.textContent = menuText().copyScreenshotPath;
      screenshotCopyPathFeedbackTimer = null;
    }, 2000);
  });
});

screenScreenshotDeleteSelectedButton?.addEventListener('click', () => {
  deleteSelectedScreenScreenshot().catch((error) => {
    showDiagnostic(`screen screenshot selected delete failed: ${error}`);
  });
});

screenScreenshotDeleteAllButton?.addEventListener('click', () => {
  clearScreenScreenshots().catch((error) => {
    showDiagnostic(`screen screenshot clear failed: ${error}`);
  });
});

screenVideoOpenSelectedButton?.addEventListener('click', () => {
  openSelectedScreenVideoRecording().catch((error) => {
    showDiagnostic(`screen video selected open failed: ${error}`);
    hideScreenMediaPreview();
    diagnosticsElement.hidden = false;
    if (diagnosticsTitleElement) diagnosticsTitleElement.textContent = 'Screen Video';
    diagnosticsElement.value = `Cannot preview this recording in fpasoterm.\n\n${error}\n\nChoose Open in Default Player to play this file outside fpasoterm.\n\npath: ${screenVideoSelectElement?.value || '(none)'}`;
    diagnosticsElement.scrollTop = 0;
    setScreenVideoFeedback(String(error).includes('no completed') ? 'No video found' : 'Preview unavailable');
  });
});

screenVideoOpenExternalButton?.addEventListener('click', () => {
  openSelectedScreenVideoRecordingExternally().catch((error) => {
    showDiagnostic(`screen video external open failed: ${error}`);
    setScreenVideoFeedback(String(error).includes('no completed') ? 'No video found' : 'Default player unavailable');
  });
});

screenVideoDeleteSelectedButton?.addEventListener('click', () => {
  deleteSelectedScreenVideoRecording().catch((error) => {
    showDiagnostic(`screen video selected delete failed: ${error}`);
    setScreenVideoFeedback('Video delete failed');
  });
});

screenVideoDeleteAllButton?.addEventListener('click', () => {
  clearScreenVideoRecordings().catch((error) => {
    showDiagnostic(`screen video clear failed: ${error}`);
    setScreenVideoFeedback('Video delete failed');
  });
});

screenMediaPreviewZoomOutButton?.addEventListener('click', () => {
  screenMediaPreviewFit = false;
  screenMediaPreviewZoom = Math.max(0.25, Number((screenMediaPreviewZoom * 0.8).toFixed(2)));
  updateScreenMediaPreviewZoom();
});

screenMediaPreviewZoomResetButton?.addEventListener('click', () => {
  screenMediaPreviewFit = false;
  screenMediaPreviewZoom = 1;
  updateScreenMediaPreviewZoom();
});

screenMediaPreviewZoomInButton?.addEventListener('click', () => {
  screenMediaPreviewFit = false;
  screenMediaPreviewZoom = Math.min(4, Number((screenMediaPreviewZoom * 1.25).toFixed(2)));
  updateScreenMediaPreviewZoom();
});

screenMediaPreviewFitButton?.addEventListener('click', () => {
  screenMediaPreviewFit = true;
  screenMediaPreviewZoom = 1;
  updateScreenMediaPreviewZoom();
});

screenMediaPreviewCloseButton?.addEventListener('click', () => {
  returnScreenMediaPreviewToList();
});

screenVideoSelectElement?.addEventListener('change', () => {
  if (diagnosticsPanelMode === 'screen-video') {
    renderScreenVideoViewer();
  }
});

screenScreenshotSelectElement?.addEventListener('change', () => {
  if (diagnosticsPanelMode === 'screen-screenshot') {
    renderScreenScreenshotViewer();
  }
});

terminalLogSearchNextButton.addEventListener('click', () => {
  searchTerminalLogText();
});

terminalLogSearchElement.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') {
    return;
  }
  event.preventDefault();
  searchTerminalLogText();
});

terminalLogSearchElement.addEventListener('input', () => {
  terminalLogSearchState = { query: '', text: '', matches: [], cursor: -1 };
  if (terminalLogSearchStatusElement) {
    terminalLogSearchStatusElement.textContent = '';
  }
});

diagnosticsFilterApplyButton?.addEventListener('click', () => {
  if (diagnosticsPanelMode === 'diagnostics') {
    applyDiagnosticsFilter();
  }
});

diagnosticsPauseButton?.addEventListener('click', () => {
  if (diagnosticsPanelMode === 'diagnostics') {
    setDiagnosticsPaused(!diagnosticsPaused);
  }
});

diagnosticsClearButton?.addEventListener('click', () => {
  if (diagnosticsPanelMode === 'diagnostics') {
    clearDiagnosticsView();
  }
});

diagnosticsFilterElement?.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || diagnosticsPanelMode !== 'diagnostics') {
    return;
  }
  event.preventDefault();
  applyDiagnosticsFilter();
});

terminalLogDeleteSelectedButton.addEventListener('click', () => {
  deleteSelectedTerminalOutputLog().catch((error) => {
    showDiagnostic(`terminal log selected delete failed: ${error}`);
  });
});

terminalLogDeleteAllButton.addEventListener('click', () => {
  clearTerminalOutputLog().catch((error) => {
    showDiagnostic(`terminal log delete all failed: ${error}`);
    restoreLogPanelFocus(terminalLogDeleteAllButton, { repeat: true });
  });
});

terminalLogConfirmOkButton.addEventListener('click', () => {
  resolveTerminalLogConfirm(true);
});

terminalLogConfirmCancelButton.addEventListener('click', () => {
  resolveTerminalLogConfirm(false);
});

closeAllConfirmOkButton.addEventListener('click', () => {
  resolveCloseAllWindows(true);
});

closeAllConfirmCancelButton.addEventListener('click', () => {
  resolveCloseAllWindows(false);
});

closeAllConfirmUnmountButton.addEventListener('click', () => {
  resolveCloseAllWindows(true, true);
});

closeAllConfirmElement.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    resolveCloseAllWindows(false);
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    const buttons = [
      closeAllConfirmCancelButton,
      ...(!closeAllConfirmUnmountButton.hidden ? [closeAllConfirmUnmountButton] : []),
      closeAllConfirmOkButton,
    ];
    const index = buttons.indexOf(document.activeElement);
    const next = (index + (event.shiftKey ? buttons.length - 1 : 1) + buttons.length) % buttons.length;
    buttons[next].focus({ preventScroll: true });
  }
});

closeAllConfirmElement.addEventListener('focusout', () => {
  requestAnimationFrame(() => {
    if (!closeAllConfirmElement.hidden && !closeAllConfirmElement.contains(document.activeElement)) {
      focusCloseAllConfirmation();
    }
  });
});

terminalCopyButton.addEventListener('click', () => {
  copyTerminalSelection().catch((error) => {
    showDiagnostic(`terminal menu copy failed: ${error}`);
  }).finally(() => setWindowMenuOpen(false));
});

terminalCopyVisibleButton?.addEventListener('click', () => {
  const button = terminalCopyVisibleButton;
  button.disabled = true;
  copyVisibleTerminalText().then(() => {
    // Match the normal Copy action: return to the terminal so the user can
    // immediately switch applications and paste. Keep errors visible below.
    setWindowMenuOpen(false);
  }).catch((error) => {
    button.textContent = effectiveUiLocale() === 'ja' ? 'コピー失敗' : 'Copy failed';
    showDiagnostic(`visible terminal copy failed: ${error}`);
  }).finally(() => {
    button.disabled = false;
    clearTimeout(terminalCopyVisibleFeedbackTimer);
    terminalCopyVisibleFeedbackTimer = setTimeout(() => {
      button.textContent = menuText().copyVisible;
      terminalCopyVisibleFeedbackTimer = null;
    }, 2000);
  });
});

terminalPasteButton.addEventListener('click', () => {
  pasteClipboardToTerminal().catch((error) => {
    showDiagnostic(`terminal menu paste failed: ${error}`);
  }).finally(() => setWindowMenuOpen(false));
});

terminalPasteLocalButton?.addEventListener('click', () => {
  setWindowMenuOpen(false);
  pasteClipboardToTerminal({ localOnly: true }).catch((error) => {
    showTerminalError(`Local clipboard paste failed: ${error}`);
  });
});

terminalCopyLastOsc52Button?.addEventListener('click', () => {
  const originalLabel = terminalCopyLastOsc52Button.textContent;
  terminalCopyLastOsc52Button.disabled = true;
  copyLastOsc52ToHostClipboard().then(() => {
    terminalCopyLastOsc52Button.textContent = 'Copied';
    // Keep the menu open so the explicit clipboard action has visible feedback.
    // A user can then either repeat the operation or close the menu themselves.
    setTimeout(() => {
      terminalCopyLastOsc52Button.textContent = originalLabel;
      terminalCopyLastOsc52Button.disabled = !lastOsc52ClipboardText || oscSecurityConfig().osc52 !== 'trusted' || new TextEncoder().encode(lastOsc52ClipboardText).length > osc52MaximumBytes();
    }, 1800);
  }).catch((error) => {
    terminalCopyLastOsc52Button.textContent = 'Copy failed';
    terminalCopyLastOsc52Button.disabled = !lastOsc52ClipboardText || oscSecurityConfig().osc52 !== 'trusted' || new TextEncoder().encode(lastOsc52ClipboardText).length > osc52MaximumBytes();
    showDiagnostic(`host OSC 52 copy failed: ${error}`);
    setTimeout(() => {
      terminalCopyLastOsc52Button.textContent = originalLabel;
    }, 2400);
  });
});

// Kills the active terminal command while preserving the interactive shell.
terminalKillButton.addEventListener('click', () => {
  window.fpasoterm.killTerminal().then(() => {
    resetTerminalDisplayState();
    showDiagnostic('terminal kill requested');
  }).catch((error) => {
    showDiagnostic(`terminal kill failed: ${error}`);
  }).finally(() => setWindowMenuOpen(false));
});

// Restores xterm's local screen/charset state without changing the shell state.
terminalResetButton.addEventListener('click', () => {
  resetTerminalDisplayState();
  setWindowMenuOpen(false);
});

terminalBroadcastButton.addEventListener('click', () => {
  openTerminalBroadcastDialog().catch((error) => showDiagnostic(`terminal broadcast dialog failed: ${error}`));
});

terminalBroadcastSelectAllButton.addEventListener('click', () => {
  terminalBroadcastTargetList.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.checked = true;
  });
  refreshTerminalBroadcastSyncOption();
});

terminalBroadcastControlInsertButton.addEventListener('click', () => {
  insertTerminalBroadcastControl();
});

terminalBroadcastSelectNoneButton.addEventListener('click', () => {
  terminalBroadcastTargetList.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.checked = false;
  });
  refreshTerminalBroadcastSyncOption();
});

terminalBroadcastSendButton.addEventListener('click', () => {
  sendTerminalBroadcast().catch((error) => {
    showDiagnostic(`terminal broadcast failed: ${error}`);
    terminalBroadcastText?.focus({ preventScroll: true });
  });
});

terminalBroadcastCancelButton.addEventListener('click', () => {
  closeTerminalBroadcastDialog();
});

terminalBroadcastConfirmOkButton.addEventListener('click', () => {
  resolveDangerousBroadcastConfirmation(true);
});

terminalBroadcastConfirmCancelButton.addEventListener('click', () => {
  resolveDangerousBroadcastConfirmation(false);
});

terminalUrlCopyButton?.addEventListener('click', () => {
  copyTerminalLink(pendingTerminalUrl, 'URL').finally(closeTerminalUrlDialog);
});

terminalUrlOpenButton?.addEventListener('click', () => {
  openPendingTerminalUrl();
});

terminalUrlCancelButton?.addEventListener('click', closeTerminalUrlDialog);

terminalUrlDialog?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeTerminalUrlDialog();
    return;
  }
  if (event.key !== 'Tab') {
    return;
  }
  const items = terminalUrlFocusItems();
  if (items.length === 0) {
    return;
  }
  event.preventDefault();
  const index = items.indexOf(document.activeElement);
  const delta = event.shiftKey ? -1 : 1;
  items[(index + delta + items.length) % items.length].focus({ preventScroll: true });
});

// Handles Broadcast keys at document capture time so xterm.js cannot reclaim
// focus and turn a requested send into terminal input.
function handleTerminalBroadcastKeyboard(event) {
  if (!terminalBroadcastDialog || terminalBroadcastDialog.hidden) {
    return false;
  }

  // Candidate selection and composition confirmation belong to the IME. Do not
  // reinterpret those keys as dialog navigation or Broadcast submission.
  if (event.isComposing) {
    return false;
  }

  if (terminalBroadcastConfirmElement && !terminalBroadcastConfirmElement.hidden) {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopImmediatePropagation();
      resolveDangerousBroadcastConfirmation(false);
      return true;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      event.stopImmediatePropagation();
      focusTerminalBroadcastItem(event.shiftKey ? -1 : 1);
      return true;
    }
    return false;
  }

  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopImmediatePropagation();
    closeTerminalBroadcastDialog();
    return true;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    event.stopImmediatePropagation();
    focusTerminalBroadcastItem(event.shiftKey ? -1 : 1);
    return true;
  }
  if (event.key === 'Enter' && event.shiftKey && !event.isComposing) {
    event.preventDefault();
    event.stopImmediatePropagation();
    sendTerminalBroadcast().catch((error) => showDiagnostic(`terminal broadcast failed: ${error}`));
    return true;
  }
  return false;
}

terminalBroadcastConfirmElement.addEventListener('keydown', (event) => {
  handleTerminalBroadcastKeyboard(event);
});

terminalBroadcastDialog.addEventListener('keydown', (event) => {
  handleTerminalBroadcastKeyboard(event);
});

terminalBroadcastDialog.addEventListener('focusin', (event) => {
  updateTerminalBroadcastFocusStatus(event.target);
});

document.addEventListener('keydown', (event) => {
  if (handleTerminalBroadcastKeyboard(event)) {
    return;
  }

  if (isTextEntryControl(event.target)) {
    return;
  }

  if (handleWindowMenuKeyboard(event)) {
    return;
  }

  if (matchesKeybinding(event, 'menu')) {
    event.preventDefault();
    setWindowMenuOpen(windowMenuItems?.hidden !== false);
    return;
  }

  if (matchesKeybinding(event, 'help')) {
    event.preventDefault();
    showKeyboardShortcutsHelp().catch((error) => showDiagnostic(`help failed: ${error}`));
    return;
  }

}, true);

diagnosticsPanel.addEventListener('keydown', (event) => {
  if (diagnosticsPanel.hidden) {
    return;
  }

  if (terminalLogConfirmElement && !terminalLogConfirmElement.hidden) {
    if (event.key === 'Escape') {
      event.preventDefault();
      resolveTerminalLogConfirm(false);
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      focusDiagnosticsPanelItem(event.shiftKey ? -1 : 1);
    }
    return;
  }

  if (event.key === 'Escape' && returnScreenMediaPreviewToList()) {
    event.preventDefault();
    return;
  }

  if (event.key === 'Escape') {
    event.preventDefault();
    closeDiagnosticsPanel();
    return;
  }

  if (event.key === 'Tab') {
    event.preventDefault();
    focusDiagnosticsPanelItem(event.shiftKey ? -1 : 1);
    return;
  }

  // Keep catalog and log search text fields free for ordinary query input.
  if (isTextEntryControl(event.target)) {
    return;
  }

  if (event.key.toLowerCase() === 'n') {
    event.preventDefault();
    searchTerminalLogText(1);
    return;
  }

  if (event.key.toLowerCase() === 'p') {
    event.preventDefault();
    searchTerminalLogText(-1);
    return;
  }

  if (event.target === diagnosticsElement) {
    if (event.key.toLowerCase() === 'j') {
      event.preventDefault();
      searchTerminalLogText(1);
      return;
    }

    if (event.key.toLowerCase() === 'k') {
      event.preventDefault();
      searchTerminalLogText(-1);
    }
    return;
  }

  if (
    event.target === terminalLogSelectElement ||
    event.target === terminalLogSearchElement ||
    event.target === diagnosticsFilterElement ||
    event.target === diagnosticsFilterApplyButton
  ) {
    return;
  }

  if (['ArrowRight', 'ArrowDown'].includes(event.key)) {
    event.preventDefault();
    focusDiagnosticsPanelItem(1);
    return;
  }

  if (['ArrowLeft', 'ArrowUp'].includes(event.key)) {
    event.preventDefault();
    focusDiagnosticsPanelItem(-1);
  }
});

document.addEventListener('pointerdown', (event) => {
  if (windowMenu && !windowMenuItems.hidden && !windowMenu.contains(event.target)) {
    setWindowMenuOpen(false);
  }
  if (pluginPanelsElement && pluginPanelsItems && !pluginPanelsItems.hidden && !pluginPanelsElement.contains(event.target)) {
    setPluginPanelsOpen(false);
  }
  if (!terminalGraphicsZoomPresets.hidden && !terminalGraphicsZoomElement.contains(event.target)) {
    terminalGraphicsZoomPresets.hidden = true;
    terminalGraphicsZoomToggleButton.setAttribute('aria-expanded', 'false');
  }
});


// Confirms a close that would leave a managed remote filesystem mounted.
async function requestWindowClose() {
  const status = await window.fpasoterm.getSshfsStatus?.();
  if (status?.mounts?.length && !await confirmSshfsWindowClose(status.mounts)) return;
  window.fpasoterm.closeWindow();
}

// Reuses the app's keyboard-accessible confirmation overlay instead of a native browser dialog.
function confirmSshfsWindowClose(mounts) {
  closeAllConfirmMessageElement.textContent =
    `Keep ${mounts.length} SSHFS mount(s) active after closing this terminal window?\n\nUse Window > SSHFS Mounts to unmount them later.`;
  closeAllConfirmUnmountButton.hidden = true;
  closeAllConfirmElement.hidden = false;
  requestAnimationFrame(() => closeAllConfirmOkButton.focus({ preventScroll: true }));
  return new Promise((resolve) => {
    closeAllConfirmResolver = (result) => resolve(result?.confirmed === true);
  });
}

// Closes the frameless window from the custom titlebar.
closeWindowButton.addEventListener('click', () => {
  requestWindowClose().catch((error) => showDiagnostic(`window close failed: ${error}`));
});

// Minimizes the frameless window from the custom titlebar.
minimizeWindowButton.addEventListener('click', () => {
  window.fpasoterm.minimizeWindow?.().catch((error) => {
    showDiagnostic(`window minimize failed: ${error}`);
  });
});

// Toggles maximized state from the custom titlebar.
maximizeWindowButton.addEventListener('click', () => {
  window.fpasoterm.toggleMaximizeWindow?.().catch((error) => {
    showDiagnostic(`window maximize failed: ${error}`);
  });
});

// Starts another fpasoterm process for a separate terminal window.
newWindowButton.addEventListener('click', () => {
  setWindowMenuOpen(false);
  window.fpasoterm.newWindow?.().catch((error) => showDiagnostic(`new window failed: ${error}`));
});

newWindowCwdButton.addEventListener('click', () => {
  setWindowMenuOpen(false);
  openWindowAtCurrentDirectory();
});

// Requests a grid layout for all currently running fpasoterm windows.
arrangeWindowButton.addEventListener('click', () => {
  setWindowMenuOpen(false);
  window.fpasoterm.arrangeWindows?.(getAvailableScreenBounds())
    .then((message) => showDiagnostic(message))
    .catch((error) => showDiagnostic(`window arrange failed: ${error}`));
});

// Broadcasts a close request to every running fpasoterm process.
closeAllWindowsButton.addEventListener('click', () => {
  setWindowMenuOpen(false);
  requestCloseAllWindows();
});

// Opens the keyboard shortcut reference from the window menu.
keyboardShortcutsHelpButton.addEventListener('click', () => {
  showKeyboardShortcutsHelp().catch((error) => showDiagnostic(`help failed: ${error}`));
});

// Queries npm only after an explicit Help-panel action, preserving offline startup behavior.
checkForUpdatesButton?.addEventListener('click', async () => {
  checkForUpdatesButton.disabled = true;
  checkForUpdatesButton.textContent = 'Checking...';
  try {
    const status = await window.fpasoterm.checkForUpdate();
    const result = status.updateAvailable
      ? 'Status: update available. Download: https://github.com/oyoguhito/fpasoterm/releases/latest'
      : status.localBuildNewer
        ? 'Status: local build is newer than npm latest.'
        : 'Status: up to date.';
    diagnosticsElement.value = [
      diagnosticsElement.value,
      '',
      `Installed: ${status.installed}`,
      `Latest npm release: ${status.latest}`,
      result,
    ].join('\n');
    diagnosticsElement.scrollTop = diagnosticsElement.scrollHeight;
    checkForUpdatesButton.textContent = status.updateAvailable ? 'Update Available' : 'Up to Date';
  } catch (error) {
    diagnosticsElement.value = `${diagnosticsElement.value}\n\nUpdate check failed: ${error}`;
    diagnosticsElement.scrollTop = diagnosticsElement.scrollHeight;
    checkForUpdatesButton.textContent = 'Check Failed';
    showDiagnostic(`update check failed: ${error}`);
  } finally {
    checkForUpdatesButton.disabled = false;
  }
});

// The release URL in the Help panel is a deliberate user click. Use Tauri's
// external opener so the URL opens in the system browser instead of navigating
// the application webview.
updatesDownloadLink?.addEventListener('click', async (event) => {
  event.preventDefault();
  try {
    await window.fpasoterm.openExternalUrl(updatesDownloadLink.href);
    showDiagnostic(`opened latest downloads: ${updatesDownloadLink.href}`);
  } catch (error) {
    showDiagnostic(`could not open latest downloads: ${error}`);
  }
});

// Reports the logical work area so ChromeOS shelf and display scaling are not
// mistaken for usable native monitor pixels during window tiling.
function getAvailableScreenBounds() {
  const screen = window.screen;
  return {
    width: screen.availWidth,
    height: screen.availHeight,
    left: screen.availLeft || 0,
    top: screen.availTop || 0,
    devicePixelRatio: window.devicePixelRatio || 1,
  };
}

// Opens or closes the compact window action menu.
function setWindowMenuOpen(open, preferredItem = newWindowButton) {
  if (!windowMenuItems || !windowMenuToggleButton) {
    return;
  }
  windowMenuItems.hidden = !open;
  windowMenuToggleButton.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (!open) {
    closeWindowMenuSubmenus();
  }
  if (open) {
    closeWindowMenuSubmenus();
    fitWindowMenuToViewport();
    const focusTarget = preferredItem && !preferredItem.hidden && !preferredItem.disabled
      ? preferredItem
      : newWindowButton;
    focusTarget.focus();
    // xterm/WebKit can reclaim focus after the shortcut's key event finishes.
    // Repeat on the next frame so keyboard navigation always starts in the menu.
    requestAnimationFrame(() => {
      if (!windowMenuItems.hidden && focusTarget.getClientRects().length > 0) {
        focusTarget.focus({ preventScroll: true });
      }
    });
  }
}

windowMenuToggleButton.addEventListener('click', () => {
  setWindowMenuOpen(windowMenuItems.hidden);
});

terminalGraphicsZoomOutButton.addEventListener('click', () => {
  sendTerminalGraphicsZoom('terminal-browser-zoom-out');
});

terminalGraphicsZoomInButton.addEventListener('click', () => {
  sendTerminalGraphicsZoom('terminal-browser-zoom-in');
});

terminalGraphicsZoomToggleButton.addEventListener('click', () => {
  const open = terminalGraphicsZoomPresets.hidden;
  terminalGraphicsZoomPresets.hidden = !open;
  terminalGraphicsZoomToggleButton.setAttribute('aria-expanded', String(open));
  // terminal-browser starts at 100%. Keep the first keyboard focus aligned
  // with the actual initial page zoom instead of implying that 50% is active.
  if (open) terminalGraphicsZoom100Button.focus();
});

terminalGraphicsZoom50Button.addEventListener('click', () => {
  sendTerminalGraphicsZoom('terminal-browser-zoom-50');
  terminalGraphicsZoomPresets.hidden = true;
  terminalGraphicsZoomToggleButton.setAttribute('aria-expanded', 'false');
});

terminalGraphicsZoom100Button.addEventListener('click', () => {
  sendTerminalGraphicsZoom('terminal-browser-zoom-reset');
  terminalGraphicsZoomPresets.hidden = true;
  terminalGraphicsZoomToggleButton.setAttribute('aria-expanded', 'false');
});

windowMenuToggleButton.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    setWindowMenuOpen(true);
  }
});

// Handles menu navigation before xterm.js consumes keys when the menu is open.
function handleWindowMenuKeyboard(event) {
  if (!windowMenuItems || windowMenuItems.hidden) {
    return false;
  }

  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopImmediatePropagation();
    setWindowMenuOpen(false);
    focusTerminalInput();
    return true;
  }
  if (event.key === 'Tab' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    event.stopImmediatePropagation();
    const backwards = event.key === 'ArrowUp' || (event.key === 'Tab' && event.shiftKey);
    focusWindowMenuItem(backwards ? -1 : 1);
    return true;
  }

  const submenu = windowMenuSubmenuForElement(document.activeElement);
  if (event.key === 'ArrowRight' && document.activeElement?.classList.contains('window-menu-submenu-toggle')) {
    event.preventDefault();
    event.stopImmediatePropagation();
    const firstChild = submenu?.items.querySelector('button:not([hidden]):not(:disabled)');
    setWindowMenuSubmenuOpen(submenu?.name, true, firstChild);
    return true;
  }

  if (event.key === 'ArrowLeft' && submenu && document.activeElement !== submenu.toggle) {
    event.preventDefault();
    event.stopImmediatePropagation();
    setWindowMenuSubmenuOpen(submenu.name, false);
    submenu.toggle.focus({ preventScroll: true });
    return true;
  }

  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    event.stopImmediatePropagation();
    focusWindowMenuItem(event.key === 'ArrowRight' ? 1 : -1);
    return true;
  }
  return false;
}

windowMenuItems.addEventListener('keydown', (event) => {
  handleWindowMenuKeyboard(event);
});

window.addEventListener('resize', fitWindowMenuToViewport);

// Starts native window dragging from the custom titlebar on Tauri.
document.getElementById('drag-region').addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || event.target.closest('#window-controls')) {
    return;
  }
  event.preventDefault();
  window.fpasoterm.startWindowDrag?.().catch((error) => {
    showDiagnostic(`window drag failed: ${error}`);
  });
});

// Converts DOM direction names into Tauri's native resize directions.
function toTauriResizeDirection(direction) {
  return direction
    .split(/(?=[A-Z])/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

// Uses the platform-native resize loop first so the window manager owns pointer capture.
async function startWindowResize(event, direction) {
  try {
    await window.fpasoterm.startWindowResizeDrag?.(direction);
  } catch (error) {
    showDiagnostic(`native window resize failed direction=${direction}: ${error}`);
    await startManualWindowResize(event, direction);
  }
}

// Resizes frameless windows without relying on platform-specific native hit testing.
async function startManualWindowResize(event, direction) {
  const initialBounds = await window.fpasoterm.getWindowBounds();
  const startX = event.screenX;
  const startY = event.screenY;
  const minWidth = Number(appConfig.window?.minWidth) || 420;
  const minHeight = Number(appConfig.window?.minHeight) || 260;
  let latestEvent = event;
  let applying = false;

  const applyResize = () => {
    applying = false;
    const deltaX = latestEvent.screenX - startX;
    const deltaY = latestEvent.screenY - startY;
    let x = initialBounds.x;
    let y = initialBounds.y;
    let width = initialBounds.width;
    let height = initialBounds.height;

    if (direction.includes('East')) {
      width = initialBounds.width + deltaX;
    }
    if (direction.includes('South')) {
      height = initialBounds.height + deltaY;
    }
    if (direction.includes('West')) {
      width = initialBounds.width - deltaX;
      x = initialBounds.x + deltaX;
    }
    if (direction.includes('North')) {
      height = initialBounds.height - deltaY;
      y = initialBounds.y + deltaY;
    }

    if (width < minWidth) {
      if (direction.includes('West')) {
        x = initialBounds.x + initialBounds.width - minWidth;
      }
      width = minWidth;
    }
    if (height < minHeight) {
      if (direction.includes('North')) {
        y = initialBounds.y + initialBounds.height - minHeight;
      }
      height = minHeight;
    }

    window.fpasoterm.setWindowBounds({
      x: Math.round(x),
      y: Math.round(y),
      width: Math.round(width),
      height: Math.round(height),
    }).catch((error) => {
      showDiagnostic(`manual window resize failed direction=${direction}: ${error}`);
    });
  };

  const onPointerMove = (moveEvent) => {
    latestEvent = moveEvent;
    if (!applying) {
      applying = true;
      requestAnimationFrame(applyResize);
    }
  };
  const stopResize = () => {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', stopResize);
    window.removeEventListener('pointercancel', stopResize);
    if (latestEvent !== event) {
      applyResize();
    }
    scheduleWindowStateSave();
    fitAndResize();
  };

  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', stopResize, { once: true });
  window.addEventListener('pointercancel', stopResize, { once: true });
}

// Adds native resize hit targets for the frameless transparent Tauri window.
for (const handle of document.querySelectorAll('[data-resize-direction]')) {
  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) {
      return;
    }

    event.preventDefault();
    const direction = toTauriResizeDirection(handle.getAttribute('data-resize-direction'));
    startWindowResize(event, direction).catch((error) => {
      showDiagnostic(`manual window resize setup failed direction=${direction}: ${error}`);
    });
  });
}

// Initializes config, terminal, plugin loading, IPC handlers, and first PTY startup.
async function initialize() {
  installTauriApiAdapter();
  if (!window.fpasoterm) {
    showTerminalError('fpasoterm backend API is not available. Start the app through the Tauri runtime.');
    return;
  }
  primeScreenVideoRuntimePlatform();
  await loadRuntimeConfig();
  configureImeInputGuard();
  pluginVersion = await window.fpasoterm.getAppVersion?.().catch(() => 'unknown') || 'unknown';
  await installSyncControls();
  await refreshTerminalLogControl();
  refreshScreenScreenshotControl();
  refreshScreenVideoControl();
  await refreshSshfsMountStatus();
  window.setInterval(refreshSshfsMountStatus, 5000);
  if (debugKeys) {
    window.fpasoterm.getDiagnosticsPath().then((logPath) => {
      diagnosticsPathElement.textContent = logPath;
    });
  }
  applyWindowAppearance();
  createTerminal();

  if (!terminalElement || !term) {
    showDiagnostic('terminal element missing');
    return;
  }

  window.addEventListener('resize', () => {
    scheduleFitAndResize();
    scheduleWindowStateSave();
  });

  term.onData((data) => {
    sendTerminalInput(data, 'input');
  });

Promise.resolve(window.fpasoterm.onTerminalData((data) => {
  queueTerminalOutput(data);
})).catch((error) => {
  showDiagnostic(`terminal data listener failed: ${error}`);
});

if (typeof window.fpasoterm.onTerminalGraphicsFrame === 'function') {
  Promise.resolve(window.fpasoterm.onTerminalGraphicsFrame((frame) => {
    if (!imageAddon?.receiveFpasotermIpc?.(frame)) {
      showDiagnostic('fpasoterm graphics bridge rejected a frame');
    }
  })).catch((error) => {
    showDiagnostic(`terminal graphics listener failed: ${error}`);
  });
}

Promise.resolve(window.fpasoterm.onTerminalBroadcastKey((keyEvent) => {
  dispatchTerminalBroadcastKey(keyEvent);
})).catch((error) => {
  showDiagnostic(`terminal broadcast key listener failed: ${error}`);
});
  showDebugDiagnostic('renderer terminal data listener requested');

  Promise.resolve(window.fpasoterm.onTerminalExit((exitCode) => {
    term.writeln('');
    term.writeln(`[process exited with code ${exitCode}]`);
  })).catch((error) => {
    showDiagnostic(`terminal exit listener failed: ${error}`);
  });

  Promise.resolve(window.fpasoterm.onDiagnosticEvent((event) => {
    const message = `${event.source}: ${event.message}`;
    console.error(message);
    appendDiagnosticLine(message);
    scheduleSyncDiagnosticsWrite();
  })).catch((error) => {
    showDiagnostic(`diagnostic listener failed: ${error}`);
  });

  for (const eventName of ['keydown', 'keyup', 'compositionstart', 'compositionupdate', 'compositionend']) {
    window.addEventListener(eventName, (event) => {
      const message =
        eventName.startsWith('composition')
          ? `renderer ${eventName} data=${event.data}`
          : `renderer ${eventName} key=${event.key} code=${event.code} ctrl=${event.ctrlKey} alt=${event.altKey} shift=${event.shiftKey} meta=${event.metaKey} composing=${event.isComposing}`;
      showDiagnostic(message);
    });
  }

  window.addEventListener('focus', focusTerminalInput);
  installScreenVideoPointerTracking();
  terminalElement.addEventListener('pointerdown', () => {
    setTimeout(focusTerminalInput, 0);
  });

  await loadPlugins();
  await runRequestedPluginCommand();
  installTerminalPasteHandlers();
  await afterNextPaint();
  updateTerminalSelectionPadding();
  fitAddon.fit();
  try {
    await window.fpasoterm.startTerminal(terminalPtySize());
    await refreshTerminalLogControl();
    startTerminalActivityStatusPolling();
    await afterNextPaint();
    fitAndResize();
  } catch (error) {
    showTerminalError(`failed to start terminal backend: ${error.stack || error.message || error}`);
    return;
  }
  installCompositionObserver();
  installImeVisualFallback();
  // A no-output fallback keeps lifecycle plugins usable for shells that do not
  // print a prompt. Normal PTY output resets this timer until it is painted.
  schedulePluginsReadyAfterTerminalOutput(350);
  focusTerminalInput();
}

initialize();

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const toml = require('smol-toml');
const vm = require('node:vm');
const {
  deleteWindowState,
  defaultConfigExample,
  discoverPluginFiles,
  loadConfig,
  migrateLegacyLogKeybindings,
  migrateLegacyTerminalLineHeight,
  mergeConfig,
  missingConfigKeys,
  platformDefaultConfig,
  pluginMetadata,
  pluginAllowedOrigins,
  pluginAllowedTcpTargets,
  profileNames,
  pruneUnsupportedConfig,
  resolvePluginSelector,
  selectProfileConfig,
  validateUserConfig,
  writableConfigDefaults,
  windowStatePath,
  writeWindowState,
} = require('../../src/config');

assert.equal(platformDefaultConfig('darwin', 'x64').terminal.fontSize, 12);
assert.equal(platformDefaultConfig('darwin', 'arm64').terminal.fontSize, 14);
assert.equal(platformDefaultConfig('darwin', 'x64').terminal.lineHeight, 1);
assert.equal(platformDefaultConfig('darwin', 'arm64').terminal.lineHeight, 1);
assert.equal(platformDefaultConfig('linux', 'x64').terminal.lineHeight, 1.08);
assert.equal(
  migrateLegacyTerminalLineHeight({ terminal: { lineHeight: 0.92 } }, 'darwin').terminal.lineHeight,
  1,
);
assert.equal(
  migrateLegacyTerminalLineHeight({ terminal: { lineHeight: 0.75 } }, 'darwin').terminal.lineHeight,
  0.75,
);
assert.equal(
  migrateLegacyTerminalLineHeight({ terminal: { lineHeight: 1 } }, 'linux').terminal.lineHeight,
  1.08,
);
assert.equal(platformDefaultConfig('win32', 'x64').terminal.fontSize, 14);
assert.equal(platformDefaultConfig('linux', 'x64').terminal.minimumContrastRatio, 1);
assert.equal(platformDefaultConfig('linux', 'x64').terminal.rescaleOverlappingGlyphs, false);
assert.equal(platformDefaultConfig('linux', 'x64').terminal.kittyKeyboard, false);
assert.equal(platformDefaultConfig('linux', 'x64').terminal.images.enabled, true);
assert.equal(platformDefaultConfig('linux', 'x64').terminal.images.kittySupport, true);
assert.equal(platformDefaultConfig('linux', 'x64').terminal.encoding, 'utf-8');
assert.equal(platformDefaultConfig('linux', 'x64').ime.delivery, 'platform');
assert.equal(platformDefaultConfig('win32', 'x64').ime.delivery, 'platform');
assert.equal(platformDefaultConfig('linux', 'x64').security.osc8Open, false);
assert.equal(platformDefaultConfig('linux', 'x64').security.oscNotifications, false);
assert.equal(platformDefaultConfig('linux', 'x64').security.oscNotificationMinIntervalMs, 5000);
assert.equal(platformDefaultConfig('linux', 'x64').keybindings.openCwd, 'o');
assert.equal(Object.hasOwn(platformDefaultConfig('linux', 'x64').keybindings, 'logToggle'), false);
assert.equal(Object.hasOwn(platformDefaultConfig('linux', 'x64').keybindings, 'logShow'), false);
assert.equal(platformDefaultConfig('linux', 'x64').keybindings.terminalReset, 'Ctrl+Shift+Digit0');
assert.equal(Object.hasOwn(platformDefaultConfig('linux', 'x64').keybindings, 'logMenu'), false);
assert.deepEqual(
  migrateLegacyLogKeybindings({ keybindings: { logMenu: 'L', logShow: 'P' } }).keybindings,
  {},
);
assert.deepEqual(
  migrateLegacyLogKeybindings({ keybindings: { logShow: 'P' } }).keybindings,
  {},
);
assert.deepEqual(
  migrateLegacyLogKeybindings({ keybindings: { logToggle: 'S' } }).keybindings,
  {},
);
assert.deepEqual(
  migrateLegacyLogKeybindings({ keybindings: { terminalReset: 'u' } }).keybindings,
  { terminalReset: 'Ctrl+Shift+Digit0' },
);
assert.deepEqual(
  migrateLegacyLogKeybindings({ keybindings: { terminalReset: 'Ctrl+Alt+u' } }).keybindings,
  { terminalReset: 'Ctrl+Shift+Digit0' },
);
assert.deepEqual(
  migrateLegacyLogKeybindings({ keybindings: { copy: 'C', paste: 'V', menu: 'M', help: 'H', newWindow: 'N', broadcast: 'B', kill: 'K', tile: 'T', closeAll: 'X' } }).keybindings,
  { copy: 'c', paste: 'v', menu: 'm', help: 'h', newWindow: 'n', broadcast: 'b', kill: 'k', tile: 't', closeAll: 'x' },
);
assert.deepEqual(
  migrateLegacyLogKeybindings({ keybindings: { logShow: 'Ctrl+Shift+P' } }).keybindings,
  {},
);
assert.match(platformDefaultConfig('darwin', 'arm64').terminal.fontFamily, /^Menlo, "SF Mono"/);
assert.match(platformDefaultConfig('win32', 'x64').terminal.fontFamily, /^"DejaVu Sans Mono"/);
assert.match(platformDefaultConfig('win32', 'x64').terminal.fontFamily, /"Noto Sans CJK KR"/);
assert.match(platformDefaultConfig('darwin', 'arm64').terminal.fontFamily, /"Apple SD Gothic Neo"/);
assert.match(platformDefaultConfig('win32', 'x64').terminal.fontFamily, /"Symbols Nerd Font Mono"/);
assert.match(defaultConfigExample('darwin', 'x64'), /fontSize = 12/);
assert.match(defaultConfigExample('darwin', 'arm64'), /fontSize = 14/);
assert.match(defaultConfigExample('darwin', 'arm64'), /fontFamily = "Menlo, \\"SF Mono\\"/);
const missingDefaults = missingConfigKeys(writableConfigDefaults(), { keybindings: { prefix: 'Ctrl+Alt' } });
assert.ok(missingDefaults.includes('keybindings.newWindow'));
assert.equal(missingDefaults.includes('terminal.images.enabled'), true);
assert.equal(missingDefaults.includes('keybindings.prefix'), false);
assert.deepEqual(
  pruneUnsupportedConfig(writableConfigDefaults(), {
    window: { title: 'test', oldSetting: true },
    retiredSection: { enabled: true },
  }),
  { config: { window: { title: 'test' } }, removed: ['window.oldSetting', 'retiredSection'] },
);
assert.deepEqual(profileNames({ profiles: { transparent: {}, largeFont: {} } }), ['largeFont', 'transparent']);
assert.deepEqual(
  selectProfileConfig({ terminal: { fontSize: 14 }, profiles: { large: { terminal: { fontSize: 18 } } } }, 'large'),
  { baseConfig: { terminal: { fontSize: 14 } }, profileConfig: { terminal: { fontSize: 18 } }, activeProfile: 'large' },
);
assert.throws(() => selectProfileConfig({ profiles: {} }, 'missing'), /profile 'missing' does not exist/);
assert.deepEqual(
  pluginMetadata('// @fpasoterm-plugin version: 1.2.3\n// @fpasoterm-plugin description: Example plugin\n'),
  { version: '1.2.3', description: 'Example plugin' },
);
assert.deepEqual(
  pluginAllowedOrigins('// @fpasoterm-plugin allowed-origins: https://www.youtube.com, https://www.youtube-nocookie.com\n'),
  ['https://www.youtube-nocookie.com', 'https://www.youtube.com'],
);
assert.deepEqual(pluginAllowedOrigins('// @fpasoterm-plugin allowed-origins: http://example.com, https://example.com/path\n'), []);
assert.deepEqual(
  pluginAllowedTcpTargets('// @fpasoterm-plugin allowed-tcp-targets: tcp://127.0.0.1:5900, tls://[::1]:5901, tcp://host:0, tcp://host:22/path\n'),
  ['tcp://127.0.0.1:5900', 'tls://[::1]:5901'],
);
assert.deepEqual(
  pluginMetadata('// Existing plugin comment\nconst value = 1;\n'),
  { version: '(not declared)', description: 'Existing plugin comment' },
);

const root = path.resolve(__dirname, '..', '..');
const removedSnakeHttpUiPattern = new RegExp(['web', 'console'].join('_'));
const removedKebabHttpUiPattern = new RegExp(['web', 'console'].join('-'));
const removedCamelHttpUiPattern = new RegExp(['web', 'Console'].join(''));
const removedTemporaryHttpUiPattern = new RegExp(['temporary', 'web', 'console'].join(' '));
const removedTemporaryHttpUiDocPattern = new RegExp(['temporary', 'web', 'console'].join('-'));
const removedHttpUiEnvPattern = new RegExp(['FPASOTERM', 'WEB', 'CONSOLE'].join('_'));

// Reads a repository file as UTF-8 for assertions.
function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

// Asserts that a required source, doc, or asset file is present.
function assertFile(relativePath) {
  assert.ok(fs.existsSync(path.join(root, relativePath)), `${relativePath} should exist`);
}

const packageJson = JSON.parse(read('package.json'));
const packageLock = JSON.parse(read('package-lock.json'));

assert.equal(packageJson.name, 'fpasoterm');
assert.match(packageJson.version, /^\d+\.\d+\.\d+$/);
assert.equal(packageLock.version, packageJson.version);
assert.equal(packageLock.packages[''].version, packageJson.version);
assert.equal(packageJson.bin.fpasoterm, 'bin/fpasoterm');
assert.equal(packageJson.license, 'MIT');
assert.equal(packageJson.repository.url, 'git+https://github.com/oyoguhito/fpasoterm.git');
assert.ok(packageJson.dependencies['@tauri-apps/api'], '@tauri-apps/api should expose Tauri APIs');
assert.ok(packageJson.dependencies['@tauri-apps/cli'], '@tauri-apps/cli should launch and build the app');
assert.ok(packageJson.dependencies['smol-toml'], 'smol-toml should parse config.toml');
assert.equal(packageJson.dependencies['@xterm/addon-image'], undefined, 'the stalling generic image addon should not ship');
assertFile('src/renderer/kitty-graphics.js');
assert.ok(packageJson.dependencies.typescript, 'typescript should be available for .ts plugins');
assert.equal(packageJson.scripts.start, 'node ./bin/fpasoterm');
assert.equal(packageJson.scripts.build, 'tauri build');
assert.match(packageJson.scripts.check, /cargo check --manifest-path src-tauri\/Cargo\.toml/);
assert.equal(packageJson.scripts['uninstall:desktop'], 'node scripts/uninstall-desktop.js');
const oldRuntimePackage = `${'elect'}${'ron'}`;
const oldPtyPackage = `${'node'}-${'pty'}`;
assert.equal(Object.hasOwn(packageJson.dependencies, oldRuntimePackage), false);
assert.equal(Object.hasOwn(packageJson.dependencies, oldPtyPackage), false);
assert.equal(Object.hasOwn(packageJson, 'allowScripts'), false);
assert.ok(packageJson.files.includes('completions/'));

for (const file of [
  'bin/fpasoterm',
  'LICENSE',
  'CHANGELOG.md',
  'CONTRIBUTING.md',
  'INSTALL.md',
  'INSTALL.ja.md',
  'README.ja.md',
  'docs/completion.en.md',
  'docs/completion.ja.md',
  'docs/config.en.md',
  'docs/config.ja.md',
  'docs/diagnostics.en.md',
  'docs/diagnostics.ja.md',
  'docs/fpasoterm-plugin.d.ts',
  'docs/plugins.en.md',
  'docs/plugins.ja.md',
  'docs/known-issues.en.md',
  'docs/known-issues.ja.md',
  'docs/pr-review.en.md',
  'docs/pr-review.ja.md',
  'docs/spec.en.md',
  'docs/spec.ja.md',
  'docs/security.en.md',
  'docs/security.ja.md',
  'docs/sync.en.md',
  'docs/sync.ja.md',
  'docs/sshfs.en.md',
  'docs/sshfs.ja.md',
  'docs/capability-diagnostics.en.md',
  'docs/capability-diagnostics.ja.md',
  'examples/apply-default-appearance.sh',
  'examples/apply-default-appearance.ps1',
  'examples/apply-default-appearance.bat',
  'examples/apply-runtime-appearance.sh',
  'examples/apply-runtime-appearance.ps1',
  'examples/apply-runtime-appearance.bat',
  'examples/plugins/hello.ts',
  'examples/plugins/theme.ts',
  'examples/plugins/status-banner.ts',
  'examples/plugins/welcome-banner.ts',
  'examples/plugins/local-asset-canvas.ts',
  'examples/config/default-appearance.toml',
  'examples/config/minimal.toml',
  'examples/config/profiles.toml',
  'examples/config/runtime-appearance.toml',
  'examples/config/sync-folder.toml',
  'examples/config/tui-compatibility.toml',
  'examples/config/with-plugins.toml',
  'extra/logo/fpasoterm.png',
  'extra/macos/fpasoterm.icns',
  'extra/windows/fpasoterm.ico',
  'extra/windows/fpasoterm.cmd',
  'completions/fpasoterm.bash',
  'completions/_fpasoterm',
  'completions/fpasoterm.fish',
  'completions/fpasoterm.ps1',
  'scripts/install-linux-desktop.js',
  'scripts/uninstall-desktop.js',
  'scripts/uninstall-linux-desktop.js',
  'scripts/uninstall-windows-path.js',
  'scripts/security/scan-secrets.js',
  'src/config.js',
  'src/renderer/index.html',
  'src/renderer/plugin-command-runtime.js',
  'src/renderer/renderer.js',
  'src/renderer/styles.css',
  'src/renderer/vendor/xterm/xterm.css',
  'src/renderer/vendor/xterm/xterm.js',
  'src/renderer/vendor/addon-fit/addon-fit.js',
  'src/renderer/vendor/addon-image/addon-image.js',
  'src/renderer/vendor/addon-image/LICENSE',
  'src/renderer/vendor/addon-web-links/addon-web-links.js',
  'src/renderer/vendor/addon-web-links/LICENSE',
  'src-tauri/Cargo.toml',
  'src-tauri/build.rs',
  'src-tauri/default-config.toml',
  'src-tauri/capabilities/default.json',
  'src-tauri/tauri.conf.json',
  'src-tauri/src/main.rs',
  'src-tauri/src/workflow.rs',
  'extra/linux/io.github.oyoguhito.fpasoterm.desktop',
  '.github/workflows/release.yml',
  '.github/pull_request_template.md',
]) {
  assertFile(file);
}

assert.ok(!fs.existsSync(path.join(root, 'src', 'main.js')), 'old desktop process file should be removed');
assert.ok(!fs.existsSync(path.join(root, 'src', 'preload.js')), 'old bridge file should be removed');

for (const size of [16, 32, 48, 64, 128, 192, 256, 512]) {
  assertFile(`extra/linux/icons/hicolor/${size}x${size}/apps/fpasoterm.png`);
}

const bin = read('bin/fpasoterm');
assert.match(bin, /--help/);
assert.match(bin, /--version/);
assert.match(bin, /-v, --version/);
assert.match(bin, /--update-check/);
assert.match(bin, /--doctor/);
assert.match(bin, /function configureWorktreeNodeModules\(\)/);
assert.match(bin, /worktree', 'list', '--porcelain/);
assert.match(bin, /FPASOTERM_NODE_MODULES/);
assert.match(bin, /Run: cd \$\{root\} && npm ci/);
assert.match(bin, /Module\._initPaths\(\)/);
assert.match(bin, /runDoctor/);
assert.match(bin, /npmAuditSummary/);
assert.match(bin, /function nativeRuntimeDependencyStatus/);
assert.match(bin, /function nativeRuntimeDependencyLines/);
assert.match(bin, /reportMissingNativeRuntimeDependencies/);
assert.match(bin, /notify-send/);
assert.match(bin, /libwebkit2gtk-4\.1-0/);
assert.match(bin, /installPublicPlugin/);
assert.match(bin, /--plugin-tcp-target/);
assert.match(bin, /--plugins-list/);
assert.match(bin, /configurePluginTcpTargetSource/);
assert.match(bin, /integration\/rdp-local-bridge/);
assert.match(bin, /integration\/novnc-local-bridge/);
assert.match(bin, /installLocalPluginPort/);
assert.match(bin, /installLocalPluginFile/);
assert.match(bin, /function pluginInstallPortIds\(value\)/);
assert.match(bin, /--plugin-install cannot contain duplicate ports/);
assert.match(bin, /checkout or its ports\/ directory/);
assert.match(bin, /--plugin-ports-dir/);
assert.match(bin, /--plugin-install-file/);
assert.match(bin, /--plugin-update-all/);
assert.match(bin, /function updateAllPublicPlugins/);
assert.match(bin, /without starting Cargo/);
assert.match(bin, /--plugin-search/);
assert.match(bin, /-l, --list/);
assert.match(bin, /-q, --close <pid\|title\|all>/);
assert.match(bin, /printRunningInstances/);
assert.match(bin, /closeRunningInstance/);
assert.match(bin, /--dev/);
assert.match(bin, /--foreground/);
assert.match(bin, /FPASOTERM_LAUNCHER_DETACHED/);
assert.match(bin, /launcher phase=/);
assert.match(bin, /startupPreparationStatus/);
assert.match(bin, /building local runtime with cargo/);
assert.match(bin, /cargo-build-start/);
assert.match(bin, /cargo-build-complete/);
assert.match(bin, /--config/);
assert.match(bin, /--profile/);
assert.match(bin, /--profile-list/);
assert.match(bin, /showProfileList/);
assert.match(bin, /\[profiles\.large-font\.terminal\]/);
assert.match(bin, /Find config: fpasoterm --config-path/);
assert.match(bin, /--show-config/);
assert.match(bin, /--config-check/);
assert.match(bin, /--config-path/);
assert.match(bin, /--config-example/);
assert.match(bin, /--diagnostics/);
assert.match(bin, /--open-log-dir/);
assert.match(bin, /--copy-diagnostics/);
assert.match(bin, /diagnosticsMarkdown/);
assert.match(bin, /--plugin-list/);
assert.match(bin, /--plugin-path/);
assert.match(bin, /--update-config/);
assert.match(bin, /--prune-config/);
assert.match(bin, /--self-update/);
assert.match(bin, /--self-update-checkout/);
assert.match(bin, /releaseLatestUrl/);
assert.match(bin, /Latest standalone downloads/);
assert.match(bin, /--update-desktop/);
assert.match(bin, /--shell/);
assert.match(bin, /--cwd/);
assert.match(bin, /--command/);
assert.match(bin, /--title/);
assert.match(bin, /--titlebar-color/);
assert.match(bin, /--reset-window-state/);
assert.match(bin, /-R, --reset-config/);
assert.match(bin, /--enable-plugin/);
assert.match(bin, /--disable-plugin/);
assert.match(bin, /--plugin-enable/);
assert.match(bin, /--plugin-disable/);
assert.match(bin, /--plugin-run/);
assert.match(bin, /--plugin-args/);
assert.match(bin, /FPASOTERM_PLUGIN_RUN/);
assert.match(bin, /isPluginCommandSelector/);
assert.match(bin, /--size/);
assert.match(bin, /-t, --title/);
assert.match(bin, /-b, --titlebar-color/);
assert.match(bin, /FPASOTERM_WINDOW_TITLE/);
assert.match(bin, /FPASOTERM_TITLEBAR_COLOR/);
assert.match(bin, /applyWindowRuntimeOverrides/);
assert.match(bin, /applyTerminalRuntimeOverrides/);
assert.match(bin, /--console-diagnostics/);
assert.match(bin, /--opaque-terminal/);
assert.doesNotMatch(bin, /--debug-opaque-terminal/);
assert.doesNotMatch(bin, /--x11/);
assert.match(bin, /--disable-dmabuf/);
assert.match(bin, /WEBKIT_DISABLE_DMABUF_RENDERER/);
assert.match(bin, /FPASOTERM_RUNTIME_CONFIG_JSON/);
assert.match(bin, /FPASOTERM_LAUNCHER_LOG/);
assert.match(bin, /appendLauncherLog/);
assert.match(bin, /function npmInvocation/);
assert.match(bin, /npm-cli\.js/);
assert.match(bin, /runChecked/);
assert.match(bin, /isSourceCheckout/);
assert.match(bin, /isJjCheckout/);
assert.match(bin, /ensureCleanGitCheckout/);
assert.match(bin, /updateDesktopIntegration/);
assert.match(bin, /selfUpdate/);
assert.match(bin, /selfUpdateCheckout/);
assert.match(bin, /npmInvocation\(\['install', '-g', 'fpasoterm@latest'\]\)/);
assert.match(bin, /git', \['pull', '--ff-only'\]/);
assert.match(bin, /npmInvocation\(\['install'\]\)/);
assert.doesNotMatch(bin, /shell: process\.platform === 'win32'/);
assert.match(bin, /debugKeys/);
assert.match(bin, /consoleDiagnostics/);
assert.doesNotMatch(bin, /node_modules.*@tauri-apps.*tauri\.js/);
assert.match(bin, /detached: !options\.foreground/);
assert.match(bin, /child\.unref\(\)/);
assert.match(bin, /function waitForDesktopStartup/);
assert.match(bin, /native window exited during startup/);
assert.match(bin, /--foreground --console-diagnostics/);
assert.match(bin, /windowsHide: !options\.foreground/);
assert.match(bin, /isBuiltBinaryCurrent/);
assert.match(bin, /latestRuntimeSourceMtime/);
assert.match(bin, /runtimeSourceRevision/);
assert.match(bin, /sourceRevision/);
assert.match(bin, /latestPathMtime/);
assert.match(bin, /src\/renderer/);
assert.match(bin, /launcher cargo build=incremental/);
assert.doesNotMatch(bin, /cargo-clean-start/);
assert.match(bin, /function bundledRustLldDirectory/);
assert.match(bin, /function localCargoBuildEnvironment/);
assert.match(bin, /link-arg=-fuse-ld=lld/);
assert.match(bin, /FPASOTERM_DISABLE_BUNDLED_LLD/);
assert.match(bin, /buildTauriBinary/);
assert.match(bin, /defaultPluginPortSourceLimit = 1024 \* 1024/);
assert.match(bin, /maximumDeclaredPluginPortSourceLimit = 8 \* 1024 \* 1024/);
assert.match(bin, /port\.maxSourceBytes must be an integer/);
assert.match(bin, /buildStampPath/);
assert.match(bin, /readBuildStamp/);
assert.match(bin, /writeBuildStamp/);
assert.match(bin, /findStampedTauriBinary/);
assert.match(bin, /requiresLocalRuntimeBuild/);
assert.match(bin, /phase 1\/3 - preparing the local Rust runtime/);
assert.match(bin, /phase 2\/3 - cargo build started/);
assert.match(bin, /phase 3\/3 - opening the native window/);
assert.doesNotMatch(bin, /FPASOTERM_X11/);
assert.match(bin, /launcher build=skip current binary/);
assert.match(bin, /\.fpasoterm-normal-build\.json/);
assert.match(bin, /cargo', \['build', '--manifest-path'/);
assert.match(bin, /launcher mode=\$\{options\.dev \? 'debug-binary' : 'binary'\}/);
assert.match(bin, /const tauriBinary = preparedBinary \|\| await buildTauriBinary\(options\)/);
assert.match(bin, /'src-tauri\/src'/);
assert.doesNotMatch(bin, new RegExp(`--${'ozo'}${'ne'}-platform`));
assert.doesNotMatch(bin, new RegExp(`FPASOTERM_${'OZONE'}_PLATFORM`));
assert.doesNotMatch(bin, new RegExp(`--disable-${'g'}${'pu'}`));
assert.doesNotMatch(bin, /--position/);
assert.doesNotMatch(bin, /FPASOTERM_WINDOW_X/);

// Exercises file-name selection, comma-separated values, and repeated options.
const cliTestDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpasoterm-plugin-cli-'));
const cliConfigPath = path.join(cliTestDir, 'User', 'config.toml');
const cliPluginsDir = path.join(cliTestDir, 'User', 'plugins');
fs.mkdirSync(cliPluginsDir, { recursive: true });
fs.writeFileSync(path.join(cliPluginsDir, 'hello.ts'), [
  '// @fpasoterm-plugin version: 1.2.3',
  '// @fpasoterm-plugin description: Test plugin',
  '// @fpasoterm-plugin allowed-tcp-targets: tcp://192.0.2.25:3389',
  '',
].join('\n'));
fs.writeFileSync(path.join(cliPluginsDir, 'theme.js'), '// test plugin\n');

const runCli = (...args) => spawnSync(
  process.execPath,
  [path.join(root, 'bin', 'fpasoterm'), '--config', cliConfigPath, ...args],
  { encoding: 'utf8' },
);

// Covers the data transformations used by --update-config and --prune-config
// without relying on a nested launcher process.
const migratedConfig = mergeConfig(writableConfigDefaults(), {
  keybindings: { prefix: 'Ctrl+Alt' },
});
assert.equal(migratedConfig.keybindings.prefix, 'Ctrl+Alt');
assert.equal(migratedConfig.keybindings.newWindow, 'n');
assert.equal(migratedConfig.terminal.images.sixelSupport, true);
assert.equal(migratedConfig.ime.delivery, 'platform');
const prunedConfig = pruneUnsupportedConfig(writableConfigDefaults(), {
  ...migratedConfig,
  retired: { enabled: true },
});
assert.deepEqual(prunedConfig.removed, ['retired']);

const versionResult = runCli('--version');
assert.equal(versionResult.status, 0, versionResult.stderr);
assert.match(versionResult.stdout.trim(), new RegExp(`^fpasoterm ${packageJson.version.replaceAll('.', '\\.')} \\(commit (?:[0-9a-f]{12}|unknown)\\)$`));

const shortVersionResult = runCli('-v');
assert.equal(shortVersionResult.status, 0, shortVersionResult.stderr);
assert.equal(shortVersionResult.stdout.trim(), versionResult.stdout.trim());
const launcherSource = fs.readFileSync(path.join(root, 'bin', 'fpasoterm'), 'utf8');
assert.match(launcherSource, /function runtimeVersionText\(\)[\s\S]*?findRuntimeVersionBinary\(\)[\s\S]*?spawnSync\(tauriBinary, \['--version'\]/);
const nativeRuntimeDiagnosticSource = launcherSource.match(
  /const linuxRuntimeLibraryPackages[\s\S]*?(?=\/\/ Returns one stable build identifier)/,
);
assert.ok(nativeRuntimeDiagnosticSource, 'launcher should retain the Linux native-runtime diagnostic helpers');
const nativeRuntimeDiagnostics = vm.runInNewContext(
  `(() => {${nativeRuntimeDiagnosticSource[0]}; return { nativeRuntimeDependencyStatus, nativeRuntimeDependencyLines }; })()`,
  {
    process: { platform: 'linux' },
    fs: { existsSync: () => true },
    spawnSync: () => ({
      status: 1,
      stdout: 'libwebkit2gtk-4.1.so.0 => not found\\nlibgtk-3.so.0 => /lib/libgtk-3.so.0\\n',
      stderr: '',
    }),
    spawn: () => ({ on: () => {}, unref: () => {} }),
    appendLauncherLog: () => {},
    console: { error: () => {} },
  },
);
const missingNativeRuntime = nativeRuntimeDiagnostics.nativeRuntimeDependencyStatus('/tmp/fpasoterm');
assert.equal(missingNativeRuntime.status, 'missing');
assert.deepEqual([...missingNativeRuntime.missing], ['libwebkit2gtk-4.1.so.0']);
assert.match(
  nativeRuntimeDiagnostics.nativeRuntimeDependencyLines(missingNativeRuntime).join('\n'),
  /sudo apt install libwebkit2gtk-4\.1-0/,
);

const bashCompletionResult = runCli('--completion', 'bash');
assert.equal(bashCompletionResult.status, 0, bashCompletionResult.stderr);
assert.match(bashCompletionResult.stdout, /complete -F _fpasoterm fpasoterm/);
assert.match(bashCompletionResult.stdout, /bin\/fpasoterm/);
const powershellCompletionResult = runCli('--completion', 'powershell');
assert.equal(powershellCompletionResult.status, 0, powershellCompletionResult.stderr);
assert.match(powershellCompletionResult.stdout, /Register-ArgumentCompleter/);
assert.match(fs.readFileSync(path.join(root, 'bin', 'fpasoterm'), 'utf8'), /ToBase64String\(\[System\.Text\.Encoding\]::Unicode/);
assert.match(fs.readFileSync(path.join(root, 'src-tauri', 'src', 'main.rs'), 'utf8'), /decode_powershell_profile_path/);
assert.match(fs.readFileSync(path.join(root, 'docs', 'completion.en.md'), 'utf8'), /Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned/);
assert.match(fs.readFileSync(path.join(root, 'docs', 'completion.ja.md'), 'utf8'), /profile自体を削除/);
const invalidCompletionResult = runCli('--completion', 'invalid-shell');
assert.equal(invalidCompletionResult.status, 1);
assert.match(invalidCompletionResult.stderr, /unsupported completion shell: invalid-shell/);
const missingCompletionShellResult = runCli('--completion-uninstall');
assert.equal(missingCompletionShellResult.status, 2);
assert.match(missingCompletionShellResult.stderr, /requires a shell: bash, zsh, fish, or powershell/);
const completionDataHome = fs.mkdtempSync(path.join(os.tmpdir(), 'fpasoterm-completion-'));
const completionEnvironment = { ...process.env, XDG_DATA_HOME: completionDataHome };
const completionInstallResult = spawnSync(
  process.execPath,
  [path.join(root, 'bin', 'fpasoterm'), '--completion-install', 'bash'],
  { encoding: 'utf8', env: completionEnvironment },
);
assert.equal(completionInstallResult.status, 0, completionInstallResult.stderr);
const installedBashCompletion = path.join(completionDataHome, 'bash-completion', 'completions', 'fpasoterm');
assert.ok(fs.existsSync(installedBashCompletion), 'bash completion should be installed under XDG_DATA_HOME');
assert.match(fs.readFileSync(installedBashCompletion, 'utf8'), /complete -F _fpasoterm fpasoterm/);
const completionUninstallResult = spawnSync(
  process.execPath,
  [path.join(root, 'bin', 'fpasoterm'), '--completion-uninstall', 'bash'],
  { encoding: 'utf8', env: completionEnvironment },
);
assert.equal(completionUninstallResult.status, 0, completionUninstallResult.stderr);
assert.equal(fs.existsSync(installedBashCompletion), false);
const aliasInstallResult = spawnSync(
  process.execPath,
  [path.join(root, 'bin', 'fpasoterm'), '--install-completion', 'bash'],
  { encoding: 'utf8', env: completionEnvironment },
);
assert.equal(aliasInstallResult.status, 0, aliasInstallResult.stderr);
assert.ok(fs.existsSync(installedBashCompletion));
const aliasUninstallResult = spawnSync(
  process.execPath,
  [path.join(root, 'bin', 'fpasoterm'), '--uninstall-completion', 'bash'],
  { encoding: 'utf8', env: completionEnvironment },
);
assert.equal(aliasUninstallResult.status, 0, aliasUninstallResult.stderr);
assert.equal(fs.existsSync(installedBashCompletion), false);
assert.match(runCli('--install-completion').stderr, /requires a shell/);
assert.match(runCli('--uninstall-completion').stderr, /requires a shell/);

const configPathResult = runCli('--config-path');
assert.equal(configPathResult.status, 0, configPathResult.stderr);
assert.equal(configPathResult.stdout.trim(), cliConfigPath);
const configExampleResult = runCli('--config-example');
assert.equal(configExampleResult.status, 0, configExampleResult.stderr);
assert.match(configExampleResult.stdout, /\[window\]/);
const configCheckResult = runCli('--config-check');
assert.equal(configCheckResult.status, 0, configCheckResult.stderr);
assert.match(configCheckResult.stdout, new RegExp(`config: ${cliConfigPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
assert.match(configCheckResult.stdout, /status: ok/);
const diagnosticsResult = runCli('--diagnostics');
assert.equal(diagnosticsResult.status, 0, diagnosticsResult.stderr);
assert.match(diagnosticsResult.stdout, /## fpasoterm diagnostics/);
assert.match(diagnosticsResult.stdout, /- config path:/);
assert.match(diagnosticsResult.stdout, /- logging:/);
assert.match(diagnosticsResult.stdout, /- native runtime:/);
fs.writeFileSync(cliConfigPath, [
  '[terminal]',
  'fontSize = 14',
  '',
  '[profiles.large-font.terminal]',
  'fontSize = 18',
  '',
  '[sync]',
  `commandSecret = "${'x'.repeat(32)}"`,
  '',
].join('\n'));
const profileListResult = runCli('--profile-list');
assert.equal(profileListResult.status, 0, profileListResult.stderr);
assert.match(profileListResult.stdout, /Available profiles:\n  large-font/);
const selectedProfileResult = runCli('--profile', 'large-font', '--show-config');
assert.equal(selectedProfileResult.status, 0, selectedProfileResult.stderr);
assert.match(selectedProfileResult.stdout, /Active profile: large-font/);
assert.match(selectedProfileResult.stdout, /fontSize = 18/);
assert.match(selectedProfileResult.stdout, /commandSecret = "\[redacted\]"/);
assert.doesNotMatch(selectedProfileResult.stdout, /x{32}/);
const missingProfileResult = runCli('--profile', 'missing', '--show-config');
assert.equal(missingProfileResult.status, 1);
assert.match(missingProfileResult.stderr, /profile 'missing' does not exist/);
const missingProfileLaunch = runCli('--profile', 'missing');
assert.equal(missingProfileLaunch.status, 1);
assert.match(missingProfileLaunch.stderr, /profile 'missing' does not exist/);
assert.doesNotMatch(missingProfileLaunch.stdout, /starting in background/);

const listCacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpasoterm-list-cli-'));
const listMarkerDir = path.join(listCacheDir, 'fpasoterm', 'instances');
fs.mkdirSync(listMarkerDir, { recursive: true });
fs.writeFileSync(path.join(listMarkerDir, `${process.pid}.pid`), JSON.stringify({
  pid: process.pid,
  baseTitle: 'fpasoterm',
  title: 'review-shell',
  createdAt: 1234,
}));
fs.writeFileSync(path.join(listMarkerDir, '999999999.pid'), JSON.stringify({
  pid: 999999999,
  title: 'stale',
  createdAt: 1,
}));
const listResult = spawnSync(process.execPath, [path.join(root, 'bin', 'fpasoterm'), '--list'], {
  encoding: 'utf8',
  env: { ...process.env, XDG_CACHE_HOME: listCacheDir },
});
assert.equal(listResult.status, 0, listResult.stderr);
assert.match(listResult.stdout, new RegExp(`session=${process.pid} pid=${process.pid} title="review-shell" started=`));
assert.doesNotMatch(listResult.stdout, /title="stale"/);
assert.equal(fs.existsSync(path.join(listMarkerDir, '999999999.pid')), false);
const closeResult = spawnSync(process.execPath, [path.join(root, 'bin', 'fpasoterm'), '--close', 'review-shell'], {
  encoding: 'utf8',
  env: { ...process.env, XDG_CACHE_HOME: listCacheDir },
});
assert.equal(closeResult.status, 0, closeResult.stderr);
assert.match(closeResult.stdout, new RegExp(`requested close session=${process.pid}`));
assert.deepEqual(
  JSON.parse(fs.readFileSync(path.join(listCacheDir, 'fpasoterm', 'close.json'), 'utf8')).pids,
  [process.pid],
);
const closeAllResult = spawnSync(process.execPath, [path.join(root, 'bin', 'fpasoterm'), '-q', 'all'], {
  encoding: 'utf8',
  env: { ...process.env, XDG_CACHE_HOME: listCacheDir },
});
assert.equal(closeAllResult.status, 0, closeAllResult.stderr);
assert.match(closeAllResult.stdout, new RegExp(`requested close session=${process.pid}`));
assert.deepEqual(
  JSON.parse(fs.readFileSync(path.join(listCacheDir, 'fpasoterm', 'close.json'), 'utf8')).pids,
  [process.pid],
);
const missingCloseResult = spawnSync(process.execPath, [path.join(root, 'bin', 'fpasoterm'), '-q', 'missing'], {
  encoding: 'utf8',
  env: { ...process.env, XDG_CACHE_HOME: listCacheDir },
});
assert.equal(missingCloseResult.status, 1);
assert.match(missingCloseResult.stderr, /no running window matches: missing/);
assert.doesNotMatch(missingCloseResult.stderr, /Usage: fpasoterm \[options\]/);

const unknownOptionResult = runCli('--foo');
assert.equal(unknownOptionResult.status, 2);
assert.match(unknownOptionResult.stderr, /fpasoterm: unknown option: --foo/);
assert.doesNotMatch(unknownOptionResult.stderr, /Usage: fpasoterm \[options\]/);

for (const unknownOption of ['--hoge', '-?']) {
  const result = runCli(unknownOption);
  assert.equal(result.status, 2);
  assert.ok(result.stderr.includes(`unknown option: ${unknownOption}`));
  assert.doesNotMatch(result.stderr, /Usage: fpasoterm \[options\]/);
}

const missingPluginTargetResult = runCli('--plugin-tcp-target');
assert.equal(missingPluginTargetResult.status, 2);
assert.match(missingPluginTargetResult.stderr, /--plugin-tcp-target requires host:port/);
assert.match(missingPluginTargetResult.stderr, /Usage: fpasoterm --plugin-install integration\/rdp-local-bridge\|integration\/novnc-local-bridge/);

const missingPluginInstallResult = runCli('--plugin-install');
assert.equal(missingPluginInstallResult.status, 2);
assert.match(missingPluginInstallResult.stderr, /--plugin-install requires a port ID/);
assert.match(missingPluginInstallResult.stderr, /Usage: fpasoterm --plugin-install <category\/name>/);

const resetConfigDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpasoterm-reset-config-'));
const resetConfigPath = path.join(resetConfigDir, 'User', 'config.toml');
const resetStatePath = path.join(path.dirname(resetConfigPath), 'window-state.json');
fs.mkdirSync(path.dirname(resetConfigPath), { recursive: true });
fs.writeFileSync(resetConfigPath, '[window]\ntitle = "custom"\n');
fs.mkdirSync(path.dirname(resetStatePath), { recursive: true });
fs.writeFileSync(resetStatePath, '{"window":{"width":777,"height":333}}\n');
const resetConfigResult = spawnSync(
  process.execPath,
  [path.join(root, 'bin', 'fpasoterm'), '--config', resetConfigPath, '--reset-config'],
  { encoding: 'utf8', env: { ...process.env, XDG_CONFIG_HOME: resetConfigDir } },
);
assert.equal(resetConfigResult.status, 0, resetConfigResult.stderr);
assert.match(resetConfigResult.stdout, /reset config/);
assert.match(resetConfigResult.stdout, /renamed previous config/);
assert.match(resetConfigResult.stdout, /deleted saved window state/);
const resetConfigValue = toml.parse(fs.readFileSync(resetConfigPath, 'utf8'));
assert.equal(resetConfigValue.window.title, 'fpasoterm');
assert.equal(resetConfigValue.window.width, 1000);
assert.equal(resetConfigValue.window.height, 680);
assert.equal(resetConfigValue.terminal.fontSize, platformDefaultConfig().terminal.fontSize);
assert.equal(resetConfigValue.sync.enabled, false);
const resetBackups = fs.readdirSync(path.dirname(resetConfigPath))
  .filter((name) => name.startsWith('config.toml.backup-'));
assert.equal(resetBackups.length, 1);
assert.match(fs.readFileSync(path.join(path.dirname(resetConfigPath), resetBackups[0]), 'utf8'), /custom/);
assert.equal(fs.existsSync(resetStatePath), false);
fs.rmSync(resetConfigDir, { recursive: true, force: true });

const pluginPathResult = runCli('--plugin-path');
assert.equal(pluginPathResult.status, 0, pluginPathResult.stderr);
assert.equal(pluginPathResult.stdout.trim(), cliPluginsDir);

const emptyPluginListResult = runCli('--plugin-list');
assert.equal(emptyPluginListResult.status, 0, emptyPluginListResult.stderr);
assert.match(emptyPluginListResult.stdout, /Local plugins \(User\/plugins\):/);
assert.match(emptyPluginListResult.stdout, /plugins\/hello\.ts/);
assert.match(emptyPluginListResult.stdout, /Enabled plugins:\n  \(none enabled\)/);

const enableResult = runCli('--plugin-enable', 'hello, theme');
assert.equal(enableResult.status, 0, enableResult.stderr);
assert.deepEqual(toml.parse(fs.readFileSync(cliConfigPath, 'utf8')).plugins.enabled, [
  'plugins/hello.ts',
  'plugins/theme.js',
]);

const pluginListResult = runCli('--plugin-list');
assert.equal(pluginListResult.status, 0, pluginListResult.stderr);
assert.match(pluginListResult.stdout, /Enabled plugins:\n  plugins\/hello\.ts\n  plugins\/theme\.js/);
assert.match(pluginListResult.stdout, /plugins\/hello\.ts \[version 1\.2\.3; TCP target tcp:\/\/192\.0\.2\.25:3389\]/);

const pluginsListAliasResult = runCli('--plugins-list');
assert.equal(pluginsListAliasResult.status, 0, pluginsListAliasResult.stderr);
assert.match(pluginsListAliasResult.stdout, /TCP target tcp:\/\/192\.0\.2\.25:3389/);

const pluginInfoResult = runCli('--plugin-info', 'hello');
assert.equal(pluginInfoResult.status, 0, pluginInfoResult.stderr);
assert.match(pluginInfoResult.stdout, /Version: 1\.2\.3/);
assert.match(pluginInfoResult.stdout, /Description: Test plugin/);
assert.match(pluginInfoResult.stdout, /TCP target: tcp:\/\/192\.0\.2\.25:3389/);
assert.match(pluginInfoResult.stdout, /Installation: already installed in User\/plugins/);

fs.mkdirSync(path.join(cliPluginsDir, 'integration'), { recursive: true });
fs.writeFileSync(path.join(cliPluginsDir, 'integration', 'rdp-local-bridge.js'), [
  '// @fpasoterm-plugin version: 0.2.0',
  '// @fpasoterm-plugin description: RDP local bridge',
  '// @fpasoterm-plugin allowed-tcp-targets: tcp://192.0.2.25:3389',
  '',
].join('\n'));
fs.writeFileSync(path.join(cliPluginsDir, 'integration', 'novnc-local-bridge.js'), [
  '// @fpasoterm-plugin version: 0.2.0',
  '// @fpasoterm-plugin description: noVNC local bridge',
  '// @fpasoterm-plugin allowed-tcp-targets: tcp://192.0.2.10:5900',
  '',
].join('\n'));
const rdpPluginInfoResult = runCli('--plugin-info', 'integration/rdp-local-bridge');
assert.equal(rdpPluginInfoResult.status, 0, rdpPluginInfoResult.stderr);
assert.match(rdpPluginInfoResult.stdout, /--plugin-install integration\/rdp-local-bridge --plugin-tcp-target tcp:\/\/\<host\>:3389 --enable --force/);
assert.match(rdpPluginInfoResult.stdout, /trusted RDP host explicitly/);
const novncPluginInfoResult = runCli('--plugin-info', 'integration/novnc-local-bridge');
assert.equal(novncPluginInfoResult.status, 0, novncPluginInfoResult.stderr);
assert.match(novncPluginInfoResult.stdout, /--plugin-install integration\/novnc-local-bridge --plugin-tcp-target tcp:\/\/\<host\>:5900 --enable --force/);
assert.match(novncPluginInfoResult.stdout, /--plugin-tcp-target tls:\/\/\<host\>:5900 --enable --force/);
fs.rmSync(path.join(cliPluginsDir, 'integration'), { recursive: true, force: true });

const localReviewRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'fpasoterm-plugin-review-'));
const localReviewPort = path.join(localReviewRoot, 'ports', 'integration', 'review-target');
fs.mkdirSync(localReviewPort, { recursive: true });
fs.writeFileSync(path.join(localReviewPort, 'port.toml'), [
  '[port]',
  'id = "integration/review-target"',
  'name = "review-target"',
  'version = "1.2.3"',
  'author = "test"',
  'description = "Local review fixture"',
  'license = "MIT"',
  'minFpasotermVersion = "1.0.0"',
  'source = "plugin.js"',
  'installPath = "integration/review-target.js"',
  '',
].join('\n'));
fs.writeFileSync(path.join(localReviewPort, 'plugin.js'), [
  '// @fpasoterm-plugin version: 1.2.3',
  '// @fpasoterm-plugin description: Local review fixture',
  '// @fpasoterm-plugin allowed-tcp-targets: tcp://192.0.2.50:5900',
  'window.fpasotermPluginApi.onReady(() => {});',
  '',
].join('\n'));
const localPortsListResult = runCli('--plugin-list', '--plugin-ports-dir', localReviewRoot);
assert.equal(localPortsListResult.status, 0, localPortsListResult.stderr);
assert.match(localPortsListResult.stdout, /Local plugin ports/);
assert.match(localPortsListResult.stdout, /integration\/review-target \[version 1\.2\.3; compatible; source plugin\.js; TCP target tcp:\/\/192\.0\.2\.50:5900\]/);
const localPortsInfoResult = runCli('--plugin-info', 'integration/review-target', '--plugin-ports-dir', localReviewRoot);
assert.equal(localPortsInfoResult.status, 0, localPortsInfoResult.stderr);
assert.match(localPortsInfoResult.stdout, /Port: integration\/review-target/);
assert.match(localPortsInfoResult.stdout, /Install path: plugins\/integration\/review-target\.js/);
assert.match(localPortsInfoResult.stdout, /TCP target: tcp:\/\/192\.0\.2\.50:5900/);
assert.match(localPortsInfoResult.stdout, /Installation:[\s\S]*--plugin-install integration\/review-target --plugin-ports-dir .* --enable/);
const missingLocalPortsOperationResult = runCli('--plugin-ports-dir', localReviewRoot);
assert.equal(missingLocalPortsOperationResult.status, 2);
assert.match(missingLocalPortsOperationResult.stderr, /--plugin-ports-dir requires --plugin-install <category\/name>, --plugin-list, or --plugin-info <category\/name>/);
fs.rmSync(localReviewRoot, { recursive: true, force: true });

const uninstallResult = runCli('--plugin-uninstall', 'theme');
assert.equal(uninstallResult.status, 0, uninstallResult.stderr);
assert.match(uninstallResult.stdout, /uninstalled local plugin plugins\/theme\.js/);
assert.equal(fs.existsSync(path.join(cliPluginsDir, 'theme.js')), false);
assert.equal(fs.existsSync(path.join(path.dirname(cliConfigPath), 'cache', 'plugins', 'theme.js')), false);
assert.deepEqual(toml.parse(fs.readFileSync(cliConfigPath, 'utf8')).plugins.enabled, [
  'plugins/hello.ts',
]);

const incompatibleUninstallResult = runCli('--plugin-uninstall', 'hello.ts', '--plugin-enable', 'hello.ts');
assert.equal(incompatibleUninstallResult.status, 2);
assert.match(incompatibleUninstallResult.stderr, /cannot be combined with other plugin mutation options/);

const disableResult = runCli('--plugin-disable', 'hello');
assert.equal(disableResult.status, 0, disableResult.stderr);
assert.deepEqual(toml.parse(fs.readFileSync(cliConfigPath, 'utf8')).plugins.enabled, []);

fs.mkdirSync(path.join(cliPluginsDir, 'nested'), { recursive: true });
fs.writeFileSync(path.join(cliPluginsDir, 'nested', 'hello.ts'), '// duplicate test plugin\n');
const discoveredPlugins = discoverPluginFiles(cliConfigPath);
assert.deepEqual(discoveredPlugins, [
  'plugins/hello.ts',
  'plugins/nested/hello.ts',
]);
assert.throws(
  () => resolvePluginSelector('hello.ts', discoveredPlugins, 'enable'),
  /plugin name 'hello\.ts' is ambiguous.*plugins\/nested\/hello\.ts/,
);
assert.equal(resolvePluginSelector('nested/hello.ts', discoveredPlugins, 'enable'), 'plugins/nested/hello.ts');
assert.equal(resolvePluginSelector('nested/hello', discoveredPlugins, 'enable'), 'plugins/nested/hello.ts');
fs.rmSync(cliTestDir, { recursive: true, force: true });

const originalConfigHome = process.env.XDG_CONFIG_HOME;
const originalConfigPath = process.env.FPASOTERM_CONFIG_PATH;
const stateTestDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpasoterm-window-state-'));
process.env.XDG_CONFIG_HOME = stateTestDir;
delete process.env.FPASOTERM_CONFIG_PATH;
fs.mkdirSync(path.join(stateTestDir, 'fpasoterm', 'User'), { recursive: true });
const statePath = path.join(stateTestDir, 'fpasoterm', 'User', 'window-state.json');
fs.writeFileSync(path.join(stateTestDir, 'fpasoterm', 'User', 'config.toml'), [
  '[window]',
  'width = 777',
  '',
  '[keybindings]',
  'prefix = "Ctrl+Alt"',
  '',
  '[plugins]',
  'enabled = ["plugins/versioned.js"]',
].join('\n'));
fs.mkdirSync(path.join(stateTestDir, 'fpasoterm', 'User', 'plugins'), { recursive: true });
fs.writeFileSync(path.join(stateTestDir, 'fpasoterm', 'User', 'plugins', 'versioned.js'), '// @fpasoterm-plugin version: 1.2.3\n');
fs.writeFileSync(path.join(stateTestDir, 'fpasoterm', 'User', 'config.toml.example'), 'old example\n');
writeWindowState({ window: { width: 1200, height: 900 } });
const stateConfig = loadConfig();
assert.equal(stateConfig.pluginUrls[0].version, '1.2.3');
assert.equal(stateConfig.pluginUrls[0].fingerprint, require('node:crypto').createHash('sha256').update('// @fpasoterm-plugin version: 1.2.3\n').digest('hex'));
const generatedExample = fs.readFileSync(path.join(stateTestDir, 'fpasoterm', 'User', 'config.toml.example'), 'utf8');
assert.match(generatedExample, /# fpasoterm user configuration/);
assert.match(generatedExample, /rememberBounds = true/);
assert.match(generatedExample, /shell = ""/);
assert.equal(windowStatePath(), path.join(stateTestDir, 'fpasoterm', 'User', 'window-state.json'));
assert.equal(stateConfig.config.window.width, 1200);
assert.equal(stateConfig.config.window.height, 900);
assert.equal(stateConfig.config.terminal.shell, '');
assert.equal(stateConfig.config.keybindings.prefix, 'Ctrl+Alt');
assert.equal(stateConfig.config.keybindings.newWindow, 'n');
assert.ok(fs.existsSync(path.join(stateTestDir, 'fpasoterm', 'User', 'plugins')));
fs.writeFileSync(path.join(stateTestDir, 'fpasoterm', 'User', 'config.toml'), [
  '[terminal]',
  'fontSize = 0',
  '',
  '[plugins]',
  'enabled = ["plugins/missing.ts"]',
  '',
].join('\n'));
const configDiagnostics = validateUserConfig(path.join(stateTestDir, 'fpasoterm', 'User', 'config.toml'));
assert.equal(configDiagnostics.error, '');
assert.ok(configDiagnostics.warnings.includes('terminal.fontSize should be a positive number'));
assert.ok(configDiagnostics.warnings.includes('plugins.enabled includes plugins/missing.ts but file does not exist'));
const profileDiagnostics = validateUserConfig(path.join(stateTestDir, 'fpasoterm', 'User', 'config.toml'), 'missing');
assert.ok(profileDiagnostics.warnings.includes("selected profile 'missing' does not exist"));
deleteWindowState();
assert.ok(!fs.existsSync(statePath));
if (originalConfigHome === undefined) {
  delete process.env.XDG_CONFIG_HOME;
} else {
  process.env.XDG_CONFIG_HOME = originalConfigHome;
}
if (originalConfigPath === undefined) {
  delete process.env.FPASOTERM_CONFIG_PATH;
} else {
  process.env.FPASOTERM_CONFIG_PATH = originalConfigPath;
}
fs.rmSync(stateTestDir, { recursive: true, force: true });

const runScript = read('scripts/run');
assert.doesNotMatch(runScript, /--foreground/);

const buildArtifacts = read('scripts/build-artifacts.js');
assert.match(buildArtifacts, /--bundles', 'deb,rpm'/);
assert.match(buildArtifacts, /entry\.name\.includes\(version\)/);
assert.match(buildArtifacts, /function runMacBundleBuildWithRetry\(buildArgs\)/);
assert.match(buildArtifacts, /if \(process\.platform !== 'darwin'\) throw firstError/);
assert.match(buildArtifacts, /macOS bundle build failed; retrying once/);
assert.match(buildArtifacts, /Atomics\.wait\(new Int32Array\(new SharedArrayBuffer\(4\)\), 0, 0, 5000\)/);
assert.match(buildArtifacts, /--source-only/);
assert.match(buildArtifacts, /--bundles-only/);
assert.match(buildArtifacts, /missingPackageEntries/);
assert.match(buildArtifacts, /Source artifacts skipped/);
assert.match(buildArtifacts, /npm run build:bundles/);
assert.match(buildArtifacts, /FPASOTERM_ARTIFACT_LABEL/);
assert.match(buildArtifacts, /labelArtifactName/);
assert.match(buildArtifacts, /copyWindowsDevelopmentWrapper/);
assert.doesNotMatch(buildArtifacts, /windows-cli/);
assert.match(buildArtifacts, /runMacBundleBuildWithRetry\(buildArgs\)/);
assert.match(buildArtifacts, /function npmInvocation/);
assert.match(buildArtifacts, /npm-cli\.js/);
assert.match(buildArtifacts, /spawnSync/);
assert.doesNotMatch(buildArtifacts, /shell: process\.platform === 'win32'/);
assert.match(buildArtifacts, /\.dmg/);
assert.match(buildArtifacts, /\.msi/);
assert.match(buildArtifacts, /\.exe/);
assert.match(buildArtifacts, /\.app\.tar\.gz/);

const windowsCommandWrapper = read('extra/windows/fpasoterm.cmd');
assert.match(windowsCommandWrapper, /--update-check/);
assert.match(windowsCommandWrapper, /--doctor/);
assert.match(windowsCommandWrapper, /FPASOTERM_ARGS/);
assert.match(windowsCommandWrapper, /--plugin-search/);
assert.match(windowsCommandWrapper, /workflow/);
assert.match(windowsCommandWrapper, /--install-completion/);
const nativeWorkflow = read('src-tauri/src/workflow.rs');
assert.match(nativeWorkflow, /pub fn run_if_requested/);
assert.match(nativeWorkflow, /fpasoterm workflow/);
assert.match(nativeWorkflow, /current_exe\(\)/);
assert.match(nativeWorkflow, /prompt_saved_workflow_branch/);
assert.match(nativeWorkflow, /1\) プロジェクトを設定/);
assert.match(nativeWorkflow, /番号を選択/);
assert.match(nativeWorkflow, /windows_workflow_powershell/);
assert.match(nativeWorkflow, /PowerShell single-quoted literal/);
assert.match(nativeWorkflow, /format!\("\$env:CODEX_API_KEY=\$null; & \{command_line\}"\)/);
assert.match(nativeWorkflow, /command\.env_remove\("CODEX_API_KEY"\)/);
assert.match(read('src-tauri/src/main.rs'), /attach_parent_console_for_cli/);
assert.match(read('src-tauri/src/main.rs'), /CONIN\$/);
assert.match(read('src-tauri/src/main.rs'), /SetStdHandle\(STD_INPUT_HANDLE/);
assert.match(read('src-tauri/src/main.rs'), /WriteConsoleW/);
assert.match(read('src-tauri/src/main.rs'), /--install-completion/);
assert.doesNotMatch(buildArtifacts, /fpasoterm-\$\{version\}-windows-cli\.cmd/);
assert.match(windowsCommandWrapper, /--plugin-install/);
assert.match(windowsCommandWrapper, /--plugin-install-file/);
assert.match(windowsCommandWrapper, /call "%FPASOTERM_EXE%" %FPASOTERM_ARGS%/);
assert.doesNotMatch(windowsCommandWrapper, /start "" \/wait/);
assert.match(windowsCommandWrapper, /--plugin-path/);
assert.match(windowsCommandWrapper, /--version/);
assert.match(windowsCommandWrapper, /--broadcast --broadcast-target --broadcast-sync/);
assert.match(windowsCommandWrapper, /start "" "%FPASOTERM_EXE%" %FPASOTERM_ARGS%/);

const bashCompletion = read('completions/fpasoterm.bash');
const zshCompletion = read('completions/_fpasoterm');
const fishCompletion = read('completions/fpasoterm.fish');
const powershellCompletion = read('completions/fpasoterm.ps1');
for (const completion of [bashCompletion, zshCompletion, fishCompletion, powershellCompletion]) {
  assert.match(completion, /--plugin-install/);
  assert.match(completion, /plugin-tcp-target/);
  assert.match(completion, /--plugin-search/);
}
assert.match(bashCompletion, /--plugin-update-all/);
assert.match(zshCompletion, /--plugin-update-all/);
assert.match(fishCompletion, /plugin-update-all/);
assert.match(powershellCompletion, /--plugin-update-all/);
assert.match(bashCompletion, /_fpasoterm_public_plugin_ports/);
assert.match(bashCompletion, /_fpasoterm_local_plugin_ports/);
assert.match(bashCompletion, /complete -F _fpasoterm fpasoterm bin\/fpasoterm/);
assert.match(zshCompletion, /_fpasoterm_public_plugin_ports/);
assert.match(zshCompletion, /_fpasoterm_local_plugin_ports/);
assert.match(zshCompletion, /compdef _fpasoterm fpasoterm bin\/fpasoterm/);
assert.match(fishCompletion, /__fpasoterm_public_plugin_ports/);
assert.match(fishCompletion, /__fpasoterm_local_plugin_ports/);
assert.match(powershellCompletion, /\$previous -eq '--plugin-install'/);
assert.match(powershellCompletion, /--plugin-ports-dir/);
assert.match(powershellCompletion, /\$quoteCharacters = \[char\[\]\]@\(39, 34\)/);
assert.match(powershellCompletion, /\.Trim\(\$quoteCharacters\)/);
if (process.platform === 'win32') {
  const powershellCompletionPath = path.join(root, 'completions', 'fpasoterm.ps1');
  const powershellParseResult = spawnSync(
    'powershell.exe',
    [
      '-NoProfile',
      '-NonInteractive',
      '-Command',
      '[ScriptBlock]::Create([System.IO.File]::ReadAllText($env:FPASOTERM_TEST_COMPLETION_PATH)) | Out-Null',
    ],
    {
      encoding: 'utf8',
      env: { ...process.env, FPASOTERM_TEST_COMPLETION_PATH: powershellCompletionPath },
      windowsHide: true,
    },
  );
  assert.equal(
    powershellParseResult.status,
    0,
    `PowerShell completion must parse: ${powershellParseResult.stderr || powershellParseResult.stdout}`,
  );
}
assert.match(read('src/renderer/index.html'), /id="plugin-catalog"/);
assert.match(read('src/renderer/index.html'), /id="plugin-catalog-search"/);
assert.match(read('src/renderer/index.html'), /id="plugin-catalog-updates-only"/);
assert.match(read('src/renderer/index.html'), /id="diagnostics-log"/);
assert.doesNotMatch(read('src/renderer/index.html'), /id="plugin-menu-section"[^>]*hidden/);
assert.match(read('src/renderer/renderer.js'), /Plugin Catalog/);
assert.match(read('src/renderer/renderer.js'), /minFpasotermVersion/);
assert.match(read('src/renderer/renderer.js'), /function renderPluginCatalog/);
assert.match(read('src/renderer/renderer.js'), /function pluginCatalogEntryStatus/);
assert.match(read('src/renderer/renderer.js'), /function setPluginCatalogUpdatesOnly/);
assert.match(read('src/renderer/renderer.js'), /pluginCatalogUpdatesOnly/);
assert.match(read('src/renderer/renderer.js'), /entry\.updateAvailable/);
assert.match(read('src/renderer/renderer.js'), /installedVersion/);
assert.match(read('src/renderer/renderer.js'), /updates available/);
assert.match(read('src/renderer/renderer.js'), /--plugin-install \$\{entry\.id\} --enable --force/);
assert.match(read('src/renderer/renderer.js'), /--plugin-update-all/);
assert.match(read('src-tauri/src/main.rs'), /fn update_all_public_plugin_ports/);
assert.match(read('src/renderer/renderer.js'), /function isTextEntryControl/);
assert.match(read('src/renderer/renderer.js'), /pluginCommandRuntime\.closePluginCommandStatus\(pluginCommandStatusElement, focusTerminalInput\)/);
assert.match(read('src/renderer/renderer.js'), /function dispatchPluginElementKeyCapture\(event\)/);
assert.match(read('src/renderer/renderer.js'), /document\.addEventListener\('keyup', dispatchPluginElementKeyCapture, true\)/);
assert.match(read('src/renderer/renderer.js'), /capture\.capturedCodes\.delete\(event\.code\)/);
assert.match(read('src/renderer/renderer.js'), /capturedCodes: new Set\(\)/);
assert.match(read('src/renderer/index.html'), /id="plugin-panels" data-empty="true" aria-hidden="true"/);
assert.match(read('src/renderer/index.html'), /id="plugin-panels-toggle"/);
assert.match(read('src/renderer/index.html'), /src="\.\/ime-input-guard\.js"/);
assert.match(read('src/renderer/index.html'), /src="\.\/ime-commit-router\.js"/);
assert.match(read('src/renderer/styles.css'), /#plugin-panels\s*\{[\s\S]*?flex:\s*0 0 88px/);
assert.match(read('src/renderer/styles.css'), /#window-controls\s*\{[\s\S]*?align-items:\s*center/);
assert.match(read('src/renderer/styles.css'), /#plugin-panels\s*\{[\s\S]*?display:\s*flex;[\s\S]*?align-items:\s*center/);
assert.match(read('src/renderer/styles.css'), /#plugin-panels\[data-empty="true"\]\s*\{[\s\S]*?visibility:\s*hidden/);
assert.match(read('src/renderer/renderer.js'), /function refreshPluginPanels\(\)/);
assert.match(read('src/renderer/renderer.js'), /pluginPanelsElement\.dataset\.empty = String\(!hasPanels\)/);
assert.doesNotMatch(read('src/renderer/renderer.js'), /pluginPanelsElement\.hidden = panels\.length === 0/);
assert.match(read('src/renderer/renderer.js'), /minimizeButton\.textContent = 'Minimize'/);
assert.match(read('src/renderer/renderer.js'), /function registerPluginElementPanel\(panel\)/);
assert.match(read('src/renderer/renderer.js'), /onVisibilityChange/);
assert.match(read('src/renderer/renderer.js'), /releaseActiveKeyCapture\(\);\s*overlay\.hidden = true/);
assert.match(read('src/renderer/renderer.js'), /function isTextEntryControl\(element\) \{\s*const terminalTextarea = terminalElement\.querySelector\('\.xterm-helper-textarea'\)/);
assert.match(read('src/renderer/renderer.js'), /function configureImeInputGuard\(\)/);
assert.match(read('src/renderer/renderer.js'), /function deferEmptyImeCompositionEnd\(textarea\)/);
assert.match(read('src/renderer/renderer.js'), /renderer ime deferred preliminary empty compositionend/);
assert.match(read('src/renderer/renderer.js'), /deferredImeCompositionEndEvents\.has\(event\)/);
assert.match(read('src/renderer/renderer.js'), /event\.stopImmediatePropagation\(\);\s*return;/);
assert.match(read('src/renderer/renderer.js'), /imeInputGuard\?\.compositionEnd\(event\.data \|\| event\.target\?\.value \|\| ''\)/);
assert.match(read('src/renderer/renderer.js'), /imeInputGuard\?\.filterTerminalInput\(data\)/);
assert.match(read('src/renderer/renderer.js'), /if \(isTextEntryControl\(event\.target\)\) \{\s*return;/);
assert.match(read('src/renderer/renderer.js'), /const isInterrupt =\s*event\.ctrlKey &&\s*!event\.shiftKey[\s\S]*?sendTerminalInput\('\\x03', 'interrupt fallback'\);[\s\S]*?\}, true\);/);
assert.match(read('src/renderer/renderer.js'), /const isPaste = matchesKeybinding\(event, 'paste'\);[\s\S]*?terminalPasteFallbackTimer = setTimeout[\s\S]*?\}, 120\);\s*\}, true\);/);
assert.match(read('src/renderer/renderer.js'), /const isCopyShortcut = matchesKeybinding\(event, 'copy'\);\s*if \(isCopyShortcut && terminalKeyboardCopyMark\) \{[\s\S]*?if \(isCopyShortcut && selectedClipboardText\(\)\) \{\s*event\.preventDefault\(\);\s*\/\/[^\n]*\n[\s\S]*?event\.stopImmediatePropagation\(\);[\s\S]*?if \(isTextEntryControl\(event\.target\)\)[\s\S]*?\}, true\);\s*\n\s*window\.addEventListener\('copy'/);
assert.match(read('src/renderer/renderer.js'), /Keep catalog and log search text fields free for ordinary query input/);
assert.match(read('src/renderer/renderer.js'), /terminalLogSearchNextButton,\s*diagnosticsFilterElement,\s*diagnosticsFilterApplyButton,\s*diagnosticsPauseButton,\s*diagnosticsClearButton,\s*diagnosticsCopyButton,\s*pluginCatalogSearchElement,\s*pluginCatalogUpdatesOnlyButton,\s*terminalLogShowSelectedButton/);

const localPortsFixture = fs.mkdtempSync(path.join(os.tmpdir(), 'fpasoterm-plugin-ports-'));
const localPortManifest = path.join(localPortsFixture, 'ports', 'productivity', 'clipboard-translate', 'port.toml');
fs.mkdirSync(path.dirname(localPortManifest), { recursive: true });
fs.writeFileSync(localPortManifest, 'name = "clipboard-translate"\n');
const localPortCompletionResult = spawnSync('bash', ['-lc', [
  'source completions/fpasoterm.bash',
  `COMP_WORDS=(bin/fpasoterm --plugin-ports-dir ${JSON.stringify(localPortsFixture)} --plugin-install "")`,
  'COMP_CWORD=4',
  '_fpasoterm',
  'printf "%s\\n" "${COMPREPLY[@]}"',
].join('; ')], { cwd: root, encoding: 'utf8' });
assert.equal(localPortCompletionResult.status, 0, localPortCompletionResult.stderr);
assert.match(localPortCompletionResult.stdout, /productivity\/clipboard-translate/);

const releaseWorkflow = read('.github/workflows/release.yml');
assert.match(releaseWorkflow, /artifacts_only:/);
assert.match(releaseWorkflow, /github\.event_name != 'workflow_dispatch' \|\| !inputs\.artifacts_only/);
assert.match(releaseWorkflow, /ubuntu-24\.04-arm/);
assert.match(releaseWorkflow, /macos-15-intel/);
assert.match(releaseWorkflow, /macos-latest/);
assert.match(releaseWorkflow, /windows-latest/);
assert.match(releaseWorkflow, /FPASOTERM_ARTIFACT_LABEL/);
assert.match(releaseWorkflow, /RUST_LOG: tauri_bundler=debug/);
assert.match(releaseWorkflow, /actions\/checkout@v5/);
assert.match(releaseWorkflow, /actions\/setup-node@v5/);
assert.match(releaseWorkflow, /actions\/upload-artifact@v6/);
assert.match(releaseWorkflow, /gh run download "\$\{GITHUB_RUN_ID\}" --repo "\$\{GITHUB_REPOSITORY\}" --dir release-artifacts/);
assert.doesNotMatch(releaseWorkflow, /actions\/download-artifact@/);
assert.match(releaseWorkflow, /gh release upload/);
assert.match(releaseWorkflow, /--clobber/);
assert.match(releaseWorkflow, /Verify macOS bundles/);
assert.match(releaseWorkflow, /codesign --verify --deep --strict/);
assert.match(releaseWorkflow, /hdiutil verify/);
assert.match(releaseWorkflow, /Scan for committed secrets/);
assert.doesNotMatch(releaseWorkflow, /npm run security/);
assert.doesNotMatch(releaseWorkflow, /ref: \$\{\{ github\.event_name == 'workflow_dispatch' && inputs\.tag/);

const checkWorkflow = read('.github/workflows/check.yml');
assert.match(checkWorkflow, /timeout-minutes: 30/);
assert.doesNotMatch(checkWorkflow, /Run security checks/);
assert.match(checkWorkflow, /Swatinem\/rust-cache@v2/);
assert.doesNotMatch(checkWorkflow, /github\.event_name == 'push' && github\.ref == 'refs\/heads\/main'/);
assert.match(releaseWorkflow, /Swatinem\/rust-cache@v2/);

const securityWorkflow = read('.github/workflows/security.yml');
assert.match(securityWorkflow, /Scan for committed secrets/);
assert.match(securityWorkflow, /Audit production dependencies/);
assert.match(securityWorkflow, /set -o pipefail/);
assert.match(securityWorkflow, /Invalid package tree/);

const installDesktop = read('scripts/install-linux-desktop.js');
assert.match(installDesktop, /XDG_BIN_HOME/);
assert.match(installDesktop, /fpasoterm command/);
assert.match(installDesktop, /APP_ROOT=/);
assert.match(installDesktop, /buildLocalBinary/);
assert.match(installDesktop, /cargo',\s*\[/);
assert.doesNotMatch(installDesktop, /cargo clean/);
assert.match(installDesktop, /localCargoBuildEnvironment/);
assert.match(installDesktop, /link-arg=-fuse-ld=lld/);
assert.match(installDesktop, /latestPathMtime/);
assert.match(installDesktop, /src\/renderer/);
assert.match(installDesktop, /writeBuildStamp/);
assert.match(installDesktop, /\.fpasoterm-normal-build\.json/);
assert.match(installDesktop, /FPASOTERM_SKIP_DESKTOP_BUILD/);
assert.match(installDesktop, /installDesktopEntry/);
assert.match(installDesktop, /desktopExec/);
assert.doesNotMatch(installDesktop, /TryExec=/);
assert.match(installDesktop, /currentNodePath/);
assert.match(installDesktop, /INSTALL_NODE=/);
assert.match(installDesktop, /launcher\.log/);
assert.match(installDesktop, /XDG_CACHE_HOME/);
assert.match(installDesktop, /\.cargo\/bin/);
assert.match(installDesktop, /FPASOTERM_LAUNCHER_LOG/);
assert.match(installDesktop, /\/usr\/bin\/node/);
assert.match(installDesktop, /Icon=io\.github\.oyoguhito\.fpasoterm/);
assert.match(installDesktop, /fpasoterm\.desktop/);
assert.match(installDesktop, /io\.github\.oyoguhito\.fpasoterm\.png/);
assert.doesNotMatch(installDesktop, /mise exec node/);
assert.match(installDesktop, /io\.github\.oyoguhito\.FpasoTerm\.desktop/);

const uninstallDesktop = read('scripts/uninstall-linux-desktop.js');
assert.match(uninstallDesktop, /XDG_BIN_HOME/);
assert.match(uninstallDesktop, /removed:/);
assert.match(uninstallDesktop, /io\.github\.oyoguhito\.fpasoterm\.desktop/);
assert.match(uninstallDesktop, /fpasoterm\.desktop/);
assert.match(uninstallDesktop, /io\.github\.oyoguhito\.FpasoTerm\.desktop/);
assert.match(uninstallDesktop, /fpasoterm\.png/);
assert.match(uninstallDesktop, /io\.github\.oyoguhito\.fpasoterm\.png/);
assert.match(uninstallDesktop, /XDG_CONFIG_HOME/);
assert.match(uninstallDesktop, /XDG_CACHE_HOME/);
assert.match(uninstallDesktop, /io\.github\.oyoguhito\.fpasoterm/);
assert.match(uninstallDesktop, /removeDir/);

const uninstallEntry = read('scripts/uninstall-desktop.js');
assert.match(uninstallEntry, /process\.platform === 'win32'/);
assert.match(uninstallEntry, /uninstall-windows-path\.js/);
assert.match(uninstallEntry, /uninstall-linux-desktop\.js/);

const uninstallWindowsPath = read('scripts/uninstall-windows-path.js');
assert.match(uninstallWindowsPath, /GetEnvironmentVariable\('Path', 'User'\)/);
assert.match(uninstallWindowsPath, /SetEnvironmentVariable\('Path'/);
assert.match(uninstallWindowsPath, /isFpasotermPathEntry/);
assert.match(uninstallWindowsPath, /fpasoterm/);
assert.doesNotMatch(uninstallWindowsPath, /setx/i);

const tauriConfig = read('src-tauri/tauri.conf.json');
assert.match(tauriConfig, /"withGlobalTauri": true/);
assert.match(tauriConfig, /img-src 'self' data: asset: http:\/\/asset\.localhost blob:/);
assert.match(tauriConfig, /media-src 'self' data: blob: asset: http:\/\/asset\.localhost/);
assert.match(tauriConfig, /"enableGTKAppId": false/);
assert.match(tauriConfig, /"macOSPrivateApi": true/);
assert.match(tauriConfig, /"macOS": \{/);
assert.match(tauriConfig, /"signingIdentity": "-"/);
assert.match(tauriConfig, /"transparent": true/);
assert.match(tauriConfig, /"backgroundColor": "#00000000"/);
assert.match(tauriConfig, /"decorations": false/);
assert.match(tauriConfig, /"assetProtocol": \{/);
assert.match(tauriConfig, /\$HOME\/\.config\/fpasoterm\/User\/plugins\/\*\*\/*/);
assert.match(tauriConfig, /\$HOME\/\.config\/fpasoterm\/User\/cache\/plugins\/\*\*\/*/);

const cargoToml = read('src-tauri/Cargo.toml');
assert.match(cargoToml, new RegExp(`version = "${packageJson.version}"`));
assert.match(cargoToml, /tauri =/);
assert.match(cargoToml, /macos-private-api/);
assert.match(cargoToml, /image-png/);
assert.match(cargoToml, /protocol-asset/);
assert.match(cargoToml, /portable-pty/);
assert.match(cargoToml, /toml =/);
assert.match(cargoToml, /windows-sys/);
assert.match(cargoToml, /Win32_System_Console/);
assert.match(cargoToml, /\[profile\.dev\]/);
assert.match(cargoToml, /debug = 1/);
assert.match(cargoToml, /\[profile\.dev\.package\."\*"\]/);

const tauriCapabilities = read('src-tauri/capabilities/default.json');
assert.match(tauriCapabilities, /core:event:allow-listen/);
assert.match(tauriCapabilities, /core:window:allow-start-resize-dragging/);
assert.match(tauriCapabilities, /"windows": \["main"\]/);

const rustMain = read('src-tauri/src/main.rs');
assert.match(rustMain, /fn screen_video_recording_window_snapshot/);
assert.match(rustMain, /fpasoterm_macos_window_snapshot_png_async/);
assert.match(rustMain, /run_on_main_thread/);
assert.match(rustMain, /websocket_message = Some\(std::mem::take\(&mut vnc_ra2_server_random\)\)/);
assert.match(rustMain, /noVNC 1\.5\.0[\s\S]*complete[\s\S]*RA2ne response as one WebSocket message/);
assert.doesNotMatch(rustMain, /plugin VNC RA2ne native relay:/);
assert.doesNotMatch(rustMain, /bridge_trace_id/);
const macosVideoSource = read('src-tauri/src/macos_video.m');
assert.doesNotMatch(macosVideoSource, /CGWindowListCreateImage/);
assert.doesNotMatch(macosVideoSource, /kCGWindow/);
assert.match(macosVideoSource, /takeSnapshotWithConfiguration/);
assert.match(macosVideoSource, /bitmapImageRepForCachingDisplayInRect/);
assert.match(macosVideoSource, /cacheDisplayInRect/);
assert.match(
  rustMain,
  /"images":\s*\{\s*"enabled": true,\s*"kittySupport": true,\s*"kittySizeLimit": 8388608,\s*"storageLimit": 8,/,
  'native runtime defaults must not override the bounded Kitty renderer defaults',
);
const rustBuild = read('src-tauri/build.rs');
assert.match(rustBuild, /FPASOTERM_BUILD_COMMIT/);
assert.match(rustBuild, /jj_working_copy_commit/);
assert.match(rustBuild, /rev-parse.*HEAD/);
assert.match(rustBuild, /rerun-if-changed/);
assert.doesNotMatch(rustMain, /windows_subsystem = "windows"/);
assert.match(rustMain, /hide_owned_console_for_gui/);
assert.match(rustMain, /GetConsoleProcessList/);
assert.match(rustMain, /HELP_TEXT/);
assert.match(rustMain, /apply_direct_cli_env_overrides/);
assert.match(rustMain, /set_env_from_cli/);
assert.match(rustMain, /sanitize_cli_value/);
assert.match(rustMain, /set_env_from_cli\("FPASOTERM_SHELL"/);
assert.match(rustMain, /set_env_from_cli\("FPASOTERM_WINDOW_TITLE"/);
assert.match(rustMain, /FPASOTERM_WINDOW_TITLE_LOCKED/);
assert.match(rustMain, /https:\/\/raw\.githubusercontent\.com\/oyoguhito\/fpasoterm-plugins"/);
assert.match(rustMain, /\{PUBLIC_PLUGIN_PORTS_RAW_URL\}\/\{reference\}\/\{relative_path\}/);
assert.match(rustMain, /title_locked/);
assert.match(rustMain, /set_env_from_cli\("FPASOTERM_START_COMMAND"/);
assert.match(rustMain, /cli_has_flag\(&\["--help", "-h"\]\)/);
assert.match(rustMain, /fn cli_help_text/);
assert.match(rustMain, /print_cli_text\(&cli_help_text\(\)\)/);
assert.match(rustMain, /cli_has_flag\(&\["--version", "-v"\]\)/);
assert.match(rustMain, /fn npm_update_check/);
assert.match(rustMain, /github\.com\/oyoguhito\/fpasoterm\/releases\/latest/);
assert.match(rustMain, /RELEASES_LATEST_URL/);
assert.match(rustMain, /Latest standalone downloads/);
assert.match(rustMain, /fn public_plugin_search_text/);
assert.match(rustMain, /fn public_plugin_catalog_entries/);
assert.match(rustMain, /fn plugin_catalog/);
assert.match(rustMain, /fn update_check/);
assert.match(rustMain, /cli_has_flag\(&\["--list", "-l"\]\)/);
assert.match(rustMain, /fn print_running_instances/);
assert.match(rustMain, /fn broadcast_targeted_close_request/);
assert.match(rustMain, /cli_option_value_any\(&\["--close", "-q"\]\)/);
assert.match(rustMain, /fn broadcast_terminal_input_cli/);
assert.match(rustMain, /--broadcast-target and --broadcast-sync require --broadcast <text>/);
assert.match(rustMain, /cli_has_flag\(&\["--broadcast-sync"\]\)/);
assert.match(rustMain, /write_terminal_broadcast_item\(&local_broadcast_directory\(\), &item\)/);
assert.match(rustMain, /cli_has_flag\(&\["--reset-config", "-R"\]\)/);
assert.match(rustMain, /fn reset_config_cli/);
assert.match(rustMain, /fn app_version/);
assert.match(rustMain, /FPASOTERM_BUILD_COMMIT/);
assert.match(rustMain, /commit \{\}/);
assert.match(rustMain, /fn exit_requested_app_instance/);
assert.match(rustMain, /app\.exit\(0\)/);
assert.match(rustMain, /stdout\.flush/);
assert.match(rustMain, /fn write_macos_cli_shim/);
assert.match(rustMain, /join\("\.local"\)\.join\("bin"\)/);
assert.match(rustMain, /joined_terminal_path\(vec!\[local_bin_dir, config_bin_dir, app_dir\]\)/);
assert.match(rustMain, /exec \{quoted_executable\} \\"\$@\\"/);
assert.match(rustMain, /fn shell_single_quote/);
assert.match(rustMain, /fn close_request_path/);
assert.match(rustMain, /"baseTitle": title/);
assert.match(rustMain, /fn instance_marker_is_fresh/);
assert.match(rustMain, /INSTANCE_HEARTBEAT_INTERVAL/);
assert.match(rustMain, /fn instance_number_from_display_title/);
assert.match(rustMain, /fn tile_grid/);
assert.match(rustMain, /fn detach_nested_macos_launch/);
assert.match(rustMain, /command\.env\("PATH", path_value\)/);
assert.match(rustMain, /CARGO_PKG_VERSION/);
assert.match(rustMain, /cli_has_flag\(&\["--show-config"\]\)/);
assert.match(rustMain, /print_show_config/);
assert.match(rustMain, /--profile-list/);
assert.match(rustMain, /print_profile_list_cli/);
assert.match(rustMain, /validate_selected_profile_cli/);
assert.match(rustMain, /active_profile/);
assert.match(rustMain, /--plugin-list/);
assert.match(rustMain, /--plugins-list/);
assert.match(rustMain, /--plugin-path/);
assert.match(rustMain, /--plugin-info <file>/);
assert.match(rustMain, /--plugin-uninstall <file>/);
assert.match(rustMain, /fn plugin_cli/);
assert.match(rustMain, /fn uninstall_local_plugins_cli/);
assert.match(rustMain, /fn resolve_direct_plugin_urls/);
assert.match(rustMain, /\[profiles\.large-font\.terminal\]/);
assert.match(rustMain, /--config-check/);
assert.match(rustMain, /config_check_cli/);
assert.match(rustMain, /--doctor/);
assert.match(rustMain, /fn doctor_cli/);
assert.match(rustMain, /diagnostics_markdown_cli/);
assert.match(rustMain, /open_log_directory_cli/);
assert.match(rustMain, /cli_has_flag\(&\["--reset-window-state", "-r"\]\)/);
assert.match(rustMain, /reset_window_state_cli/);
assert.match(rustMain, /print_cli_text_windows/);
assert.match(rustMain, /AttachConsole/);
assert.match(rustMain, /CONOUT\$/);
assert.match(rustMain, /fn write_console_diagnostic/);
assert.match(rustMain, /write_console_diagnostic\(&format!\("\{message\}\\n"\)\)/);
assert.match(rustMain, /print_cli_text_windows\(text\)/);
assert.match(rustMain, /write_console_diagnostic\(&format!\(\s*"terminal_read/);
assert.match(rustMain, /write_console_diagnostic\(&format!\("terminal_write bytes=/);
assert.match(rustMain, /write_console_diagnostic\(&format!\(\s*"terminal_resize/);
assert.match(rustMain, /portable_pty/);
assert.match(rustMain, /ChildKiller/);
assert.match(rustMain, /terminal_start/);
assert.match(rustMain, /terminal_write/);
assert.match(rustMain, /terminal_resize/);
assert.match(rustMain, /diagnostics:event/);
assert.match(rustMain, /command\.env\("TERM", "xterm-256color"\)/);
assert.match(rustMain, /command\.env\("COLORTERM", "truecolor"\)/);
assert.match(rustMain, /command\.env\("FPASOTERM_GRAPHICS_TRANSPORT", "ipc-v1"\)/);
assert.match(rustMain, /command\.env\("FPASOTERM_GRAPHICS_ENDPOINT", &graphics_bridge\.1\)/);
assert.match(rustMain, /command\.env\("FPASOTERM_GRAPHICS_TOKEN", &graphics_bridge\.2\)/);
assert.match(rustMain, /fn start_terminal_graphics_bridge/);
assert.match(rustMain, /fn configure_utf8_terminal_locale/);
assert.match(rustMain, /TerminalEncoding::ShiftJis/);
assert.match(rustMain, /TerminalEncoding::EucJp/);
assert.match(rustMain, /config_set_terminal_encoding/);
assert.match(rustMain, /fn terminal_capabilities\(\)/);
assert.match(rustMain, /"term": "xterm-256color"/);
assert.match(rustMain, /TERM_PROGRAM/);
assert.match(rustMain, /config_apply_path/);
assert.match(rustMain, /runtime_config_from_path/);
assert.match(rustMain, /direct_runtime_config/);
assert.match(rustMain, /apply_direct_cli_overrides/);
assert.match(rustMain, /merge_runtime_config_from_path/);
assert.match(rustMain, /merge_json_value/);
assert.match(rustMain, /applied runtime config/);
assert.match(rustMain, /terminal_write bytes/);
assert.match(rustMain, /read_configured_shell/);
assert.match(rustMain, /FPASOTERM_SHELL/);
assert.match(rustMain, /FPASOTERM_WINDOW_TITLE/);
assert.match(rustMain, /FPASOTERM_TITLEBAR_COLOR/);
assert.match(rustMain, /cli_option_value/);
assert.match(rustMain, /cli_option_value_any\(&\["--shell", "-s"\]\)/);
assert.match(rustMain, /cli_option_value_any\(&\["--cwd", "-o"\]\)/);
assert.match(rustMain, /cli_option_value_any\(&\["--config", "-c"\]\)/);
assert.match(rustMain, /cli_option_value_any\(&\["--title", "-t"\]\)/);
assert.match(rustMain, /cli_option_value_any\(&\["--titlebar-color", "-b"\]\)/);
assert.match(rustMain, /cli_option_value_any\(&\["--command", "-e"\]\)/);
assert.match(rustMain, /cli_positive_u32_option_any\(&\["--width", "-W"\]\)/);
assert.match(rustMain, /cli_positive_u32_option_any\(&\["--height", "-H"\]\)/);
assert.match(rustMain, /cli_size_option/);
assert.match(rustMain, /cli_has_flag\(&\["--debug-keys", "-k"\]\)/);
assert.match(rustMain, /cli_has_flag\(&\["--console-diagnostics", "-C"\]\)/);
assert.match(rustMain, /cli_has_flag\(&\["--opaque-terminal"\]\)/);
assert.doesNotMatch(rustMain, /--debug-opaque-terminal/);
assert.doesNotMatch(rustMain, /--x11/);
assert.match(rustMain, /cli_has_flag\(&\["--disable-dmabuf"\]\)/);
assert.match(rustMain, /resolve_shell_command/);
assert.match(rustMain, /sanitize_shell_value/);
assert.match(rustMain, /resolve_windows_shell/);
assert.match(rustMain, /default_windows_shell/);
assert.match(rustMain, /windows_pwsh_candidates/);
assert.match(rustMain, /windows_path_executable/);
assert.match(rustMain, /terminal_path_with_app_dir/);
assert.match(rustMain, /env::current_exe/);
assert.match(rustMain, /command\.env\("Path", path_value\)/);
assert.match(rustMain, /replace\('\\0', ""\)/);
assert.match(rustMain, /PowerShell\\\\7\\\\pwsh\.exe/);
assert.match(rustMain, /clone_killer/);
assert.match(rustMain, /\.wait\(\)/);
assert.match(rustMain, /macos_login_shell/);
assert.match(rustMain, /dscl/);
assert.match(rustMain, /read_saved_window_size/);
assert.match(rustMain, /window-state\.json/);
assert.match(rustMain, /UserShell/);
assert.match(rustMain, /window_save_bounds/);
assert.match(rustMain, /window_get_bounds/);
assert.match(rustMain, /window_set_bounds/);
assert.match(rustMain, /window_minimize/);
assert.match(rustMain, /window_toggle_maximize/);
assert.match(rustMain, /fn window_arrange/);
assert.match(rustMain, /fn broadcast_tile_request/);
assert.match(rustMain, /struct TileRequest/);
assert.match(rustMain, /CLI Tile coordinator completed/);
assert.match(rustMain, /fn window_close_all/);
assert.match(rustMain, /fn window_new/);
assert.match(rustMain, /spawn_new_instance/);
assert.match(rustMain, /fn window_close_all_confirmed/);
assert.match(rustMain, /MessageBoxW/);
assert.match(rustMain, /MB_OKCANCEL/);
assert.doesNotMatch(rustMain, /"close-all-confirm"/);
assert.match(rustMain, /OpenProcess/);
assert.match(rustMain, /GetExitCodeProcess/);
assert.match(rustMain, /PROCESS_QUERY_LIMITED_INFORMATION/);
assert.match(rustMain, /Ignore a close request left by an earlier application session/);
assert.match(rustMain, /close_all_request_path/);
assert.match(rustMain, /start_arrange_listener/);
assert.match(rustMain, /ArrangeRequest/);
assert.match(rustMain, /fpasoterm-debug\.log/);
assert.match(rustMain, /arrange tile minimum override/);
assert.match(rustMain, /arrange requested windows=.*cells=/);
assert.match(rustMain, /let \(columns, rows\) = tile_grid\(count\)/);
assert.doesNotMatch(rustMain, /width_capacity/);
assert.match(rustMain, /startup window size restore skipped because Tile was requested/);
assert.match(rustMain, /arrange immediate pid=/);
assert.match(rustMain, /--tile/);
assert.match(rustMain, /tile_gap/);
assert.match(rustMain, /scale_factor/);
assert.match(rustMain, /footprint_width/);
assert.match(rustMain, /renderer-available/);
assert.match(rustMain, /coordinate_scale/);
assert.match(rustMain, /renderer-available-scaled/);
assert.doesNotMatch(rustMain, /GDK_BACKEND/);
assert.match(rustMain, /PhysicalSize::new\(\s*config\.config\.window\.min_width/);
assert.match(rustMain, /ArrangeScreen/);
assert.match(rustMain, /\.minimize\(\)/);
assert.match(rustMain, /\.maximize\(\)/);
assert.match(rustMain, /\.unmaximize\(\)/);
assert.match(rustMain, /set_title/);
assert.match(rustMain, /set_fpasoterm_window_icon/);
assert.match(rustMain, /include_bytes!\("\.\.\/\.\.\/extra\/logo\/fpasoterm\.png"\)/);
assert.doesNotMatch(rustMain, /default_window_icon/);
assert.match(rustMain, /\.set_icon\(icon\)/);
assert.match(rustMain, /PhysicalPosition/);
assert.match(rustMain, /restoring window size/);
assert.match(rustMain, /PhysicalSize::new\(config\.config\.window\.width/);
assert.match(rustMain, /schedule_startup_size_restore/);
assert.match(rustMain, /Duration::from_millis\(650\)/);
assert.match(rustMain, /startup window size restore requested/);
assert.match(rustMain, /claim_instance_index/);
assert.match(rustMain, /InstanceMarker/);
assert.match(rustMain, /startup same-title instance index/);
assert.match(rustMain, /apply_instance_identity/);
assert.match(rustMain, /varied_titlebar_color/);
assert.match(rustMain, /parse_css_color/);
assert.match(rustMain, /publish_runtime_config/);
assert.match(rustMain, /format!\("\{\}-\{\}"/);
assert.match(rustMain, /cache_dir_path/);
assert.match(rustMain, /WindowEvent::Resized\(size\)/);
assert.match(rustMain, /save_window_size\(\*size/);
assert.doesNotMatch(rustMain, /WindowEvent::Moved/);
assert.doesNotMatch(rustMain, /WindowEvent::Destroyed/);
assert.match(rustMain, /config_get/);
assert.match(rustMain, /WEBKIT_DISABLE_DMABUF_RENDERER/);
assert.match(rustMain, /FPASOTERM_RUNTIME_CONFIG_JSON/);
assert.match(rustMain, /sync_status/);
assert.match(rustMain, /sync_clean/);
assert.match(rustMain, /sync_status_text/);
assert.match(rustMain, /inspect_sync_channels/);
assert.match(rustMain, /removed_expired_commands/);
assert.doesNotMatch(rustMain, /sync_write_clipboard/);
assert.doesNotMatch(rustMain, /sync_read_clipboard/);
assert.match(rustMain, /sync_write_diagnostics/);
assert.match(rustMain, /clipboard_read/);
assert.match(rustMain, /clipboard_write/);
assert.match(rustMain, /clipboard_write_osc52/);
assert.match(rustMain, /clipboard_read_output/);
assert.match(rustMain, /timeout/);
assert.match(rustMain, /fn wait_for_clipboard_owner/);
assert.match(rustMain, /program == "wl-copy"/);
assert.match(rustMain, /wl-paste/);
assert.match(rustMain, /--type", "text\/plain/);
assert.match(rustMain, /xclip/);
assert.match(rustMain, /UTF8_STRING/);
assert.match(rustMain, /pbpaste/);
assert.match(rustMain, /Get-Clipboard -Raw/);
assert.match(rustMain, /WINDOWS_CF_UNICODETEXT/);
assert.match(rustMain, /read_windows_clipboard_native/);
assert.match(rustMain, /write_windows_clipboard_native/);
assert.match(rustMain, /String::from_utf16_lossy/);
assert.match(rustMain, /SetClipboardData\(WINDOWS_CF_UNICODETEXT/);
assert.match(rustMain, /text\.encode_utf16\(\)/);
assert.match(rustMain, /read_windows_clipboard_with_powershell/);
assert.match(rustMain, /write_windows_clipboard_with_powershell/);
assert.match(rustMain, /windows_clipboard_temp_path/);
assert.match(rustMain, /strip_utf8_bom/);
assert.match(rustMain, /Set-Content -LiteralPath \$args\[0\] -Encoding UTF8/);
assert.match(rustMain, /Get-Content -LiteralPath \$args\[0\] -Raw -Encoding UTF8/);
assert.doesNotMatch(rustMain, /Set-Clipboard -Value \(\[Console\]::In\.ReadToEnd\(\)\)/);
assert.doesNotMatch(rustMain, removedSnakeHttpUiPattern);
assert.doesNotMatch(rustMain, removedKebabHttpUiPattern);
// The YouTube embed wrapper is deliberately loopback-only.  It must never
// become a general HTTP UI or an externally reachable listener.
assert.match(rustMain, /TcpListener::bind\("127\.0\.0\.1:0"\)/);
assert.doesNotMatch(rustMain, /TcpListener::bind\("0\.0\.0\.0/);
assert.doesNotMatch(rustMain, /handle\.join\(\)/);
assert.match(rustMain, /terminal_log_start/);
assert.match(rustMain, /terminal_log_stop/);
assert.match(rustMain, /terminal_log_status/);
assert.match(rustMain, /terminal_log_show/);
assert.match(rustMain, /terminal_log_clear/);
assert.match(rustMain, /terminal_log_list/);
assert.match(rustMain, /terminal_log_delete/);
assert.match(rustMain, /screen_video_recording_start/);
assert.match(rustMain, /screen_video_recording_append/);
assert.match(rustMain, /screen_video_recording_stop/);
assert.match(rustMain, /screen_video_recording_abort/);
assert.match(rustMain, /screen_video_recording_list/);
assert.match(rustMain, /screen_video_recording_show/);
assert.match(rustMain, /screen_video_recording_delete/);
assert.match(rustMain, /screen_video_recording_clear/);
assert.match(rustMain, /runtime_platform/);
assert.match(rustMain, /struct RuntimePlatform/);
assert.match(rustMain, /selected_screen_video_recording_path/);
assert.match(rustMain, /open_local_video_file/);
assert.match(rustMain, /struct ScreenVideoRecording/);
assert.match(rustMain, /NativeMp4/);
assert.match(rustMain, /mp4-avfoundation/);
assert.match(rustMain, /create_screen_video_recording_file/);
assert.match(rustMain, /videoMaxBytes/);
assert.match(rustMain, /BASE64_STANDARD/);
assert.match(rustMain, /TerminalLogPreview/);
assert.match(rustMain, /TerminalLogItem/);
assert.match(rustMain, /last_terminal_log_path/);
assert.match(rustMain, /latest_terminal_log_path/);
assert.match(rustMain, /read_terminal_log_tail/);
assert.match(rustMain, /clean_terminal_log_preview_text/);
assert.match(rustMain, /struct TerminalOutputDecoder/);
assert.match(rustMain, /struct TerminalTextNormalizer/);
assert.match(rustMain, /jis_x0201_kana/);
assert.match(rustMain, /jis_x0201_half_width_kana/);
assert.match(rustMain, /utf8_sequence_width/);
assert.match(rustMain, /decoder\.decode\(&buffer\[..read\]\)/);
assert.match(rustMain, /log\.normalizer\.normalize\(&text\)/);
assert.match(rustMain, /terminal_output_decoder_preserves_utf8/);
assert.match(rustMain, /terminal_output_decoder_maps_shift_jis_half_width_kana/);
assert.match(rustMain, /terminal_output_decoder_decodes_shift_jis_text/);
assert.match(rustMain, /terminal_output_decoder_maps_invalid_utf8_half_width_kana_bytes/);
assert.match(rustMain, /terminal_output_decoder_maps_iso2022_half_width_kana_across_chunks/);
assert.match(rustMain, /terminal_text_normalizer_converts_cursor_rows_to_newlines/);
assert.match(rustMain, /terminal_text_normalizer_keeps_cursor_forward_as_spaces/);
assert.match(rustMain, /terminal_text_normalizer_composes_japanese_voicing_marks/);
assert.match(rustMain, /terminal_text_normalizer_preserves_half_width_kana/);
assert.match(rustMain, /Appends cleaned PTY output bytes/);
assert.match(rustMain, /first_csi_numeric_parameter/);
assert.match(rustMain, /first_two_csi_numeric_parameters/);
assert.doesNotMatch(rustMain, /push_terminal_preview_newline/);
assert.match(rustMain, /struct TerminalLog/);
assert.match(rustMain, /append_terminal_log/);
assert.match(rustMain, /stopped log files deleted/);
assert.match(rustMain, /terminal output log files deleted/);
assert.match(rustMain, /selected terminal output log deleted/);
assert.match(rustMain, /delete_or_clear_terminal_log_file/);
assert.match(rustMain, /locked log files emptied/);
assert.match(rustMain, /terminal-\{\}-\{\}\.log/);
assert.match(rustMain, /log_file_component/);
assert.match(rustMain, /terminal_broadcast/);
assert.match(rustMain, /TerminalBroadcastItem/);
assert.match(rustMain, /sync_command_directory/);
assert.match(rustMain, /target_instance_ids/);
assert.match(rustMain, /terminal_broadcast_targets/);
assert.match(rustMain, /live_terminal_broadcast_targets/);
assert.match(rustMain, /expand_path_variables/);
assert.match(rustMain, /env::var\(&name\)/);
assert.match(rustMain, /SyncItem/);
assert.doesNotMatch(rustMain, /clipboard\.json/);
assert.match(rustMain, /diagnostics\.json/);

const indexHtml = read('src/renderer/index.html');
assert.match(indexHtml, /id="terminal-broadcast-target-list"/);
assert.match(indexHtml, /id="terminal-broadcast-control"/);
assert.match(indexHtml, /id="terminal-broadcast-control-insert"/);
assert.match(indexHtml, /id="terminal-broadcast-examples"/);
assert.match(indexHtml, /clear\\x0D\\x01jclear/);
assert.match(indexHtml, /\\x02\\key\[ArrowUp\]/);
assert.match(indexHtml, /Enter \/ CR \(0x0D\)/);
assert.match(indexHtml, /Ctrl\+A \(0x01\)/);
assert.match(indexHtml, /Ctrl\+B \(0x02\)/);
assert.match(indexHtml, /Arrow Up/);
assert.match(indexHtml, /Arrow Down/);
assert.match(indexHtml, /id="terminal-broadcast-hint"/);
assert.match(indexHtml, /<strong>Send: Shift\+Enter<\/strong>\. New line: Enter\./);
assert.match(indexHtml, /id="terminal-broadcast-focus-status"/);
assert.match(indexHtml, />Send \(Shift\+Enter\)</);
assert.match(indexHtml, /id="terminal-broadcast-confirm"/);
assert.match(indexHtml, /id="terminal-broadcast-confirm-ok"/);
assert.match(indexHtml, /id="new-window-cwd"/);
assert.match(indexHtml, /id="diagnostics-menu-items"[\s\S]*id="terminal-kill"/);
assert.match(indexHtml, /id="terminal-url-dialog"/);
assert.match(indexHtml, /id="terminal-url-copy"/);
assert.match(indexHtml, /id="terminal-url-open"/);
assert.match(indexHtml, />Send Anyway</);
assert.match(indexHtml, /Ctrl\+C \(0x03\)/);
assert.match(indexHtml, /Ctrl\+X \(0x18\)/);
assert.doesNotMatch(indexHtml, /value="escape"/);
assert.match(indexHtml, /id="terminal-capability-test"/);
assert.match(indexHtml, /id="terminal-capability-preview"/);
assert.match(indexHtml, /data-panel-drag-handle/);
assert.match(indexHtml, /Select All/);
assert.match(indexHtml, /Select None/);
assert.match(indexHtml, /id="drag-region"/);
assert.match(indexHtml, /id="window-title"/);
assert.match(indexHtml, /id="window-controls"/);
assert.doesNotMatch(indexHtml, /id="sync-menu"/);
assert.doesNotMatch(indexHtml, /id="sync-status"/);
assert.doesNotMatch(indexHtml, /id="sync-clean"/);
assert.doesNotMatch(indexHtml, /id="sync-menu-toggle"/);
assert.doesNotMatch(indexHtml, /id="sync-menu-items"/);
assert.doesNotMatch(indexHtml, /id="sshfs-manager"/);
assert.doesNotMatch(indexHtml, /id="sync-copy"/);
assert.doesNotMatch(indexHtml, /id="sync-paste"/);
assert.doesNotMatch(indexHtml, /id="sync-diagnostics"/);
assert.doesNotMatch(indexHtml, /Copy Selection/);
assert.doesNotMatch(indexHtml, /Pull to Clipboard/);
assert.doesNotMatch(indexHtml, /Write Diagnostics/);
assert.match(indexHtml, /id="diagnostics-copy"/);
assert.match(indexHtml, /id="close-diagnostics"/);
assert.match(indexHtml, /id="terminal-mirror"[\s\S]*id="close-terminal-mirror"/);
assert.match(indexHtml, /id="plugin-command-status"[\s\S]*id="close-plugin-command-status"/);
assert.match(indexHtml, /script src="\.\/plugin-command-runtime\.js"/);
assert.match(indexHtml, /id="terminal-mirror-text"/);
assert.match(indexHtml, /id="terminal-copy-last-osc52"/);
assert.doesNotMatch(indexHtml, removedKebabHttpUiPattern);
assert.doesNotMatch(indexHtml, /id="log-menu"/);
assert.match(indexHtml, /id="log-menu-toggle"/);
assert.match(indexHtml, /id="terminal-log-status" hidden aria-live="polite">Logging</);
assert.match(indexHtml, /id="screen-video-status" hidden aria-live="polite">Recording</);
assert.match(indexHtml, /id="log-menu-items"/);
assert.match(indexHtml, /id="terminal-log-toggle"/);
assert.match(indexHtml, /id="terminal-log-show"/);
assert.match(indexHtml, /id="screen-video-toggle"/);
assert.match(indexHtml, /id="screen-video-show"/);
assert.match(indexHtml, /id="screen-video-select"/);
assert.match(indexHtml, /id="screen-video-open-selected"/);
assert.match(indexHtml, /id="screen-video-open-external"/);
assert.match(indexHtml, /id="screen-video-delete-selected"/);
assert.match(indexHtml, /id="screen-video-delete-all"/);
assert.match(indexHtml, /id="screen-video-preview"/);
assert.match(indexHtml, /id="screen-media-preview-zoom-out"/);
assert.match(indexHtml, /id="screen-media-preview-zoom-reset"/);
assert.match(indexHtml, /id="screen-media-preview-zoom-in"/);
assert.match(indexHtml, /id="screen-media-preview-fit"/);
assert.match(indexHtml, /id="screen-media-preview-close"/);
assert.match(indexHtml, /id="diagnostics-menu-toggle"/);
assert.match(indexHtml, /id="diagnostics-menu-items"/);
assert.match(indexHtml, /id="window-actions-menu-toggle"/);
assert.match(indexHtml, /id="window-actions-menu-items"/);
assert.match(indexHtml, /id="window-actions-menu-items"[\s\S]*id="new-window"/);
assert.doesNotMatch(indexHtml, /sshfs-manager/);
assert.match(rustMain, /fn sshfs_mount/);
assert.match(rustMain, /fn unix_mount_table_contains/);
assert.match(rustMain, /wait_for_macos_sshfs_mount/);
assert.match(rustMain, /command\.arg\("-f"\)/);
assert.match(rustMain, /active_mount_names/);
assert.match(rustMain, /FPASOTERM_SSHFS_PATH/);
assert.match(rustMain, /SSHFS-Win/);
assert.match(rustMain, /fn windows_available_drive_letter/);
assert.match(rustMain, /fn windows_sshfs_unc/);
assert.match(rustMain, /if path\.is_empty\(\)/);
assert.match(rustMain, /let available = sshfs_program\.is_file\(\)/);
assert.match(rustMain, /WNetAddConnection3W/);
assert.match(rustMain, /WNetGetConnectionW/);
assert.match(rustMain, /fn windows_verify_network_drive/);
assert.match(rustMain, /fn windows_verify_network_drive_unmounted/);
assert.match(rustMain, /write_sshfs_mount_records\(&mounts\)\?/);
assert.match(rustMain, /window\s*\.hwnd\(\)/);
assert.match(rustMain, /WNetCancelConnection2W/);
assert.match(rustMain, /fn windows_confirm_force_sshfs_unmount/);
assert.match(rustMain, /fn windows_force_unmount_network_drive/);
assert.match(rustMain, /taskkill/);
assert.match(rustMain, /fn windows_mount_network_drive/);
assert.match(rustMain, /RESOURCETYPE_DISK/);
assert.match(rustMain, /CONNECT_TEMPORARY \| CONNECT_INTERACTIVE \| CONNECT_PROMPT/);
assert.match(rustMain, /program_path/);
assert.match(rustMain, /password_stdin/);
assert.match(rustMain, /fn sshfs_unmount/);
assert.match(rustMain, /fn sshfs_forget/);
assert.match(read('docs/sshfs.en.md'), /ssh-agent/);
assert.match(read('docs/sshfs.en.md'), /network-drive interface/);
assert.match(read('docs/sshfs.en.md'), /forced recovery.*SSHFS-Win/i);
assert.match(read('docs/sshfs.ja.md'), /password_stdin/);
assert.match(read('docs/sshfs.ja.md'), /ディスク型network drive/);
assert.match(read('docs/sshfs.ja.md'), /強制復旧/);
assert.match(indexHtml, /id="terminal-copy"/);
assert.match(indexHtml, /id="terminal-paste"/);
assert.match(indexHtml, /id="keybinding-prefix"/);
assert.match(indexHtml, /Shortcut prefix: Ctrl\+Shift/);
// Log Start and Log Show intentionally have no application-wide shortcut so
// Ctrl+Shift+S/L remain available to terminal applications.
assert.doesNotMatch(indexHtml, /aria-keyshortcuts="[^"]*Control\+Shift\+L[^"]*"/);
assert.doesNotMatch(indexHtml, /aria-keyshortcuts="Control\+Shift\+S"/);
assert.doesNotMatch(indexHtml, /aria-keyshortcuts="Control\+Shift\+P"/);
assert.match(indexHtml, /aria-keyshortcuts="Control\+Shift\+C"/);
assert.match(indexHtml, /aria-keyshortcuts="Control\+Shift\+V"/);
assert.doesNotMatch(indexHtml, /id="terminal-log-clear"/);
assert.match(indexHtml, /id="terminal-log-select"/);
assert.match(indexHtml, /id="terminal-log-search"/);
assert.match(indexHtml, /id="terminal-log-search-next"/);
assert.match(indexHtml, /Use N for next and P for previous/);
assert.match(indexHtml, /id="terminal-log-search-status"/);
assert.match(indexHtml, /id="diagnostics-filter"/);
assert.match(indexHtml, /id="diagnostics-filter-apply"/);
assert.match(indexHtml, /id="diagnostics-filter-status"/);
assert.match(indexHtml, /id="diagnostics-pause"/);
assert.match(indexHtml, /id="diagnostics-clear"/);
assert.match(indexHtml, /id="diagnostics-copy"/);
assert.match(indexHtml, />Freeze display</);
assert.match(indexHtml, />Erase saved diagnostics</);
assert.match(indexHtml, />Copy saved diagnostics</);
assert.match(indexHtml, /id="terminal-log-show-selected"/);
assert.match(indexHtml, /id="terminal-log-delete-selected"/);
assert.match(indexHtml, /id="terminal-log-delete-all"/);
assert.match(indexHtml, /id="diagnostics-panel" hidden tabindex="-1"/);
assert.match(indexHtml, /id="terminal-log-confirm"/);
assert.match(indexHtml, /role="dialog"/);
assert.match(indexHtml, /id="terminal-log-confirm-ok"/);
assert.match(indexHtml, /id="terminal-log-confirm-cancel"/);
assert.match(indexHtml, />Log Start</);
assert.match(indexHtml, />Log Show</);
assert.doesNotMatch(indexHtml, />Log Start \(/);
assert.doesNotMatch(indexHtml, />Log Show \(/);
assert.match(indexHtml, />Video Start</);
assert.match(indexHtml, />Video Show</);
assert.match(indexHtml, /id="screen-screenshot"/);
assert.match(indexHtml, /id="screen-screenshot-show"/);
assert.match(indexHtml, /id="screen-screenshot-select"/);
assert.match(indexHtml, /id="screen-screenshot-open-selected"/);
assert.match(indexHtml, /id="screen-screenshot-delete-selected"/);
assert.match(indexHtml, /id="screen-screenshot-delete-all"/);
assert.match(indexHtml, /id="screen-screenshot-preview"/);
assert.match(indexHtml, /id="screen-media-preview"/);
assert.match(indexHtml, />Screenshot</);
assert.match(indexHtml, />Screenshot Show</);
assert.match(indexHtml, /src="\.\/terminal-buffer-colors\.js"/);
assert.match(indexHtml, />Copy \(c\)</);
assert.match(indexHtml, />Paste \(v\)</);
assert.doesNotMatch(indexHtml, />Clear<\/button>/);
assert.match(indexHtml, /id="minimize-window"/);
assert.match(indexHtml, /id="maximize-window"/);
assert.match(indexHtml, /id="new-window"/);
assert.match(indexHtml, />New \(n\)</);
assert.match(indexHtml, /aria-keyshortcuts="Control\+Shift\+N"/);
assert.match(indexHtml, /id="arrange-window"/);
assert.match(indexHtml, /id="close-all-windows"/);
assert.match(indexHtml, />Close All \(x\)</);
assert.match(indexHtml, /aria-keyshortcuts="Control\+Shift\+X"/);
assert.match(indexHtml, /id="close-all-confirm" hidden role="dialog"/);
assert.match(indexHtml, /id="close-all-confirm-ok"/);
assert.match(indexHtml, /id="close-all-confirm-cancel"/);
assert.match(indexHtml, /id="close-all-confirm-unmount"/);
assert.match(indexHtml, />Tile \(t\)</);
assert.match(indexHtml, /aria-keyshortcuts="Control\+Shift\+T"/);
assert.match(indexHtml, /id="window-menu-toggle"/);
assert.match(indexHtml, /id="window-menu-toggle"[^>]+aria-keyshortcuts="Control\+Shift\+M"/);
assert.match(indexHtml, /id="keyboard-shortcuts-help"/);
assert.match(indexHtml, />Help \(h\)</);
assert.match(indexHtml, /aria-keyshortcuts="Control\+Shift\+H"/);
assert.match(indexHtml, /id="window-menu-items"/);
assert.match(indexHtml, /id="plugin-menu-section"/);
assert.match(indexHtml, /id="plugin-menu-toggle"/);
assert.match(indexHtml, /id="plugin-command-items"/);
assert.match(indexHtml, /id="close-window"/);
assert.match(indexHtml, /id="terminal"/);
assert.match(indexHtml, /id="ime-preedit"/);
assert.match(indexHtml, /id="ime-status"/);
assert.match(indexHtml, /id="terminal-encoding-select"/);
assert.match(indexHtml, /value="shift-jis"/);
assert.match(indexHtml, /id="terminal-encoding-apply"/);
assert.match(indexHtml, /id="terminal-mirror"/);
assert.match(indexHtml, /vendor\/xterm\/xterm\.js/);
assert.match(indexHtml, /vendor\/addon-fit\/addon-fit\.js/);

const readme = read('README.md');
const readmeJa = read('README.ja.md');
assert.match(readme, /Tauri, xterm\.js, and a Rust PTY bridge/);
assert.match(readme, /~\/\.config\/fpasoterm\/User\/config\.toml/);
assert.match(readme, /plugins\/.*\.ts/);
assert.match(readme, /docs\/config\.en\.md/);
assert.match(readme, /docs\/sync\.en\.md/);
assert.match(readme, /README\.ja\.md/);
assert.match(readme, /INSTALL\.ja\.md/);
assert.doesNotMatch(readme, removedTemporaryHttpUiDocPattern);
assert.match(readme, /--setup-sync/);
assert.match(readme, /--sync-status/);
assert.match(readme, /--sync-clean/);
assert.match(readme, /--broadcast/);
assert.match(readme, /--plugin-tcp-target/);
assert.match(readme, /--plugins-list/);
assert.match(readme, /fpasoterm --help/);
assert.match(readmeJa, /--plugin-tcp-target/);
assert.match(readmeJa, /--plugins-list/);
assert.match(readme, /node \.\\bin\\fpasoterm --setup-sync/);
assert.match(readme, /docs\/pr-review\.en\.md/);
assert.match(readme, /examples\/plugins/);
assert.match(readme, /registerCommand\(\)/);
assert.match(readme, /--plugin-list/);
assert.match(readme, /--plugin-uninstall/);
assert.match(readme, /docs\/plugins\.en\.md/);
assert.match(readme, /--shell/);
assert.match(readme, /--profile <name>/);
assert.match(readme, /PowerShell\\7\\pwsh\.exe/);
assert.match(readme, /PowerShell 7 \(`pwsh\.exe`\) by default/);
assert.match(readme, /fpasoterm executable directory at the[\s\S]*front of `Path`/);
assert.match(readme, /GTK application id is disabled/);
assert.match(readme, /Tile \(\^t\)/);
assert.match(readme, /ChromeOS shelf/);
assert.match(readme, /removes fpasoterm-specific directories from the[\s\S]*current user's `Path`/);
assert.match(readme, /By default, fpasoterm keeps its configured title/);
assert.match(readme, /--command/);
assert.match(readme, /--cwd/);
assert.match(readme, /--version/);
assert.match(readme, /fpasoterm -v/);
assert.match(readme, /--reset-window-state/);
assert.match(readme, /--disable-dmabuf/);
assert.match(readme, /fpasoterm --doctor/);
assert.match(readme, /libwebkit2gtk-4\.1-0/);
assert.match(readmeJa, /libwebkit2gtk-4\.1-0/);
assert.match(readme, /OSC 777|033\]777/);
assert.match(readme, /POSIX shell/);
assert.match(readme, /Windows PowerShell and cmd\.exe do not run those `printf` examples as-is/);
assert.match(readme, /\[Console\]::Write\("\$\(\[char\]27\)\]777;title=work;titlebarColor=#2e7d32/);
assert.match(readme, /examples\/config\/runtime-appearance\.toml/);
assert.match(readme, /apply-runtime-appearance\.sh/);
assert.match(readme, /apply-runtime-appearance\.ps1/);
assert.match(readme, /apply-runtime-appearance\.bat/);
assert.match(readme, /\\a\\r\\n/);
assert.match(readme, /Runtime config application keeps the current shell session running/);
assert.match(readme, /window-state\.json/);
assert.match(readme, /known-issues\.en\.md/);
assert.match(readme, /Google Drive API or OAuth/);
assert.doesNotMatch(readme, /temporary read-only/);
assert.doesNotMatch(readme, /一時的なリモート出力取得/);
assert.match(readme, /docs\/debugging\.en\.md/);
assert.match(readmeJa, /docs\/debugging\.ja\.md/);
assert.match(readmeJa, /CONTRIBUTING\.ja\.md/);

const debuggingDocsEn = read('docs/debugging.en.md');
const debuggingDocsJa = read('docs/debugging.ja.md');
const contributingJa = read('CONTRIBUTING.ja.md');
assert.match(read('CONTRIBUTING.md'), /Verify Plugin activity UI/);
assert.match(read('CONTRIBUTING.md'), /examples\/plugins\/plugin-activity-test\.ts/);
assert.match(read('CONTRIBUTING.md'), /--plugin-uninstall plugin-activity-test\.ts/);
assert.match(contributingJa, /Plugin activity UIを実機確認する/);
assert.match(contributingJa, /--plugin-uninstall plugin-activity-test\.ts/);
const pluginActivityTest = read('examples/plugins/plugin-activity-test.ts');
assert.match(pluginActivityTest, /Test Plugin Activity Success/);
assert.match(pluginActivityTest, /Test Plugin Activity Error/);
assert.match(pluginActivityTest, /Intentional Plugin activity test error/);
assert.doesNotThrow(() => new Function(pluginActivityTest));
assert.match(debuggingDocsEn, /--dev --foreground --debug-keys --console-diagnostics/);
assert.match(debuggingDocsEn, /compositionstart\|compositionupdate\|compositionend/);
assert.match(debuggingDocsJa, /IME Composition Trace/);
assert.match(debuggingDocsJa, /--debug-keys/);
assert.match(contributingJa, /npm run check/);
assert.match(contributingJa, /docs\/debugging\.ja\.md/);

const configDocsEn = read('docs/config.en.md');
assert.match(configDocsEn, /\[window\]/);
assert.match(configDocsEn, /title = "fpasoterm"/);
assert.match(configDocsEn, /width = 1000/);
assert.match(configDocsEn, /height = 680/);
assert.match(configDocsEn, /titlebarColor = "#1565c0"/);
assert.match(configDocsEn, /titleLocked = true/);
assert.match(configDocsEn, /titleLocked` defaults to `true`/);
assert.match(configDocsEn, /shell-emitted title changes are ignored/);
assert.match(configDocsEn, /rememberBounds = true/);
assert.match(configDocsEn, /frame = false/);
assert.match(configDocsEn, /allowTransparency = true/);
assert.match(configDocsEn, /backgroundOpacity = 0\.65/);
assert.match(configDocsEn, /termName = "xterm-256color"/);
assert.match(configDocsEn, /encoding = "utf-8"/);
assert.match(configDocsEn, /fontSize = 14/);
assert.match(configDocsEn, /lineHeight = 1\.08/);
assert.match(configDocsEn, /terminal\.lineHeight/);
assert.match(configDocsEn, /minimumContrastRatio = 1/);
assert.match(configDocsEn, /selected ANSI and RGB colors/);
assert.match(configDocsEn, /rescaleOverlappingGlyphs = false/);
assert.match(configDocsEn, /half-width kana/);
assert.match(configDocsEn, /shell = ""/);
assert.match(configDocsEn, /kittyKeyboard = false/);
assert.match(configDocsEn, /pwsh\.exe/);
assert.match(configDocsEn, /PowerShell 7 \(`pwsh\.exe`\) is the default/);
assert.match(configDocsEn, /PowerShell\\7\\pwsh\.exe/);
assert.match(configDocsEn, /On Windows/);
assert.match(configDocsEn, /\.config\/fpasoterm\/bin\/fpasoterm/);
assert.match(configDocsEn, /\.local\/bin\/fpasoterm/);
assert.match(configDocsEn, /forwards every argument unchanged/);
assert.match(configDocsEn, /nested macOS GUI launch detaches/);
assert.doesNotMatch(configDocsEn, /duplicateWindowMs/);
assert.match(configDocsEn, /window-state\.json/);
assert.match(configDocsEn, /same table to be defined more than once/);
assert.match(configDocsEn, /OSC 777/);
assert.match(configDocsEn, /The following `printf` examples are for POSIX shells/);
assert.match(configDocsEn, /They do not run as-is in Windows PowerShell or cmd\.exe/);
assert.match(configDocsEn, /\[Console\]::Write\("\$\(\[char\]27\)\]777;title=work;titlebarColor=#2e7d32/);
assert.match(configDocsEn, /titlebarColor=#2e7d32/);
assert.match(configDocsEn, /opacity=0\.65/);
assert.match(configDocsEn, /examples\/config\/runtime-appearance\.toml/);
assert.match(configDocsEn, /apply-runtime-appearance\.sh/);
assert.match(configDocsEn, /apply-runtime-appearance\.ps1/);
assert.match(configDocsEn, /apply-runtime-appearance\.bat/);
assert.match(configDocsEn, /RUNTIME SAMPLE ACTIVE/);
assert.match(configDocsEn, /apply-default-appearance\.sh/);
assert.match(configDocsEn, /apply-default-appearance\.ps1/);
assert.match(configDocsEn, /apply-default-appearance\.bat/);
assert.match(configDocsEn, /\\a\\r\\n/);
assert.match(configDocsEn, /Settings that require a new PTY/);
assert.match(configDocsEn, /TERM=xterm-256color/);
assert.match(configDocsEn, /Use `kitten icat` or a direct Kitty graphics test/);
assert.match(configDocsEn, /stale pending frames are dropped/);
assert.match(configDocsEn, /\[sync\]/);
assert.match(configDocsEn, /provider = "folder"/);
assert.match(configDocsEn, /sync\.en\.md/);
assert.match(configDocsEn, /\[logging\]/);
assert.match(configDocsEn, /Ctrl\+Shift\+l/);
assert.match(configDocsEn, /Ctrl\+Shift\+s/);
// Configuration documentation only needs to describe the two log shortcuts
// that are deliberately passed through to terminal applications. `p` remains
// unassigned but is not a configuration shortcut.
assert.match(configDocsEn, /Ctrl\+Esc.*invalid/);
assert.match(configDocsEn, /Ctrl\+Alt\+Escape/);
assert.match(configDocsEn, /absolute path of the configuration/);
assert.match(configDocsEn, /--update-config/);
assert.match(configDocsEn, /--prune-config/);
assert.match(configDocsEn, /Delete All/);
assert.match(configDocsEn, /in-panel confirmation/);
assert.match(configDocsEn, /delete the selected stopped log/);
assert.match(configDocsEn, /readable terminal output with control sequences removed/);
assert.match(configDocsEn, /%USERPROFILE%/);
assert.match(configDocsEn, /\$HOME/);
assert.match(configDocsEn, /most portable form/);
assert.doesNotMatch(configDocsEn, /\[web[C]onsole\]/);
assert.match(configDocsEn, /log=start/);

const configDocsJa = read('docs/config.ja.md');
assert.match(configDocsJa, /全デフォルト/);
assert.match(configDocsJa, /\[window\]/);
assert.match(configDocsJa, /examples\/plugins/);
assert.match(configDocsJa, /title = "fpasoterm"/);
assert.match(configDocsJa, /titlebarColor = "#1565c0"/);
assert.match(configDocsJa, /titleLocked = true/);
assert.match(configDocsJa, /`titleLocked` は既定で `true`/);
assert.match(configDocsJa, /shell が送る title change は無視/);
assert.match(configDocsJa, /rememberBounds = true/);
assert.match(configDocsJa, /frame = false/);
assert.match(configDocsJa, /allowTransparency = true/);
assert.match(configDocsJa, /backgroundOpacity = 0\.65/);
assert.match(configDocsJa, /termName = "xterm-256color"/);
assert.match(configDocsJa, /lineHeight = 1\.08/);
assert.match(configDocsJa, /terminal\.lineHeight/);
assert.match(configDocsJa, /minimumContrastRatio = 1/);
assert.match(configDocsJa, /ANSI\/RGB色/);
assert.match(configDocsJa, /rescaleOverlappingGlyphs = false/);
assert.match(configDocsJa, /半角カタカナ/);
assert.match(configDocsJa, /shell = ""/);
assert.match(configDocsJa, /pwsh\.exe/);
assert.match(configDocsJa, /PowerShell 7 \(`pwsh\.exe`\) が利用可能な場合に既定 shell/);
assert.match(configDocsJa, /PowerShell\\7\\pwsh\.exe/);
assert.match(configDocsJa, /Windowsでは/);
assert.match(configDocsJa, /\.config\/fpasoterm\/bin\/fpasoterm/);
assert.match(configDocsJa, /全引数を変更せず転送/);
assert.match(configDocsJa, /新しいGUIを起動する場合は既定でprocessを切り離/);
assert.match(configDocsJa, /window-state\.json/);
assert.match(configDocsJa, /同じ table を複数回定義できません/);
assert.match(configDocsJa, /OSC 777/);
assert.match(configDocsJa, /`printf` 例は POSIX shell/);
assert.match(configDocsJa, /PowerShell や cmd\.exe ではそのまま使えません/);
assert.match(configDocsJa, /\[Console\]::Write\("\$\(\[char\]27\)\]777;title=work;titlebarColor=#2e7d32/);
assert.match(configDocsJa, /titlebarColor=#2e7d32/);
assert.match(configDocsJa, /opacity=0\.65/);
assert.match(configDocsJa, /examples\/config\/runtime-appearance\.toml/);
assert.match(configDocsJa, /apply-runtime-appearance\.sh/);
assert.match(configDocsJa, /apply-runtime-appearance\.ps1/);
assert.match(configDocsJa, /apply-runtime-appearance\.bat/);
assert.match(configDocsJa, /RUNTIME SAMPLE ACTIVE/);
assert.match(configDocsJa, /apply-default-appearance\.sh/);
assert.match(configDocsJa, /apply-default-appearance\.ps1/);
assert.match(configDocsJa, /apply-default-appearance\.bat/);
assert.match(configDocsJa, /\\a\\r\\n/);
assert.match(configDocsJa, /現在の shell session は維持されます/);
assert.match(configDocsJa, /TERM=xterm-256color/);
assert.match(configDocsJa, /\[sync\]/);
assert.match(configDocsJa, /provider = "folder"/);
assert.match(configDocsJa, /sync\.ja\.md/);
assert.match(configDocsJa, /\[logging\]/);
assert.match(configDocsJa, /Ctrl\+Shift\+l/);
assert.match(configDocsJa, /Ctrl\+Shift\+s/);
assert.match(configDocsJa, /Ctrl\+Esc.*無効/);
assert.match(configDocsJa, /Ctrl\+Alt\+Escape/);
assert.match(configDocsJa, /設定ファイルの絶対path/);
assert.match(configDocsJa, /--update-config/);
assert.match(configDocsJa, /--prune-config/);
assert.match(configDocsJa, /Delete All/);
assert.match(configDocsJa, /log panel 内の確認/);
assert.match(configDocsJa, /選択した停止済み log/);
assert.match(configDocsJa, /制御シーケンスを除去した readable terminal output/);
assert.match(configDocsJa, /%USERPROFILE%/);
assert.match(configDocsJa, /\$HOME/);
assert.match(configDocsJa, /最も扱いやすい指定/);
assert.doesNotMatch(configDocsJa, /\[web[C]onsole\]/);
assert.match(configDocsJa, /log=start/);

const knownIssuesEn = read('docs/known-issues.en.md');
assert.match(knownIssuesEn, /ChromeOS\/Baguette Window Position/);
assert.match(knownIssuesEn, /restores window size only/);
assert.match(knownIssuesEn, /future task/);
assert.match(knownIssuesEn, /WEBKIT_DISABLE_DMABUF_RENDERER=1/);

const knownIssuesJa = read('docs/known-issues.ja.md');
assert.match(knownIssuesJa, /ChromeOS\/Baguette のウィンドウ位置/);
assert.match(knownIssuesJa, /window size のみ復元/);
assert.match(knownIssuesJa, /今後の課題/);
assert.match(knownIssuesJa, /WEBKIT_DISABLE_DMABUF_RENDERER=1/);

const specEn = read('docs/spec.en.md');
assert.doesNotMatch(specEn, removedTemporaryHttpUiPattern);
assert.match(specEn, /OSC 52 copy requests/);
assert.match(specEn, /selected terminal text/);
assert.match(specEn, /hamburger window menu contains `Log Start/);
assert.match(specEn, /no global shortcut/);
assert.match(specEn, /Ctrl\+Shift\+l.*passed through to terminal applications/);
assert.match(specEn, /`Ctrl\+Shift\+p` is unassigned/);
assert.match(specEn, /`Ctrl\+Shift\+m` opens the window menu/);
assert.match(specEn, /`Help \(\^h\)` item or `Ctrl\+Shift\+h`/);
assert.match(specEn, /`Kill \(\^k\)`, `Copy \(\^c\)`, and `Paste \(\^v\)`/);
assert.match(specEn, /On Unix, `Kill \(\^k\)` or `Ctrl\+Shift\+k` sends `SIGKILL` to the foreground PTY process group/);
assert.match(specEn, /On Windows, it force-terminates descendants of the terminal shell/);
assert.match(specEn, /diagnostics and log panel textareas/);
assert.match(specEn, /Terminal paste first reads the WebView clipboard API/);
assert.match(specEn, /otherwise it pastes/);
assert.match(specEn, /Pane-specific logging is delegated to multiplexers/);

const specJa = read('docs/spec.ja.md');
assert.doesNotMatch(specJa, removedTemporaryHttpUiPattern);
assert.match(specJa, /OSC 52 copy request/);
assert.match(specJa, /選択した terminal text/);
assert.match(specJa, /hamburger の window menu には `Log Start/);
assert.match(specJa, /global shortcutを設けず/);
assert.match(specJa, /Ctrl\+Shift\+l.*terminal applicationへ渡し/);
assert.match(specJa, /`Ctrl\+Shift\+p` は将来のcommand palette用に未割り当て/);
assert.match(specJa, /`Ctrl\+Shift\+m` で window menu を開き/);
assert.match(specJa, /`Help \(\^h\)` または `Ctrl\+Shift\+h`/);
assert.match(specJa, /`Kill \(\^k\)`、`Copy \(\^c\)`、`Paste \(\^v\)`/);
assert.match(specJa, /`Ctrl\+Shift\+k` が前景 PTY process group に `SIGKILL` を送ります/);
assert.match(specJa, /Windowsではterminal shellの子孫processを深い順に強制終了/);
assert.match(specJa, /diagnostics \/ log panel の textarea/);
assert.match(specJa, /terminal paste は、user gesture中のWebView clipboard APIを先に読み/);
assert.match(specJa, /selection がない場合は paste/);
assert.match(specJa, /pane 単位の log は tmux/);

const prReviewEn = read('docs/pr-review.en.md');
assert.match(prReviewEn, /Ordinary pull requests do not include release artifacts/);
assert.match(prReviewEn, /gh pr checkout <number>/);
assert.match(prReviewEn, /fpasoterm\.exe --help/);
assert.match(prReviewEn, /Do not use tag release assets as substitutes for PR artifacts/);
assert.match(prReviewEn, /pull_request/);

const prReviewJa = read('docs/pr-review.ja.md');
assert.match(prReviewJa, /通常の pull request には/);
assert.match(prReviewJa, /gh pr checkout <number>/);
assert.match(prReviewJa, /fpasoterm\.exe --help/);
assert.match(prReviewJa, /tag release asset は PR artifact の代わりには使いません/);
assert.match(prReviewJa, /pull_request/);

const samplePlugin = read('examples/plugins/hello.ts');
assert.match(samplePlugin, /fpasotermPluginApi/);
assert.match(samplePlugin, /onReady/);
assert.match(samplePlugin, /hello\.ts loaded/);
assert.match(samplePlugin, /@fpasoterm-plugin version: 1\.0\.0/);

// Executes each public sample in isolation with the supported renderer API.
// This catches syntax and lifecycle regressions before users copy a sample.
function runSamplePlugin(relativePath) {
  const output = [];
  const logs = [];
  const readyCallbacks = [];
  const commands = new Map();
  const api = {
    version: '1.5.6-test',
    terminal: {
      options: {},
      write: (value) => output.push(value),
      writeln: (value) => output.push(value),
      focus: () => {},
    },
    fitAddon: { fit: () => {} },
    config: {
      window: { width: 900, height: 700 },
      terminal: { theme: { background: '#000000' } },
      plugins: { enabled: ['plugins/hello.ts'] },
    },
    log: (message) => logs.push(message),
    getOfficialPluginIndex: async () => [],
    onReady: (callback) => readyCallbacks.push(callback),
    registerCommand: (id, title, handler) => commands.set(id, { title, handler }),
  };
  vm.runInNewContext(read(relativePath), { window: { fpasotermPluginApi: api } }, { filename: relativePath });
  readyCallbacks.forEach((callback) => callback());
  return { api, commands, logs, output };
}

const helloPluginRun = runSamplePlugin('examples/plugins/hello.ts');
assert.deepEqual(helloPluginRun.output, ['', '[fpasoterm plugin] hello.ts loaded']);
assert.deepEqual(helloPluginRun.logs, ['hello.ts loaded']);
assert.equal(helloPluginRun.commands.get('hello.show').title, 'Show Hello Banner');

const themePluginRun = runSamplePlugin('examples/plugins/theme.ts');
assert.equal(themePluginRun.api.terminal.options.theme.background, 'rgba(8, 42, 48, 0.86)');
assert.match(themePluginRun.output.join('\n'), /theme\.ts applied the teal sample palette/);
assert.equal(themePluginRun.commands.get('theme.apply-teal').title, 'Apply Teal Theme');

const welcomePluginRun = runSamplePlugin('examples/plugins/welcome-banner.ts');
assert.match(welcomePluginRun.output.join('\n'), /Welcome banner plugin is active/);
assert.equal(welcomePluginRun.commands.get('welcome-banner.show').title, 'Show Welcome Banner');

const statusPluginRun = runSamplePlugin('examples/plugins/status-banner.ts');
assert.equal(statusPluginRun.commands.get('status-banner.show').title, 'Show Plugin Status');
statusPluginRun.commands.get('status-banner.show').handler();
assert.match(statusPluginRun.output.join('\n'), /Status: 900x700, enabled plugins: 1/);

const pluginDocsEn = read('docs/plugins.en.md');
assert.match(pluginDocsEn, /\[plugins\]/);
assert.match(pluginDocsEn, /User\/plugins/);
assert.match(pluginDocsEn, /fpasoterm-plugin\.d\.ts/);
assert.match(pluginDocsEn, /local files that you trust/);
assert.match(pluginDocsEn, /--plugin-list/);
assert.match(pluginDocsEn, /--plugins-list/);
assert.match(pluginDocsEn, /--plugin-uninstall/);
assert.match(pluginDocsEn, /registerCommand/);
assert.match(pluginDocsEn, /--plugin-run/);
assert.match(pluginDocsEn, /plugin\/path:command-id/);
assert.match(pluginDocsEn, /@fpasoterm-plugin version/);
assert.match(pluginDocsEn, /openVncBridge\(\)[\s\S]*system-root certificate/);
assert.match(pluginDocsEn, /openRdpBridge\(\)[\s\S]*RDCleanPath/);
assert.match(pluginDocsEn, /openRdpBridge\(\)[\s\S]*tcp:\/\/host:port/);

const pluginDocsJa = read('docs/plugins.ja.md');
assert.match(pluginDocsJa, /\[plugins\]/);
assert.match(pluginDocsJa, /User\/plugins/);
assert.match(pluginDocsJa, /fpasoterm-plugin\.d\.ts/);
assert.match(pluginDocsJa, /信頼できるローカル file/);
assert.match(pluginDocsJa, /--plugin-list/);
assert.match(pluginDocsJa, /--plugins-list/);
assert.match(pluginDocsJa, /--plugin-uninstall/);
assert.match(pluginDocsJa, /registerCommand/);
assert.match(pluginDocsJa, /--plugin-run/);
assert.match(pluginDocsJa, /plugin\/path:command-id/);
assert.match(pluginDocsJa, /@fpasoterm-plugin version/);
assert.match(pluginDocsJa, /openVncBridge\(\)[\s\S]*trust store/);
assert.match(pluginDocsJa, /openRdpBridge\(\)[\s\S]*RDCleanPath/);
assert.match(pluginDocsJa, /openRdpBridge\(\)[\s\S]*tcp:\/\/host:port/);

const welcomeBannerPlugin = read('examples/plugins/welcome-banner.ts');
assert.match(welcomeBannerPlugin, /fpasotermPluginApi/);
assert.match(welcomeBannerPlugin, /Welcome banner plugin is active/);
assert.match(welcomeBannerPlugin, /onReady/);
assert.match(welcomeBannerPlugin, /@fpasoterm-plugin version: 1\.0\.0/);

const statusBannerPlugin = read('examples/plugins/status-banner.ts');
assert.match(statusBannerPlugin, /fpasotermPluginApi/);
assert.match(statusBannerPlugin, /enabled plugins/);
assert.match(statusBannerPlugin, /registerCommand/);
assert.match(statusBannerPlugin, /@fpasoterm-plugin version: 1\.0\.0/);

const sampleConfig = read('examples/config/with-plugins.toml');
assert.match(sampleConfig, /\[plugins\]/);
assert.match(sampleConfig, /plugins\/hello\.ts/);
assert.match(sampleConfig, /shell = ""/);
assert.match(sampleConfig, /titlebarColor = "#1565c0"/);
assert.match(sampleConfig, /backgroundOpacity = 0\.65/);
assert.match(sampleConfig, /lineHeight = 1/);
assert.match(sampleConfig, /termName = "xterm-256color"/);


const syncConfig = read('examples/config/sync-folder.toml');
assert.match(syncConfig, /\[sync\]/);
assert.match(syncConfig, /enabled = true/);
assert.match(syncConfig, /Google Drive/);
assert.match(syncConfig, /maxBytes = 1048576/);
assert.match(syncConfig, /\[logging\]/);
assert.match(syncConfig, /fpasoterm-sync\/logs/);

const syncDocsEn = read('docs/sync.en.md');
assert.match(syncDocsEn, /Google Drive API/);
assert.match(syncDocsEn, /OAuth/);
assert.match(syncDocsEn, /fpasoterm --setup-sync/);
assert.match(syncDocsEn, /node \.\\bin\\fpasoterm --setup-sync/);
assert.match(syncDocsEn, /node bin\\fpasoterm --setup-sync/);
assert.match(syncDocsEn, /--sync-status/);
assert.match(syncDocsEn, /--sync-clean/);
assert.match(syncDocsEn, /--sync-diagnostics/);
assert.match(syncDocsEn, /fpasoterm --broadcast "git status"/);
assert.match(syncDocsEn, /--broadcast-target/);
assert.match(syncDocsEn, /--broadcast-sync/);
assert.match(syncDocsEn, /commandSecret/);
assert.match(syncDocsEn, /HMAC-SHA-256/);
assert.match(syncDocsEn, /candidate number/);
assert.match(syncDocsEn, /Sync Channel/);
assert.match(syncDocsEn, /same `path` and the same `channel`/);
assert.match(syncDocsEn, /chromeos-test/);
assert.match(syncDocsEn, /Share with Linux/);
assert.match(syncDocsEn, /\/mnt\/chromeos\/shared\/GoogleDrive\/MyDrive\/shared\/fpasoterm-sync/);
assert.match(syncDocsEn, /\/mnt\/chromeos\/shared\/GoogleDrive\/MyDrive\/temp\/fpasoterm-sync/);
assert.match(syncDocsEn, /renaming `test` to `temp`/);
assert.match(syncDocsEn, /Share with Linux` again/);
assert.match(syncDocsEn, /\/mnt\/shared\/GoogleDrive\/MyDrive\/shared\/fpasoterm-sync/);
assert.match(syncDocsEn, /\/mnt\/chromeos\/GoogleDrive\/MyDrive\/shared\/fpasoterm-sync/);
assert.match(syncDocsEn, /GoogleDrive-<account>/);
assert.match(syncDocsEn, /G:\\My Drive\\fpasoterm-sync/);
assert.match(syncDocsEn, /G:\\マイドライブ\\fpasoterm-sync/);
assert.match(syncDocsEn, /Test-Path 'G:\\My Drive'/);
assert.match(syncDocsEn, /rclone mount/);
assert.doesNotMatch(syncDocsEn, /clipboard\.json/);
assert.match(syncDocsEn, /diagnostics\.json/);
assert.doesNotMatch(syncDocsEn, /Copy Selection/);
assert.doesNotMatch(syncDocsEn, /Pull to Clipboard/);
assert.doesNotMatch(syncDocsEn, /Write Diagnostics/);
assert.match(syncDocsEn, /debounced diagnostics snapshot/);
assert.match(syncDocsEn, /sync\.enabled = false/);
assert.match(syncDocsEn, /not the terminal output log/);
assert.doesNotMatch(syncDocsEn, /titlebar shows a compact `Sync:` status/);
assert.match(syncDocsEn, /Ctrl\+Shift\+l/);
assert.match(syncDocsEn, /Ctrl\+Shift\+s/);
assert.match(syncDocsEn, /Delete All/);
assert.match(syncDocsEn, /in-panel confirmation/);
assert.match(syncDocsEn, /delete the selected stopped log/);
assert.match(syncDocsEn, /press `Ctrl\+Shift\+c`/);
assert.match(syncDocsEn, /same clipboard path/);
assert.match(syncDocsEn, /tmux capture-pane/);
assert.match(syncDocsEn, /Store terminal output logs in the sync folder/);
assert.match(syncDocsEn, /Terminal log directory/);
assert.doesNotMatch(syncDocsEn, /Synced terminal log directory/);
assert.match(syncDocsEn, /G:\\マイドライブ\\fpasoterm-sync\\logs/);
assert.match(syncDocsEn, /That is still a local Windows path/);
assert.match(syncDocsEn, /%USERPROFILE%/);
assert.match(syncDocsEn, /explicit per-OS paths/);
assert.match(syncDocsEn, /log=start/);

const syncDocsJa = read('docs/sync.ja.md');
assert.match(syncDocsJa, /Google Drive API/);
assert.match(syncDocsJa, /OAuth/);
assert.match(syncDocsJa, /fpasoterm --setup-sync/);
assert.match(syncDocsJa, /node \.\\bin\\fpasoterm --setup-sync/);
assert.match(syncDocsJa, /node bin\\fpasoterm --setup-sync/);
assert.match(syncDocsJa, /--sync-status/);
assert.match(syncDocsJa, /--sync-clean/);
assert.match(syncDocsJa, /--sync-diagnostics/);
assert.match(syncDocsJa, /fpasoterm --broadcast "git status"/);
assert.match(syncDocsJa, /--broadcast-target/);
assert.match(syncDocsJa, /--broadcast-sync/);
assert.match(syncDocsJa, /commandSecret/);
assert.match(syncDocsJa, /HMAC-SHA-256/);
assert.match(syncDocsJa, /候補番号/);
assert.match(syncDocsJa, /Sync channel/);
assert.match(syncDocsJa, /同じ `path` と同じ `channel`/);
assert.match(syncDocsJa, /chromeos-test/);
assert.match(syncDocsJa, /Share with Linux/);
assert.match(syncDocsJa, /\/mnt\/chromeos\/shared\/GoogleDrive\/MyDrive\/shared\/fpasoterm-sync/);
assert.match(syncDocsJa, /\/mnt\/chromeos\/shared\/GoogleDrive\/MyDrive\/temp\/fpasoterm-sync/);
assert.match(syncDocsJa, /`test` から `temp` へ rename/);
assert.match(syncDocsJa, /`Linux と共有` を実行/);
assert.match(syncDocsJa, /\/mnt\/shared\/GoogleDrive\/MyDrive\/shared\/fpasoterm-sync/);
assert.match(syncDocsJa, /\/mnt\/chromeos\/GoogleDrive\/MyDrive\/shared\/fpasoterm-sync/);
assert.match(syncDocsJa, /GoogleDrive-<account>/);
assert.match(syncDocsJa, /G:\\My Drive\\fpasoterm-sync/);
assert.match(syncDocsJa, /G:\\マイドライブ\\fpasoterm-sync/);
assert.match(syncDocsJa, /Test-Path 'G:\\My Drive'/);
assert.match(syncDocsJa, /rclone mount/);
assert.doesNotMatch(syncDocsJa, /Copy Selection/);
assert.doesNotMatch(syncDocsJa, /Pull to Clipboard/);
assert.doesNotMatch(syncDocsJa, /Write Diagnostics/);
assert.match(syncDocsJa, /diagnostics snapshot/);
assert.match(syncDocsJa, /sync\.enabled = false/);
assert.match(syncDocsJa, /terminal output log ではありません/);
assert.doesNotMatch(syncDocsJa, /titlebar に `Sync:` status が表示されます/);
assert.doesNotMatch(syncDocsJa, /clipboard\.json/);
assert.match(syncDocsJa, /diagnostics\.json/);
assert.match(syncDocsJa, /Ctrl\+Shift\+l/);
assert.match(syncDocsJa, /Ctrl\+Shift\+s/);
assert.match(syncDocsJa, /Delete All/);
assert.match(syncDocsJa, /log panel 内の確認/);
assert.match(syncDocsJa, /選択した停止済み log/);
assert.match(syncDocsJa, /`Ctrl\+Shift\+c` を押す/);
assert.match(syncDocsJa, /同じ clipboard 経路/);
assert.match(syncDocsJa, /tmux capture-pane/);
assert.match(syncDocsJa, /Store terminal output logs in the sync folder/);
assert.match(syncDocsJa, /Terminal log directory/);
assert.doesNotMatch(syncDocsJa, /Synced terminal log directory/);
assert.match(syncDocsJa, /G:\\マイドライブ\\fpasoterm-sync\\logs/);
assert.match(syncDocsJa, /Windows 上のローカル path/);
assert.match(syncDocsJa, /%USERPROFILE%/);
assert.match(syncDocsJa, /各 OS ごとの実 path/);
assert.match(syncDocsJa, /log=start/);

const securityDocsEn = read('docs/security.en.md');
const securityDocsJa = read('docs/security.ja.md');
assert.match(securityDocsEn, /HMAC-SHA-256/);
assert.match(securityDocsEn, /Local plugins/);
assert.match(securityDocsEn, /cargo audit/);
assert.match(securityDocsJa, /HMAC-SHA-256/);
assert.match(securityDocsJa, /Local plugin/);
assert.match(securityDocsJa, /cargo audit/);

const runtimeConfig = read('examples/config/runtime-appearance.toml');
assert.match(runtimeConfig, /title = "RUNTIME SAMPLE ACTIVE"/);
assert.match(runtimeConfig, /POSIX shell/);
assert.match(runtimeConfig, /apply-runtime-appearance\.ps1 or \.bat/);
assert.match(runtimeConfig, /titlebarColor = "#d81b60"/);
assert.match(runtimeConfig, /# fontSize = 18/);
assert.match(runtimeConfig, /# width = 1180/);
assert.match(runtimeConfig, /backgroundOpacity = 0\.95/);
assert.match(runtimeConfig, /background = "#32004f"/);
assert.match(runtimeConfig, /foreground = "#fff176"/);
assert.match(runtimeConfig, /cursor = "#00e5ff"/);

const runtimeApplyScript = read('examples/apply-runtime-appearance.sh');
assert.match(runtimeApplyScript, /runtime-appearance\.toml/);
assert.match(runtimeApplyScript, /printf '\\033\]777;config=%s\\a\\r\\n'/);

const runtimeApplyPowerShell = read('examples/apply-runtime-appearance.ps1');
assert.match(runtimeApplyPowerShell, /runtime-appearance\.toml/);
assert.match(runtimeApplyPowerShell, /\[Console\]::Write/);
assert.match(runtimeApplyPowerShell, /`e\]777;config=\$ConfigPath`a`r`n/);

const runtimeApplyBatch = read('examples/apply-runtime-appearance.bat');
assert.match(runtimeApplyBatch, /runtime-appearance\.toml/);
assert.match(runtimeApplyBatch, /powershell\.exe -NoProfile -ExecutionPolicy Bypass/);
assert.match(runtimeApplyBatch, /\[char\]27/);
assert.match(runtimeApplyBatch, /\[char\]7/);

const defaultConfig = read('examples/config/default-appearance.toml');
assert.match(defaultConfig, /title = "fpasoterm"/);
assert.match(defaultConfig, /POSIX shell/);
assert.match(defaultConfig, /apply-default-appearance\.ps1 or \.bat/);
assert.match(defaultConfig, /titlebarColor = "#1565c0"/);
assert.match(defaultConfig, /backgroundOpacity = 0\.65/);
assert.match(defaultConfig, /lineHeight = 1/);
assert.match(defaultConfig, /minimumContrastRatio = 1/);
assert.match(defaultConfig, /rescaleOverlappingGlyphs = false/);
assert.match(defaultConfig, /background = "rgba\(16, 19, 23, 0\.65\)"/);
assert.match(defaultConfig, /foreground = "#e8edf2"/);
assert.match(defaultConfig, /cursor = "#f5d76e"/);
assert.match(defaultConfig, /\[keybindings\]/);
assert.match(defaultConfig, /prefix = "Mod\+Shift"/);
assert.doesNotMatch(defaultConfig, /logShow =/);
assert.doesNotMatch(defaultConfig, /logToggle =/);
assert.doesNotMatch(defaultConfig, /logMenu =/);
assert.match(defaultConfig, /newWindow = "n"/);

const minimalConfig = read('examples/config/minimal.toml');
assert.match(minimalConfig, /\[keybindings\]/);
assert.match(minimalConfig, /prefix = "Mod\+Shift"/);
assert.match(minimalConfig, /tile = "T"/);

const defaultApplyScript = read('examples/apply-default-appearance.sh');
assert.match(defaultApplyScript, /default-appearance\.toml/);
assert.match(defaultApplyScript, /printf '\\033\]777;config=%s\\a\\r\\n'/);

const defaultApplyPowerShell = read('examples/apply-default-appearance.ps1');
assert.match(defaultApplyPowerShell, /default-appearance\.toml/);
assert.match(defaultApplyPowerShell, /\[Console\]::Write/);
assert.match(defaultApplyPowerShell, /`e\]777;config=\$ConfigPath`a`r`n/);

const defaultApplyBatch = read('examples/apply-default-appearance.bat');
assert.match(defaultApplyBatch, /default-appearance\.toml/);
assert.match(defaultApplyBatch, /powershell\.exe -NoProfile -ExecutionPolicy Bypass/);
assert.match(defaultApplyBatch, /\[char\]27/);
assert.match(defaultApplyBatch, /\[char\]7/);

const pluginTypes = read('docs/fpasoterm-plugin.d.ts');
assert.match(pluginTypes, /fpasotermPluginApi/);
assert.doesNotMatch(pluginTypes, /duplicateWindowMs/);
assert.match(pluginTypes, /version: string/);
assert.match(pluginTypes, /terminalGraphics: boolean/);
assert.match(read('src/renderer/renderer.js'), /terminalGraphics: Boolean\(imageAddon \|\| sixelImageAddon\)/);
assert.match(pluginTypes, /onReady:/);
assert.match(pluginTypes, /registerCommand:/);
assert.match(pluginTypes, /minimize: \(\) => void/);
assert.match(pluginTypes, /restore: \(\) => void/);
assert.match(pluginTypes, /onVisibilityChange:/);
assert.match(pluginTypes, /plugin-run/);
assert.match(read('src/renderer/renderer.js'), /normalizePluginCommandOwner/);
assert.match(read('src/renderer/renderer.js'), /resolvePluginCommand/);
assert.match(pluginTypes, /getOfficialPluginIndex:/);
assert.match(pluginTypes, /readClipboard:/);
assert.match(pluginTypes, /writeClipboard:/);
assert.match(pluginTypes, /getSyncStatus:/);
assert.match(pluginTypes, /cleanSync:/);
assert.match(pluginTypes, /getSshfsStatus:/);
assert.match(pluginTypes, /mountSshfs:/);
assert.match(pluginTypes, /unmountSshfs:/);
assert.match(pluginTypes, /unmountAllSshfs:/);
assert.match(pluginTypes, /forgetSshfs:/);
assert.match(pluginTypes, /insertTerminalText:/);
assert.match(pluginTypes, /sendTerminalShortcut:/);
assert.match(read('src/renderer/renderer.js'), /function insertPluginTerminalText\(text\)/);
assert.match(read('src/renderer/plugin-terminal-input.js'), /insertTerminalText does not accept control characters/);
assert.match(read('src/renderer/renderer.js'), /insertTerminalText: \(text\) => insertPluginTerminalText\(text\)/);
assert.match(read('src/renderer/renderer.js'), /sendTerminalShortcut: \(shortcut\) => sendPluginTerminalShortcut\(shortcut\)/);
assert.match(read('src/renderer/index.html'), /id="terminal-graphics-zoom-out"/);
assert.match(read('src/renderer/index.html'), /id="terminal-graphics-zoom-in"/);
assert.match(read('src/renderer/index.html'), /id="terminal-graphics-zoom-50"/);
assert.match(read('src/renderer/index.html'), /id="terminal-graphics-zoom-100"/);
assert.match(read('src/renderer/renderer.js'), /onActiveChange: handleTerminalGraphicsActiveChange/);
assert.match(read('src/renderer/renderer.js'), /terminalGraphicsHideTimer = setTimeout\([\s\S]*?setTerminalGraphicsZoomVisible\(false\);[\s\S]*?250\);/);
assert.doesNotMatch(read('src/renderer/renderer.js'), /if \(containsKittyGraphics && !terminalGraphicsControlsSuppressed\)/);
assert.match(read('src/renderer/renderer.js'), /function handleTerminalGraphicsActiveChange\(active\)[\s\S]*?if \(!terminalGraphicsControlsSuppressed\) setTerminalGraphicsZoomVisible\(true\)/);
assert.match(read('src/renderer/renderer.js'), /if \(open\) terminalGraphicsZoom100Button\.focus\(\)/);
assert.match(read('src/renderer/renderer.js'), /event\.code === 'KeyQ'[\s\S]*?terminalGraphicsControlsSuppressed = true;[\s\S]*?imageAddon\?\.reset\?\.\(\);[\s\S]*?setTerminalGraphicsZoomVisible\(false\)/);
assert.match(read('src/renderer/renderer.js'), /\(\?:47\|1047\|1049\)h[\s\S]*?terminalGraphicsControlsSuppressed = false/);
assert.match(read('src/renderer/renderer.js'), /function suspendTerminalLinkHandlers\(\)[\s\S]*?terminalWebLinksAddon\?\.dispose\?\.\(\)/);
assert.match(read('src/renderer/renderer.js'), /if \(visible\) suspendTerminalLinkHandlers\(\)/);
assert.match(pluginTypes, /openExternalUrl:/);
assert.match(read('src/renderer/index.html'), /id="updates-download-link"/);
assert.match(pluginTypes, /selectLocalAsset:/);
assert.match(pluginTypes, /openCanvasOverlay:/);
assert.match(pluginTypes, /openWebPanel:/);
assert.match(pluginTypes, /allowed-tcp-targets[\s\S]*openVncBridge:/);
assert.match(pluginTypes, /system trust roots[\s\S]*openVncBridge:/);
assert.match(pluginTypes, /RDCleanPath[\s\S]*openRdpBridge:/);
assert.match(pluginTypes, /tcp:\/\/host:port[\s\S]*openRdpBridge:/);
assert.doesNotThrow(() => new Function(read('examples/plugins/local-asset-canvas.ts')));

const renderer = read('src/renderer/renderer.js');
const pluginCanvasOverlayRenderer = renderer.slice(
  renderer.indexOf('function openPluginCanvasOverlay'),
  renderer.indexOf('function openPluginElementOverlay'),
);
const pluginElementOverlayRenderer = renderer.slice(
  renderer.indexOf('function openPluginElementOverlay'),
  renderer.indexOf('function pluginModalPrompt'),
);
const pluginWebPanelRenderer = renderer.slice(
  renderer.indexOf('function openPluginWebPanel'),
  renderer.indexOf('async function loadPlugins'),
);
for (const pluginOverlayRenderer of [
  pluginCanvasOverlayRenderer,
  pluginElementOverlayRenderer,
  pluginWebPanelRenderer,
]) {
  assert.doesNotMatch(pluginOverlayRenderer, /overlay\.addEventListener\('click'/);
  assert.doesNotMatch(pluginOverlayRenderer, /overlay\.onclick = \(event\)/);
  assert.doesNotMatch(pluginOverlayRenderer, /dialog\.addEventListener\('keydown'/);
}
assert.match(pluginElementOverlayRenderer, /sole way this overlay is dismissed/);
assert.match(pluginCanvasOverlayRenderer, /explicit click on its Close control only/);
assert.match(pluginCanvasOverlayRenderer, /closeButton\.tabIndex = -1/);
assert.match(pluginElementOverlayRenderer, /closeButton\.tabIndex = -1/);
assert.match(pluginWebPanelRenderer, /closeButton\.tabIndex = -1/);
assert.match(renderer, /const onClose = typeof resolved\.onClose === 'function'/);
assert.match(renderer, /if \(onClose\)[\s\S]*onClose\(\)[\s\S]*overlay\.remove\(\)/);
const embeddedDefaultConfig = read('src-tauri/default-config.toml');
assert.doesNotMatch(embeddedDefaultConfig, /logShow =/);
assert.doesNotMatch(embeddedDefaultConfig, /logToggle =/);
assert.doesNotMatch(embeddedDefaultConfig, /logMenu =/);
assert.match(renderer, /function terminalBroadcastFocusItems\(\)/);
assert.match(renderer, /function focusTerminalBroadcastItem\(delta\)/);
assert.match(renderer, /function terminalBroadcastFocusLabel\(element\)/);
assert.match(renderer, /function updateTerminalBroadcastFocusStatus\(element\)/);
assert.match(renderer, /function terminalBroadcastSubmitKeyEvent\(\)/);
assert.match(renderer, /function shouldAppendTerminalBroadcastEnter\(text\)/);
assert.match(renderer, /terminal:broadcast-key/);
assert.match(renderer, /key: 'Enter', code: 'Enter', shiftKey: false/);
assert.match(renderer, /function handleTerminalBroadcastKeyboard\(event\)/);
assert.match(renderer, /event\.key === 'Enter' && event\.shiftKey && !event\.isComposing/);
assert.match(renderer, /function enableCheckboxKeyboardToggle\(checkbox\)/);
assert.match(renderer, /\[' ', 'Enter'\]\.includes\(event\.key\)/);
assert.match(renderer, /enableCheckboxKeyboardToggle\(terminalBroadcastSync\)/);
assert.match(renderer, /enableCheckboxKeyboardToggle\(checkbox\)/);
assert.match(renderer, /decodeTerminalBroadcastControls\(normalizePasteText\(rawText\)\.replace\(\/\\r\+\$\/, ''\)\)/);
assert.match(renderer, /registerPluginReadyCallback/);
assert.match(renderer, /notifyPluginsReady/);
assert.match(renderer, /schedulePluginsReadyAfterTerminalOutput/);
assert.match(renderer, /pluginReadyGeneration/);
assert.match(renderer, /registerPluginCommand/);
assert.match(renderer, /getPluginCatalog: \(\) => invoke\('plugin_catalog'\)/);
assert.match(renderer, /getOfficialPluginIndex: \(\) => window\.fpasoterm\.getPluginCatalog\(\)/);
assert.match(renderer, /readClipboard: async \(\) => \{/);
assert.match(renderer, /async \(\) => navigator\.clipboard\?\.readText\?\.\(\) \|\| ''/);
assert.match(renderer, /async \(\) => window\.fpasoterm\.readClipboard\(\)/);
assert.match(renderer, /writeClipboard: async \(text\) => \{/);
assert.match(renderer, /await writeClipboardText\(String\(text \|\| ''\)\)/);
assert.match(renderer, /writeOsc52Clipboard: \(text\) => invoke\('clipboard_write_osc52', \{ text \}\)/);
assert.match(renderer, /openExternalUrl: \(url\) => window\.fpasoterm\.openExternalUrl\(url\)/);
assert.match(renderer, /updatesDownloadLink\?\.addEventListener\('click'/);
assert.match(renderer, /opened latest downloads/);
assert.match(renderer, /Let the native WebView create a paste event first/);
assert.match(renderer, /terminal paste fallback failed/);
assert.match(renderer, /latest OSC 52 text copied to host clipboard/);
assert.match(renderer, /terminalCopyLastOsc52Button\.textContent = 'Copied'/);
assert.match(renderer, /Keep the menu open so the explicit clipboard action has visible feedback/);
assert.match(renderer, /function scheduleDiagnosticRender/);
assert.match(renderer, /requestAnimationFrame\(\(\) =>/);
assert.match(renderer, /selectLocalAsset: \(options\) => selectPluginLocalAsset\(options\)/);
assert.match(renderer, /openCanvasOverlay: \(options\) => openPluginCanvasOverlay\(options\)/);
assert.match(renderer, /openWebPanel: \(options\) => openPluginWebPanel\(options, plugin\?\.allowedOrigins\)/);
assert.match(renderer, /const supportedPluginPanelOrigins = new Set/);
assert.match(renderer, /web panel origin is not permitted/);
assert.match(read('src-tauri/tauri.conf.json'), /frame-src https:\/\/www\.youtube\.com https:\/\/www\.youtube-nocookie\.com/);
assert.match(read('src-tauri/tauri.conf.json'), /http:\/\/127\.0\.0\.1:\*/);
assert.match(renderer, /pluginWebPanelFrameUrl/);
assert.match(renderer, /const confirmClose = resolvedOptions\.confirmClose === true/);
assert.match(renderer, /fpasoterm-plugin-canvas-close-confirmation/);
assert.match(renderer, /closeConfirmationMessage\.textContent = `Close \$\{title\}\?`/);
assert.match(renderer, /dialog\.classList\.add\('is-confirming'\)/);
assert.match(renderer, /is-confirming > header > button \{ display: none; \}/);
assert.match(renderer, /fpasoterm-plugin-canvas-close-confirmation\[hidden\] \{ display: none !important; \}/);
assert.match(read('src-tauri/tauri.conf.json'), /'wasm-unsafe-eval'/);
assert.match(read('src-tauri/tauri.conf.json'), /'unsafe-eval'/);
assert.match(renderer, /pluginAssetMaxBytes = 64 \* 1024 \* 1024/);
assert.match(renderer, /pluginNativePickerCount/);
assert.match(renderer, /pluginNativePickerCount === 0/);
assert.match(renderer, /cancelAfterNativePickerReturns/);
assert.match(renderer, /must be called directly from a user-initiated plugin action/);
assert.match(renderer, /fpasoterm-plugin-canvas-overlay/);
assert.match(renderer, /outline: 4px solid #ffdb4d/);
assert.match(renderer, /input\.addEventListener\('cancel', cancel/);
assert.match(renderer, /dialog\.addEventListener\('focusout'/);
assert.match(renderer, /function normalizeTerminalStateAfterAlternateScreenExit\(data\)/);
assert.match(renderer, /47\|1047\|1049/);
assert.match(renderer, /\\x1b\(B\\x1b\[0m\\x1b\[\?25h/);
assert.match(renderer, /imageAddon\?\.reset\?\.\(\)/);
assert.match(renderer, /terminalKittyDiagnosticPayload = false;[\s\S]*?terminalSixelDiagnosticPayload = false;[\s\S]*?resetTerminalImageAddons\(\);[\s\S]*?setTerminalGraphicsZoomVisible\(false\)/);
assert.match(renderer, /function resetTerminalImageAddons\(\) \{[\s\S]*?imageAddon\?\.reset\?\.\(\);[\s\S]*?sixelImageAddon\?\.reset\?\.\(\)/);
assert.doesNotMatch(read('src/renderer/index.html'), /id="drag-region" data-tauri-drag-region/);
assert.match(read('src/renderer/styles.css'), /\.resize-edge-top \{[\s\S]*?height: 10px;[\s\S]*?z-index: 10003;/);
assert.match(read('src/renderer/styles.css'), /\.fpasoterm-plugin-element-overlay\[hidden\]\s*\{\s*display: none;/);
assert.match(renderer, /plugin command registered id=/);
assert.match(renderer, /function updatePluginMenuVisibility\(\)/);
assert.match(renderer, /pluginMenuSection\.hidden = false/);
assert.match(renderer, /pluginCatalogButton\.addEventListener\('click'/);
assert.match(renderer, /plugin loaded \$\{plugin\.name\} commands=\$\{registeredCommandCount\}/);
assert.match(renderer, /installTauriApiAdapter/);
assert.match(renderer, /__TAURI__/);
assert.match(renderer, /startWindowDrag/);
assert.match(renderer, /minimizeWindow/);
assert.match(renderer, /toggleMaximizeWindow/);
assert.match(renderer, /newWindow/);
assert.match(renderer, /arrangeWindows/);
assert.match(renderer, /closeAllWindows/);
assert.match(renderer, /confirmCloseAllWindows/);
assert.match(renderer, /confirmCloseAllWindows/);
assert.match(renderer, /closeAllConfirmed/);
assert.match(renderer, /on every platform/);
assert.match(renderer, /closeAllConfirmCancelButton\.focus/);
assert.match(renderer, /closeAllConfirmUnmountButton/);
assert.match(renderer, /function scheduleCloseAllConfirmationFocus/);
assert.match(renderer, /closeAllConfirmElement\.addEventListener\('focusout'/);
assert.match(renderer, /resolveCloseAllWindows/);
assert.match(renderer, /Close all running fpasoterm windows/);
assert.match(renderer, /isCloseAllShortcut/);
assert.match(renderer, /isNewWindowShortcut/);
assert.match(renderer, /matchesKeybinding\(event, 'newWindow'\)/);
assert.match(renderer, /getAvailableScreenBounds/);
assert.match(renderer, /matchesKeybinding\(event, 'tile'\)/);
assert.match(renderer, /setWindowMenuOpen/);
assert.match(renderer, /showKeyboardShortcutsHelp/);
assert.match(renderer, /Config: \$\{activeConfigPath/);
assert.match(renderer, /activeConfigPath = String\(runtimeConfig\.configPath/);
assert.match(renderer, /getAppVersion: \(\) => invoke\('app_version'\)/);
assert.match(renderer, /`fpasoterm \$\{version\}`/);
assert.match(renderer, /function matchesKeybinding/);
assert.match(renderer, /function applyKeybindingLabels/);
assert.match(renderer, /function isValidKeybindingPrefix/);
assert.match(renderer, /function isValidFullKeybinding/);
assert.match(renderer, /Invalid prefix/);
assert.match(renderer, /Ctrl\+Alt\+KeyN/);
assert.match(renderer, /keybindingLabel\('menu'\)/);
assert.match(renderer, /terminalLogStatusElement\.hidden = !status\.active/);
assert.match(renderer, /terminalActivityStatus: \(\) => invoke\('terminal_activity_status'\)/);
assert.match(renderer, /function startTerminalActivityStatusPolling/);
assert.match(renderer, /Codex is working/);
assert.match(read('src/renderer/index.html'), /terminal-activity-status/);
assert.match(read('src/renderer/styles.css'), /CSS-only activity mark/);
assert.match(rustMain, /fn terminal_activity_status/);
assert.match(rustMain, /fn is_codex_process_name/);
assert.match(renderer, /logMenuToggleButton/);
assert.match(renderer, /startWindowResize/);
assert.match(renderer, /startWindowResizeDrag/);
assert.match(renderer, /startResizeDragging/);
assert.match(renderer, /saveWindowBounds/);
assert.match(renderer, /getWindowBounds/);
assert.match(renderer, /setWindowBounds/);
assert.match(renderer, /scheduleWindowStateSave/);
assert.match(renderer, /scheduleFitAndResize/);
assert.match(renderer, /scheduleDeferredFitAndResize/);
assert.match(renderer, /afterNextPaint/);
assert.match(renderer, /removeXtermVisualOverlays/);
assert.match(renderer, /installXtermOverlayPruner/);
assert.match(renderer, /logXtermCanvasDiagnostics/);
assert.match(renderer, /logXtermTextDiagnostics/);
assert.match(renderer, /repeated-w/);
assert.match(renderer, /MutationObserver/);
assert.match(renderer, /screenReaderMode: false/);
assert.match(renderer, /startManualWindowResize/);
assert.match(renderer, /manual window resize failed/);
assert.match(renderer, /toTauriResizeDirection/);
assert.match(renderer, /renderer terminal data bytes/);
assert.match(renderer, /renderer terminal write parsed bytes/);
assert.match(renderer, /mirrorTerminalData/);
assert.match(renderer, /terminal write failed/);
assert.match(renderer, /sendTerminalInput/);
assert.match(renderer, /lineHeight/);
assert.match(renderer, /minimumContrastRatio/);
assert.match(renderer, /terminalLogStatusElement\.hidden = !status\.active/);
assert.doesNotMatch(renderer, /Logging \(\^L\)/);
assert.match(renderer, /normalizePasteText/);
assert.match(renderer, /pasteClipboardToTerminal/);
assert.match(renderer, /writeClipboardText/);
assert.match(renderer, /writeBrowserClipboardText/);
assert.match(renderer, /writeClipboardText\(text\)\.then/);
assert.match(renderer, /terminalKeyboardCopyMark/);
assert.match(renderer, /setTerminalKeyboardCopyMark/);
assert.match(renderer, /selectTerminalKeyboardCopyRange/);
assert.match(renderer, /event\.code === 'Space'/);
assert.match(renderer, /copyTerminalSelection/);
assert.match(renderer, /terminalKillButton/);
assert.match(renderer, /killTerminal: \(\) => invoke\('terminal_kill'\)/);
assert.match(renderer, /keybindingLabel\('kill'\)/);
assert.match(renderer, /Kill the running terminal command and keep its shell open/);
assert.match(rustMain, /process_group_leader/);
assert.match(rustMain, /write_linux_clipboard_native/);
assert.match(read('src-tauri/Cargo.toml'), /cfg\(all\(unix, not\(target_os = "macos"\)\)\)/);
assert.match(rustMain, /app\.run_on_main_thread/);
assert.match(rustMain, /GTK clipboard write did not complete/);
assert.match(rustMain, /clipboard\.store\(\)/);
assert.match(rustMain, /display\.flush\(\)/);
assert.match(rustMain, /xclip\/xsel can successfully spawn inside the Linux container/);
assert.match(rustMain, /same ChromeOS shared-clipboard owner as an ordinary fpasoterm selection/);
assert.match(rustMain, /fn clipboard_write_osc52[\s\S]*write_linux_clipboard_native\(&app, text\.clone\(\)\)\.or_else/);
assert.match(rustMain, /clipboard command fallback failed/);
assert.match(rustMain, /libc::SIGKILL/);
assert.match(rustMain, /kill_windows_shell_descendants/);
assert.match(renderer, /terminalCopyButton/);
assert.match(renderer, /terminalPasteButton/);
assert.match(renderer, /selectedTerminalText/);
assert.match(renderer, /selectedDiagnosticsClipboardText/);
assert.match(renderer, /selectedClipboardText/);
assert.match(renderer, /copyTerminalSelection\(\)\.catch/);
assert.doesNotMatch(renderer, /focusLogMenuItem/);
assert.match(renderer, /focusWindowMenuItem/);
assert.match(renderer, /function handleWindowMenuKeyboard\(event\)/);
assert.match(renderer, /handleWindowMenuKeyboard\(event\)/);
assert.match(renderer, /focusTerminalInput\(\);/);
assert.match(renderer, /event\.key === 'ArrowRight' \|\| event\.key === 'ArrowLeft'/);
assert.match(renderer, /diagnosticsPanelFocusItems/);
assert.match(renderer, /focusDiagnosticsPanelItem/);
assert.match(renderer, /focusTerminalLogPanel/);
assert.match(renderer, /searchTerminalLogText/);
assert.match(renderer, /scrollDiagnosticsSelectionIntoView/);
assert.match(renderer, /terminalLogSearchState/);
assert.match(renderer, /sameSearch/);
assert.match(renderer, /matches/);
assert.match(renderer, /cursor/);
assert.match(renderer, /searchTerminalLogText\(1\)/);
assert.match(renderer, /searchTerminalLogText\(-1\)/);
assert.match(renderer, /terminalLogSearchStatusElement\.textContent = `\$\{terminalLogSearchState\.cursor \+ 1\}\/\$\{terminalLogSearchState\.matches\.length\}`/);
assert.match(renderer, /restoreLogPanelFocus/);
assert.match(renderer, /terminalLogSelectElement\?\.options\?\.length > 0/);
assert.match(renderer, /options = \{\}/);
assert.match(renderer, /options\.repeat/);
assert.match(renderer, /afterNextPaint\(\)\.then/);
assert.match(renderer, /diagnosticsPanel\.focus\(\{ preventScroll: true \}\)/);
assert.match(renderer, /\[0, 50, 120, 240\]/);
assert.match(renderer, /confirmTerminalLogAction/);
assert.match(renderer, /resolveTerminalLogConfirm/);
assert.match(renderer, /terminalLogConfirmResolver/);
assert.match(renderer, /closeDiagnosticsButton/);
assert.match(renderer, /let terminalMirrorDismissed = false/);
assert.match(renderer, /closeTerminalMirrorButton\?\.addEventListener\('click'/);
assert.match(renderer, /enableFloatingPanelDrag\(\s*terminalMirrorElement/);
assert.match(renderer, /let diagnosticsPanelDismissed = false/);
assert.match(renderer, /background diagnostics must not steal those explicit views/);
assert.match(renderer, /if \(diagnosticsPanelMode !== 'diagnostics'\) \{\s*return;\s*\}/);
assert.match(renderer, /function showLiveDiagnosticsView\(\)/);
assert.match(renderer, /diagnosticsLogButton\.addEventListener\('click', \(\) => \{\s*showLiveDiagnosticsView\(\);/);
assert.match(renderer, /const diagnosticsPauseButton = document\.getElementById\('diagnostics-pause'\)/);
assert.match(renderer, /const diagnosticsClearButton = document\.getElementById\('diagnostics-clear'\)/);
assert.match(renderer, /function setDiagnosticsPaused\(paused\)/);
assert.match(renderer, /function clearDiagnosticsView\(\)/);
assert.match(renderer, /Display frozen\$\{diagnosticsPausedNewLines/);
assert.match(renderer, /let diagnosticsPausedSnapshot = null/);
assert.match(renderer, /let diagnosticHistoryStartedAt = null/);
assert.match(renderer, /diagnosticsPausedSnapshot = diagnosticLines\.slice\(\)/);
assert.match(renderer, /Freeze only this display\. Runtime events keep being saved/);
assert.match(renderer, /diagnosticHistoryStartedAt = new Date\(\)/);
assert.match(renderer, /function showDiagnosticsPanel\(\)/);
assert.match(renderer, /function closeDiagnosticsPanel\(\)/);
assert.match(renderer, /if \(!diagnosticsPanelDismissed\)/);
assert.match(renderer, /closeDiagnosticsButton\.addEventListener\('click', \(\) => \{\s*closeDiagnosticsPanel\(\);/);
assert.match(renderer, /toggleTerminalOutputLog/);
assert.match(renderer, /showTerminalOutputLogFromMenu/);
assert.match(renderer, /focusTarget\.focus\(\)/);
assert.match(renderer, /event\.key === 'ArrowDown'/);
assert.match(renderer, /event\.key === 'ArrowUp'/);
assert.match(renderer, /event\.key === 'Escape'/);
assert.match(renderer, /event\.key === 'Tab'/);
assert.match(renderer, /event\.shiftKey \? -1 : 1/);
assert.match(renderer, /event\.key !== 'Enter'/);
assert.match(renderer, /key\.toLowerCase\(\) === 'j'/);
assert.match(renderer, /key\.toLowerCase\(\) === 'k'/);
assert.doesNotMatch(renderer, /matchesKeybinding\(event, 'logMenu'\)/);
assert.doesNotMatch(renderer, /matchesKeybinding\(event, 'logToggle'\)/);
assert.doesNotMatch(renderer, /matchesKeybinding\(event, 'logShow'\)/);
assert.match(renderer, /matchesKeybinding\(event, 'terminalReset'\)/);
assert.match(renderer, /function resetTerminalDisplayState\(\)/);
assert.match(renderer, /terminal display state reset and screen cleared; requested shell prompt redraw/);
assert.match(renderer, /sendTerminalInput\('\\x0c', 'terminal display reset prompt redraw'\)/);
assert.match(renderer, /\\x1b\[\?1049l\\x1b\[\?1047l\\x1b\[\?47l\\x1b\(B\\x1b\[0m\\x1b\[2J\\x1b\[H\\x1b\[\?25h/);
assert.doesNotMatch(renderer, /document\.execCommand\('copy'\)/);
assert.match(renderer, /event\.clipboardData\?\.setData\('text\/plain', text\)/);
assert.match(renderer, /event\.clipboardData\?\.setData\('text', text\)/);
assert.match(renderer, /navigator\.clipboard\.write\(\[item\]\)/);
assert.match(renderer, /navigator\.clipboard\.writeText\(text\)/);
assert.match(renderer, /term\.getSelection\(\)/);
assert.match(renderer, /term\.hasSelection/);
assert.match(renderer, /selection copied/);
assert.match(renderer, /selection copied via copy event/);
assert.match(renderer, /browser clipboard write failed/);
assert.match(renderer, /backend clipboard write failed/);
assert.doesNotMatch(renderer, /selectedDiagnosticsText/);
assert.match(renderer, /selectionStart/);
assert.match(renderer, /selectionEnd/);
assert.match(renderer, /installTerminalPasteHandlers/);
assert.match(renderer, /readClipboard/);
assert.match(renderer, /writeClipboard/);
assert.match(renderer, /decodeOsc52Text/);
assert.match(renderer, /applyOsc52Clipboard/);
assert.match(renderer, /function writeOsc52ClipboardText/);
assert.match(renderer, /navigator\.clipboard\.write\(\) pending/);
assert.match(renderer, /let lastOsc52ClipboardText = ''/);
assert.match(renderer, /function copyLastOsc52ToHostClipboard/);
assert.match(renderer, /terminalCopyLastOsc52Button\?\.addEventListener\('click'/);
assert.match(renderer, /OSC 52 clipboard received/);
assert.match(renderer, /OSC 52 clipboard wrote/);
assert.match(renderer, /contextmenu/);
assert.match(renderer, /terminal context paste failed/);
assert.match(renderer, /terminal menu copy failed/);
assert.match(renderer, /terminal menu paste failed/);
assert.match(renderer, /diagnosticsCopyButton\?\.addEventListener\('click'/);
assert.match(renderer, /copyDiagnostics\(\)/);
assert.match(renderer, /diagnostics copy failed/);
assert.match(renderer, /matchesKeybinding\(event, 'paste'\)/);
assert.match(renderer, /matchesKeybinding\(event, 'copy'\)/);
assert.doesNotMatch(renderer, /setPointerCapture/);
assert.doesNotMatch(renderer, /syncStatusElement/);
assert.match(renderer, /scheduleSyncDiagnosticsWrite/);
assert.match(renderer, /writeDiagnosticsSnapshot/);
assert.doesNotMatch(renderer, /showSyncStatus/);
assert.doesNotMatch(renderer, /cleanSyncFolder/);
assert.doesNotMatch(renderer, /Sync: Ready/);
assert.doesNotMatch(renderer, /Sync: Writing/);
assert.doesNotMatch(renderer, /Sync: Updated/);
assert.doesNotMatch(renderer, /Sync: Empty/);
assert.doesNotMatch(renderer, /Sync: Error/);
assert.doesNotMatch(renderer, /Sync: Synced/);
assert.doesNotMatch(renderer, /setSyncMenuOpen/);
assert.doesNotMatch(renderer, /closeSyncMenu/);
assert.doesNotMatch(renderer, /pulled to OS clipboard/);
assert.match(renderer, /renderer terminal \$\{source\} bytes=\$\{guardResult\.data\.length\} data=\$\{JSON\.stringify\(guardResult\.data\)\}/);
assert.match(renderer, /function needsImePreeditOverlay\(\)/);
assert.match(renderer, /function needsImePreeditOverlay\(\)/);
assert.match(renderer, /return !\/Mac\/i\.test/);
assert.match(renderer, /installCompositionObserver/);
assert.match(renderer, /compositionupdate/);
assert.match(renderer, /beforeinput/);
assert.match(renderer, /insertCompositionText/);
assert.match(renderer, /Linux\/ChromeOS uses a single explicit composition-commit path/);
assert.match(renderer, /function usesImeCommitDelivery\(\)/);
assert.match(renderer, /function consumeImeCommitDecision\(event, decision, textarea, stage\)/);
assert.match(renderer, /sendTerminalInput\(decision\.commit, 'IME commit'\)/);
assert.match(renderer, /imeCommitRouter\.compositionEnd\(event\.data \|\| ''\)/);
assert.match(renderer, /imeCommitRouter\.compositionInput\(event\)/);
assert.match(renderer, /imeCommitRouter\?\.captureKey\(event\)/);
assert.match(renderer, /terminalElement\.addEventListener\('compositionstart',/);
assert.match(renderer, /terminalElement\.addEventListener\('beforeinput',/);
assert.match(renderer, /terminalElement\.addEventListener\('input',/);
assert.match(renderer, /Observe the parent capture phase instead/);
assert.match(renderer, /function traceImeEvent\(name, event\)/);
assert.match(renderer, /function extendImeTraceWindow\(\)/);
assert.match(renderer, /imeTraceUntil = Date\.now\(\) \+ 800/);
assert.match(renderer, /renderer ime \$\{name\} data=/);
assert.doesNotMatch(renderer, /clearStaleImeTextareaAfterInput/);
assert.doesNotMatch(renderer, /renderer ime cleared stale helper value=/);
assert.doesNotMatch(renderer, /scheduleCommittedImeTextareaClear/);
assert.match(renderer, /function clearStaleImeTextareaAtCompositionStart\(textarea\)/);
assert.match(renderer, /renderer ime cleared stale helper at compositionstart value=/);
assert.match(renderer, /function installImeVisualFallback\(\)/);
assert.match(renderer, /document-compositionstart/);
assert.match(renderer, /document-compositionupdate/);
assert.match(renderer, /document-keydown/);
assert.match(renderer, /function showImePreedit\(text, showComposingFallback = false\)/);
assert.match(renderer, /function updateImeStatus\(text\)/);
assert.match(renderer, /showComposingFallback/);
assert.match(renderer, /'composing\.\.\.'/);
assert.match(renderer, /ime-preedit-overlay/);
assert.match(renderer, /function clearImePreedit\(delay = 0\)/);
assert.match(renderer, /document\.body\.classList\.remove\('ime-preedit-overlay'\)/);
assert.match(renderer, /function isMacPlatform\(\)/);
assert.match(renderer, /macOS pasteboard/);
assert.match(renderer, /setTerminalEncoding: \(encoding\)/);
assert.match(renderer, /setTerminalEncodingControlsVisible/);
assert.doesNotMatch(renderer, /correctCompositionData/);
assert.doesNotMatch(renderer, /removeImmediateCompositionOverlap/);
assert.doesNotMatch(renderer, /removeCommittedCompositionOverlap/);
assert.doesNotMatch(renderer, /sendManualImeCommit/);
assert.doesNotMatch(renderer, /shouldDropManualImeXtermInput/);
assert.doesNotMatch(renderer, /renderer blocked xterm composition keydown/);
assert.doesNotMatch(renderer, /renderer dropped xterm IME replay/);
assert.doesNotMatch(renderer, /manualImeCompositionActive/);
assert.match(renderer, /fpasotermPluginApi/);
assert.match(renderer, /closeWindowButton/);
assert.match(renderer, /minimizeWindowButton/);
assert.match(renderer, /maximizeWindowButton/);
assert.match(renderer, /closeWindow\(\)/);
assert.match(renderer, /applyWindowAppearance/);
assert.match(renderer, /applyTerminalAppearance/);
assert.match(renderer, /normalizeOpacity/);
assert.match(renderer, /colorWithOpacity/);
assert.match(renderer, /terminalThemeWithOpacity/);
assert.match(renderer, /applyRuntimeConfig/);
assert.match(renderer, /applyRuntimeConfigPath/);
assert.match(renderer, /await afterNextPaint\(\);\s*fitAndResize\(\);/s);
assert.match(renderer, /applyConfigPath/);
assert.match(renderer, /setRuntimeWindowTitle/);
assert.match(renderer, /titleLocked/);
assert.match(renderer, /ignored shell title change while title is locked/);
assert.match(renderer, /setRuntimeWindowTitle\(value, \{ force: true \}\)/);
assert.match(renderer, /setRuntimeTitlebarColor/);
assert.match(renderer, /applyFpasotermOsc/);
assert.match(renderer, /processRuntimeOsc/);
assert.doesNotMatch(renderer, /syncWriteClipboard/);
assert.doesNotMatch(renderer, /syncReadClipboard/);
assert.match(renderer, /syncWriteDiagnostics/);
assert.match(renderer, /installSyncControls/);
assert.doesNotMatch(renderer, removedCamelHttpUiPattern);
assert.doesNotMatch(renderer, /web console/);
assert.match(renderer, /startTerminalLog/);
assert.match(renderer, /stopTerminalLog/);
assert.match(renderer, /terminalLogStatus/);
assert.match(renderer, /logMenuToggleButton/);
assert.doesNotMatch(renderer, /setLogMenuOpen/);
assert.doesNotMatch(renderer, /closeLogMenu/);
assert.match(renderer, /terminalLogToggleButton/);
assert.match(renderer, /terminalLogShowButton/);
assert.doesNotMatch(renderer, /terminalLogClearButton/);
assert.match(renderer, /normalizeJapaneseTerminalText/);
assert.match(renderer, /normalize\('NFC'\)/);
assert.doesNotMatch(renderer, /normalize\('NFKC'\)/);
assert.match(renderer, /terminalLogSelectElement/);
assert.match(renderer, /terminalLogDeleteSelectedButton/);
assert.match(renderer, /showTerminalLog/);
assert.match(renderer, /listTerminalLogs/);
assert.match(renderer, /deleteTerminalLog/);
assert.match(renderer, /clearTerminalLog/);
assert.match(renderer, /showTerminalOutputLog/);
assert.match(renderer, /refreshTerminalLogList/);
assert.match(renderer, /deleteSelectedTerminalOutputLog/);
assert.match(renderer, /clearTerminalOutputLog/);
assert.match(renderer, /normalize\('NFC'\)/);
assert.match(renderer, /Clear all terminal output logs/);
assert.match(renderer, /delete all stopped terminal-\*\.log files/);
assert.match(renderer, /This cannot be undone/);
assert.doesNotMatch(renderer, /window\.confirm/);
assert.doesNotMatch(renderer, /keybindingLabel\('logToggle'\)/);
assert.doesNotMatch(renderer, /keybindingLabel\('logShow'\)/);
assert.match(renderer, /closeDiagnosticsButton/);
assert.match(renderer, /startTerminalOutputLog/);
assert.match(renderer, /stopTerminalOutputLog/);
assert.match(renderer, /getSelection/);
assert.match(renderer, /onTitleChange/);
assert.match(renderer, /ImageAddon\.ImageAddon/);
assert.match(renderer, /FpasotermKittyGraphics\.KittyGraphicsAddon/);
assert.match(renderer, /vtExtensions: \{ kittyKeyboard: appConfig\.terminal\?\.kittyKeyboard === true \}/);
assert.match(renderer, /kittySupport/);
assert.match(renderer, /kittySizeLimit/);
assert.match(renderer, /sixelSupport/);
assert.match(renderer, /sixelSizeLimit/);
assert.match(renderer, /containsSixelGraphicsPayload/);
assert.match(renderer, /function terminalPtySize/);
assert.match(renderer, /pixelWidth/);
assert.match(renderer, /pixelHeight/);
const kittyGraphics = read('src/renderer/kitty-graphics.js');
assert.match(kittyGraphics, /registerApcHandler/);
assert.match(kittyGraphics, /only direct transmission is supported/);
assert.match(kittyGraphics, /maxDecodedBytes: 8 \* 1024 \* 1024/);
assert.match(kittyGraphics, /class LatestJobQueue/);
assert.match(read('src/renderer/index.html'), /src="\.\/kitty-graphics\.js"/);
assert.match(read('src/renderer/index.html'), /src="\.\/vendor\/addon-image\/addon-image\.js"/);
assert.match(renderer, /interrupt fallback/);
assert.match(renderer, /sendTerminalInput\('\\x03'/);
assert.match(renderer, /Let the native WebView create a paste event first/);
assert.match(renderer, /terminalPasteFallbackTimer/);
assert.match(renderer, /isNonTerminalEditableControl/);
assert.doesNotMatch(renderer, /materializeKittyFileTransfers/);
assert.doesNotMatch(renderer, /readKittyImageFile/);
assert.doesNotMatch(renderer, /transfer !== 'f' && transfer !== 't'/);
assert.match(rustMain, /pixel_width/);
assert.match(rustMain, /pixel_height/);
assert.doesNotMatch(rustMain, /kitty_image_file_read/);
assert.doesNotMatch(rustMain, /KITTY_IMAGE_FILE_LIMIT_BYTES/);
assert.match(renderer, /terminal_broadcast/);
assert.match(renderer, /openTerminalBroadcastDialog/);
assert.match(renderer, /keybindingLabel\('broadcast'\)/);
assert.match(renderer, /showFontGlyphTest/);
assert.match(renderer, /windowMenuSubmenus/);
assert.match(renderer, /setWindowMenuSubmenuOpen/);
assert.match(renderer, /closeWindowMenuSubmenus/);
assert.match(renderer, /windowActionsMenuToggleButton/);
assert.match(renderer, /fontFamily:/);
assert.match(renderer, /fontSize:/);
assert.match(renderer, /lineHeight:/);
assert.match(renderer, /CJK: 日本語 漢字 ひらがな カタカナ 中文 한국어/);
assert.match(renderer, /Half-width kana: ｱｲｳｴｵ/);
assert.match(renderer, /Box drawing: ┌─┬─┐/);
assert.match(renderer, /Nerd Font \(Powerline\):/);
assert.match(renderer, /terminalBroadcastTargets/);
assert.match(renderer, /renderTerminalBroadcastTargets/);
assert.match(renderer, /targetInstanceIds/);
assert.match(renderer, /\\x1b\\\]\(777\|52\|7\|133\|7501\|9\|99\);/);
assert.match(renderer, /function applyOsc7WorkingDirectory/);
assert.match(renderer, /function openWindowAtCurrentDirectory/);
assert.match(renderer, /newWindowAtCwd/);
assert.match(renderer, /cwdHost/);
assert.match(renderer, /New CWD is unavailable until the shell reports its current directory/);
assert.match(rustMain, /file:\/\/localhost%s/);
assert.match(rustMain, /fn configure_osc7_shell_integration/);
assert.match(rustMain, /PROMPT_COMMAND/);
assert.match(renderer, /function applyOsc133ShellIntegration/);
assert.match(renderer, /function applyOscNotification/);
assert.match(renderer, /oscSecurityConfig\(\)\.osc8Open/);
assert.match(renderer, /oscSecurityConfig\(\)\.oscNotifications/);
assert.match(renderer, /openExternalUrl/);
assert.match(renderer, /function osc52MaximumBytes/);
assert.match(renderer, /security\.osc52/);
assert.match(renderer, /key === 'config'/);
assert.match(renderer, /key === 'opacity'/);
assert.match(renderer, /CSS\.supports\('color'/);
assert.match(renderer, /titlebarColor/);
assert.match(renderer, /--titlebar-background/);
assert.match(renderer, /function fitWindowMenuToViewport\(\)/);
assert.match(renderer, /window\.innerHeight - top - 8/);
assert.match(renderer, /window\.addEventListener\('resize', fitWindowMenuToViewport\)/);

const styles = read('src/renderer/styles.css');
assert.match(styles, /#close-all-confirm button:focus/);
assert.match(styles, /This is visual-only and never writes to the PTY/);
assert.match(styles, /#ime-preedit/);
assert.match(styles, /#ime-preedit\s*\{[\s\S]*z-index: 10010/);
assert.match(styles, /\.xterm \.composition-view\s*\{[\s\S]*border-bottom: 1px solid #f5d76e/);
assert.match(styles, /body\.ime-preedit-overlay \.xterm \.composition-view/);
assert.match(styles, /#ime-preedit::before/);
assert.match(styles, /#ime-status/);
assert.match(styles, /#ime-status\s*\{[\s\S]*bottom: 8px/);
assert.match(styles, /#ime-status\s*\{[\s\S]*text-decoration: underline/);
assert.match(styles, /\.window-menu-submenu\[hidden\]\s*\{\s*display: none;/);
assert.match(styles, /xterm-image-layer-top/);
assert.match(styles, /#drag-region/);
assert.doesNotMatch(styles, removedKebabHttpUiPattern);
assert.match(styles, /--titlebar-background: #1565c0/);
assert.match(styles, /background: var\(--titlebar-background\)/);
assert.match(styles, /-webkit-app-region: drag/);
assert.match(styles, /app-region: drag/);
assert.match(styles, /--titlebar-height: 34px/);
assert.match(styles, /grid-template-rows: var\(--titlebar-height\) minmax\(0, 1fr\)/);
assert.match(styles, /height: var\(--titlebar-height\)/);
assert.match(styles, /pointer-events: none/);
assert.match(styles, /#window-controls/);
assert.match(styles, /#window-title[\s\S]*flex: 1 1 auto/);
assert.match(styles, /#window-menu-items[\s\S]*max-width: calc\(100vw - 12px\)/);
assert.match(styles, /#window-menu-items[\s\S]*max-height: calc\(100vh - var\(--titlebar-height\) - 8px\)/);
assert.match(styles, /#window-menu-items[\s\S]*overflow-y: auto/);
assert.match(styles, /#terminal-log-status/);
assert.match(styles, /#terminal-log-status\[hidden\]/);
assert.doesNotMatch(styles, /#sync-menu/);
assert.doesNotMatch(styles, /#sync-menu-items/);
assert.doesNotMatch(styles, /#log-menu/);
assert.match(styles, /#terminal-log-search/);
assert.match(styles, /#terminal-log-search-next/);
assert.match(styles, /#terminal-log-search-status/);
assert.match(styles, /#diagnostics-filter/);
assert.match(styles, /#diagnostics-filter-apply/);
assert.match(styles, /#diagnostics-filter-status/);
assert.match(styles, /#diagnostics-pause/);
assert.match(styles, /#diagnostics-clear/);
assert.match(styles, /#diagnostics-copy/);
assert.match(styles, /#terminal-log-confirm/);
assert.match(styles, /\.terminal-log-confirm-card/);
assert.match(styles, /#terminal-log-confirm-ok/);
assert.match(styles, /#diagnostics-panel button:focus/);
assert.match(styles, /#diagnostics-panel select:focus-visible/);
assert.match(styles, /outline: 3px solid #f5d76e/);
assert.match(styles, /box-shadow: 0 0 0 2px/);
assert.match(styles, /#diagnostics::selection/);
assert.match(styles, /#font-glyph-preview/);
assert.match(styles, /#terminal-broadcast-dialog/);
assert.match(styles, /position: fixed/);
assert.match(styles, /100dvw/);
assert.match(styles, /right: 8px/);
assert.match(styles, /#terminal-broadcast-confirm\s*\{[\s\S]*position: fixed[\s\S]*z-index: 10040/);
assert.match(styles, /cursor: move/);
assert.match(styles, /#terminal-broadcast-control-picker/);
assert.match(styles, /\.keyboard-focus/);

const broadcastControlDocsEn = read('docs/config.en.md');
const broadcastControlDocsJa = read('docs/config.ja.md');
assert.match(broadcastControlDocsEn, /Every send uses the target terminal's actual Enter key event/);
assert.match(broadcastControlDocsEn, /Its \*\*Control byte\*\* picker inserts visible/);
assert.match(broadcastControlDocsEn, /`\\x03`/);
assert.match(broadcastControlDocsEn, /`\\x01`/);
assert.match(broadcastControlDocsEn, /`\\x02`/);
assert.match(broadcastControlDocsEn, /\\key\[Arrow/);
assert.match(broadcastControlDocsEn, /clear\\x0D\\x01jclear/);
assert.match(broadcastControlDocsEn, /second confirmation/);
assert.match(broadcastControlDocsEn, /git reset/);
assert.match(broadcastControlDocsJa, /送信時は常に本文の後にtarget terminalの実際のEnter key event/);
assert.match(broadcastControlDocsJa, /dialogの \*\*Control byte\*\* pickerでは/);
assert.match(broadcastControlDocsJa, /`\\x03`/);
assert.match(broadcastControlDocsJa, /`\\x01`/);
assert.match(broadcastControlDocsJa, /`\\x02`/);
assert.match(broadcastControlDocsJa, /\\key\[Arrow/);
assert.match(broadcastControlDocsJa, /clear\\x0D\\x01jclear/);
assert.match(broadcastControlDocsJa, /追加確認/);
assert.match(renderer, /function insertTerminalBroadcastControl/);
assert.match(renderer, /function decodeTerminalBroadcastControls/);
assert.match(renderer, /function extractTerminalBroadcastKeyEvent/);
assert.match(renderer, /ArrowUp: 38/);
assert.match(renderer, /\\\\key\[ArrowUp\]/);
assert.match(renderer, /\\\\x0d/);
assert.match(renderer, /'\\\\x01': '\\x01'/);
assert.match(renderer, /'\\\\x02': '\\x02'/);
assert.match(renderer, /0d\|1b\|09\|01\|02\|03/);
assert.match(renderer, /'ctrl-a': \{ text: '\\\\x01'/);
assert.match(renderer, /'ctrl-b': \{ text: '\\\\x02'/);
assert.match(renderer, /function dangerousBroadcastCommandLabels/);
assert.match(renderer, /'git reset --hard'/);
assert.match(renderer, /function confirmDangerousBroadcast/);
assert.match(renderer, /function resolveDangerousBroadcastConfirmation/);
assert.match(renderer, /'ctrl-x': \{ text: '\\\\x18'/);
assert.match(renderer, /enter: \{ text: '\\\\x0D'/);
assert.match(renderer, /pluginMenuToggleButton\.addEventListener\('click'/);
assert.match(renderer, /setRangeText/);

const capabilityDiagnosticsEn = read('docs/capability-diagnostics.en.md');
const capabilityDiagnosticsJa = read('docs/capability-diagnostics.ja.md');
assert.match(capabilityDiagnosticsEn, /OSC 52/);
assert.match(capabilityDiagnosticsEn, /OSC 9 \/ OSC 99/);
assert.match(capabilityDiagnosticsEn, /New CWD/);
assert.match(capabilityDiagnosticsEn, /Bracketed paste/);
assert.match(capabilityDiagnosticsJa, /truecolor/);
assert.match(capabilityDiagnosticsJa, /OSC 8/);
assert.match(capabilityDiagnosticsJa, /OSC 9 \/ OSC 99/);
assert.match(capabilityDiagnosticsJa, /New CWD/);
assert.match(styles, /\.window-menu-submenu-items/);
assert.match(styles, /white-space: pre-wrap/);
assert.match(styles, /padding: 0 0 8px/);
assert.match(styles, /\.resize-edge-bottom\s*\{[^}]*height: 4px/s);
assert.match(styles, /\.resize-edge-bottom\s*\{[^}]*left: 96px/s);
assert.match(styles, /\.resize-edge-left\s*\{[^}]*bottom: 64px/s);
assert.match(styles, /\.resize-corner-bottom-left\s*\{[^}]*display: none/s);
assert.match(styles, /#close-window/);
assert.match(styles, /resize-edge/);
assert.match(styles, /resize-corner/);
assert.match(styles, /rgba\(0, 0, 0, 0\.001\)/);
assert.match(styles, /app-region: no-drag/);
assert.match(styles, /padding: 0/);
assert.match(styles, /background: transparent/);
assert.match(styles, /width: 100%/);
assert.match(styles, /xterm-accessibility/);
assert.match(styles, /display: none !important/);
assert.match(styles, /visibility: hidden !important/);
assert.match(styles, /xterm-helper-textarea/);
assert.match(styles, /xterm-char-measure-element/);
assert.match(styles, /left: -9999em !important/);
assert.match(styles, /-webkit-text-fill-color: transparent !important/);
assert.doesNotMatch(styles, /\.xterm-screen,\s*\.xterm-screen canvas\s*\{[^}]*height: 100% !important/s);
assert.doesNotMatch(styles, /\.xterm-screen canvas\s*\{[^}]*display: block/s);

const config = read('src/config.js');
assert.match(config, /defaultConfig/);
assert.match(config, /defaultConfigExample/);
assert.match(config, /title: 'fpasoterm'/);
assert.match(config, /titlebarColor: '#1565c0'/);
assert.match(config, /titleLocked: true/);
assert.match(config, /backgroundOpacity: 0\.65/);

const rendererFallbackConfig = read('src/renderer/renderer.js');
assert.match(rendererFallbackConfig, /backgroundOpacity: 0\.65/);
assert.match(rendererFallbackConfig, /background: 'rgba\(16, 19, 23, 0\.65\)'/);
assert.match(config, /lineHeight: defaultTerminalLineHeight/);
assert.match(read('src/renderer/vendor/xterm/xterm.js'), /case"lineHeight":if\(i<\.5\)/);
assert.match(config, /minimumContrastRatio: 1/);
assert.match(config, /rescaleOverlappingGlyphs: false/);
assert.match(config, /BIZ UDGothic/);
assert.match(config, /半角カタカナ|half-width kana/);
assert.match(config, /termName: 'xterm-256color'/);
assert.match(config, /encoding: 'utf-8'/);
assert.match(config, /shell: ''/);
assert.match(config, /kittyKeyboard: false/);
assert.match(config, /keybindings:/);
assert.match(config, /prefix: 'Mod\+Shift'/);
assert.match(config, /Ctrl\+Alt\+KeyN/);
assert.match(config, /enabled: false/);
assert.match(config, /kittySupport: true/);
assert.match(config, /function writableConfigDefaults/);
assert.match(config, /function migrateLegacyLogKeybindings/);
assert.match(config, /sixelSupport: true/);
assert.match(config, /sixelSizeLimit: 8388608/);
assert.match(config, /commandTtlSeconds: 60/);
assert.match(config, /sync:/);
assert.match(config, /provider: 'folder'/);
assert.match(config, /logging:/);
assert.match(config, /autoStart: false/);
assert.match(config, /maxBytes: 10485760/);
assert.match(config, /videoMaxBytes: 2147483648/);
assert.match(rendererFallbackConfig, /videoMaxBytes: 2147483648/);
const videoRecordingDocsEn = read('docs/video-recording.en.md');
const videoRecordingDocsJa = read('docs/video-recording.ja.md');
const screenshotDocsEn = read('docs/screenshot.en.md');
const screenshotDocsJa = read('docs/screenshot.ja.md');
assert.match(videoRecordingDocsEn, /getDisplayMedia/);
assert.match(videoRecordingDocsEn, /terminal-surface/);
assert.match(videoRecordingDocsEn, /MediaRecorder/);
assert.match(videoRecordingDocsEn, /MP4/);
assert.match(videoRecordingDocsEn, /AVFoundation/);
assert.match(videoRecordingDocsEn, /animated GIF/);
assert.match(videoRecordingDocsEn, /videoMaxBytes/);
assert.match(videoRecordingDocsEn, /RDP local-bridge/);
assert.match(videoRecordingDocsEn, /front plugin canvas/);
assert.match(videoRecordingDocsEn, /high-contrast fpasoterm\r?\n+pointer/);
assert.match(videoRecordingDocsJa, /Video Start/);
assert.match(videoRecordingDocsJa, /高コントラストの fpasoterm pointer/);
assert.match(videoRecordingDocsJa, /Screen Recording permission/);
assert.match(videoRecordingDocsJa, /RDP local bridge/);
assert.match(screenshotDocsEn, /Screenshot Show/);
assert.match(screenshotDocsEn, /64 MiB/);
assert.match(screenshotDocsEn, /screenshot-\*\.png/);
assert.match(screenshotDocsJa, /Screenshot Show/);
assert.match(screenshotDocsJa, /64 MiB/);
assert.match(read('README.md'), /Log → Screenshot/);
assert.match(read('README.ja.md'), /Log → Screenshot/);
const rendererSource = read('src/renderer/renderer.js');
const terminalBufferColorsSource = read('src/renderer/terminal-buffer-colors.js');
const normalizeUiLocaleSource = rendererSource.slice(
  rendererSource.indexOf('function normalizeUiLocale'),
  rendererSource.indexOf('function configuredUiLocale'),
);
assert.match(normalizeUiLocaleSource, /function normalizeUiLocale/);
const normalizeUiLocale = vm.runInNewContext(`${normalizeUiLocaleSource}; normalizeUiLocale`);
assert.equal(normalizeUiLocale('ja-JP'), 'ja');
assert.equal(normalizeUiLocale('ja_JP'), 'ja');
assert.equal(normalizeUiLocale('en-GB'), 'en');
assert.equal(normalizeUiLocale('fr-FR'), 'auto');
const osc7501ParserSource = rendererSource.slice(
  rendererSource.indexOf('function decodeOsc7501Text'),
  rendererSource.indexOf('// Removes invisible direction controls'),
);
assert.match(osc7501ParserSource, /function parseOsc7501Report/);
const parseOsc7501Report = vm.runInNewContext(
  `const OSC7501_MAX_REPORT_BYTES = 4096; ${osc7501ParserSource}; parseOsc7501Report`,
  { atob, TextDecoder, TextEncoder, Uint8Array },
);
const blockedOsc7501 = parseOsc7501Report(
  'state=blocked:kind=permission:app=codex:msg=UnVuIG5wbSB0ZXN0Pw==',
);
assert.equal(blockedOsc7501.state, 'blocked');
assert.equal(blockedOsc7501.kind, 'permission');
assert.equal(blockedOsc7501.app, 'codex');
assert.equal(blockedOsc7501.message, 'Run npm test?');
assert.equal(parseOsc7501Report('state=clear:id=build/test').id, 'build/test');
assert.equal(parseOsc7501Report('state=clear:id=bad!'), null);
assert.equal(parseOsc7501Report('state=clear:id='), null);
assert.equal(parseOsc7501Report('state=working:msg=AA=='), null);
assert.equal(parseOsc7501Report('state=blocked:title=%%%'), null);
assert.equal(parseOsc7501Report('state=working:msg=@@@'), null);
assert.equal(parseOsc7501Report('state=blocked:unknown=%%%').state, 'blocked');
assert.equal(parseOsc7501Report('state=unsupported:app=codex'), null);
assert.equal(parseOsc7501Report(`state=working:msg=${'Q'.repeat(4096)}`), null);
const osc7501StatusSource = rendererSource.slice(
  rendererSource.indexOf('function safeOsc7501DisplayText'),
  rendererSource.indexOf('// Replies only to the fixed OSC 7501 capability query'),
);
const osc7501Status = vm.runInNewContext(
  `const terminalProgramStatusRecords = new Map(); const OSC7501_MAX_RECORDS = 64; function osc7501Enabled() { return true; } ${osc7501StatusSource}; ({ clearOsc7501ProgramStatus, rememberOsc7501ProgramStatus, osc7501TerminalActivityStatus })`,
  { Map },
);
osc7501Status.rememberOsc7501ProgramStatus({
  state: 'working', id: 'build', app: 'codex', kind: '', progress: null, title: '', message: '',
});
osc7501Status.rememberOsc7501ProgramStatus({
  state: 'blocked', id: 'build/test', app: '', kind: 'permission', progress: null, title: '', message: 'Run tests',
});
assert.equal(osc7501Status.osc7501TerminalActivityStatus().state, 'blocked');
assert.equal(osc7501Status.osc7501TerminalActivityStatus().kind, 'codex');
osc7501Status.clearOsc7501ProgramStatus('build');
assert.equal(osc7501Status.osc7501TerminalActivityStatus(), null);
assert.match(rendererSource, /replyToOsc7501Query/);
const runtimeOscSource = rendererSource.slice(rendererSource.indexOf('function processRuntimeOsc(data)'), rendererSource.indexOf('function flushFpasotermGraphicsOsc()'));
const runtimeOsc = vm.runInNewContext(`let pendingOscData = ''; let pendingOsc52 = null; let events = []; function clearOsc7501ProgramStatus() { events.push('reset'); } function renderOsc7501OrProcessActivity() {} function applyOsc7501ProgramStatus(value) { events.push(value); } function applyOsc7WorkingDirectory(value) { events.push(["cwd", value]); } function osc52MaximumBytes() { return 65536; } function clearLastOsc52ClipboardText() {} function applyOsc52Clipboard(selection, value) { events.push([selection, value]); } ${runtimeOscSource}; ({ processRuntimeOsc, events })`);
runtimeOsc.processRuntimeOsc('\x1b]7501;state=working\x07\x1b');
runtimeOsc.processRuntimeOsc('c\x1b]7501;state=done\x07');
assert.deepEqual(Array.from(runtimeOsc.events), ['state=working', 'reset', 'state=done']);
const largeOsc52 = Buffer.from('a'.repeat(16384)).toString('base64');
const splitOsc52 = `\x1b]52;c;${largeOsc52}\x07`;
for (let i = 0; i < splitOsc52.length; i += 4096) runtimeOsc.processRuntimeOsc(splitOsc52.slice(i, i + 4096));
assert.deepEqual(Array.from(runtimeOsc.events[3]), ['c', largeOsc52]);
runtimeOsc.processRuntimeOsc(`\x1b]52;c;${largeOsc52}\x1b`);
runtimeOsc.processRuntimeOsc('\\');
assert.deepEqual(Array.from(runtimeOsc.events[4]), ['c', largeOsc52]);
const oversizeOsc52 = `\x1b]52;c;${'A'.repeat(90000)}`;
for (let i = 0; i < oversizeOsc52.length; i += 4096) runtimeOsc.processRuntimeOsc(oversizeOsc52.slice(i, i + 4096));
runtimeOsc.processRuntimeOsc('\x07');
runtimeOsc.processRuntimeOsc('\x1b]52;c;YQ==\x07');
assert.deepEqual(Array.from(runtimeOsc.events[5]), ['c', 'YQ==']);
runtimeOsc.processRuntimeOsc('\x1b]52;c;' + 'A'.repeat(9000));
runtimeOsc.processRuntimeOsc('\x1b]7;file:///new\x07');
assert.deepEqual(Array.from(runtimeOsc.events[6]), ['cwd', 'file:///new']);
const nearLimit = '\x1b]52;c;' + 'A'.repeat(87420);
const longCwd = 'file:///' + 'x'.repeat(120) + '/end';
runtimeOsc.processRuntimeOsc(nearLimit + '\x1b');
runtimeOsc.processRuntimeOsc(']7;' + longCwd.slice(0, -4));
runtimeOsc.processRuntimeOsc(longCwd.slice(-4) + '\x07');
assert.deepEqual(Array.from(runtimeOsc.events[7]), ['cwd', longCwd]);
for (const split of [false, true]) {
  const parser = vm.runInNewContext(`let pendingOscData = ''; let pendingOsc52 = null; let values = ['old']; function clearLastOsc52ClipboardText() { values.length = 0; } function applyOsc52Clipboard(_, value) { if (value !== '?') values.push(value); } function osc52MaximumBytes() { return 65536; } ${runtimeOscSource}; ({ processRuntimeOsc, values })`);
  if (split) { parser.processRuntimeOsc('\x1b]52;c;YWJj'); parser.processRuntimeOsc('\x1b]52;c;?'); }
  else parser.processRuntimeOsc('\x1b]52;c;YWJj\x1b]52;c;?');
  parser.processRuntimeOsc('\x07');
  assert.deepEqual(Array.from(parser.values), []);
}
const osc52Streaming = vm.runInNewContext(`let pendingOscData = ''; let pendingOsc52 = null; let received = ''; function osc52MaximumBytes() { return 1048576; } function clearLastOsc52ClipboardText() {} function applyOsc52Clipboard(_, value) { received = value; } ${runtimeOscSource}; ({ processRuntimeOsc, bufferLength: () => pendingOscData.length, parts: () => pendingOsc52?.parts.length || 0, received: () => received })`);
const oneMiBPayload = Buffer.alloc(1048576, 97).toString('base64');
const oneMiBSequence = `\x1b]52;c;${oneMiBPayload}\x07`;
for (let i = 0; i < oneMiBSequence.length; i += 4096) {
  osc52Streaming.processRuntimeOsc(oneMiBSequence.slice(i, i + 4096));
  if (i + 4096 < oneMiBSequence.length) assert.equal(osc52Streaming.bufferLength(), 0);
}
assert.equal(osc52Streaming.received(), oneMiBPayload);
for (const split of [false, true]) {
  const parser = vm.runInNewContext(`let pendingOscData = ''; let pendingOsc52 = null; let values = ['old']; function clearLastOsc52ClipboardText() { values.length = 0; } function applyOsc7WorkingDirectory(v) { values.push(v); } function osc52MaximumBytes() { return 65536; } ${runtimeOscSource}; ({ processRuntimeOsc, values })`);
  parser.processRuntimeOsc('\x1b]52;c;interrupted');
  if (split) { parser.processRuntimeOsc('\x1b]7;file:///new'); parser.processRuntimeOsc('\x07'); }
  else parser.processRuntimeOsc('\x1b]7;file:///new\x07');
  assert.deepEqual(Array.from(parser.values), ['file:///new']);
}
assert.match(rendererSource, /states=idle,working,done,blocked,error/);
assert.match(rendererSource, /clearVolatileOsc7501ProgramStatus/);
assert.match(rendererSource, /acknowledgeOsc7501Completion/);
const volatileOscSource = rendererSource.slice(
  rendererSource.indexOf('function clearVolatileOsc7501ProgramStatus()'),
  rendererSource.indexOf('// Limits OSC 52 payloads'),
);
const volatileOsc = vm.runInNewContext(`
  const terminalProgramStatusRecords = new Map();
  function renderOsc7501OrProcessActivity() {}
  ${volatileOscSource}
  ({ terminalProgramStatusRecords, clearVolatileOsc7501ProgramStatus })
`);
for (const state of ['idle', 'working', 'blocked', 'done', 'error']) {
  volatileOsc.terminalProgramStatusRecords.set(state, { state });
}
volatileOsc.clearVolatileOsc7501ProgramStatus();
assert.deepEqual(Array.from(volatileOsc.terminalProgramStatusRecords.keys()), ['done', 'error']);
assert.match(rendererSource, /match\[1\] === '7501'/);
assert.match(read('src/renderer/styles.css'), /data-state="blocked"/);
assert.equal(platformDefaultConfig('linux', 'x64').security.osc7501, true);
assert.match(rendererSource, /saveScreenScreenshot/);
assert.match(rendererSource, /listScreenScreenshots/);
assert.match(rendererSource, /previewScreenScreenshot/);
assert.match(rendererSource, /showScreenScreenshot/);
assert.match(rendererSource, /deleteScreenScreenshot/);
assert.match(rendererSource, /clearScreenScreenshots/);
assert.match(rendererSource, /function saveScreenScreenshot\(\)/);
assert.match(rendererSource, /function renderScreenScreenshotViewer\(\)/);
assert.match(rendererSource, /screen screenshot saved source=/);
assert.match(rendererSource, /Screenshot Unavailable/);
assert.match(rustMain, /fn screen_screenshot_save/);
assert.match(rustMain, /fn screen_screenshot_list/);
assert.match(rustMain, /fn screen_screenshot_preview/);
assert.match(rustMain, /fn screen_screenshot_show/);
assert.match(rustMain, /fn screen_screenshot_delete/);
assert.match(rustMain, /fn screen_screenshot_clear/);
assert.match(rustMain, /SCREENSHOT_MAX_BYTES/);
assert.match(rustMain, /is_screen_screenshot_file_name/);
assert.match(rendererSource, /showScreenMediaPreview/);
assert.match(rendererSource, /function returnScreenMediaPreviewToList\(\)/);
assert.match(rendererSource, /screenMediaPreviewCloseButton/);
assert.match(read('src\/renderer\/styles.css'), /media-preview-expanded/);
assert.match(rendererSource, /startScreenVideoRecording/);
assert.match(rendererSource, /appendScreenVideoRecording/);
assert.match(rendererSource, /stopScreenVideoRecording/);
assert.match(rendererSource, /showScreenVideoRecording/);
assert.match(rendererSource, /previewScreenVideoRecording/);
assert.match(rendererSource, /openSelectedScreenVideoRecordingExternally/);
assert.match(rendererSource, /refreshScreenVideoList/);
assert.match(rendererSource, /openSelectedScreenVideoRecording/);
assert.match(rendererSource, /getDisplayMedia/);
assert.match(rendererSource, /createTerminalCanvasVideoCapture/);
assert.match(rendererSource, /function screenVideoPointerCapturePosition\(sourceRect, captureCanvas, sourceCanvas = null\)/);
assert.match(rendererSource, /function drawScreenVideoPointer\(context, sourceRect, captureCanvas, sourceCanvas = null\)/);
assert.match(rendererSource, /window\.addEventListener\(eventName, trackScreenVideoPointer, true\)/);
assert.match(rendererSource, /drawScreenVideoPointer\(context, terminalRect, captureCanvas\)/);
assert.match(rendererSource, /sourceCanvas\.getBoundingClientRect\(\),[\s\S]*?sourceCanvas,/);
assert.match(rendererSource, /screenVideoPointer\.pressed \? '#f5d76e' : '#fff'/);
assert.match(rendererSource, /object-fit: contain/);
assert.match(rendererSource, /captureStream/);
assert.match(rustMain, /fn screen_video_recording_preview/);
assert.match(rustMain, /SCREEN_VIDEO_PREVIEW_MAX_BYTES/);
assert.match(rustMain, /screen_video_recording_preview_mime_type/);
assert.match(rendererSource, /video\/mp4/);
assert.match(rendererSource, /screenVideoFormat/);
assert.match(rendererSource, /trying terminal canvas .* recording/);
assert.match(rendererSource, /requestFrame/);
assert.match(rendererSource, /finalizeScreenVideoRecordingAfterFinalData/);
assert.match(rendererSource, /deleteScreenVideoRecording/);
assert.match(rendererSource, /clearScreenVideoRecordings/);
assert.match(rendererSource, /recorder\.start\(\);/);
assert.match(rendererSource, /screenVideoFlushFrame/);
assert.match(rendererSource, /drawFrame\(\{ preferBufferText \}\);[\s\S]*requestFrame\(\)/);
assert.match(rendererSource, /preferBufferText/);
assert.match(rendererSource, /startTerminalGifRecording/);
assert.match(rendererSource, /startTerminalNativeMp4Recording/);
assert.match(rendererSource, /mp4-avfoundation/);
assert.match(rendererSource, /shouldUseReliableMacTerminalRasterRecording/);
assert.match(rendererSource, /screenVideoRuntimePlatform/);
assert.match(rendererSource, /screenVideoRuntimePlatformInfo\?\.os === 'macos'/);
assert.match(rendererSource, /screenVideoRuntimePlatformInfo\.architecture === 'x86_64'/);
assert.match(rendererSource, /Intel macOS WKWebView video capture uses PNG\/AVFoundation canvas frames/);
assert.match(rendererSource, /canvasPngBase64/);
assert.match(rendererSource, /toDataURL/);
assert.match(rendererSource, /visibleTerminalCanvasLayers/);
assert.match(rendererSource, /visiblePluginCanvasVideoTarget/);
assert.match(rendererSource, /data-fpasoterm-video-capture="front"/);
assert.match(rendererSource, /screen video selected .* plugin canvas pixels=/);
assert.match(rendererSource, /function isCanvasVideoTarget\(value\)/);
assert.match(rendererSource, /function canvasIsVisibleForVideo\(canvas\)/);
assert.match(rendererSource, /createPluginCanvasSurface/);
assert.match(rendererSource, /createPreferredVideoCanvasSurface/);
assert.match(rendererSource, /startTerminalRasterRecording\(/);
assert.match(rendererSource, /captureScreenVideoWindowFrame/);
assert.match(rendererSource, /startNativeMacWindowRecording/);
assert.match(rendererSource, /createNativeMacWindowCanvasVideoCapture/);
assert.match(rendererSource, /native fpasoterm-window PNG frames in the WebM recorder/);
assert.match(rendererSource, /native macOS fpasoterm-window capture unavailable/);
assert.match(rendererSource, /startTerminalNativeMp4Recording\(frontPluginCanvas\)/);
assert.match(rendererSource, /front plugin canvas/);
assert.match(rendererSource, /front plugin canvas uses native WebM recording/);
assert.match(rendererSource, /Select the fpasoterm window to record current and later plugin views/);
assert.match(rendererSource, /fpasoterm window display/);
assert.match(rendererSource, /controls, and popups are included/);
assert.match(rendererSource, /terminal-to-plugin changes/);
assert.match(rendererSource, /screenVideoAwaitingFinalData/);
assert.match(rendererSource, /drawTerminalBufferTextFallback/);
assert.match(rendererSource, /fpasotermTerminalBufferColors/);
assert.match(rendererSource, /drawBoldTextInBrightColors/);
assert.match(rendererSource, /ANSI\/256\/truecolor/);
assert.match(terminalBufferColorsSource, /function paletteCssColor\(/);
assert.match(terminalBufferColorsSource, /function bufferCellColor\(/);
assert.match(terminalBufferColorsSource, /isFgRGB\?\.\(\)/);
assert.match(terminalBufferColorsSource, /isFgPalette\?\.\(\)/);
assert.match(terminalBufferColorsSource, /isBgRGB\?\.\(\)/);
assert.match(terminalBufferColorsSource, /isBgPalette\?\.\(\)/);
assert.match(rendererSource, /displayCaptureIsUnavailable/);
assert.match(rendererSource, /Video Starting/);
assert.match(rendererSource, /Video unavailable/);
assert.match(rendererSource, /MediaRecorder/);
assert.match(rendererSource, /screenVideoWriteChain/);
assert.match(config, /writeDefaultConfigExample/);
assert.match(config, /profileDir/);
assert.match(config, /'User'/);
assert.match(config, /smol-toml/);
assert.match(config, /config\.toml/);
assert.match(config, /FPASOTERM_CONFIG_PATH/);
assert.match(config, /readUserConfig/);
assert.match(config, /writeUserConfig/);
assert.match(config, /windowStatePath/);
assert.match(config, /readWindowState/);
assert.match(config, /\.example/);
assert.match(config, /typescript/);
assert.match(config, /\.ts/);
assert.match(config, /transpileModule/);

const launcher = read('bin/fpasoterm');
assert.match(launcher, /const runtimeConfig = loadConfig\(\);\s+printPluginList\(targetPath, \[\.\.\.enabled\]\.sort\(\), runtimeConfig\.pluginUrls\);/);
assert.match(launcher, /--plugin-info <file>/);
assert.match(launcher, /--plugin-uninstall <file>/);
assert.match(launcher, /function uninstallLocalPlugins/);
const windowsLauncher = read('extra/windows/fpasoterm.cmd');
assert.match(windowsLauncher, /--plugin-uninstall/);
assert.match(windowsLauncher, /--foreground -F --console-diagnostics -C/);
assert.match(launcher, /function showPluginInfo\(options\)/);
assert.match(launcher, /--setup-sync/);
assert.match(launcher, /--sync-status/);
assert.match(launcher, /--sync-clean/);
assert.match(launcher, /--sync-diagnostics/);
assert.match(launcher, /function broadcastTerminalInput\(options\)/);
assert.match(launcher, /--broadcast-target and --broadcast-sync require --broadcast <text>/);
assert.match(launcher, /localBroadcastCommandDirectory/);
assert.match(launcher, /--version/);
assert.match(launcher, /printVersion/);
assert.doesNotMatch(launcher, removedKebabHttpUiPattern);
assert.doesNotMatch(launcher, removedHttpUiEnvPattern);
assert.match(launcher, /setupSync/);
assert.match(launcher, /expandPathVariables/);
assert.match(launcher, /%\(\[\^%\]\+\)%/);
assert.match(launcher, /googleDriveCandidates/);
assert.match(launcher, /\/mnt\/chromeos\/shared\/GoogleDrive\/MyDrive/);
assert.match(launcher, /\/mnt\/shared\/GoogleDrive\/MyDrive/);
assert.match(launcher, /\/mnt\/chromeos\/GoogleDrive\/MyDrive/);
assert.match(launcher, /writableDriveCandidates/);
assert.match(launcher, /canWriteDirectory/);
assert.match(launcher, /syncPathCandidates/);
assert.match(launcher, /candidate number/);
assert.match(launcher, /Use the same sync channel on devices that should share data/);
assert.match(launcher, /Press Enter to keep "default"/);
assert.match(launcher, /Terminal output logs stay local by default/);
assert.match(launcher, /Answer y only when you want readable terminal output logs stored in the selected sync folder/);
assert.match(launcher, /Terminal log directory/);
assert.doesNotMatch(launcher, /Synced terminal log directory/);
assert.match(launcher, /G:\\\\My Drive/);
assert.match(launcher, /マイドライブ/);
assert.match(launcher, /DEFGHIJKLMNOPQRSTUVWXYZ/);
assert.match(launcher, /GoogleDrive-/);
assert.match(launcher, /G:\\\\My Drive/);
assert.match(launcher, /readline\.createInterface/);
assert.match(launcher, /writeUserConfig/);
assert.match(renderer, /function pluginScriptSource\(plugin\)/);
assert.match(renderer, /convertFileSrc/);
assert.match(renderer, /failed to load plugin \$\{plugin\.name\} source=\$\{source\}/);
assert.match(renderer, /getSyncStatus: \(\) => window\.fpasoterm\.syncStatus\(\)/);
assert.match(renderer, /cleanSync: \(\) => window\.fpasoterm\.syncClean\(\)/);
assert.match(renderer, /getSshfsStatus: \(\) => window\.fpasoterm\.getSshfsStatus\(\)/);
assert.match(renderer, /mountSshfs: \(request\) => window\.fpasoterm\.mountSshfs\(request\)/);
assert.match(renderer, /unmountSshfs: \(mountName\) => window\.fpasoterm\.unmountSshfs\(mountName\)/);
assert.match(renderer, /forgetSshfs: \(mountName\) => window\.fpasoterm\.forgetSshfs\(mountName\)/);
assert.match(renderer, /function copyTerminalLink/);
assert.match(renderer, /function installTerminalPathLinks/);
assert.match(renderer, /WebLinksAddon/);
assert.match(read('src/renderer/index.html'), /vendor\/addon-web-links\/addon-web-links\.js/);
const buildScript = read('src-tauri/build.rs');
assert.match(buildScript, /fn watch_frontend_assets/);
assert.match(buildScript, /src\/renderer/);

const desktop = read('extra/linux/io.github.oyoguhito.fpasoterm.desktop');
assert.match(desktop, /^Name=fpasoterm$/m);
assert.match(desktop, /^Icon=io\.github\.oyoguhito\.fpasoterm$/m);
assert.match(desktop, /^StartupWMClass=fpasoterm$/m);
assert.match(read('README.md'), /StartupWMClass=fpasoterm/);
assert.match(read('INSTALL.md'), /StartupWMClass=fpasoterm/);
assert.match(read('INSTALL.ja.md'), /StartupWMClass=fpasoterm/);
assert.match(read('INSTALL.ja.md'), /Linux Desktop Entry/);
assert.match(read('README.ja.md'), /docs\/config\.ja\.md/);

for (const file of [
  'README.md',
  'CHANGELOG.md',
  'CONTRIBUTING.md',
  'INSTALL.md',
  'docs/spec.en.md',
  'docs/spec.ja.md',
  'docs/release-checklist.en.md',
  'docs/release-checklist.ja.md',
]) {
  const externalEditorPattern = new RegExp(`${'vs'}\\s*${'code'}|${'vs'}${'code'}`, 'i');
  assert.doesNotMatch(read(file), externalEditorPattern, `${file} should not mention external editor wording`);
}

console.log('smoke checks passed');

# Changelog

## 1.8.4

- Added external coding agents for Develop and Review, including Copilot,
  Antigravity, Ollama with OpenCode, and user-specified commands.
- Added a local Review snapshot for uncommitted and untracked changes, and
  made recently used Develop worktrees accessible from any directory.
- Fixed guided language selection and added visible-terminal text copying and
  complete screenshot-path copying.
- Respected `--no-launch` for external Develop sessions.
- Use a UTF-8 locale for macOS clipboard commands and reject invalid UTF-8
  clipboard output instead of silently replacing characters.

## 1.8.3

- Emit an OSC 133 prompt marker from the built-in Bash integration so an OSC
  7501 working or blocked report is cleared when Bash returns to its prompt.

## 1.8.2

- Moved the Codex Develop/Review workflow into the native `fpasoterm workflow`
  subcommand so MSI/EXE and macOS app distributions no longer require Node.js
  or a separately installed workflow helper.
- Deprecated `fpasoterm-agent-workflow` while retaining it for source-checkout
  compatibility, and stopped publishing a standalone Windows CLI wrapper that
  could not locate an installed executable.
- Made the Windows executable a console-subsystem application for native CLI
  commands, so PowerShell waits for `fpasoterm.exe workflow guided` and its
  guided input is read by fpasoterm itself. Explorer-only console windows are
  hidden before the regular GUI opens.
- Added OSC 7501 Program Status support to the terminal activity indicator,
  with process detection retained as a fallback for tools that do not report
  status.

## 1.8.1

- Made the Codex Develop/Review workflow more reliable across interruption and
  usage limits: reviews and feedback handoffs preserve their transcripts,
  state, logs, and explicit safe continuation commands.
- Added locale-aware guided workflow text, durable shell completion support,
  safer TOML and PowerShell profile handling, and clearer beginner guidance.
- Show active Codex processes in the terminal activity indicator on macOS as
  well as Linux, with a safe fallback when the foreground process cannot be
  resolved.

## 1.8.0

- Added the fpasoterm-agent-workflow command, which opens isolated Develop,
  Review, and optional Test windows with separate Git worktrees for a Codex
  task.
- Added beginner-oriented Japanese and English guidance for Codex login, safe
  first requests, plans, approvals, review, and session resumption.
- Kept the project's configured Codex approval policy in workflow commands:
  publishing, tagging, merging, and approval bypasses remain outside the
  workflow.

## 1.7.5

- Preserved ANSI SGR foreground and background colors in terminal screenshot
  capture, including the per-cell color attributes used by the terminal video
  path. Screenshot PNG output now matches the visible terminal palette.

## 1.7.4

- Removed orphaned full-pane Kitty image placements when a terminal surface is
  replaced, preventing stale graphics from surviving a redraw or navigation.
- Moved Sync status, cleanup, and managed SSHFS controls out of the core menu
  into the reviewed Sync Tools plugin API. Sync command signing, secrets, and
  native filesystem/process ownership remain in fpasoterm.
- Added `Log → Screenshot` and `Screenshot Show` for bounded PNG saves of the
  visible terminal or front reviewed RDP/noVNC canvas. Saved images can be
  explicitly opened or removed without affecting terminal logs or recordings.
- Made `bin/fpasoterm --dev` work from a linked Git worktree without a local
  `node_modules` directory by using dependencies from a trusted sibling
  worktree, with a clear `npm ci` recovery message when none are available.

## 1.7.3

- Kept the titlebar `Panels` slot and every adjacent window control vertically
  centered, as well as fixed in horizontal position while plugin overlays are
  opened, minimized, restored, or closed.
- On Linux/ChromeOS WebKitGTK, take ownership of IME finalization:
  candidate/preedit updates never reach xterm, and only one populated
  `compositionend` or its `insertFromComposition` fallback is written to the
  PTY. Native follow-up input and a repeated complete composition cycle are
  ignored. Windows WebView2 remains on native xterm delivery.
- Canvas-based terminal and front-plugin recordings now include an in-app
  high-contrast pointer with primary-button feedback, so remote RDP/noVNC
  mouse movement remains visible without capturing an OS cursor.

## 1.7.1

- Restored Windows PowerShell live diagnostics for GUI-subsystem builds when
  launched with `--foreground --console-diagnostics`, including terminal I/O
  and resize records.
- Kept the Diagnostics filter focused while live messages arrive in WebView2.
- Added non-destructive **Minimize** and titlebar **Panels** controls for local
  plugin overlays, so RDP/noVNC sessions can be restored or switched without
  reconnecting. Moved the OSC 52 recovery copy action under Diagnostics.

## 1.7.0

- Added read-only Linux GUI-runtime preflight diagnostics. `--doctor`,
  `--diagnostics`, launcher logs, and desktop-start failure reporting now show
  the missing WebKitGTK/GTK shared library and an explicit repair command
  without modifying system packages.
- Added MIT and third-party distribution notices to npm, portable source, and
  native Tauri bundles. The copied xterm.js assets retain their upstream
  license text, and MPL-covered Rust components include source-availability
  guidance.

## 1.6.18

- Fixed the Windows PowerShell completion script so quoted local port paths
  parse correctly in both Windows PowerShell and PowerShell 7.
- Kept remote-desktop plugin overlays focused on the remote surface: Escape,
  Tab, Shift+Tab, and arrow keys are no longer intercepted by a host dialog,
  and only an explicit title-bar Close click dismisses the overlay.
- Kept the RA2ne binary-frame compatibility relay while removing its
  investigation-only logging hooks after the interoperability fix was
  confirmed.
- Retried a transient macOS DMG detach failure once during artifact packaging,
  so a temporary `hdiutil` busy state does not discard an otherwise completed
  build.

## 1.6.17

- Fixed RA2ne authentication through the reviewed noVNC bridge: after the
  client random is sent, the native VNC relay forwards the server ciphertext
  length and its 256-byte ciphertext in one WebSocket binary message. This
  preserves the RFB byte stream while avoiding noVNC 1.5.0 reading before the
  ciphertext has arrived in a separate WebSocket frame.

## 1.6.15

- Added a built-in screen-video recording workflow with Video Start/Stop and
  Video Show, including safe selected/all recording deletion controls.
- Added a ChromeOS/Linux terminal-surface WebM path that sends reliable PNG
  snapshots to the in-process GStreamer VP8/WebM encoder, with an animated GIF
  fallback when the required runtime plugins are unavailable.
- On Intel macOS, record the same terminal PNG frames through the system
  AVFoundation H.264/MP4 writer instead of WKWebView CanvasCapture, while
  retaining the normal WebM MediaRecorder path on Apple Silicon.
- Improved diagnostic-panel focus behavior, terminal graphics cleanup, and
  plugin catalog update discovery and batch updates.

## 1.6.14

- Enabled bounded SIXEL DCS graphics by default through the retained
  MIT-licensed xterm image addon, with encoded-size, pixel, palette, and image
  storage limits.
- Kept SIXEL image storage separate from the bounded Kitty renderer, reset
  both image paths when leaving an alternate screen or terminating a terminal
  application, and suppressed large graphics payloads in diagnostics.
- Added configurable SIXEL support and size limits, English/Japanese guidance,
  and a focused SIXEL configuration test.

## 1.6.13

- Added installed-versus-catalog version status to Plugin Catalog, including an
  explicit **Updates only** filter and per-plugin update guidance.
- Added `--plugin-update-all` to update installed official public plugins as a
  batch, while preserving each plugin's enabled state and validating every
  download before writing any plugin files.
- Preserved a reviewed plugin's captured key-up events after it handles a
  key-down event, preventing modifier state from sticking in noVNC sessions.

## 1.6.12

- Restored Unix PTY termios after force-killing a full-screen terminal child,
  while applying display reset sequences in xterm.js instead of echoing them
  through the surviving shell.
- Reset xterm.js parser state after interrupted Kitty/OSC frames so Kill does
  not leave image payload or mouse escape text on screen.
- Kept Plugin Catalog visible while background diagnostics arrive and added an
  explicit Diagnostics Log return action.

## 1.6.11

- Added a reviewed-plugin API that inserts printable text into the active PTY
  without submitting it. Control characters are rejected so helper plugins can
  prepare commands while leaving execution to the user.
- Exposed the read-only `capabilities.terminalGraphics` flag so plugins refuse
  to launch image-terminal applications on hosts where rendering can freeze.
- Added a bounded Kitty Graphics renderer for direct PNG/RGB/RGBA payloads.
  Decode work is serialized, stale pending frames are dropped, and file or
  shared-memory transfers are rejected.
- Added a user-activated, allowlisted terminal shortcut API so reviewed helper
  plugins can expose terminal-browser zoom controls on platforms where Alt is
  reserved, without allowing arbitrary escape sequences or Enter.

## 1.6.9

- Added a Close button to the Plugin activity error panel. It returns focus to
  the terminal without discarding the underlying diagnostics.

## 1.6.8

- Added the reviewed-plugin RDP WebAssembly bridge API. VNC uses a constrained
  raw relay, while RDP uses a separate RDCleanPath/X.224/TLS bridge; both open
  only a user-confirmed, one-time loopback WebSocket for an exact
  `allowed-tcp-targets` declaration.
- Documented the RDP bridge API and the local clipboard/OSC 52 behavior,
  including an upstream-facing Herdr clipboard-mirroring proposal.
- Made Help URLs open in the system browser, improved Diagnostics filtering,
  terminal glyph visibility, and development-window controls.

## 1.6.7

- Made terminal OSC 52 clipboard payloads available through the explicit
  `Copy Last OSC 52` window-menu action. This allows a user-initiated host
  clipboard copy on ChromeOS without changing terminal, tmux, or herdr copy
  behavior.
- Improved native Linux clipboard writes for terminal selections and OSC 52,
  while retaining the existing browser clipboard path for normal fpasoterm
  copy actions.
- Reduced local Rust development build time and documented the Linux WebKitGTK
  development packages required for a fresh build.

## 1.6.6

- Clarified that standalone artifacts update through GitHub Releases rather
  than `--self-update`, which remains available to npm-installed Node launchers.
- Completed the plugin API contract for local DOM overlays and connection
  prompts: `captureKeys()`, `promptText()`, and `dismissPrompts()` are now
  documented in the English and Japanese plugin guides and TypeScript API file.

## 1.5.7

- Added sync-folder status, cleanup, and Markdown diagnostics commands: `--sync-status`, `--sync-clean`, and `--sync-diagnostics`.
- Added CLI Broadcast: `--broadcast <text>`, repeatable/comma-separated `--broadcast-target <pid|title>`, and guarded `--broadcast-sync` delivery through a trusted sync folder.
- Added Rust build caching to pull-request and release GitHub Actions jobs while retaining the existing full checks and artifact builds.

## 1.5.6

- Added configuration inspection commands: `--config-check`, `--config-path`, and `--config-example`.
- Added Markdown diagnostics commands: `--diagnostics`, `--copy-diagnostics`, and `--open-log-dir`.
- Added named TOML profiles with `--profile` / `--profile-list`, including a documented profile example and early CLI validation before background launch.
- Added PR and release quality checks for syntax, smoke tests, Cargo formatting, dependency/security scanning, and CodeQL.

## 1.5.4

- Kept first-run local Cargo builds attached to the CLI and displayed preparation, compiler progress, build completion, and native window startup phases before returning the prompt.
- Appended detached Cargo build output and failure exit details to the persistent launcher log for diagnosis when a window cannot start.
- Documented the distinct cleanup scopes of `npm uninstall -g fpasoterm` and `npm run uninstall:desktop`, including the Windows `Path`-only source-uninstaller behavior.

## 1.5.3

- Detached normal CLI launches before a possible local Cargo build so the invoking terminal prompt returns immediately on macOS, Linux, and Windows.
- Added CLI startup status for cached-runtime reuse or local Cargo builds, plus elapsed launcher phases in the persistent launcher log.

## 1.5.2

- Fixed macOS Apple Silicon terminal cell metrics by prioritizing the native `SF Mono` and `Menlo` monospace fonts before proportional Hiragino fallbacks.
- Migrated only the previous shipped macOS font default in memory, preserving user-selected custom font families.

## 1.5.1

- Restricted the npm source package to tracked Tauri source and configuration files, excluding generated build outputs.
- Added npm ignore rules so local build, cache, diagnostic, and session files cannot be published.

## 1.5.0

- Added Kitty graphics protocol rendering through the xterm.js image addon, with bounded image size and storage settings under `[terminal.images]`.
- Added `Broadcast (^B)` / `Ctrl+Shift+B` to select local windows by title/PID and send a command only to those terminals.
- Added an explicit, short-lived trusted sync-folder broadcast channel for already-running remote fpasoterm instances sharing the same sync path and channel.
- Added the titlebar title to automatic terminal output log filenames so logs from multiple windows are distinguishable.
- Forwarded the terminal pixel dimensions to the PTY for Kitty-aware applications and kept `Ctrl+C` available as an interrupt fallback if a graphics layer displaces terminal focus.
- Limited experimental Kitty graphics to the official xterm.js image addon's direct-transfer (`t=d`) support; local-file and animation extensions remain unsupported.
- Disabled the experimental image addon by default after WebKitGTK image streams could block terminal input, and made `--dev` use a static-asset debug binary instead of a localhost development server.
- Fixed terminal paste handling so xterm's hidden IME textarea is treated as terminal focus and `Ctrl+Shift+V` reads the host clipboard.

## 1.4.7

- Restored the macOS CLI wrapper at `~/.local/bin/fpasoterm`, kept the config-directory shim for compatibility, and placed the conventional user bin directory first in child-shell `PATH`.
- Limited automatic help output to argument-validation errors; runtime failures such as a missing `--close` target now print only the actionable error.

## 1.4.6

- Audited every packaged-binary long and short CLI option, rejected Node-launcher-only `--dev` / `-d`, unknown options, and missing values before GUI startup, and explicitly flushed non-Windows CLI output.
- Added the running binary version to the in-app `Help (^H)` keyboard-shortcut panel.
- Changed CLI and Close All requests to exit each application process, so macOS does not leave fpasoterm active in the menu bar after `fpasoterm -q all`.

## 1.4.5

- Added a regenerated macOS user CLI shim that forwards all arguments to the current app-bundle executable, preventing stale or argument-dropping launch paths inside fpasoterm terminals.
- Changed direct packaged binaries to reject Node-launcher-only options with help instead of silently opening a GUI window.

## 1.4.4

- Excluded stale instance markers with a cross-platform heartbeat so Tile counts and title suffixes reflect running windows on Windows and macOS.
- Stabilized Tile grids, including 2x1 for two windows, 3x3 for nine windows, and 5x2 for ten windows.
- Added the macOS application executable directory to child-shell `PATH` and detached nested GUI launches so `fpasoterm` opens another window without blocking the prompt.
- Allocated `-2`, `-3`, and later title suffixes after the highest live suffix instead of using an ambiguous marker count.
- Added the reserved `all` target to `fpasoterm --close` / `-q` for closing every running window from the CLI.
- Added `fpasoterm --reset-config` / `-R` to rename the selected config as a timestamped backup, restore every platform default, and clear saved bounds so the default 1000x680 size takes effect.

## 1.4.3

- Reduced the default terminal font size on Intel macOS from 13px to 12px when no explicit `terminal.fontSize` is configured.
- Consolidated logging, copy, and paste actions into the hamburger menu, with explicit `Log Start`, `Log Stop`, and `Log Show` labels.
- Added `Ctrl+Shift+M` for the window menu and a `Help (^H)` action with `Ctrl+Shift+H` for displaying keyboard shortcuts.
- Restored a visible `Logging` status while terminal output capture is active, left-aligned the title to avoid control overlap, and added `fpasoterm -l` / `--list` for running-window details.
- Added `fpasoterm --close <pid|title>` / `-q` to gracefully close running windows by process ID or exact displayed title.

## 1.4.2

- Rejected unknown or invalid CLI arguments with an error, full help text, and exit code 2 instead of opening the application.
- Made Windows Log Delete All continue when a sync client or another process locks a log file, falling back to emptying files that cannot be removed.
- Added Tab, Shift+Tab, arrow, and Escape navigation with visible focus states to the titlebar menus.
- Replaced the unreliable Windows Close All WebView with a native confirmation dialog supporting keyboard controls and the standard close button.
- Reduced the default terminal font size on Intel macOS to 13px while preserving explicit user settings and other platform defaults.

## 1.4.1

- Added a Window menu `New (^N)` action and `Ctrl+Shift+N` / `Cmd+Shift+N` shortcut for opening another fpasoterm window.
- Fixed Windows Tile target detection by checking live instance PIDs with the Windows process API instead of treating stale markers as active.
- Made the Close All confirmation window explicit, decorated, non-transparent, visible, resizable, and larger so Windows users can cancel, confirm, or close it normally.

## 1.4.0

- Improved Tile sizing by converting renderer logical screen dimensions to native physical pixels with the display device pixel ratio.
- Added an independent confirmation window for Close All, with keyboard focus, Tab navigation, Cancel, OK, and Escape handling.
- Prevented stale Close All requests from affecting newly started windows and restored terminal focus after cancellation.
- Added optional `--x11` support for Linux window placement diagnostics.

## 1.3.6

- Improved Log menu keyboard labels and shortcuts for logging, copy, and paste operations.
- Added keyboard-accessible Log Show search with match counts, next/previous navigation, visible focus states, and panel-contained focus cycling.
- Replaced native delete confirmations with an in-panel confirmation dialog so Delete Selected and Delete All keep focus inside the log panel.

## 1.3.5

- Preserved half-width katakana in terminal display and readable terminal logs instead of normalizing it to full-width katakana.
- Added terminal selection copy support for `Ctrl+Shift+C`, right-click copy when text is selected, and host WebView clipboard integration for paste into other applications.
- Removed the Log Show copy button and made Log Show textarea selections copy with `Ctrl+Shift+C`.
- Added keyboard-accessible Log menu Copy/Paste buttons and arrow-key menu navigation.

## 1.3.4

- Fixed Windows clipboard handling for Japanese paths copied from `Log Show` by writing native UTF-16 `CF_UNICODETEXT` clipboard data directly.

## 1.3.3

- Removed the retired `Sync:` titlebar status UI entirely while keeping silent sync diagnostics snapshots.
- Fixed Windows clipboard copy/paste of Japanese paths from `Log Show` by routing PowerShell clipboard fallback through UTF-8 temporary files.

## 1.3.2

- Removed the retired `Synced` titlebar/status wording from sync diagnostics and setup prompts.
- Added `--version` and `-v` to both the Node launcher and packaged app binary.
- Documented Windows overwrite-update checks for verifying the installed executable version.

## 1.3.0

- Added folder-based sync for explicit clipboard text and diagnostics using local sync folders such as Google Drive for desktop.
- Added terminal output logging with `Log Start` / `Log Stop` and OSC 777 controls.
- Added interactive `--setup-sync` configuration for first-time sync folder setup.
- Removed the temporary web console feature and related `--web-console` options.

## 1.2.2

- Allowed multiple fpasoterm windows on ChromeOS/Linux by disabling GTK application-id activation.
- Made Windows prefer PowerShell 7 (`pwsh.exe`) as the default shell when available.
- Added the fpasoterm executable directory to Windows child terminal `Path` so `fpasoterm` commands work inside the opened terminal.

## 1.2.1

- Fixed Windows direct binary CLI handling for `--help`, `--show-config`, window overrides, and shell selection.
- Added PowerShell 7 path fallback and shell value sanitization for `--shell pwsh.exe`.
- Added pull request review documentation for the no-artifact review path.

## 1.2.0

- Added runtime config application from inside a running terminal via OSC 777.
- Added visible runtime appearance examples and a default-appearance reset script.
- Added `terminal.termName = "xterm-256color"` and exported `TERM=xterm-256color` for tmux and other terminal multiplexers.
- Improved runtime terminal resizing after appearance and window setting changes.
- Improved ChromeOS launcher wrapper installation, update, and uninstall behavior.

## 1.1.0

- Added configurable custom titlebar titles and colors via config and one-shot CLI options.
- Added short CLI aliases for common launch options.
- Added custom titlebar minimize and maximize/restore controls.
- Documented titlebar options in English and Japanese.

## 1.0.5

- Fixed direct packaged app argument parsing so `fpasoterm.exe --shell pwsh.exe` selects the requested shell.
- Added direct app support for `--shell=value`, `--config <path>`, and `--config=<path>`.

## 1.0.4

- Fixed Windows launch behavior so normal GUI launches do not open an extra console window.
- Closed the application when the shell process exits, including `exit` from Windows shells.
- Added `terminal.shell` and `--shell <command>` for selecting shells such as bash, fish, PowerShell, or cmd.
- Avoided launching stale local Tauri target binaries after source changes.

## 1.0.3

- Fixed window size restore when launching the macOS `.app` bundle directly.

## 1.0.2

- Added ad-hoc macOS app signing and Release workflow verification for macOS `.app` and `.dmg` artifacts.
- Documented that full Gatekeeper-friendly macOS distribution still requires Developer ID signing and notarization.

## 1.0.1

- Included macOS Tauri rendering and resizing fixes in the release version.

## 1.0.0

- Added a tag-driven GitHub Release workflow that builds `artifacts/` in GitHub Actions and attaches the generated files to the release.
- Expanded release artifact generation to Linux x64, Linux arm64, macOS x64, macOS arm64, and Windows x64.
- Bumped the package version to `1.0.0` so release tag `v1.0.0` and generated artifact names match.

## 0.0.6

- Replaced the desktop runtime with Tauri and moved the PTY bridge to Rust using portable-pty.
- Kept the existing xterm.js terminal renderer, TOML config loader, plugin support, and CLI configuration commands.
- Added Linux/WebKitGTK transparency preparation and `--disable-dmabuf` diagnostics for ChromeOS/Baguette rendering issues.
- Removed runtime-specific launch options and old preload/main process files.

## 0.0.5

- Added documented known issues for ChromeOS/Baguette window placement and transparent terminal limitations.
- Removed unsupported window position CLI overrides after ChromeOS/Baguette testing showed the compositor keeps desktop runtime windows centered.
- Kept window size persistence while avoiding aggressive position reapplication that could freeze the OS during resize.
- Removed temporary transparency diagnostic CLI options and related runtime code.

## 0.0.4

- macOS Dock and bundle icons now use the generated project assets.
- Windows window icons now use the generated `.ico` asset.

## 0.0.3

- Initial fpasoterm release.
- Added xterm.js based terminal with a shell-backed PTY.
- Added Linux startup wrapper for the desktop runtime.
- Added npm binary `fpasoterm`.
- Added GitHub Actions checks and release artifact generation.
- Added application window icon wiring and close-on-shell-exit behavior.
- Added hicolor launcher icon generation and local desktop entry installation.
- Local desktop installation now also installs a `fpasoterm` command into the user's local bin directory.
- Added local desktop update and uninstall scripts for clean command, launcher, and icon management.
- Added `~/.config/fpasoterm/User/config.toml` support, JavaScript/TypeScript user plugins, and configurable IME duplicate-input guard timing.
- Added detached-by-default command launching plus `--help`, `--foreground`, `--config`, and window-size CLI overrides.
- Added `--show-config`, `--enable-plugin`, and `--disable-plugin` for configuration inspection and plugin management.
- Plugin enable/disable commands now accept file names, comma-separated lists, and repeated options.
- Added example TOML configs under `examples/config/`.
- Added full default configuration documentation and TypeScript plugin samples.

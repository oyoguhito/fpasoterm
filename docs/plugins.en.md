# Plugins

fpasoterm plugins are local JavaScript or TypeScript files that run in the
terminal renderer after the terminal is ready. Use them for small, personal
behavior changes such as a startup message, terminal option adjustment, or
diagnostic integration.

Prefer a plugin for a new convenience workflow instead of adding it to the
fpasoterm core. Core changes remain appropriate for terminal correctness,
platform integration, security, and compatibility with shells, multiplexers,
and TUI editors.

Plugins are an advanced local customization feature. They are not a sandboxed
extension format. fpasoterm downloads a public port only when the user
explicitly invokes `--plugin-install`; it never downloads plugins at startup
or automatically from a renderer plugin.

For reviewed public plugins, use the
[fpasoterm-plugins ports repository](https://github.com/oyoguhito/fpasoterm-plugins).
It owns the public catalog, `INDEX`, development checks, and contribution
process. End users install a reviewed local checkout or an explicit local
plugin file through the fpasoterm CLI; this document defines that runtime
contract and manual local plugin layout.

## Security

Plugins run in the renderer context alongside the terminal UI. Enable only
local files that you trust and have reviewed. Do not enable plugins copied from
unknown sources, and do not put passwords, access tokens, private paths, or
other secrets in a plugin file.

## Plugin directory

Place `.js` or `.ts` files below the `plugins` directory beside the active
`config.toml`:

```text
~/.config/fpasoterm/User/
├── config.toml
└── plugins/
    ├── welcome-banner.ts
    └── status-banner.ts
```

Subdirectories are supported. Plugin paths in the configuration are always
relative to the `User` directory, for example `plugins/team/banner.ts`.

TypeScript plugins are transpiled at launch and cached below:

```text
~/.config/fpasoterm/User/cache/plugins/
```

Do not edit generated files in that cache; edit the original `.ts` file in
`User/plugins` instead.

## Plugin version metadata

Plugins may declare their own version and description in source comments. No
manifest or extra directory is required:

```ts
// @fpasoterm-plugin version: 1.0.0
// @fpasoterm-plugin description: Displays a concise startup message.
```

`version` is an arbitrary local release identifier; use semantic versions such
as `1.0.0` for consistency. It is distinct from `api.version`, which is the
running fpasoterm application version. Omit the header for older plugins; the
CLI reports their version as `(not declared)`.

Plugins that use `openWebPanel` must also declare their HTTPS frame origins:

```ts
// @fpasoterm-plugin allowed-origins: https://www.youtube-nocookie.com
```

Plugins that use a local VNC or RDP bridge must declare every exact TCP endpoint in
their source. Wildcards, paths, credentials, and port ranges are not accepted.

```ts
// @fpasoterm-plugin allowed-tcp-targets: tcp://127.0.0.1:5900, tls://vnc.example.test:5901
```

`openVncBridge({ target })` and `openRdpBridge({ target })` ask the user for
every connection and return a short-lived `ws://127.0.0.1/...` URL. Each URL is
accepted once and is bound to the exact declared endpoint; neither API is a
general TCP proxy. The URL paths are separate, so an RDP WebAssembly client
cannot consume a VNC URL (or the reverse).

`openVncBridge()` relays binary WebSocket frames to its declared endpoint.
`tls://` performs system-root certificate and server-name validation with no
insecure override. `tcp://` is deliberately supported for normal local
VNC/RFB, but is unencrypted and should be limited to localhost or a trusted
network.

`openRdpBridge()` currently accepts `tcp://host:port` and implements the
RDCleanPath exchange required by IronRDP: it validates the DER destination,
forwards X.224 negotiation, performs the RDP TLS hop, and returns the server
certificate chain to IronRDP before relaying the TLS plaintext stream. It does
not add or retain a certificate in the system trust store. Use only a host and
network whose identity you trust; certificate pinning and interactive
certificate approval are future work. Credentials are requested through
`promptSecret()` and are not persisted or written to Diagnostics.

The declaration is a capability request, not an unrestricted permission.
fpasoterm grants it only when the origin is in its reviewed application
allowlist and CSP. Invalid origins grant no access.

## Enable plugins

fpasoterm creates `User/plugins` on its first normal launch. For a manually
maintained local plugin, place its trusted source there and enable it in
configuration.

Enable the files in `~/.config/fpasoterm/User/config.toml`:

```toml
[plugins]
enabled = [
  "plugins/welcome-banner.ts",
  "plugins/status-banner.ts",
]
```

Restart fpasoterm after changing the plugin list or plugin source. Plugins are
loaded in the order written in `enabled`.

The CLI, including packaged Windows/macOS/Linux binaries, can update the list
by plugin filename:

```sh
fpasoterm --enable-plugin welcome-banner,status-banner
fpasoterm --disable-plugin status-banner
fpasoterm --show-config
```

The explicit plugin-management spellings are also available from every CLI:

```sh
fpasoterm --plugin-path
fpasoterm --plugin-list
fpasoterm --plugins-list # alias for --plugin-list
fpasoterm --plugin-info welcome-banner
fpasoterm --plugin-uninstall welcome-banner
fpasoterm --plugin-enable welcome-banner
fpasoterm --plugin-disable welcome-banner
fpasoterm --plugin-enable-all
fpasoterm --plugin-disable-all
```

`--plugin-list` is a local-only view of the active `User/plugins` directory. It does not query
GitHub or the public port catalog; use `--plugin-search [query]` for that remote catalog. It
prints discovered files with their declared versions, declared TCP bridge targets (when any), and the `enabled` entries. The
`--plugin-enable` and `--plugin-disable` options are aliases for the existing
`--enable-plugin` and `--disable-plugin` options.
`--plugin-info <file>` prints the resolved source path, enabled state, declared
version, description, declared TCP bridge target (when any), load status, and renderer URL without opening a window. Pass a
`.js` or `.ts` filename such as `welcome-banner.ts`. For all local
`--plugin-*` selectors, the leading `plugins/` and the `.js`/`.ts` suffix are
optional: use `welcome-banner` or `appearance/teal`. If both `.js` and `.ts`
would match, provide an extension or a more specific path.
For installed RDP and noVNC bridges, it also prints copyable official-catalog
reinstall commands with `--plugin-tcp-target tcp://<host>:port` (and the
noVNC `tls://` alternative), plus `--enable --force` when replacing the
current file.
`--plugin-uninstall <file>` removes one or comma-separated local plugin source
files from `User/plugins`, removes their generated cache files, and removes the
same entries from `plugins.enabled`. It never contacts the public catalog and
refuses ambiguous names, traversal, and symlinked plugin files. Restart open
fpasoterm windows after removal. It cannot be combined with other plugin
mutation options.
`--plugin-enable-all` enables every discovered `.js`/`.ts` file. It reports an
error when `User/plugins` contains no plugin source; it never silently creates
or enables an empty list.
`--plugin-disable-all` clears only `plugins.enabled`; it does not delete any
plugin source or cache file.

## Public Port Install

Search the public metadata index before selecting a port. This requests only
the official `INDEX`; it does not download or execute plugin source:

```sh
fpasoterm --plugin-search
fpasoterm --plugin-search teal
```

`--plugin-search` is a **remote** search and prints its source as the official
GitHub `INDEX`. The `fpasoterm-plugins` `ports` command remains useful for
local `INDEX` search, port development, and validation. It is not required for
an end-user install.

Download one selected port from the official
[`oyoguhito/fpasoterm-plugins`](https://github.com/oyoguhito/fpasoterm-plugins)
repository without cloning its full checkout or installing Node.js:

```sh
fpasoterm --plugin-install appearance/teal
fpasoterm --plugin-install appearance/teal --enable
fpasoterm --plugin-uninstall appearance/teal
```

The first command copies only the requested source into `User/plugins` and
leaves it disabled for review. `--enable` explicitly adds it to
`plugins.enabled`. Existing files are preserved unless
`--force` is supplied. The installer connects over HTTPS only to
the fixed official repository, validates port/source paths, manifest metadata,
source size, and the expected fpasoterm plugin header. Downloaded plugins still
run in the renderer, so review and trust them before enabling them.

### RDP and noVNC target at install time

The RDP and noVNC local-bridge ports each require one explicit TCP destination.
Do not install their published placeholder target and then rebuild a port just
to set a host. Supply `--plugin-tcp-target` while installing exactly one of
those ports instead. A bare `host:port` means `tcp://host:port`:

```sh
fpasoterm --plugin-install integration/rdp-local-bridge \
  --plugin-tcp-target 192.0.2.25:3389 --enable

fpasoterm --plugin-install integration/novnc-local-bridge \
  --plugin-tcp-target tcp://192.0.2.10:5900 --enable
```

The installer writes the exact target both into the reviewed plugin's
`allowed-tcp-targets` declaration and its bridge call. The native bridge still
requires that same declared destination, so this option does not grant a
plugin arbitrary TCP access. RDP currently accepts only `tcp://`; noVNC also
accepts `tls://` when the VNC service itself uses TLS. To change an existing
installation, repeat the command with `--force`. `--plugin-update-all`
preserves the currently configured RDP/noVNC target rather than reverting it
to a catalog placeholder. The option rejects multiple ports, unrelated ports,
and `--plugin-install-file` to keep the target choice unambiguous.

### Local checkout or file install

To install a port you have cloned, reviewed, or are developing locally, use
the fpasoterm CLI directly. No `npm run ports install` step is needed:

```sh
git clone https://github.com/oyoguhito/fpasoterm-plugins.git
fpasoterm --plugin-install appearance/teal \
  --plugin-ports-dir ./fpasoterm-plugins --enable

# A checkout root or its ports/ directory is accepted; ports may be comma-separated.
fpasoterm --plugin-ports-dir ./fpasoterm-plugins/ports \
  --plugin-install integration/doom-wad-inspector,integration/doom-wasm-local --enable
```

`--plugin-ports-dir` explicitly selects either the checkout containing `ports/`
or that `ports/` directory itself. `--plugin-install` accepts one or more
comma-separated port IDs.
Without it, `--plugin-install` obtains the selected port from the official
GitHub repository. With it, the installer reads `port.toml`, checks metadata
and the minimum fpasoterm version, then copies only that local plugin source.
The local path never contacts the network.

For a standalone trusted plugin outside a ports checkout, explicitly name the
source file:

```sh
fpasoterm --plugin-install-file ~/work/my-plugins/team-banner.ts --enable
```

Both local commands require a regular `.js` or `.ts` file with the fpasoterm
plugin header and renderer API marker. They preserve an existing destination
unless `--force` is supplied.

When testing a locally built, reviewed RDP port, invoke these install commands
with the same native fpasoterm executable that will open the window. For
example, a checkout whose release binary is
`src-tauri/release/target/fpasoterm` should use that binary directly rather
than `bin/fpasoterm --dev`; the latter is a Node.js development launcher and
may build or run a different debug runtime.

When duplicate filenames exist in different subdirectories, use a path
relative to `plugins`, such as `team/status-banner.ts`.

### Windows packaged binary

MSI/EXE supports `fpasoterm.exe --plugin-install <category/name>` with or
without `--plugin-ports-dir`, and `--plugin-install-file` directly; Node.js is
not required. Use `fpasoterm.cmd` only when running from a Windows source checkout.

At startup, plugin scripts are loaded from the trusted `User/plugins` source or
the generated TypeScript cache using Tauri's local asset protocol. The default
`User` directory is supported. After enabling or editing a plugin, close and
restart the affected fpasoterm window. For a load failure, start with
`fpasoterm --foreground --console-diagnostics` and look for `plugin loaded` or
`failed to load plugin`.

Every plugin is evaluated in its own function scope. Plugins can therefore use
their own top-level `const` and `let` declarations without colliding with other
enabled plugins. Use `window.fpasotermPluginApi` for the supported shared API.

## Plugin API

The supported API is declared in
[`docs/fpasoterm-plugin.d.ts`](fpasoterm-plugin.d.ts). Add this line at the top
of a TypeScript plugin when working from this repository:

```ts
/// <reference path="../../docs/fpasoterm-plugin.d.ts" />
```

Installed plugins can instead copy the declaration file locally and update the
reference path. The API is available as `window.fpasotermPluginApi` and
provides:

- `terminal`: write text, focus the terminal, and adjust supported terminal options.
- `fitAddon`: call `fit()` after a plugin changes terminal layout-related options.
- `config`: read the resolved runtime configuration, including `plugins.enabled`.
- `log(message)`: write a plugin-prefixed diagnostic entry.
- `version`: read the running fpasoterm version and build identifier.
- `capabilities.terminalGraphics`: `true` only when a safe terminal graphics
  renderer is active. A plugin preparing an image-terminal application must
  refuse to launch it when this is `false`.
- `readClipboard()` / `writeClipboard(text)`: read or write plain UTF-8 text
  through fpasoterm's native clipboard bridge.
- `insertTerminalText(text)`: insert visible text into the active PTY from a
  user-initiated plugin action without submitting it. Enter, Escape, and other
  control characters are rejected, the limit is 4096 characters, and the user
  must review the prepared shell command and press Enter to run it.
- `sendTerminalShortcut(name)`: send one fpasoterm-reviewed named shortcut
  from a user-initiated action. Plugins cannot provide arbitrary control
  sequences; the current allowlist is limited to terminal-browser zoom.
- `openExternalUrl(url)`: open an explicit HTTP(S) URL in the external browser.
  Call it only from a user-initiated action; fpasoterm validates the scheme and
  plugins must clearly explain when text is sent to an external service.
- `selectLocalAsset({ accept, maxBytes })`: show the native file picker from a
  direct user action and return the selected asset's name, media type, size,
  and in-memory `ArrayBuffer`. It never returns a filesystem path, directory
  handle, or persistent read permission. The maximum request is 64 MiB;
  cancellation returns `null`.
- `openCanvasOverlay({ title, width, height })`: open a keyboard-accessible
  canvas surface. It returns the canvas plus `close()` and `focus()`. It never
  closes from Escape, Tab, arrow keys, or a backdrop click: the visible Close
  button is the sole user close action, so a remote-desktop plugin can own
  those input keys.
- `openWebPanel({ title, url, width, height })`: open an HTTPS iframe panel for
  an origin declared with `allowed-origins` and approved by fpasoterm. The call
  must be a direct user action. It closes only through its visible Close button
  and is not a general-purpose browser.
- `openElementOverlay({ title, width, height })`: open a local DOM host without
  navigation or network access; useful for a reviewed renderer library such as
  noVNC. Escape, Tab, arrow keys, and a backdrop click never close it. Its
  visible **Minimize** control keeps the local DOM and the remote session alive;
  users restore or switch retained panels from the titlebar **Panels** picker.
  The visible **Close** control is the deliberate, final close action. Its
  `captureKeys(handler)` method claims keyboard events while the overlay is
  visible; a minimized overlay releases keyboard capture and restores the same
  handler when shown again. Return `true` from `handler` only when the plugin
  handled the event and must prevent a local fpasoterm shortcut; call the
  returned release function when the claim is no longer needed.
- `openVncBridge({ target })`: after an explicit user action and confirmation,
  open one loopback WebSocket to an exact `allowed-tcp-targets` declaration.
- `openRdpBridge({ target })`: a declared-target, confirmed one-time
  RDCleanPath loopback transport for a reviewed RDP WebAssembly client; it
  currently requires `tcp://host:port`.
- `promptSecret({ title, message, approve })`: request a secret in memory only;
  cancellation returns `null`.
- `promptText({ title, message, approve })`: request non-secret connection text
  in memory only; cancellation returns `null`.
- `promptConfirm({ title, message, approve, cancel })`: show a button-only
  in-memory confirmation dialog; it returns `true` only when the user selects
  the approval button.
- `dismissPrompts()`: close this plugin's outstanding credential prompts, for
  example after a connection has completed.
- `getSyncStatus()` and `cleanSync()`: read the redacted sync-folder health
  snapshot or remove only stale/invalid sync command files. They never expose
  the sync command secret or a filesystem handle.
- `getSshfsStatus()`, `mountSshfs(request)`, `unmountSshfs(name)`,
  `unmountAllSshfs()`, and `forgetSshfs(name)`: manage only the SSHFS mounts
  validated and owned by fpasoterm. The native host retains SSHFS process and
  Windows drive ownership; an optional password is one-time and never saved.
- `getOfficialPluginIndex()`: read metadata from the same fixed official `INDEX`
  used by `fpasoterm --plugin-search`. It does not download, install, enable,
  or execute plugin source.
- `onReady(callback)`: run code once after the terminal backend has started.
- `registerCommand(id, title, handler)`: add an action button under the
  hamburger menu's `Plugins` submenu. The submenu is always available and
  includes a built-in `Plugin Catalog` action. Enabling a plugin alone does not
  add a button because fpasoterm has no action handler to invoke.

The same registered command can be invoked during a new GUI launch from the
local CLI. This dispatches only the command ID after enabled plugins load; it
does not evaluate JavaScript supplied on the command line.

```bash
fpasoterm --plugin-run integration/youtube-web-panel
fpasoterm --plugin-run integration/youtube-web-panel:youtube-web-panel
fpasoterm --plugin-run integration/example:search --plugin-args '{"query":"doom"}'
```

`plugin/path` is the plugin's install path without the leading `plugins/` or
the `.js`/`.ts` suffix. It is a short form when that plugin has exactly one
registered command. If it has multiple commands, fpasoterm reports the
available `plugin/path:command-id` choices. Bare command IDs remain supported
for compatibility but are globally unique and therefore not recommended for
new automation. `--plugin-args` accepts one JSON value up to 16 KiB and is
provided as the handler's first argument. A missing value is `null` for CLI
invocation; menu invocation continues to pass `undefined`. Commands that open
dialogs, pickers, or panels still require and display the normal GUI.

All current in-tree samples register one command, so enabling current copies of
`hello.ts`, `status-banner.ts`, `theme.ts`, and `welcome-banner.ts` shows four
buttons. If an older local sample does not register a command, it remains
enabled and can still run its startup code, but it is intentionally absent from
the menu. `Plugin Catalog` displays official port metadata and install commands
alongside the matching local `User/plugins` version and enabled state. It marks
an available update when both version headers are stable `major.minor.patch`
versions and the catalog version is newer. A missing or non-standard local
version is shown as installed with comparison unavailable, rather than being
misreported as an update. The catalog does not download, install, enable, or
execute plugin source. Use `--plugin-info <file>` to inspect a local plugin's
source/version and restart after replacing a local plugin file.

`Plugin Catalog` fetches the official `INDEX` when opened. Its search field
filters the already fetched entries by port ID, name, author, description, and
the displayed local version/status; it does not make an additional request or
install a plugin. Use the `Updates only` control beside the search field to
list only ports whose installed stable version is older than the catalog.
When one or more updates are available, the Catalog also shows this command:

```sh
fpasoterm --plugin-update-all
```

It updates only regular local files at matching official catalog install paths
whose declared stable version is older. It preserves every plugin's enabled or
disabled state and leaves local-only files, symlinks, and non-standard version
headers untouched. The command validates and downloads all selected public
sources before replacing any local source; restart fpasoterm after it succeeds.

Keep plugins small and defensive. A plugin load error is reported in diagnostics
and does not stop later enabled plugins from loading, but an invalid plugin can
still affect the renderer while it runs.

Do not use these APIs to build a general filesystem browser or downloader.
Ask the user to choose every asset, validate its format and size before use,
and keep it in memory only for the active plugin session.

[`examples/plugins/local-asset-canvas.ts`](../examples/plugins/local-asset-canvas.ts)
is a small image-preview example: it opens the canvas first, then lets the user
click the canvas to select one image. This order preserves the browser's
user-activation requirement for the file chooser.

Registered commands use the existing menu's Tab and arrow-key navigation.
`Ctrl+Shift+p` is reserved for a future command palette, which can reuse the
same command registry in a future release without changing plugin source.

## Samples And Ports

The in-tree `examples/plugins/` files are minimal API references. Installable
samples, appearance themes, metadata, compatibility validation, and updates are
maintained in [fpasoterm-plugins](https://github.com/oyoguhito/fpasoterm-plugins).

See [Configuration](config.en.md) for the full `config.toml` reference.

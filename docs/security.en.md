# Security

fpasoterm starts a user-selected shell and has the same authority as that user account. Treat terminal input, plugins, and synced command delivery as security-sensitive.

## Trust Boundaries

### Local plugins

Files enabled from `~/.config/fpasoterm/User/plugins/` run as JavaScript in the terminal renderer. They can read the exposed plugin API and act as the current user. Enable only reviewed local files. Do not enable a plugin merely because it has a familiar file name or came from an unreviewed repository.

The desktop CSP permits WebAssembly compilation for reviewed local plugins. It
also retains `'unsafe-eval'` as a compatibility fallback for older macOS WebKit
versions that reject the narrower `'wasm-unsafe-eval'` source expression. This
does not make unreviewed plugins safe: trusted plugin source already executes
as JavaScript in the renderer, so review remains the security boundary.

### Sync-folder Broadcast

Remote Broadcast is disabled by default. `fpasoterm --setup-sync` generates a 32-character-or-longer `sync.commandSecret`. Configure the same secret only on devices and user accounts that you trust. fpasoterm signs synced command files with HMAC-SHA-256 and ignores unsigned or invalidly signed files.

The secret is stored in each device's local `config.toml`; it is not placed in the shared folder. Do not commit it, put it in screenshots, paste it into an issue, or share the configuration file publicly. Rotate it by running `--setup-sync` again and updating every trusted device before using synced Broadcast again.

HMAC confirms that a command was created by a device holding the secret. It does not make a shared folder private, encrypt diagnostics or logs, or protect a device already compromised by malware. Keep the sync folder private and limit who can write to it.

### Broadcast confirmation

The Broadcast dialog asks for confirmation for a small set of destructive patterns such as `rm` and `git reset --hard`. This is an accidental-operation guard, not command authorization. CLI Broadcast, plugins, shell aliases, and commands that do not match the heuristic remain capable of executing commands. Review the command and targets before sending it.

### Terminal control sequences

Terminal output is not an authorization channel. OSC 8 URLs require an explicit
confirmation dialog and never open automatically. External opening is off by
default (`security.osc8Open = false`). OSC 9/99 desktop notifications are also
off by default (`security.oscNotifications = false`) and are rate-limited when
enabled. OSC 52 clipboard writes remain configurable through `security.osc52`;
disable them for untrusted terminal output. OSC 7501 Program Status reports are
enabled by default but are treated only as bounded, validated plain-text
metadata for the local activity indicator. They cannot run commands, approve
actions, or reflect terminal-provided data back to the program; the only reply
is fpasoterm's fixed capability-query response. Set `security.osc7501 = false`
to ignore reports and queries.

## Reporting and Maintenance

Do not publish secrets, private log contents, sync paths, or command secrets in public issues. Use GitHub private vulnerability reporting when available, or contact the repository owner privately for a security issue.

CI runs a repository secret scan, `npm audit --omit=dev`, CodeQL for JavaScript and Rust, and `cargo audit` for Rust dependencies. These checks reduce known risk; they do not replace keeping fpasoterm, its plugins, and the operating system updated.

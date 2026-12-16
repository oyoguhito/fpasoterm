# fpasoterm

![fpasoterm logo](extra/logo/fpasoterm.png)

英語版: [README.md](README.md)。インストール手順は[日本語](INSTALL.ja.md)と[English](INSTALL.md)を参照してください。

fpasoterm は Tauri、xterm.js、Rust PTY bridge を使った Terminal アプリです。ChromeOS Linux での日本語入力を重視しつつ、将来的に他 OS へ展開しやすい構成にしています。

screen / tmux / byobu / zellij / herdr などの terminal multiplexer と併用する前提です。fpasoterm 自身では画面分割を行いませんが、titlebar の `Tile` button または `fpasoterm --tile` で複数 window を並べられます。

これは意図した責務境界です。pane / session管理、shell command、job control、multiplexer設定に加え、Vim、Emacs、Fresh、Helix などの TUI editor が提供する編集機能も、原則として再実装しません。これらの workflow は shell、multiplexer、TUI editor へ委ね、fpasoterm は terminal surface、OS integration、local customization hook を担当します。追加すると便利な挙動は、原則として本体を肥大化させず plugin として提供します。一方で、これらの multiplexer と TUI editor を問題なく利用できる互換性の維持・改善は優先します。

fpasoterm は `かな` / `英数` キーを横取りしません。日本語入力の切替と composition は OS webview と xterm.js に任せます。

Kitty Graphics Protocolのdirect PNG/RGB/RGBA streamは、byte数・pixel数・画像数・placement数を制限し、古い未描画frameを破棄するfpasoterm独自rendererで処理します。WindowsではConPTYがKittyのAPC envelopeをterminal hostへ渡す前に破棄するため、current fpasotermはPNGのKitty image/placement frame用の認証済みper-terminal loopback bridgeを使用します。通常はrandom loopback portとcapability tokenをterminal childだけへ継承します。Herdrのように長時間動作するterminal serverが表示中のterminalとは別の環境からpaneを起動する場合は、active terminalがcurrent userのLocalAppDataに短命のrecovery recordを作成して同じbridgeを回復できます。このrecordはterminal sessionの終了時に削除され、WebView、Diagnostics、support reportへは公開されません。これはloopback-only bridgeであり、public listenerやConPTY越しの汎用Kitty対応を主張するものではありません。`FPASOTERM_GRAPHICS_TRANSPORT=ipc-v1`により、古いfpasotermを画像backendとして選ばないようにします。SIXEL DCS graphicsも、保持しているMIT licenseのxterm image addonにより上限付きで既定有効です。file/shared-memory転送、iTerm inline image、Kitty animationは未対応です。

IME、描画、clipboard、window問題を再現して確認する手順は
[デバッグガイド](docs/debugging.ja.md)を参照してください。
ChromeOS Linux で確認済みの clipboard flow、OK/NG の検証表、clipboard code を変更する前の手順は
[Clipboard のフローと検証表](docs/clipboard.ja.md)を参照してください。

window menu の `Font / Glyph Test` では、使用中のterminal font設定とCJK、半角カナ、罫線、記号、Nerd Font glyphを確認できます。詳細は[Font / Glyph Diagnostics](docs/font-diagnostics.ja.md)を参照してください。

window menu の `Diagnostics > Capability Test` では、terminal environmentとtruecolor、OSC 52、OSC 8、OSC 9/99、OSC 7、OSC 133、bracketed paste、bellの対応状況を確認できます。同じpanelで次回のterminal session用にUTF-8、Shift_JIS、EUC-JPのoutput decoderも保存できます。詳細は[Terminal Capability Diagnostics](docs/capability-diagnostics.ja.md)を参照してください。

shellがOSC 7でlocal current directoryを通知している場合、`Ctrl+Shift+o`または**Window > New CWD**で同じdirectoryから別のfpasoterm windowを開けます。

terminal outputのURLとOSC 8 hyperlinkは明示的な確認dialogを表示します。URLは常にcopyでき、外部browserでopenするには`[security] osc8Open = true`も必要です。absolute pathはcopy-only linkです。

## 必要な環境

詳細な導入手順は [INSTALL.ja.md](INSTALL.ja.md) を参照してください。ChromeOS Linux で開発する場合は、Node.js、Rust、および Tauri/WebKitGTK 用の system package が必要です。

## 起動

起動:

```sh
npm install
./scripts/run
```

リリース用 bundle を作らず、まず起動だけ確認する場合:

```sh
./bin/fpasoterm --dev
```

この起動方法は古い `src-tauri/target/release/fpasoterm` が存在していても無視し、localhost の開発serverを使わないdebug binaryで現在のsourceを使います。
現在のコンソールでログを見たい場合だけ `--foreground --console-diagnostics` を追加してください。

linked Git worktreeから`bin/fpasoterm --dev`を起動する場合、同じrepositoryの別worktreeにある依存を利用できます。単独のworktreeでは先にそのdirectoryで`npm ci`を実行してください。信頼できる依存directoryを明示する場合は、`FPASOTERM_NODE_MODULES=/path/to/node_modules`を設定します。

shell で `exit` を実行すると fpasoterm のウィンドウも閉じます。

## コマンドラインオプション

cached runtime を使用する通常起動ではコンソールから切り離して起動し、すぐに shell prompt が戻ります。

```sh
fpasoterm
```

source checkoutまたはnpm packageの初回起動でlocal Cargo buildが必要な場合は、CLIを接続したまま`phase 1/3`の準備、`phase 2/3`のcompiler progress、`phase 3/3`のnative window起動を表示します。Cargo errorもこのterminalへ表示し、window process起動後にpromptが戻ります。runtime解決、Cargo build、desktop spawnの経過時間とcompiler outputはLinux/macOSでは`~/.cache/fpasoterm/launcher.log`、Windowsでは`%LOCALAPPDATA%\\fpasoterm\\launcher.log`にも記録します。desktop processの終了まで待機したい場合だけ、`--foreground --console-diagnostics`を使ってください。

desktop entryから起動してもwindowが表示されないLinux環境では、read-onlyの次の確認を実行してください。

```sh
fpasoterm --doctor
```

Linuxのlauncherはbuilt runtimeを`ldd`で確認します。`libwebkit2gtk-4.1.so.0`が不足している場合は、GUI runtime向けに`sudo apt install libwebkit2gtk-4.1-0`、source build向けに追加で`libwebkit2gtk-4.1-dev`を案内します。desktopのみから起動した場合も、可能ならsystem notificationを表示し、必ず`~/.cache/fpasoterm/launcher.log`へ復旧方法を記録します。

オプション一覧:

```sh
fpasoterm --help
```

Bash、Zsh、Fish、PowerShellではcommand completionを使えます。例えば現在の
Bash shellで有効にするには次を実行します。

```bash
source <(fpasoterm --completion bash)
```

永続的な導入とWindows PowerShellの手順は[コマンド補完](docs/completion.ja.md)を参照してください。アプリ更新後に新しいCLI optionをTab補完へ反映したい場合だけ、使用するshellに対して永続completionを再導入します。

### Codex の独立 workflow window

初めて Codex を使う場合の login、最初の依頼、計画、再開、承認の読み方も、下記の
workflow guide にまとめています。

`fpasoterm workflow` は Codex の開発用と review 用に、別々の OS window と Git worktree を作成します。MSI/EXE に組み込まれており Node.js は不要です（Git と Codex CLI は必要です）。引数なしで起動すると、初学者向けの番号選択メニューを開きます。公開処理はこの workflow に含めず、review 済みの release branch と CI の手順を維持します。従来の `fpasoterm-agent-workflow` Node.js helper は非推奨です。設定、再開、復元、Herdr との併用は[Codex workflow window](docs/codex-workflow.ja.md)を参照してください。

起動せずに version を確認:

```sh
fpasoterm --version
fpasoterm -v
fpasoterm --update-check
fpasoterm --doctor
```

GUIではhamburger menuから**Help**を開き、**Check for Updates**を選択します。同じpanelに現在のbuild、npmの最新版、更新状況が表示されます。Helpを開いただけでは通信しません。

`--update-check` はnpmの`latest` releaseを明示的に問い合わせ、更新の有無を表示します。起動時、`--help`、`--version`では自動実行しません。

`--doctor`はread-onlyの保守reportです。Node launcherでは選択中のconfig、npm latest、`npm audit --omit=dev`を確認し、更新が必要な場合も`--self-update`を案内するだけで自動更新はしません。standalone binaryではconfigと更新情報を確認し、npm package contextが無いためnpm auditは`unavailable`として表示します。

一時的な設定上書き:

```sh
fpasoterm --config ~/.config/fpasoterm/User/work.toml
fpasoterm --size 1200x760
fpasoterm --width 1200 --height 760
fpasoterm --shell /bin/fish
fpasoterm --cwd .
fpasoterm --cwd ~/work/project --title project
fpasoterm --command "tmux attach -t work"
fpasoterm --title work --titlebar-color '#2e7d32'
```

よく使う一時指定には短縮形も使えます。

```sh
fpasoterm -t work -b '#2e7d32' -z 1200x760 -s /bin/fish -o .
fpasoterm -e "tmux attach -t work"
```

起動中の window は、POSIX shell を使っている場合は terminal 内の command からも変更できます。

```sh
printf '\033]0;work\a\r\n'
printf '\033]777;titlebarColor=#2e7d32\a\r\n'
printf '\033]777;opacity=0.65\a\r\n'
printf '\033]777;title=work;titlebarColor=#2e7d32\a\r\n'
```

Windows PowerShell や cmd.exe では、この `printf` 例はそのまま使えません。
PowerShell 形式、または下記 helper script を使ってください。

```powershell
[Console]::Write("$([char]27)]777;title=work;titlebarColor=#2e7d32$([char]7)`r`n")
```

runtime config sample は次で適用できます。

```sh
./examples/apply-runtime-appearance.sh
```

Windows PowerShell または cmd.exe では次を使えます。

```powershell
.\examples\apply-runtime-appearance.ps1
.\examples\apply-runtime-appearance.bat
```

この sample は title を `RUNTIME SAMPLE ACTIVE` にし、titlebar をピンク、
terminal 背景と文字色を分かりやすく変更します。

起動中の window を標準の見た目へ戻す場合:

```sh
./examples/apply-default-appearance.sh
```

Windows PowerShell または cmd.exe では次を使えます。

```powershell
.\examples\apply-default-appearance.ps1
.\examples\apply-default-appearance.bat
```

path を手動指定する場合:

```sh
config_path="$(pwd)/examples/config/runtime-appearance.toml"
printf '\033]777;config=%s\a\r\n' "$config_path"
```

Windows PowerShell で path を手動指定する場合:

```powershell
$configPath = Resolve-Path .\examples\config\runtime-appearance.toml
[Console]::Write("$([char]27)]777;config=$configPath$([char]7)`r`n")
```

runtime config 適用では、現在の shell session は維持されます。
`window.title`、`window.titlebarColor`、`window.width`、`window.height`、
`terminal.fontSize`、`terminal.lineHeight`、`terminal.fontFamily`、`terminal.backgroundOpacity`、`terminal.theme` など、起動中に反映可能な表示設定を適用します。
`terminal.shell` のように新しい PTY が必要な設定は次回起動時に反映されます。

起動せずに解決済み設定と plugin 読み込み状況を確認:

```sh
fpasoterm --show-config
fpasoterm --config ~/.config/fpasoterm/User/work.toml --show-config
```

windowを開かずに設定を検証し、Issue向けMarkdown reportを作成する場合:

```sh
fpasoterm --config-check
fpasoterm --doctor
fpasoterm --diagnostics
fpasoterm --copy-diagnostics
fpasoterm --open-log-dir
```

出力内容、exit status、clipboard要件は[設定と診断](docs/diagnostics.ja.md)を参照してください。

名前付きの表示・shell profileを一回の起動だけ使う場合は
`fpasoterm --profile <name>`を使用します。詳細は[Profile](docs/config.ja.md#profile)を参照してください。

起動中のwindowを新しいwindowを開かずに一覧表示:

```sh
fpasoterm --list
fpasoterm -l
```

各行にprocess/session ID、表示title、起動時刻を表示します。

process ID、表示titleの完全一致、または予約targetの`all`で起動中のwindowを閉じます:

```sh
fpasoterm --close 12345
fpasoterm -q review-shell
fpasoterm --close all
```

Windows の packaged `fpasoterm.exe` を直接起動した場合、`--show-config` は
解決済み runtime config を JSON で出力します。Node launcher を使える場合は
TOML と plugin load detail を表示します。
Windows で古い installer から上書き更新した後は `fpasoterm --version` を確認してください。
古い UI が表示され、かつ `--version` も古い version を返す場合、`Path`、Start menu、pinned shortcut のいずれかが古い executable を起動しています。起動中の fpasoterm を閉じ、新しい installer を再実行してから更新後の shortcut で起動してください。

`config.toml` の plugin を有効化・無効化:

```sh
fpasoterm --enable-plugin hello,theme
fpasoterm --disable-plugin hello,theme
```

plugin enable/disable command は Node launcher が処理します。packaged binary
を直接起動している場合は、`config.toml` を手動編集するか、npm install された
`fpasoterm` command を使ってください。

デバッグ時にコンソールへ接続したまま起動する場合:

```sh
fpasoterm --foreground --console-diagnostics
```

source checkout で動作だけ確認する場合:

```sh
./bin/fpasoterm --dev
```

ChromeOS/Baguette で透過や描画が不安定な場合:

```sh
fpasoterm --disable-dmabuf
```

## 設定とプラグイン

fpasoterm は以下の設定を読み込みます。

```text
~/.config/fpasoterm/User/config.toml
```

初回起動時には以下にサンプルを書き出します。

```text
~/.config/fpasoterm/User/config.toml.example
```

例:

```toml
[terminal]
fontSize = 15
lineHeight = 1
fontFamily = "Noto Sans Mono CJK JP, monospace"

[plugins]
enabled = ["plugins/example.ts"]
```

プラグインは `~/.config/fpasoterm/User/plugins/` 配下に置きます。JavaScript (`.js`) と TypeScript (`.ts`) に対応しています。TypeScript plugin は起動時に `~/.config/fpasoterm/User/cache/plugins/` へ変換されます。plugin は renderer context で動作するため、内容を確認した信頼できるローカル file だけを有効にしてください。pluginとsync folderの信頼境界は[セキュリティ](docs/security.ja.md)を参照してください。

plugin は `version` を参照し、`onReady()` で起動後の処理を登録し、`registerCommand()` で hamburger menu の `Plugins` submenu に action を追加できます。`fpasoterm --plugin-list`（`--plugins-list`もalias）でlocalの `User/plugins` にある検出済み・有効な pluginと、宣言済みTCP bridge targetを確認し、`--plugin-enable` / `--plugin-disable` で有効 list を更新できます。`--plugin-info welcome-banner`ではsource、有効状態、description、TCP target、load statusを確認できます。`--plugin-ports-dir`を伴う`--plugin-info`では、review済みportのinstall command、`--enable`/`--force`の使い分け、RDP/noVNCの場合は接続先を設定する正確な形式も表示します。有効化またはsource変更後は対象windowを再起動してください。全CLI optionは`fpasoterm --help`で確認できます。不足しているbridge install parameterはcopy可能なusage例と共に表示されます。

新しいGUI windowを開く際に有効pluginの登録済みcommandを実行するには、`fpasoterm --plugin-run <plugin/path[:command-id]>`を使用します。`--plugin-args <json>`でhandlerへJSON値を一つ渡せます。例えば`fpasoterm --plugin-run integration/youtube-web-panel`です。複数commandを持つpluginは`integration/youtube-web-panel:youtube-web-panel`のように一意な指定を使用します。従来のbare command IDも互換のため使用できます。CLIから渡されたJavaScriptを実行せず、登録済みcommandだけをdispatchします。

review済みのlocal pluginとそのenabled entryを削除する場合は`fpasoterm --plugin-uninstall <file>`を使用します。これはlocal-onlyの操作であり、公開port catalogへは接続しません。

ports repository全体をcloneせず、Node.jsも使わずにreview済み公開pluginを取得する場合は、`fpasoterm --plugin-install appearance/teal`を実行します。内容確認後に有効化する場合だけ`--enable`を追加します。固定repository、検証、上書き条件は[プラグイン](docs/plugins.ja.md)を参照してください。

review済みのlocal `fpasoterm-plugins` checkoutからは、`fpasoterm --plugin-install appearance/teal --plugin-ports-dir ./fpasoterm-plugins --enable`を使用します。単独の信頼済みsource fileは`fpasoterm --plugin-install-file ./my-plugin.ts --enable`でcopyできます。ports projectはcatalog / INDEX検索とplugin開発・検証用で、利用者向けのinstallはfpasoterm本体が行います。

checkoutからinstallする前に、plugin codeをcopy・実行せずmanifestとsource headerを確認できます。`--plugin-ports-dir`を付けない`--plugin-list`は、従来どおり導入済み`User/plugins`だけを表示します。

```sh
fpasoterm --plugin-list --plugin-ports-dir ./fpasoterm-plugins
fpasoterm --plugin-info integration/rdp-local-bridge \
  --plugin-ports-dir ./fpasoterm-plugins/ports
```

RDP/noVNC local bridge portはinstall時に一つの明示的なendpointを指定できます。RDPは`tcp://`だけ、noVNCは`tcp://`または`tls://`を受け付けます。`host:port`だけを渡した場合は`tcp://host:port`へ正規化されます。

```sh
fpasoterm --plugin-install integration/rdp-local-bridge \
  --plugin-ports-dir ./fpasoterm-plugins/ports \
  --plugin-tcp-target 192.0.2.25:3389 --enable

fpasoterm --plugin-install integration/novnc-local-bridge \
  --plugin-ports-dir ./fpasoterm-plugins/ports \
  --plugin-tcp-target tcp://192.0.2.10:5900 --enable
```

既存install先を置き換えるときだけ`--force`を追加します。targetはpluginのbridge callとnative capability headerの両方へ書き込まれ、`--plugin-update-all`でも維持されます。install後はfpasotermを再起動してください。

公式catalogより古いstable versionの導入済み公開pluginを、有効・無効状態を維持したまま一括更新するには、`fpasoterm --plugin-update-all`を実行してからfpasotermを再起動します。

`fpasoterm --plugin-search [query]`はpluginを導入せず、公開port metadataだけを検索します。各結果にはcopyして使える`--plugin-install` commandとremote公式`INDEX`であるsourceを表示します。`--plugin-list`はlocal-onlyであり、networkには接続しません。

最小の TypeScript plugin:

```ts
/// <reference path="/path/to/fpasoterm/docs/fpasoterm-plugin.d.ts" />

const api = window.fpasotermPluginApi;
api.log('example plugin loaded');
api.terminal.options.cursorBlink = true;
```

IME composition は WebView 上で表示します。Linux/ChromeOS では候補・仮入力 event を xterm へ渡さず、最終 `compositionend` の文字列だけを一度 PTY へ送ります。WebKitGTK が空の予備endを送る場合は、対応する `insertFromComposition` の値だけを送ります。後続inputや重複composition cycleは無視します。Windows WebView2/macOSはnative xterm配送を維持します。特殊なLinux IMEを切り分ける場合だけ、`[ime] delivery = "native"` を設定してください。

全デフォルト設定は [設定](docs/config.ja.md) にまとめています。plugin runtime/API contractは [プラグイン](docs/plugins.ja.md)、対応 API declarationは [`docs/fpasoterm-plugin.d.ts`](docs/fpasoterm-plugin.d.ts) を参照してください。設定 sample は [examples/config](examples/config)、最小のlocal plugin sampleは [examples/plugins](examples/plugins) にあります。review済みの公開pluginは、ports catalog、compatibility check、update、contribution workflowを管理する [fpasoterm-plugins](https://github.com/oyoguhito/fpasoterm-plugins) を使用してください。

複数端末間のメンテナンス用途では、Google Drive for desktop などのローカル同期フォルダを使って、diagnostics と terminal output log を共有できます。Google Drive API や OAuth は使いません。詳細は [Sync Folder](docs/sync.ja.md) を参照してください。
Kitty Graphicsのdirect PNG/RGB/RGBAはbounded rendererで対応します。SIXEL DCS graphicsも上限付きで既定有効です。iTerm inline image、Kitty animationは未対応です。`Ctrl+Shift+b` の Broadcast Input は対象の local fpasoterm window を選択して同じ command を送信できます。詳細は [設定](docs/config.ja.md) と [Sync Folder](docs/sync.ja.md) を参照してください。
初回設定は `fpasoterm --setup-sync` で質問に答えるだけで作成できます。
Windows の source checkout では `node .\bin\fpasoterm --setup-sync` を使います。
`fpasoterm --sync-status` で folder health と channel を確認でき、`fpasoterm --sync-clean` は期限切れの sync command file だけを削除します。
terminal output log は hamburger menu の `Log Start` / `Log Stop` で取得し、`Log Show` で active log または `Log Stop` で閉じた最後の log を表示できます。これらの操作には application-wide shortcut を設けないため、`Ctrl+Shift+s` と `Ctrl+Shift+l` は terminal application で利用できます。共有したい場合は `logging.directory` を同期フォルダに向けます。
`Log → Screenshot` は、表示中のterminal surface、または前面のRDP/noVNC plugin canvasをPNGとして保存します。OSのscreen captureは要求しません。`Log → Screenshot Show` は保存済みimageを一覧し、選択したPNGをfpasoterm内でpreviewできます。確認後に選択imageまたはすべてのscreenshotを削除できます。`screenshot-*.png`はlogと同じdirectoryへ保存され、terminal logとvideo recordingには影響しません。privacy境界と1枚64 MiBの上限は[スクリーンショット](docs/screenshot.ja.md)を参照してください。
`Log → Video Start` / `Video Stop`は別の本体video recording機能です。OS pickerが使えるplatformでは選択したscreenまたはwindowを録画し、macOSではfpasoterm windowを選ぶことで途中のterminalからpluginへの切替、controls、popupも含めます。macOSのpicker APIがない場合も、fpasoterm自身のnative windowを記録してからrender済みpluginまたはterminal surfaceへfallbackします。WebViewの`MediaRecorder`が利用可能なら音声なしWebMまたはMP4を使います。Linux/ChromeOSのterminal fallbackでは、WebKitGTKのGStreamer runtimeをアプリ内で利用し、信頼できるPNG snapshotからWebMを生成します。GStreamer経路が利用できない場合だけanimated GIFとしてlogと同じdirectoryへ保存します。`Log → Video Show`は完了済みfileの一覧を表示し、選択したfileをfpasoterm内でpreviewできます。確認後に選択fileまたは全video fileを削除できます。text logは削除しません。keyboard shortcutやautomatic recordingはありません。permission、`videoMaxBytes`上限、現在のplatform制限は[画面動画録画](docs/video-recording.ja.md)を参照してください。
log panel には検索欄と `Search` ボタンがあり、表示中の log から次の一致文字列を選択してその位置へ scroll できます。`N` は次、`P` は前の一致箇所へ移動します。log text area に focus がある場合は `j` / `k` でも同じ移動ができ、矢印キーは通常の log scroll に使えます。

npm registry から global install する場合:

```sh
npm install -g fpasoterm
fpasoterm
```

開発中に link する場合:

```sh
npm link
fpasoterm
```

または:

```sh
npm install -g .
fpasoterm
```

診断:

```sh
FPASOTERM_DEBUG_KEYS=1 ./scripts/run
cat ~/.config/fpasoterm/User/logs/fpasoterm-debug.log
```

アイコンを変更する場合は `extra/logo/fpasoterm.png` を差し替え、以下を実行します。

```sh
npm run generate:icons
npm run install:desktop
```

ChromeOS Linux launcher は `extra/linux/icons/hicolor/` に生成されるサイズ別 PNG を使います。Android native package を作る場合は、この PNG を adaptive icon の元画像として使います。

## アイコン

project icon は `extra/logo/fpasoterm.png` です。Linux/ChromeOS launcher は `extra/linux/icons/hicolor/` の icon theme file を使います。macOS bundle は `extra/macos/fpasoterm.icns`、Windows bundle は `extra/windows/fpasoterm.ico` を使います。

## ライセンス

MIT。詳細は [LICENSE](LICENSE) を参照してください。

## コントリビュート

[CONTRIBUTING.ja.md](CONTRIBUTING.ja.md) を参照してください。英語版は
[CONTRIBUTING.md](CONTRIBUTING.md)です。release 履歴は [CHANGELOG.md](CHANGELOG.md) に記録します。

## jj repository 初期化

`main` bookmark は空の initial commit を指します。初期化は次を実行します。

```sh
cd fpasoterm
./scripts/init-jj-empty-main
```

## チェック

```sh
npm run check
npm run scan:secrets
desktop-file-validate extra/linux/io.github.oyoguhito.fpasoterm.desktop
npm run audit:prod
```

GitHub Actions は push と pull request で同じ check と Linux artifact build を実行します。正式な cross-platform artifact は tag-based Release workflow で生成します。

## ドキュメント

- [仕様](docs/spec.ja.md)
- [設定](docs/config.ja.md)
- [Sync Folder](docs/sync.ja.md)
- [Pull request review](docs/pr-review.ja.md)
- [デバッグガイド](docs/debugging.ja.md)
- [リリースチェックリスト](docs/release-checklist.ja.md)
- [既知課題](docs/known-issues.ja.md)
### SSHFS mount

公式`integration/sync-tools` pluginをinstallし、`Plugins > Open Sync Tools`からremote directoryを`User/mounts/<name>`へmountできます。既定では通常のSSH key、config、agentを使い、任意のpasswordはそのmount時だけ使用して保存しません。詳細は[SSHFS mount](docs/sshfs.ja.md)を参照してください。

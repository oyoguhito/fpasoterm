# プラグイン

fpasoterm のプラグインは、terminal の準備後に renderer で動作するローカルの JavaScript または TypeScript file です。起動時メッセージ、terminal option の調整、diagnostics 連携など、個人用の小さな挙動変更に使えます。追加すると便利な workflow は、原則として本体ではなく plugin として実装します。本体の変更は terminal の正確性、platform integration、security、shell / multiplexer / TUI editorとの互換性に必要なものへ限定します。

plugin は高度なローカルカスタマイズ機能で、sandbox 化された extension 形式ではありません。fpasoterm は利用者が `--plugin-install` を明示した場合に限り公開portを取得できます。起動時やrenderer pluginから自動取得することはありません。

review済みの公開pluginは [fpasoterm-plugins ports repository](https://github.com/oyoguhito/fpasoterm-plugins) を使用してください。このrepositoryは公開catalog、`INDEX`、開発時のcheck、contribution processを管理します。利用者向けのlocal checkoutまたは指定fileからのinstallはfpasoterm本体CLIで行います。本書はfpasoterm本体のruntime contractと手動local plugin配置を説明します。

## セキュリティ

plugin は terminal UI と同じ renderer context で実行されます。内容を確認して信頼できるローカル file だけを有効にしてください。出所不明の plugin は有効にせず、password、access token、private path、その他の秘密情報を plugin file に書かないでください。

## plugin directory

active な `config.toml` と同じ場所にある `plugins` directory 配下へ、`.js` または `.ts` file を配置します。

```text
~/.config/fpasoterm/User/
├── config.toml
└── plugins/
    ├── welcome-banner.ts
    └── status-banner.ts
```

subdirectory も使えます。設定に書く plugin path は常に `User` directory からの相対 path です。たとえば `plugins/team/banner.ts` のように指定します。

TypeScript plugin は起動時に変換され、次の directory に cache されます。

```text
~/.config/fpasoterm/User/cache/plugins/
```

この cache の生成 file は編集せず、`User/plugins` 配下にある元の `.ts` file を編集してください。

## plugin version metadata

plugin source の comment に version と description を宣言できます。manifestや追加 directory は不要です。

```ts
// @fpasoterm-plugin version: 1.0.0
// @fpasoterm-plugin description: 簡潔な起動 message を表示する。
```

`version` は plugin 固有のローカル release 識別子です。一貫性のため `1.0.0` のような semantic version を推奨します。実行中 fpasoterm 本体の version を返す `api.version` とは別です。headerの無い既存 plugin は従来どおり動作し、CLIでは `(not declared)` と表示します。

`openWebPanel`を使うpluginは、許可を要求するHTTPS originもheaderへ宣言します。

```ts
// @fpasoterm-plugin allowed-origins: https://www.youtube-nocookie.com
```

local VNC/RDP bridgeを使うpluginは、接続先をsource headerへ完全一致で宣言します。
wildcard、path、credential、port rangeは許可されません。

```ts
// @fpasoterm-plugin allowed-tcp-targets: tcp://127.0.0.1:5900, tls://vnc.example.test:5901
```

`openVncBridge({ target })` と `openRdpBridge({ target })` は接続のたび確認を表示し、
一度だけ使える `ws://127.0.0.1/...` を返します。各URLは一度だけ受け付けられ、
宣言済みの接続先へ完全一致で束縛されます。どちらも汎用TCP proxyではありません。
URL pathは別のため、RDP WebAssembly clientがVNC用URLを使うこと（またはその逆）は
できません。

`openVncBridge()` は宣言済み接続先へbinary WebSocketをrelayします。`tls://` はOS
trust storeで証明書と接続先名を検証し、無効化するoptionはありません。`tcp://` は
通常のlocal VNC/RFB用に対応しますが暗号化されないため、localhostまたは信頼できる
networkに限ります。

`openRdpBridge()` は現在 `tcp://host:port` を受け付け、IronRDPに必要な
RDCleanPath exchangeを実装します。DER destinationを検証し、X.224 negotiationを転送し、
RDP TLS hopを実行してから、TLS plaintext streamをrelayする前にserver certificate chainを
IronRDPへ返します。system trust storeへの証明書追加・保存は行いません。identityとnetworkを
信頼できるhostだけへ接続してください。certificate pinningとinteractive certificate approval
は今後の課題です。credentialは`promptSecret()`でmemory上だけに保持し、設定・Diagnosticsへ
保存しません。

これは無制限の許可ではありません。fpasotermがreview済みのapplication allowlistとCSPに含むoriginだけを許可し、不正なoriginの宣言には権限を与えません。

## plugin の有効化

fpasoterm は最初の通常起動時に `User/plugins` を作成します。手動管理するlocal pluginの場合は、そこへ信頼できるsourceを配置して設定で有効化します。

`~/.config/fpasoterm/User/config.toml` で有効にします。

```toml
[plugins]
enabled = [
  "plugins/welcome-banner.ts",
  "plugins/status-banner.ts",
]
```

plugin list または plugin source を変更した後は fpasoterm を再起動してください。`enabled` に書かれた順番で読み込まれます。

CLIでは、packaged Windows/macOS/Linux binaryを含めて、file nameを指定してlistを更新できます。

```sh
fpasoterm --enable-plugin welcome-banner,status-banner
fpasoterm --disable-plugin status-banner
fpasoterm --show-config
```

すべてのCLIでplugin管理用の明示的な表記も使えます。

```sh
fpasoterm --plugin-path
fpasoterm --plugin-list
fpasoterm --plugins-list # --plugin-list のalias
fpasoterm --plugin-info welcome-banner
fpasoterm --plugin-uninstall welcome-banner
fpasoterm --plugin-enable welcome-banner
fpasoterm --plugin-disable welcome-banner
fpasoterm --plugin-enable-all
fpasoterm --plugin-disable-all
```

`--plugin-list`（`--plugins-list`もalias）はactiveな `User/plugins` directoryだけを対象にする **local list** です。GitHubや公開port catalogへの問い合わせは行いません。remote catalogは `--plugin-search [query]` を使用してください。検出した fileと宣言されたversion、宣言済みTCP bridge target（あれば）、および `enabled` を表示します。`--plugin-enable` と `--plugin-disable` は、既存の `--enable-plugin` と `--disable-plugin` の alias です。
`--plugin-info <file>` は window を起動せずに、source path、有効状態、宣言version、description、宣言済みTCP bridge target（あれば）、load status、renderer URL を表示します。localの`--plugin-*` selectorでは、`plugins/` prefixと`.js`/`.ts` suffixを省略できます。たとえば`welcome-banner`や`appearance/teal`を指定できます。`.js`と`.ts`の両方が一致する場合はextensionまたはより具体的なpathを指定してください。導入済みのRDP/noVNC bridgeでは、`--plugin-tcp-target tcp://<host>:port`（noVNCは`tls://`も可）を含む、そのままcopyできる公式catalogからの再導入commandも表示します。既存fileを置き換える場合は`--enable --force`を使用します。
`--plugin-uninstall <file>` は `User/plugins` のlocal plugin sourceを1件またはcomma区切りで削除し、生成済みcacheと同じ`plugins.enabled` entryも削除します。公開catalogには接続せず、曖昧なname、traversal、symlink化されたplugin fileはerrorにします。削除後は開いているfpasoterm windowを再起動してください。他のplugin変更optionとの同時指定はできません。
`--plugin-enable-all` は検出済みの全 `.js` / `.ts` fileを有効化します。`User/plugins`にplugin sourceが無い場合は、空のlistを成功扱いにせずerrorを表示します。`--plugin-disable-all` は `plugins.enabled` だけを空にし、plugin sourceやcache fileは削除しません。

## 公開portの直接install

portを選ぶ前に公開metadata indexを検索できます。これは公式`INDEX`だけを取得し、plugin sourceのdownloadや実行は行いません。

```sh
fpasoterm --plugin-search
fpasoterm --plugin-search teal
```

`--plugin-search` は公式GitHub `INDEX`を表示する **remote search** で、出力にもsourceを表示します。`fpasoterm-plugins` 内の `ports` command はlocal `INDEX`検索、port開発、検証に使えますが、利用者がpluginをinstallするためには不要です。

公式の [oyoguhito/fpasoterm-plugins](https://github.com/oyoguhito/fpasoterm-plugins)
repositoryから、必要なportだけを本体CLIで直接取得できます。ports checkout全体やNode.jsは不要です。

```sh
fpasoterm --plugin-install appearance/teal
fpasoterm --plugin-install appearance/teal --enable
fpasoterm --plugin-uninstall appearance/teal
```

最初のcommandは指定portのsourceだけを`User/plugins`へcopyし、reviewできるよう無効のままにします。`--enable`を明示した場合だけ`plugins.enabled`へ追加します。既存fileは`--force`を指定しない限り置き換えません。installerは固定の公式repositoryにHTTPSで接続し、port/source path、manifest metadata、source size、期待するfpasoterm plugin headerを検証します。download後もpluginはrendererで動作するため、有効化前に内容を確認して信頼できるものだけを使用してください。

### RDP / noVNC の接続先をinstall時に指定

RDP local bridge と noVNC local bridge は、それぞれ一つの明示的なTCP接続先を必要とします。公開portに埋め込まれたplaceholderをinstallした後でportを再buildする必要はありません。どちらか一つのportをinstallするcommandへ`--plugin-tcp-target`を指定してください。`host:port`だけを指定した場合は`tcp://host:port`として扱います。

```sh
fpasoterm --plugin-install integration/rdp-local-bridge \
  --plugin-tcp-target 192.0.2.25:3389 --enable

fpasoterm --plugin-install integration/novnc-local-bridge \
  --plugin-tcp-target tcp://192.0.2.10:5900 --enable
```

installerはreview済みplugin sourceの`allowed-tcp-targets`宣言とbridge callの両方へ同じ接続先を書き込みます。native bridgeはこの宣言と一致する接続先だけを受け付けるため、このoptionでpluginに任意のTCP接続権限を与えることはありません。RDPは現在`tcp://`だけを受け付けます。noVNCはVNC service自身がTLSを使う場合に`tls://`も指定できます。既存のinstall先を変更する場合は同じcommandに`--force`を加えます。`--plugin-update-all`は設定済みRDP/noVNC targetを保持し、catalogのplaceholderへ戻しません。複数port、無関係なport、`--plugin-install-file`との併用は接続先を曖昧にするためerrorになります。

### local checkout / fileからのinstall

clone、review、開発中のlocal portは、`npm run ports install` を使わずfpasoterm本体CLIからinstallできます。

```sh
git clone https://github.com/oyoguhito/fpasoterm-plugins.git
fpasoterm --plugin-install appearance/teal \
  --plugin-ports-dir ./fpasoterm-plugins --enable

# checkout rootでもそのports/ directoryでも指定でき、portはcomma-separatedで複数指定できます。
fpasoterm --plugin-ports-dir ./fpasoterm-plugins/ports \
  --plugin-install integration/doom-wad-inspector,integration/doom-wasm-local --enable
```

`--plugin-ports-dir`には`ports/`を含むcheckoutまたはその`ports/` directory自体を明示します。`--plugin-install`はcomma-separatedの一つ以上のport IDを受け付けます。指定しない`--plugin-install`は公式GitHub repositoryから対象portを取得します。指定した場合はlocal installerとして`port.toml`、metadata、必要なfpasoterm versionを検証し、該当plugin sourceだけをcopyします。local経路はnetworkへ接続しません。

ports checkout外にある信頼済みの単独pluginをcopyする場合は、source fileを明示します。

```sh
fpasoterm --plugin-install-file ~/work/my-plugins/team-banner.ts --enable
```

どちらのlocal commandもfpasoterm plugin headerとrenderer API markerを持つ通常の`.js`または`.ts` fileだけを受け付けます。既存fileは`--force`を指定しない限り置き換えません。

localでbuildしたreview済みRDP portを検証する場合は、windowを起動するものと同じnative fpasoterm executableでinstall commandを実行します。たとえばrelease binaryが`src-tauri/release/target/fpasoterm`のcheckoutでは、このbinaryを直接使います。`bin/fpasoterm --dev`はNode.jsのdevelopment launcherであり、異なるdebug runtimeをbuild・起動する可能性があるため、このinstall用途には使いません。

subdirectory に同名 file がある場合は、`team/status-banner.ts` のように `plugins` からの相対 path を指定してください。

### Windows packaged binary

MSI/EXEでは`fpasoterm.exe --plugin-install <category/name>`を`--plugin-ports-dir`の有無にかかわらず使用でき、`--plugin-install-file`も直接使用できます。Node.jsは不要です。Windows source checkoutで実行する場合だけ`fpasoterm.cmd`を使用します。

起動時は、trusted な `User/plugins` source または生成されたTypeScript cacheをTauriのlocal asset protocol経由で読み込みます。標準の`User` directoryが対象です。pluginを有効化または編集した後は、対象のfpasoterm windowを閉じて再起動してください。読み込みerrorを調べる場合は、`fpasoterm --foreground --console-diagnostics`で起動し、`plugin loaded` または `failed to load plugin` を確認します。

各pluginは個別のfunction scopeで評価します。そのため、複数のpluginがそれぞれtop-levelで`const`や`let`を使用しても衝突しません。共有APIには`window.fpasotermPluginApi`を使用してください。

## plugin API

対応 API は [`docs/fpasoterm-plugin.d.ts`](fpasoterm-plugin.d.ts) に定義されています。この repository 内で TypeScript plugin を作成する場合は、先頭に次を追加します。

```ts
/// <reference path="../../docs/fpasoterm-plugin.d.ts" />
```

install 後の plugin では declaration file をローカルへコピーし、reference path を調整できます。API は `window.fpasotermPluginApi` として利用でき、次を提供します。

- `terminal`: text の出力、terminal の focus、対応する terminal option の変更。
- `fitAddon`: layout 関連 option を変更した後の `fit()` 実行。
- `config`: `plugins.enabled` を含む解決済み runtime config の参照。
- `log(message)`: plugin prefix 付き diagnostics の出力。
- `version`: 実行中の fpasoterm version と build identifier の参照。
- `capabilities.terminalGraphics`: 安全なterminal graphics rendererが有効な場合だけ
  `true`。画像terminal applicationを準備するpluginは、`false`の場合に起動を拒否する。
- `readClipboard()` / `writeClipboard(text)`: fpasoterm のnative clipboard bridgeを
  経由したplain UTF-8 textの読み書き。
- `insertTerminalText(text)`: userが開始したplugin actionから、現在のPTYへ表示可能なtextを
  入力する。実行はせず、Enter、Escape等のcontrol characterを拒否し、4096文字を上限とする。
  shell commandを準備するpluginでは、userが内容を確認してEnterを押すまで実行されない。
- `sendTerminalShortcut(name)`: userが開始した操作から、fpasotermが審査した名前付きshortcut
  だけを送信する。pluginは任意のcontrol sequenceを指定できず、現時点のallowlistは
  terminal-browserのzoom操作だけに限定される。
- `openExternalUrl(url)`: 明示した HTTP(S) URL を外部 browser で開く。user が操作した
  場合だけ呼び出し、外部 service へ text を送る場合は plugin 側で明示すること。
- `selectLocalAsset({ accept, maxBytes })`: userの直接操作からnative file pickerを
  開き、選択したassetの名前、media type、size、memory上の`ArrayBuffer`だけを返す。
  filesystem path、directory handle、永続read権限は返さない。上限は64 MiBで、cancelは
  `null`を返す。
- `openCanvasOverlay({ title, width, height })`: keyboard操作可能なcanvas surfaceを開く。
  canvasと`close()`、`focus()`を返す。Escape、Tab、矢印キー、backdrop clickでは閉じず、
  visibleなClose buttonだけがuserによる終了操作となる。remote desktop pluginがこれらの
  input keyを確実に受け取るためである。
- `openWebPanel({ title, url, width, height })`: `allowed-origins`で宣言し、fpasotermが
  承認したoriginだけをiframeで表示するHTTPS panelを開く。userの直接操作から呼び出し、
  visibleなClose buttonだけで閉じる。汎用browser APIではない。
- `openElementOverlay({ title, width, height })`: navigation/network権限を持たない
  local DOM hostを開く。review済みのnoVNCのようなrenderer library向け。canvas surfaceと同様に
  Escape、Tab、矢印キー、backdrop clickでは閉じない。visibleな**Minimize** buttonはlocal DOMと
  remote sessionを維持したまま隠し、titlebarの**Panels** pickerから再表示・切替できる。
  visibleな**Close** buttonだけが明示的な最終終了操作となる。返された`captureKeys(handler)`は
  overlay表示中のkeyboard eventを取得する。最小化中はkeyboard captureを解放し、再表示時に
  同じhandlerを戻す。plugin側で処理し、local fpasoterm shortcutへ渡してはいけないeventだけ
  `true`を返す。不要になった時は戻り値のrelease functionを呼ぶ。
- `openVncBridge({ target })`: 直接のuser操作と確認後、完全一致の
  `allowed-tcp-targets`へ一度だけloopback WebSocketを開く。
- `openRdpBridge({ target })`: review済みRDP WebAssembly client用に、宣言済み接続先へ
  確認付きで一度だけRDCleanPath loopback WebSocketを開く。現在は`tcp://host:port`が必要。
- `promptSecret({ title, message, approve })`: secretをmemory上だけで入力する。
  cancel時は`null`を返す。
- `promptText({ title, message, approve })`: secretではない接続用textをmemory上だけで
  入力する。cancel時は`null`を返す。
- `promptConfirm({ title, message, approve, cancel })`: 入力欄なしの確認dialogを表示する。
  承認buttonを選んだ時だけ`true`を返す。
- `dismissPrompts()`: このpluginが表示中のcredential promptを閉じる。接続完了後などに使う。
- `getSyncStatus()` と `cleanSync()`: secretを除いたsync folder healthを読み取るか、
  stale/invalidなsync command fileだけを削除する。sync command secretやfilesystem handleは
  pluginへ公開しない。
- `getSshfsStatus()`、`mountSshfs(request)`、`unmountSshfs(name)`、
  `unmountAllSshfs()`、`forgetSshfs(name)`: fpasotermがvalidationし所有するSSHFS mount
  だけを管理する。SSHFS processとWindows driveの所有はnative hostに残り、任意のpasswordは
  一度だけ使われ保存しない。
- `getOfficialPluginIndex()`: `fpasoterm --plugin-search` と同じ固定公式
  `INDEX`からmetadataを取得します。plugin sourceのdownload、install、enable、実行は
  行いません。
- `onReady(callback)`: terminal backend の起動成功後に一度だけ code を実行。
- `registerCommand(id, title, handler)`: 既存 hamburger menu の `Plugins` submenu配下へ
  action buttonを追加する。submenuはplugin未導入でも常時表示され、組み込みの`Plugin Catalog`を
  使用できる。pluginを有効化しただけでは実行するhandlerがないため、plugin固有のbuttonは追加しない。

登録済みcommandは、新しいGUI windowを起動するlocal CLIからも実行できます。enabled pluginのload後に
command IDだけをdispatchするため、CLIから渡されたJavaScriptを評価することはありません。

```bash
fpasoterm --plugin-run integration/youtube-web-panel
fpasoterm --plugin-run integration/youtube-web-panel:youtube-web-panel
fpasoterm --plugin-run integration/example:search --plugin-args '{"query":"doom"}'
```

`plugin/path`は先頭の`plugins/`と`.js`/`.ts` suffixを除いたpluginのinstall pathです。登録commandが
一つだけのpluginでは短縮指定として使えます。複数commandがある場合は、fpasotermが利用可能な
`plugin/path:command-id`候補を表示します。bare command IDは互換のため使えますがglobalに一意で
ある必要があるため、新規automationには推奨しません。`--plugin-args`は最大16 KiBのJSON値を一つ受け付け、
handlerの第1引数へ渡します。CLI呼出しで省略した場合は`null`、menuからの従来呼出しでは`undefined`です。
dialog、picker、panelを開くcommandは通常どおりGUIを表示します。

現在のrepository内sampleはすべて一つのcommandを登録します。最新版の`hello.ts`、`status-banner.ts`、
`theme.ts`、`welcome-banner.ts`を有効化すると、4つのbuttonが表示されるのが正しい動作です。古いlocal sampleが
commandを登録しない場合もplugin自体は有効で起動時処理を実行できますが、plugin固有のbuttonは意図してmenuには表示しません。`Plugin Catalog`は公式portのmetadataとinstall commandに加えて、対応するlocal `User/plugins`のversionと有効・無効状態を表示します。localとcatalogの双方がstableな`major.minor.patch` versionでcatalog側が新しい場合は更新ありと表示します。local versionが未宣言または非標準の場合は、更新ありと誤表示せず、導入済み・比較不可と表示します。catalog自体はplugin sourceのdownload、install、enable、実行は行いません。sourceとversionは`--plugin-info <file>`で確認し、local plugin fileを差し替えた後はwindowを再起動してください。

`Plugin Catalog`を開いた時点で公式`INDEX`を取得します。検索欄は取得済みentryをport ID、name、author、descriptionと表示中のlocal version／状態で絞り込み、追加のnetwork requestやplugin installは行いません。検索欄の横の`Updates only`を押すと、導入済みのstable versionがcatalogより古いportだけを一覧表示します。

更新可能なportが一つ以上ある場合、Catalogには次の一括更新commandも表示されます。

```sh
fpasoterm --plugin-update-all
```

このcommandは、公式catalogのinstall pathと一致し、宣言されたstable versionがcatalogより古い通常fileだけを更新します。pluginの有効・無効状態は維持し、local専用file、symlink、非標準version headerは変更しません。対象となった公開sourceはすべて検証・downloadしてからlocal sourceを置き換えます。成功後はfpasotermを再起動してください。

plugin は小さく防御的に実装してください。読み込み error は diagnostics に記録され、後続の有効 plugin の読み込みは継続します。ただし、実行中の不正な plugin は renderer に影響する可能性があります。

これらのAPIをgeneral filesystem browserやdownloaderに使ってはいけません。assetは毎回
userに選択させ、利用前にformatとsizeを検証し、active plugin session中だけmemoryに保持します。

[`examples/plugins/local-asset-canvas.ts`](../examples/plugins/local-asset-canvas.ts)は
小さなimage preview例です。先にcanvasを開き、そのcanvas clickから一つのimageを選択します。
この順序によりfile chooserに必要なbrowserのuser activationを維持できます。

登録した command は既存 menu の Tab / 矢印キー操作で選択できます。`Ctrl+Shift+p` は将来のcommand palette用に予約します。command paletteを追加する場合も、同じ command registry を plugin source の変更なしに利用できます。

## Sample と Ports

repository内の`examples/plugins/`は最小のAPI参照用です。install可能なsample、appearance theme、metadata、compatibility validation、updateは [fpasoterm-plugins](https://github.com/oyoguhito/fpasoterm-plugins) で管理します。

`config.toml` の全設定は [設定](config.ja.md) を参照してください。

# Codex workflow window

`fpasoterm workflow` は Codex の開発 workflow を、独立した
fpasoterm の application window で実行します。fpasoterm の tab/pane 分割は
使用せず、既存 Herdr session の操作もしません。

> **Windows 配布版:** MSI/EXE では Node.js を必要としない
> `fpasoterm workflow` を使用します。従来の Node.js helper
> `fpasoterm-agent-workflow` は source checkout 互換用として残しますが非推奨です。
> 既存の command 名は `fpasoterm workflow` に置き換えてください。

workflow は次の二つの Git worktree を使用します。

- **Develop** は feature branch を checkout する通常の worktree です。Codex が
  編集する範囲はここだけです。
- **Review** は別の detached worktree です。`codex exec review --base <base>` の直前に、
  Develop の clean かつ commit 済み revision へ移動します。

これにより reviewer は開発中の working tree を変更できません。任意の **Test** window
では、指定した command を Review worktree で実行します。publish、tag、merge は意図して
この workflow に含めません。これらは repository の release branch、final review、CI の手順で
実施してください。

## fpasoterm instance と worktree の関係

```mermaid
flowchart TD
  Source["Source project<br/>main または指定 base"]
  Start["1. start<br/>isolated worktree を作成"]
  DevelopWT["Develop worktree<br/>feature branch"]
  ReviewWT["Review worktree<br/>base から開始する detached revision"]
  DevelopWindow["Develop fpasoterm<br/>Codex が編集する instance"]
  Changes["編集・local test"]
  Commit["clean な feature commit"]
  Sync["2. sync-review<br/>Review を最新 commit へ移動"]
  ReviewWindow["Review fpasoterm<br/>codex exec review --base BASE"]
  PausedReview["partial transcript を保存<br/>usage/rate limit 等で中断"]
  ResumeReview["resume-review<br/>codex exec resume --last"]
  FeedbackWindow["任意の Review feedback fpasoterm<br/>codex exec resume --last; 計画のみ"]
  TestWindow["任意の Test fpasoterm<br/>指定 command を実行"]
  Decision["人が review 結果を判断"]
  Release["release branch / final review / CI<br/>merge・tag・publish"]

  Source --> Start
  Start --> DevelopWT
  Start --> ReviewWT
  DevelopWT -->|--cwd| DevelopWindow
  DevelopWindow --> Changes --> Commit --> Sync --> ReviewWT
  ReviewWT -->|--cwd| ReviewWindow
  ReviewWindow -->|--handoff 成功後| FeedbackWindow
  ReviewWindow -->|中断| PausedReview --> ResumeReview --> ReviewWindow
  FeedbackWindow -->|--cwd| DevelopWT
  ReviewWT -->|--cwd| TestWindow
  DevelopWT -. resume --last .-> DevelopWindow
  ReviewWindow --> Decision
  TestWindow --> Decision
  Decision -. workflow の外で明示実行 .-> Release
```

Develop と Review は同じ checkout を共有しません。Codex が書き換えるのは Develop
worktree だけで、Review と Test は clean で commit 済みの revision だけを扱います。最後の
merge、tag、publish は window や helper が実行せず、人が既存の release 手順で判断します。

Guided のプロジェクト選択では候補番号、`b` によるディレクトリ選択、パスの直接入力を使えます。Develop の推奨値は `gpt-6.1-terra / high`、Review は `gpt-6.2-sol / medium` です。Review の選択画面では高度な候補として `gpt-6.2-sol / high` と `gpt-6.3-astra / medium`、Codex の既定値、キャッシュ内の他のモデルや直接入力も選べます。Enter は推奨値を使います（明示的な CLI 指定がある場合はその指定）。中断した Review は元のモデルと推論強度を引き継ぎます。利用枠は契約に依存し、異なるモデルでも異なる指摘は保証されません。Guided 7 と 10 は利用可能なセッション記録から Review モデルを表示します。

「プロジェクト」は、リモートの取得元や workflow 状態を管理する Git チェックアウトです。`--project` を指定した場合はそのリポジトリを使い、未指定の場合は起動ディレクトリの Git ルートを使います。ただし、保存済み workflow の Develop / Review worktree から起動した場合は、元のプロジェクトを候補の既定値にします。独立した別の Git クローンは別プロジェクトです。候補には起動元、管理された worktree の元プロジェクト、近くの Git リポジトリも表示し、`b` では選択対象と並ぶディレクトリから探します。管理された worktree や、その中の開発用クローンから起動した場合は、元プロジェクトと並ぶ階層を優先します。

リモート由来の workflow では、取得元の設定による MCP サーバー起動を防ぐため、Git が追跡する `.codex/config.toml` や出所を確認できない設定があれば Codex の起動を拒否します。旧 workflow の設定が追跡対象でなく、保存済みハッシュと一致する場合は、内容を worktree 内の workflow 記録へ退避して続行します。取得元の設定を分離してレビューする機能は未対応です。

Guided の **7「状態を表示」** は、選んだプロジェクトの Codex 設定ファイルに記載された値、保存済み workflow の Develop / Review の場所、Review の起動待ち・実行中・完了・中断または失敗、記録されたモデルを確認する読み取り専用の操作です。削除された worktree も「見つかりません」と表示します。Codex の Review が完了していれば **10** で結果をコピーし、中断していれば **5** で再開できます。外部エージェントの Review 結果はメニュー 10 からコピーできず、各ツールの画面からコピーします。外部エージェントの場合はエージェント名と起動時に指定したモデルを表示します。ツール内で選んだ実際のモデルは取得できません。ここに表示する設定ファイルの値は Review の実効権限を表すものではありません。

新しい worktree は、元プロジェクトと同じ親の `fpasoterm-worktrees/<プロジェクト名>/` に作成します。たとえば PR 99 は `review-pr-99-<識別子>/review`、開発ブランチは `develop-<ブランチ名>-<識別子>/develop` です。既存の旧形式のディレクトリは移動せず、そのまま再利用します。Guided 7 では実際のパスと checkout 中のブランチまたは detached commit を確認できます。

Codex の認証状態とモデル一覧を、生成要求を送らず確認します。API キー認証や従量課金アカウントの報告時、および ChatGPT ログインを確認できない場合は、Codex の作業を開始しません。 Codex の子プロセスには `CODEX_API_KEY` を渡さず、Windows では PowerShell プロファイル後にも取り除きます。元の環境変数は変更しません。同じコンピューター・ユーザーのターミナルで `codex login status` を実行し、必要なら `codex login` を実行してブラウザーから ChatGPT にログインしてください。もう一度 `codex login status` で確認してから操作を再試行します。Review の開始前に停止した場合は Guided 3 または 9、開始済みの Review の再開時なら 5、feedback は 6 を選びます。モデル一覧だけ確認できない場合は未確認と表示します。Windows の Review は詳細出力をログに保存し、完了時に結果を表示します。実行中は約 30 秒ごとにプロセスの稼働を表示しますが、処理の進行や接続を保証するものではありません。一覧はキャッシュされている可能性があり、実際の利用権限・上限・課金を保証しません。開始前にアカウントと料金を確認してください。

開発が終わったら Guided の **11** で workflow を選択し、Develop と Review の全ウィンドウを閉じてから対象のパスを確認して削除できます。Git の `worktree remove` を使用し、ブランチは残します。Review や feedback の記録は元プロジェクトの `.codex/fpasoterm-agent-workflow/closed/` 以下に退避し、保存先を表示します。記録の元データは、コピー中やコピー後の書き込みを失わないよう worktree の親に `.preserved-*` として残し、そのパスも表示します。不要と判断するまでは削除しないでください。削除後は Guided の 10 からその記録を選べません。未コミット・未追跡ファイルや、生成設定以外の無視対象ファイル、実行中または起動予約中の Review があれば削除を止めます。使用中のすべてのプロセスは自動検出できないため、削除前に必ず対象のウィンドウを閉じてください。削除した worktree は同じブランチから作り直せます。Guided の **0** は従来どおりメニューの終了のみです。

worktree の現在のコミットや、その HEAD reflog にしか残らないコミットが Git の参照から到達できない場合、削除を止めて branch または tag への保存を案内します。ディレクトリがないのに Git の登録が残っている場合も停止し、自動で prune や `.git` の修復は行いません。

新規 workflow の生成済み Codex 設定は作成時のハッシュで検査するため、元プロジェクトの設定変更や `restore` 後も未編集なら削除できます。旧 workflow では保存済みの管理ハッシュまたは元の設定と照合し、どちらでも確認できない場合は安全のため削除を止めます。`restore` は保存済み workflow の一覧を維持します。

`restore` 後の Review でも、worktree 側の設定が記録された生成時ハッシュと一致すればそのまま使います。worktree を新規に作り直した際は、新しく生成した設定のハッシュを記録します。

Review と中断後の再開には `--sandbox read-only --ask-for-approval never` を指定し、Develop の書き込み権限を引き継ぎません。Guided のリモートレビューは専用 ref と detached worktree を使用し、同名のローカルブランチを移動しません。従来作成した workflow も保存状態から選べます。

## window 表示と自動化の境界

表示される fpasoterm window を開くのは、local desktop session から `--no-launch` を付けずに
`start`、`sync-review`、`resume-review`、`resume-feedback`、`resume`（guided の **2**から**6**）を実行した場合だけです。helper は
Develop window で `codex`、Review window で `codex exec review` を開始しますが、background daemon ではありません。
別の Codex/API/remote agent session が file を編集しただけでは、desktop window は自動で作成・表示されません。

fpasoterm 上で見える状態で agent-assisted task を進める場合は、最初に local で guided の **2** を実行し、
作成された Develop window の Codex へ task を渡します。commit 後に guided の **3** を実行すると、Review
window（必要なら Test window）が開きます。`auto_review` は対象となる Codex approval request の自動審査だけを
行い、commit監視、window作成、review開始を自動実行する機能ではありません。headless/remote agent も割り当てられた
worktreeで作業できますが、そのGUIが手元のdesktopに表示されることは前提にできません。

## titlebar の動作中マーク

workflow window で terminal job が動作中の場合、fpasoterm は title の直後に小さな丸印を表示します。
緑は Codex、黄はそれ以外の command が動作中であることを示します。shell の prompt に戻ると消えます。
丸印は icon 文字ではなく CSS で描画するため、追加 font には依存しません。

Linux と macOS では PTY の foreground process group を確認します。ConPTY から foreground
process group を取得できない Windows では terminal shell の descendant を確認します。renderer に渡すのは
動作中かどうかと Codex/それ以外の区分だけで、command 名、引数、path、PID は表示も log 記録もしません。

## Codex を初めて使う場合

fpasoterm は agent を内蔵した IDE ではなく、Codex CLI を実行できる terminal
application です。まず Codex CLI を PATH で使えるようにし、必要な場合だけ browser
sign-in を完了します。fpasoterm やこの workflow が OpenAI の認証情報を保存・配布する
ことはありません。

    codex --version
    codex login

初回は複数 window を作らず、対象 project で Develop window を一つだけ開くと理解しやすく
なります。

    fpasoterm --cwd ~/src/fpasoterm --title Develop --command "codex"

Codex が開いたら、最初に /status で working directory と permission を確認し、
必要なら /debug-config で project config が有効か確認します。最初の依頼ではまだ変更を
許可せず、repository の読み方を聞くのが安全です。

    初めてこの repository を扱います。
    AGENTS.md、README、package.json と主要 directory を読み、
    変更せずに build、test、release の方法を短く説明してください。

次に、複雑な変更は /plan を入力して計画を先に確認します。依頼には 目的、対象、
制約、完了条件を含めます。

    目的: Diagnostics panel を改善する
    対象: Diagnostics 関連の file だけ
    制約: 既存設定と互換性を維持する。push、PR、merge はしない
    完了条件: 関連 test を実行し、変更内容と確認結果を報告する

作業後は /diff で差分を読み、agent が報告した test 結果を確認します。commit、push、PR、
merge、publish は明示して初めて依頼する操作です。初学者は一つの branch / worktree に
同時に複数の Codex session を置かず、一つの作業を終えてから次の session を始めてください。

終了後に同じ会話を再開する場合は、同じ project directory から実行します。

    cd ~/src/fpasoterm
    codex resume --last

--last は current directory の最後の会話を選びます。別 project の会話まで含めたい時だけ
--all を使ってください。

workflow の init が追加する approval_policy = "on-request" と
approvals_reviewer = "auto_review" は、approval request を安全に扱うための設定です。
auto_review は agent に publish、tag、merge、外部送信を無条件で許可するものではありません。
表示された確認内容を読み、意図した操作だけ承認してください。

## 初学者向けの対話モード

interactive terminal で引数なしで command を実行します。

```sh
fpasoterm workflow
```

command を覚えていなくても番号を選んで進められます。project directory を入力後、次を選択できます。

1. project の安全な Codex 設定を追加する。
2. feature branch、二つの独立 worktree、Develop window を作成する。task名が未定ならbranch入力でEnterを押すと、日時付きの`wip/codex-...` branchを自動作成する。
3. 最新の commit 済み変更を review し、必要なら test を実行する。
4. その feature branch で最後に使った Codex task を再開する。
5. usage が再び利用可能になった後、中断した Review を再開する。
6. 保存済みの状態とlogを使い、最新の Review feedback を実行または再試行する。
7. 保存済み workflow path と設定を表示する。
8. 表示言語を Automatic / English / 日本語から選ぶ。

設定変更・worktree 作成の前には `y` の確認を表示します。`0` で終了します。対話モードには実際の
terminal が必要です。script や CI では以降に記載する command を使用してください。明示的に起動する
場合は `fpasoterm workflow guided` を実行します。

`fpasoterm` 内から起動する場合はtitlebar menuの **Language** で選んだ`ui.locale`が
`FPASOTERM_LOCALE`としてshellへ渡されます。`ja`ではguided menuと入力prompt、Codex reviewのsummary/findingを
日本語で表示します。**8) 表示言語** で日本語を選ぶと、同じmenuを直ちに日本語で再表示します。terminal外から起動した場合も、menuの **8) 表示言語** でprojectごとのlocal設定を
保存できます。保存した言語は端末から引き継いだ言語設定より優先され、`--locale` はその両方より優先されます。保存に失敗した場合も現在のメニューには選択を適用します。`auto` は `LC_ALL`、`LC_MESSAGES`、`LC_CTYPE`、`LANG`、`FPASOTERM_LOCALE` の順に対応する言語を調べ、次に OS locale を使います。`en`/`ja` は明示指定です。

## 初回設定

command は fpasoterm の MSI/EXE（および macOS app executable）に同梱されます。

```sh
fpasoterm workflow init --project ~/src/fpasoterm
```

この command が作成または追記するのは対象 project の Git ignore 済み
`.codex/config.toml` だけです。既存 key は置換せず、無い場合だけ
`sandbox_mode = "workspace-write"`、`approval_policy = "on-request"`、
`approvals_reviewer = "auto_review"` を追加します。TOML に `[section]` がある場合も、不足した
設定は最初の table header より前の root に追加するため、既存 section の設定にはなりません。
既存 config を変更する場合は、同じ directory に timestamp 付き backup を作成します。project config
は local 専用であり、Git に追加しません。

各 project は個別に設定します。

```sh
for project in ~/src/fpasoterm ~/src/fpasoterm-plugins ~/src/fpasobrowser; do
  fpasoterm workflow init --project "$project"
done
```

`auto_review` は対象になる低・中 risk の request を自動審査します。`npm publish` のような
公開操作を無審査にする設定ではありません。

## 通常の使い方

まず開発・review 用の worktree を作成します。この command は開発用 fpasoterm window を一つ
開きます。review window は確認する clean commit が作られるまで開きません。

```sh
fpasoterm workflow start \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --base main
```

command形式ではscript/CIの再現性のため`--branch`を明示指定します。guided の **2** ではtask名が未定なら
branch入力を空のままEnterにしてください。`wip/codex-YYYYMMDD-HHMMSSmmm`形式の重複しにくいbranchを提案・作成します。
このbranchはreviewやPRまでそのまま使用でき、作業開始前にrenameする必要はありません。

**Develop** window で作業して、review する checkpoint を commit します。その後、review を同期し、
必要であれば三つ目の独立 window で test command を実行します。guided mode の **3**（review）と
**4**（resume）は、保存済み workflow を番号付きで表示するため、branch 名を再入力する必要はありません。

```sh
fpasoterm workflow sync-review \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --test "npm test"
```

`sync-review` は Develop worktree に uncommitted change がある場合には実行を拒否します。初回に
まだ workflow が無い場合は、同じ branch と base で Develop / Review directory を自動作成してから
Review を同期します。review command は `codex exec review --base main` であり、Review worktree を編集しません。

### Review の結果を Develop へ戻す

成功した Review の結果を最新の Develop Codex session へ引き継ぐ場合は、`--handoff` を追加します。

```sh
fpasoterm workflow sync-review \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --handoff
```

helper は Review transcript を Review worktree の ignore 済み `.codex` directory に保存します。別の
**Review feedback** window はReview commandの完了を待機し、成功した場合だけtranscriptをDevelop側の
ignore 済み `.codex` directory へcopyして、1回だけ完結する`codex --cd <develop-worktree> exec resume --last <prompt>`を実行します。
固定promptは保存済みworkflow localeに従います。transcriptを信頼できないfeedbackとして扱うよう明示し、Codexには
findingの照合、対応が必要な項目の要約、対応案の提示だけを求めます。この時点でfile編集、変更を伴うcommand、Git/configuration stateの
変更は、明示確認まで行いません。

保存したfeedback Markdown fileと同じdirectoryに、helper はJSONの状態fileとstdout/stderrをまとめたlogを作成します。
Codex開始前に状態を記録し、終了時は **完了** または **中断** になります。そのため画面上の表示だけで推測せず、feedbackが
未送信・実行中・完了・停止のどれかを確認できます。

Review が失敗した場合、feedback window はCodexを再開せず、確認用にtranscript pathを表示したまま終了します。
`--handoff` を指定するとfeedback windowもTileの対象になります。既にDevelop windowがある場合、Reviewと
feedbackでworkflow windowは三つです（Testを指定した場合はさらに一つ増えます）。

### usage / rate limit で Review が中断した場合

Codex が usage または rate limit に達すると、Review window はnon-zeroで終了します。partial transcript と
status は Review worktree の ignore 済み `.codex/fpasoterm-agent-workflow/reviews/` に残るため、削除しないでください。
Codex が表示するreset時刻を過ぎるか、account が再び利用可能になってから、同じ保存済み Codex review session を再開します。

```sh
fpasoterm workflow resume-review \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --handoff
```

`resume-review` は新しい commit へ同期せず、Develop worktree を編集しません。既存 transcript の末尾へ
継続結果を追加し、同じ Review worktree から `codex exec resume --last` を実行するため、`--last` の対象はそのReview sessionに
限定されます。以前の `--handoff` 指定は保持されますが、上記のように明示指定しても安全です。継続が成功すると、`--handoff`指定時だけ結合済みtranscriptを
使って通常どおりfeedback handoffが一度だけ動作します。Review worktree のrevisionが変化した、または中断したtranscriptが無い場合は、
安全に停止して新しい`sync-review`を案内します。

中断したReviewを続けるために`sync-review`を使わないでください。`sync-review`は最新のcleanなDevelop commitに対する新しい
review runを作成します。新しいcheckpointを独立してreviewしたい時だけ使用します。

`fpasoterm workflow status --project ~/src/fpasoterm`でも、最後に中断したReviewと安全な継続commandを表示できます。

これは **Review成功後** にlimitへ達した場合とは異なります。`--handoff`使用時のfeedback handoffには独自の状態が記録されます。
Codexが表示するreset時刻は、その時刻以降に**新しい** requestを実行できる可能性を示すだけで、停止したrequestが自動的に
再試行されるわけではありません。最初にstatusを確認します。

```sh
fpasoterm workflow status --project ~/src/fpasoterm
```

statusが **feedback: 中断** の場合は、利用可能になるまで待ってからguided の **6** または`resume-feedback`を使用します。
保存済みlogの末尾に完結した新しい試行を追加して、その結果を記録します。**feedback: 完了** の場合はpromptが処理済みなので、
Develop conversationを続けたい時だけguided の **4** または通常の`resume`を使用します。

```sh
fpasoterm workflow resume \
  --project ~/src/fpasoterm \
  --branch feat/example
```

statusが **feedback: 中断** の場合は、guided の **6** または
`resume-feedback`を使います。最新の`.codex/.../review-feedback/*.md`を見つけ、固定された変更を行わないfeedback promptを自動で
実行するため、transcript pathやprompt内容をcopyして作り直す必要はありません。

```sh
fpasoterm workflow resume-feedback \
  --project ~/src/fpasoterm \
  --branch feat/example
```

`resume-feedback`は、完了済みのhandoffを繰り返さないように安全に停止します。feedback windowは成功または再試行方法を明示して終了し、
Codex、fpasoterm、desktop windowが予期せず閉じても、logと状態fileから確認できます。

以前のhelperが作成したfeedback Markdown fileには、状態fileが無いことがあります。この場合statusは
**feedback: 送信状態不明（handoff状態なし）** と表示します。保存済みfileだけでは、以前のpromptがCodexへ届いたかを
証明できません。まず以前のDevelop conversationを確認し、固定の計画promptをもう一度送信してよいと判断した時だけ
`resume-feedback`を使用してください。この操作では古いrequestを一度重複して実行する可能性があります。

すべてのReviewはtranscriptをlocalに保存し、完了時に **Review** windowを閉じてよいことを明示表示します。
`--handoff` を指定した場合、Developの再開を待つ間も動作を続けるのは、別の **Review feedback** windowだけです。

source checkout から直接起動する場合も `bin/fpasoterm-agent-workflow` は実行可能です。ただし Node 22 を
PATHに置く必要があります。Miseを使う環境では `mise exec node@22 -- bin/fpasoterm-agent-workflow ...` を使います。
実行権限を失った archive や古いcheckoutでは、更新前の回避として
`mise exec node@22 -- node bin/fpasoterm-agent-workflow ...` を使えます。

Review window（および任意の Test window）のinstance登録後、helper は `fpasoterm --tile` を実行します。
高負荷時に遅れて起動したwindowだけが通常sizeのまま残らないよう、要求したwindowの登録を最大30秒待ちます。
これは **Tile** menu command と同じ grid に、現在起動しているすべての fpasoterm application window を
配置します。Develop、Review、Test の三つでは 2 行 2 列（1 枠は空き）の配置になります。既存の window
位置を維持する場合は `--no-tile` を指定してください。

Test command を空のままにした review は、現在の terminal と新しい Review window の二つだけを開きます。
Test command を指定すると Test window も開くため、三つになります。Develop window は最初の `start` が開く
windowであり、`sync-review`が新たに開くものではありません。

この workflow で最後に使用した interactive Codex session を再開するには次を実行します。

```sh
fpasoterm workflow resume \
  --project ~/src/fpasoterm \
  --branch feat/example
```

新しい Develop window は `codex --cd <develop-worktree> resume --last` を実行します。
そのため `--last` が他 project の session を誤って選ぶことを防げます。

Guided メニューの **12** は起動ディレクトリに関係なく、最後にこの workflow から
開いた Develop のプロジェクトと branch を表示します。Codex の場合は確認後に再開し、
他のエージェントの場合はエージェント選択を表示します。場所は `~/.fpasoterm/recent-develop.json`
に保存されます。最初に一度メニュー 2、4 または 13 で対象を開いてください。過去の session を
自動で探索する機能ではありません。ファイルを削除すると記録を消せます。

### Codex 以外の開発エージェント

Guided メニュー **13** で既存 workflow または新しい branch を選び、Develop worktree で
以下を起動できます。新規作成時は既存の workflow 作成処理により Codex 設定ファイルも準備しますが、Codex の認証や起動は不要です。各 CLI を別途インストールし、対応 OS と認証を確認してください。

- GitHub Copilot CLI (`copilot`)
- Google Antigravity CLI (`agy`)
- Ollama + OpenCode (`ollama launch opencode`)
- その他の shell コマンド（Grok CLI 等、使用するツールの指示に従って入力）

コマンドとディレクトリを確認後に起動します。各ツールで session、モデル、認証、操作権限を
選択してください。中断した session は各ツールの画面から選びます。workflow は別のツール間で
会話履歴を移行しません。

メニュー **3**（保存済み workflow のレビュー）と **9**（GitHub branch / PR のレビュー）でも
Codex、Copilot、Antigravity、Ollama + OpenCode、その他のコマンドを選べます。メニュー 9 で入力した branch が
保存済みのローカル workflow にもある場合は、GitHub の origin とローカルのどちらをレビューするか選べます。
ローカルを選ぶと保存済みの比較先を使用します。未コミットまたは未追跡の変更がある場合は、
Review 用 snapshot の作成を選べます。snapshot には追跡済みファイルの現在の内容と、無視対象でない
未追跡ファイルが含まれ、無視対象は含まれません。作成中は編集を止めてください。元の branch、
HEAD、staging area は変更せず、専用の Git ref `refs/fpasoterm/review-snapshots/` に snapshot を
保持します。workflow はこの ref を自動送信・自動削除しませんが、`git push --mirror` では送信対象に
なるため、snapshot に含まれるファイルに注意してください。submodule・入れ子の Git repository、競合、assume-unchanged / skip-worktree のある場合は
snapshot を作成できません。Copilot / Antigravity はモデル名を指定するか、Enter で既定モデルを選ぶと、
固定した比較元・対象 commit と、そのマージベースからの三点指定差分（`git diff base...commit`）を含む Review 依頼文を自動送信します。起動後にツール内でモデルを
選ぶ場合は `s` を入力し、表示された依頼文をコピーして送信してください。Ollama とその他の
コマンドでも依頼文の入力が必要です。Unix 系で指定したカスタム Review コマンドは、その Review 端末に設定されたシェルで実行します。
外部 Review では追跡済みの Codex 設定を変更せず、Codex 用の一致検査を行いません。

外部エージェントの Review は対話型です。Unix 系では Ctrl+C 後もエージェントが動いている間は監視を続け、workflow は実行中の Review worktree の更新を防ぎますが、
各ツールによるファイル変更やコマンド実行を強制的に禁止するものではありません。特に未確認の
branch / PR では、リポジトリの設定、MCP やツール実行の権限を確認してください。結果は各ツールの
画面・履歴で扱い、workflow は自動保存・feedback 送信をしません。メニュー 5、6、10 は Codex の
記録用です。外部セッションは対応するツール内で再開してください。

料金と利用可能なモデルは提供者・アカウント・契約によって異なります。無料枠、利用上限、
課金設定を各サービスで確認してください。Ollama でもクラウドモデルを選ぶことができるため、
ローカルで利用する場合はローカルモデルと設定を確認してください。Intel Mac を含む OS 対応は
各ツールの対応バージョンに依存します。

参考: [Copilot のプラン](https://docs.github.com/en/copilot/get-started/plans)、
[Copilot CLI のインストール要件](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)、
[Antigravity の開始方法](https://antigravity.google/docs/getting-started/)、
[Ollama の開始方法](https://docs.ollama.com/quickstart)。

`status` は local workflow config と記録済み worktree path を表示します。GUI window を開かずに
worktree 作成・同期だけを行う場合は `--no-launch`、変更せず command を確認する場合は `--dry-run`
を追加します。

## 未 merge の workflow helper を試す場合

`fpasoterm-agent-workflow` 自体を修正した branch を試す時は、**実行する helper** と
**workflow state を管理する project** を分けます。source project は通常の
`~/src/fpasoterm`（mainでもよい）であり、`.codex/fpasoterm-agent-workflow.json` を保持します。
一方、今回試したい helper は feature branch の Develop worktree にあります。

まず source project から保存済みの Develop path を確認します。

```sh
mise exec node@22 -- node bin/fpasoterm-agent-workflow status --project ~/src/fpasoterm
```

表示された `develop:` directory へ移動し、その branch の helper を実行します。ただし
`--project` は source project のまま指定します。

```sh
cd ~/src/.fpasoterm-fpasoterm-worktrees/<workflow-id>/develop
mise exec node@22 -- node bin/fpasoterm-agent-workflow guided --project ~/src/fpasoterm
```

このケースでは `--project` を省略しても、guided menu は保存済み workflow を調べて source project を
既定表示します。表示された project directory はそのまま Enter で確定できます。別の project を使う
場合だけ path を入力するか、明示的に `--project <path>` を指定します。

この区別により、未merge branchのhelperを試しても、保存済み workflow、Develop、Reviewの対応は
source projectを基準として維持されます。source projectの`bin/`を実行するとmainのhelperが動くため、
feature branchで追加したguided UIや修正を試す用途には使いません。

## Herdr と MCP

この workflow は OS window を使うため、Herdr pane の split や input 送信を行いません。既存の
Herdr workspace は独立して維持されます。Herdr pane も操作する場合は、Herdr が管理している pane
内（`HERDR_ENV=1`）から Herdr の pane command を実行してください。関係のない terminal から既存
Herdr session を操作してはいけません。

この workflow は Codex MCP server の追加・削除・変更を行いません。既存 CLI MCP 設定は次で確認
できます。

```sh
codex mcp list
```

## 以前の project config に戻す

表示された backup path を確認後、明示的に復元します。

```sh
fpasoterm workflow restore --project ~/src/fpasoterm --yes
```

`restore` は workflow が作成・更新した config が setup 時の内容と完全に一致するときだけ実行します。
後から手作業で変更されていれば config と workflow state を残して中止するため、backup と現在の内容を
比較して必要な変更を取り込んでから再実行してください。`restore` は worktree を削除しません。
worktree を削除する場合は、clean であることを確認してから通常の Git worktree command を使用して
ください。

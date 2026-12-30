# Codex workflow windows

`fpasoterm workflow` runs a small development workflow in independent
fpasoterm application windows. It does not create fpasoterm tabs or splits and
does not control an existing Herdr session.

> **Windows distribution:** use `fpasoterm workflow` from the MSI/EXE. It is
> built into fpasoterm and does not require Node.js. The older
> `fpasoterm-agent-workflow` Node helper is deprecated and remains only for
> source-checkout compatibility; replace its command name with
> `fpasoterm workflow`.

The workflow has two Git worktrees:

- **Develop** is a normal feature branch worktree. Codex can edit only there.
- **Review** is a separate detached worktree. It is moved to the latest clean,
  committed Develop revision immediately before `codex exec review --base <base>`.

This separation keeps a reviewer from changing the developer's working tree.
An optional **Test** window runs a user-supplied command in the Review
worktree. Publishing, tagging, and merge actions are intentionally absent.
Use the repository's release branch, final review, and CI process for those
operations.

## fpasoterm instance and worktree flow

```mermaid
flowchart TD
  Source["Source project<br/>main or selected base"]
  Start["1. start<br/>creates isolated worktrees"]
  DevelopWT["Develop worktree<br/>feature branch"]
  ReviewWT["Review worktree<br/>detached revision starting at base"]
  DevelopWindow["Develop fpasoterm<br/>Codex edits here"]
  Changes["Edit and run local tests"]
  Commit["Clean feature commit"]
  Sync["2. sync-review<br/>moves Review to the latest commit"]
  ReviewWindow["Review fpasoterm<br/>codex exec review --base BASE"]
  PausedReview["Saved partial transcript<br/>usage/rate limit or other interruption"]
  ResumeReview["resume-review<br/>codex exec resume --last"]
  FeedbackWindow["Optional Review feedback fpasoterm<br/>codex exec resume --last; planning only"]
  TestWindow["Optional Test fpasoterm<br/>runs the supplied command"]
  Decision["Human reviews the result"]
  Release["Release branch / final review / CI<br/>merge, tag, publish"]

  Source --> Start
  Start --> DevelopWT
  Start --> ReviewWT
  DevelopWT -->|--cwd| DevelopWindow
  DevelopWindow --> Changes --> Commit --> Sync --> ReviewWT
  ReviewWT -->|--cwd| ReviewWindow
  ReviewWindow -->|--handoff after success| FeedbackWindow
  ReviewWindow -->|interrupted| PausedReview --> ResumeReview --> ReviewWindow
  FeedbackWindow -->|--cwd| DevelopWT
  ReviewWT -->|--cwd| TestWindow
  DevelopWT -. resume --last .-> DevelopWindow
  ReviewWindow --> Decision
  TestWindow --> Decision
  Decision -. explicitly outside the workflow .-> Release
```

Develop and Review never share a checkout. Codex can edit only the Develop
worktree; Review and Test use only a clean, committed revision. The helper
does not merge, tag, or publish: a person makes those decisions through the
existing release process.

The Guided project prompt accepts a candidate number, `b` to browse, or a direct path. Develop defaults to `gpt-6.1-terra / high`; Review defaults to `gpt-6.2-sol / medium`. Review presets also include `gpt-6.2-sol / high`, `gpt-6.3-astra / medium`, the Codex default, cached models and manual input. Enter selects the recommended setting unless explicit CLI options were provided. Resuming a Review retains its original model and effort. Model availability and usage limits depend on the plan; different models do not guarantee different findings. Guided 7 and 10 display the Review model from session records when available.

A project is the Git checkout that owns the remote and saved workflow state. An explicit `--project` selects that checkout; otherwise the startup directory's Git root is used. When started directly from a saved managed Develop or Review worktree, its original project becomes the default. An independent nested Git clone is a separate project. The chooser also lists the startup checkout, a managed worktree's source project, and nearby Git repositories; browsing starts alongside the selected checkout, or alongside the source project when starting from its managed worktree or nested development checkout.

For remote workflows, Codex launch is refused when `.codex/config.toml` is tracked by Git or its origin cannot be verified, preventing downloaded MCP configuration from being loaded. An untracked legacy configuration is preserved under the worktree's workflow records only when its contents match a saved generated hash. Running a review while isolating a tracked remote configuration is not yet supported.

Guided **7** is read-only: it shows values written in the selected project's Codex config, saved Develop / Review locations, Review state and recorded model, and missing worktrees. After a completed Review, choose **10** to copy the result; choose **5** to resume an interrupted one. The config-file values displayed here are not the effective Review permissions.

New worktrees live alongside the source project under `fpasoterm-worktrees/<project>/`, with names such as `review-pr-99-<id>/review` and `develop-<branch>-<id>/develop`. Existing legacy directories remain in place and continue to be reused. Guided 7 shows the actual paths and checked-out branch or detached commit.

The workflow requests Codex account and model-list metadata without generating a model response. It stops before starting Codex work if ChatGPT sign-in cannot be confirmed or Codex reports API-key or usage-based authentication. The workflow removes `CODEX_API_KEY` from Codex child processes and clears it again after the PowerShell profile runs on Windows; the original environment is unchanged. Run `codex login status` in the same user environment; if necessary, run `codex login` and sign in through the browser, then check the status and retry. If only the model list cannot be verified, it says so. On Windows the Review output is saved to the transcript and shown when finished; a periodic message indicates the process is still running, not that progress is guaranteed. The list may itself be cached and cannot guarantee actual access, quota or pricing; check your account and billing before starting.

When finished, Guided **11** closes a selected workflow. Close all Develop and Review windows first, then inspect and confirm the paths. It uses `git worktree remove` and keeps branches. Review and feedback records are copied under the source project's `.codex/fpasoterm-agent-workflow/closed/`; their live originals remain as `.preserved-*` directories alongside the worktrees to preserve late writes. Both locations are displayed, and deleting the `closed/` copy does not remove the originals. Archived records are no longer selectable through Guided 10. Uncommitted or untracked files, ignored files other than generated settings and workflow records, and active or reserved Reviews block removal. Not every process using a worktree can be detected, so close its windows first. Worktrees can be recreated from their branches. Guided **0** still only exits the menu.

Removal is also blocked if the current commit or a commit in the worktree's HEAD reflog is unreachable from every Git ref; save such commits on a branch or tag first. It also stops if the directory is missing while Git still registers it. The command does not automatically prune registrations or repair a broken `.git` file.

For newly managed worktrees, generated Codex settings are checked against their recorded creation hashes, even if the source settings later change or are restored. Legacy workflows are checked against the saved managed hash or the source settings, and are kept if neither can establish a match. `restore` preserves the saved workflow list.

After `restore`, a saved Review reuses its unchanged generated configuration using the recorded hash. A newly generated configuration after worktree recreation receives a new recorded hash.

Review and resumed Review explicitly use `--sandbox read-only --ask-for-approval never`, regardless of Develop's write permissions. Guided remote reviews use dedicated refs and detached worktrees without moving local branches of the same name. Previously saved workflows remain selectable.

## Window and automation boundary

Visible fpasoterm windows are opened only when a local desktop session runs
`start`, `sync-review`, `resume-review`, `resume-feedback`, or `resume` (or guided choices **2** through **6**)
without `--no-launch`. The helper starts `codex` in the Develop window and
starts `codex exec review` in the Review window, but it is not a background daemon:
editing files in another Codex/API/remote-agent session does not itself open or
surface a desktop window.

For an agent-assisted task that should be visible in fpasoterm, first run
guided choice **2** locally, give the task to Codex in the resulting Develop
window, commit the result, then use guided choice **3** to open the Review
window (and optional Test window). `auto_review` only handles eligible Codex
approval requests; it does not watch commits, create windows, or start a
review automatically. A headless/remote agent can still work in its assigned
worktree, but its GUI cannot be assumed to be visible on your desktop.

## Titlebar activity mark

While a workflow window has an active terminal job, fpasoterm shows a small
round mark immediately after its title. Green means the active job is Codex;
yellow means another command is running. It disappears when the shell is back
at its prompt. The mark uses CSS rather than an icon character, so it does not
depend on an extra font.

On Linux and macOS this follows the PTY foreground process group. On Windows,
where the foreground process group is not exposed by ConPTY, it follows a
descendant of the terminal shell. Only the two-state result and the Codex/non-
Codex category reach the renderer: command names, arguments, paths, and PIDs
are not displayed or logged.

## First time using Codex

fpasoterm is a terminal application that can run the Codex CLI; it is not an
IDE with an embedded agent. Make the Codex CLI available on PATH and complete
browser sign-in only if it is required. Neither fpasoterm nor this workflow
stores or distributes OpenAI credentials.

    codex --version
    codex login

For a first task, do not start several windows. Open one Develop window in the
target project instead:

    fpasoterm --cwd ~/src/fpasoterm --title Develop --command "codex"

When Codex opens, use /status to confirm its working directory and permissions.
Use /debug-config when you need to confirm that the project configuration is
active. For the first request, ask Codex to explain the repository without
making changes:

    I am new to this repository.
    Read AGENTS.md, the README, package.json, and the main directories.
    Do not make changes. Briefly explain how to build, test, and release it.

For a complex change, type /plan first and review the plan before asking Codex
to implement it. State the goal, scope, constraints, and done condition in
each request:

    Goal: improve the Diagnostics panel
    Scope: Diagnostics-related files only
    Constraints: preserve existing configuration compatibility; do not push,
    create a PR, or merge
    Done when: run relevant tests and report the changes and results

Afterward, read /diff and confirm the reported tests. Commit, push, PR, merge,
and publish are actions to request explicitly. Beginners should use one Codex
session per branch/worktree and finish it before opening another session
against the same files.

To continue the same conversation later, run the command from the same project
directory:

    cd ~/src/fpasoterm
    codex resume --last

--last selects the most recent conversation for the current directory. Use
--all only when you intentionally want to include conversations from other
projects.

The init command adds approval_policy = "on-request" and
approvals_reviewer = "auto_review" as safe defaults. auto_review evaluates
approval requests; it does not grant unconditional permission to publish, tag,
merge, or send data externally. Read each confirmation and approve only the
operation you intend.

## Beginner interactive mode

Run the command with no arguments from an interactive terminal:

```sh
fpasoterm workflow
```

It opens a numbered helper instead of requiring you to remember commands. The
menu asks for a project directory and then offers:

1. Set up the project's safe Codex configuration.
2. Create a feature branch, two isolated worktrees, and a Develop window. Press Enter at the branch prompt when the task has no name yet; it creates a timestamped `wip/codex-...` branch.
3. Review the latest committed work and optionally run tests.
4. Resume the latest Codex task for that feature branch.
5. Resume the latest interrupted Review after usage becomes available again.
6. Deliver or retry the latest saved Review feedback, with a saved state and log.
7. Show the saved workflow paths and configuration.
8. Choose Automatic, English, or Japanese for the display language.

Each operation that writes configuration or creates worktrees asks for `y`
first. Enter `0` to leave the workflow. The menu needs a real terminal; scripts
and CI should use the commands in the rest of this document. You can also
start it explicitly with `fpasoterm workflow guided`.

When launched inside `fpasoterm`, the titlebar **Language** menu supplies its
`ui.locale` choice to the shell as `FPASOTERM_LOCALE`. With `ja`, the guided
menu and its prompts, plus Codex review summaries/findings, are written in
Japanese. Choosing Japanese from option **8) Language** redraws the same menu
in Japanese immediately. Outside
fpasoterm, option **8) Language** saves the equivalent local preference for
the project. `auto` checks `LC_ALL`, `LC_MESSAGES`, `LC_CTYPE`, `LANG`, and `FPASOTERM_LOCALE` in order, then the OS locale; `en` and `ja` are explicit.

## First-time setup

The command is included in the fpasoterm MSI/EXE (and macOS app executable):

```sh
fpasoterm workflow init --project ~/src/fpasoterm
```

The command creates or extends only that project's ignored
`.codex/config.toml`. Existing keys are not replaced. It adds a missing
`sandbox_mode = "workspace-write"`, `approval_policy = "on-request"`, and
`approvals_reviewer = "auto_review"`. If TOML tables already exist, missing
settings are placed in the root before the first table header, never inside an
existing section. When it changes an existing config, it writes a timestamped
backup beside it. The project config is deliberately local; it is not added to
Git.

Set up each local project independently:

```sh
for project in ~/src/fpasoterm ~/src/fpasoterm-plugins ~/src/fpasobrowser; do
  fpasoterm workflow init --project "$project"
done
```

`auto_review` can approve eligible low- and medium-risk requests. It does not
turn a public action such as `npm publish` into an unreviewed operation.

## Normal workflow

Create the isolated developer and reviewer worktrees. This opens one fpasoterm
window for development; the review window is deferred until there is a clean
commit to inspect.

```sh
fpasoterm workflow start \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --base main
```

The command form requires an explicit `--branch`, which keeps scripts and CI
reproducible. In guided choice **2**, leave the branch answer empty when a task
name has not been decided; it proposes and creates a unique
`wip/codex-YYYYMMDD-HHMMSSmmm` branch. That branch is safe to keep through the
review and PR; it does not need to be renamed before work starts.

Work in the **Develop** window and commit the checkpoint you want reviewed.
Then sync and review it, optionally starting the project test command in a
third independent window. Guided choices **3** (review) and **4** (resume)
list saved workflows by number, so you do not need to retype a branch name:

```sh
fpasoterm workflow sync-review \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --test "npm test"
```

`sync-review` refuses to use a Develop worktree that has uncommitted changes.
When no workflow exists yet, it creates the Develop and Review directories for
the selected branch and base before synchronizing Review. The review command is
`codex exec review --base main`; it reports findings and does not edit the Review
worktree.

### Returning a review to Develop

Add `--handoff` when the successful Review result should be given back to the
latest Develop Codex session:

```sh
fpasoterm workflow sync-review \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --handoff
```

The helper writes the Review transcript under the ignored `.codex` directory
of the Review worktree. A separate **Review feedback** window waits for that
command to finish. On success it copies the transcript into Develop's ignored
`.codex` directory and runs one bounded `codex --cd <develop-worktree> exec
resume --last <prompt>` request. The fixed prompt follows the saved workflow
locale, labels the transcript as untrusted feedback, and asks Codex only to
compare the findings, summarize actionable work, and wait for explicit
confirmation. It must not edit files, run mutating commands, or change
Git/configuration state at this point.

Alongside the saved feedback Markdown file, the helper writes a JSON state
file and a combined stdout/stderr log. The state is recorded before Codex is
started and ends as **completed** or **interrupted**. Therefore the helper can
show whether feedback was never delivered, is running, completed, or stopped;
it never infers that result from the visible terminal screen.

If Review fails, the feedback window does not resume Codex and keeps the
transcript path visible for inspection. `--handoff` adds the feedback window
to Tile; with an existing Develop window, Review and feedback make three
workflow windows (plus Test if one was requested).

### Continuing after a usage or rate limit

When Codex reaches a usage or rate limit, the Review window exits with a
non-zero result. Its partial transcript and status remain under the ignored
`.codex/fpasoterm-agent-workflow/reviews/` directory in the Review worktree;
do not delete them. Wait until the limit shown by Codex has reset or the
account has access again, then continue the same saved Codex review session:

```sh
fpasoterm workflow resume-review \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --handoff
```

`resume-review` does not resynchronize to a newer commit and never edits the
Develop worktree. It appends the continuation to the existing
transcript and runs `codex exec resume --last` from the same Review worktree,
so `--last` stays scoped to that Review session. It preserves a previous
`--handoff` choice; adding `--handoff` explicitly is also safe. When the
continuation succeeds, the optional usual feedback handoff runs once with the combined
transcript. If the review worktree revision changed, or there is no interrupted
transcript, the helper fails safely and tells you to start a new `sync-review`.

Do not use `sync-review` to continue a stopped review: it creates a new review
run for the latest clean Develop commit. Use it only after making a new
checkpoint that you want independently reviewed.

`fpasoterm workflow status --project ~/src/fpasoterm` also labels the
latest interrupted Review and prints its exact safe continuation command.

This is different from a limit reached **after** Review succeeds. With
`--handoff`, the feedback handoff has its own recorded state. A reset time
shown by Codex means that a new request may be made after that time; it does
**not** automatically retry the stopped request. Run status first:

```sh
fpasoterm workflow status --project ~/src/fpasoterm
```

When status says **feedback: interrupted**, wait for access to return and use
guided choice **6** or `resume-feedback`. It appends a new bounded attempt to
the saved feedback log and records the new result. When it says **feedback:
completed**, the prompt was processed; use guided choice **4** or the ordinary
`resume` command only when you want to continue the Develop conversation:

```sh
fpasoterm workflow resume \
  --project ~/src/fpasoterm \
  --branch feat/example
```

When status says **feedback: interrupted**, use guided choice **6** or
`resume-feedback` instead. It finds the latest saved
`.codex/.../review-feedback/*.md` file and delivers the fixed, non-mutating
feedback prompt automatically; you do not need to copy the transcript path or
reconstruct the prompt.

```sh
fpasoterm workflow resume-feedback \
  --project ~/src/fpasoterm \
  --branch feat/example
```

`resume-feedback` refuses to repeat a handoff that already completed, avoiding
an accidental duplicate summary. The feedback window ends with an explicit
success or retry message; the log and state paths remain available even if
Codex, fpasoterm, or the desktop window closes unexpectedly.

An older helper could have saved a feedback Markdown file without a state file.
Status labels that case **feedback: delivery unknown; no handoff state**: the
saved file alone cannot prove whether the old prompt reached Codex. Inspect the
old Develop conversation first. Use `resume-feedback` only when you choose to
send the fixed planning prompt again; it may repeat that old request once.

Every completed Review saves its transcript locally and ends with an explicit
message that the **Review** window can be closed. With `--handoff`, only the
separate **Review feedback** window remains active while it resumes Develop.

`bin/fpasoterm-agent-workflow` is directly executable in a source checkout
when Node 22 is on PATH. With Mise, run `mise exec node@22 --
bin/fpasoterm-agent-workflow ...`. If an archive or an older checkout lost its
executable permission, use `mise exec node@22 -- node
bin/fpasoterm-agent-workflow ...` as a temporary workaround.

After the Review window (and optional Test window) registers, the helper runs
`fpasoterm --tile`. It waits for the requested windows to register for up to
30 seconds before arranging them, so a busy machine does not leave a late
window at its normal startup size. This lays out all currently running
fpasoterm application windows in the same grid used by the **Tile** menu
command; with Develop, Review, and Test it is a 2-by-2 grid with one empty
cell. Use `--no-tile` when you want to keep your existing window placement.

When the optional test command is empty, a review opens only the current
terminal and a new Review window. Supplying a test command also opens a Test
window, making three windows. The Develop window is opened by the initial
`start`; `sync-review` does not open another Develop window.

To reopen the most recent interactive Codex session for this workflow:

```sh
fpasoterm workflow resume \
  --project ~/src/fpasoterm \
  --branch feat/example
```

It opens a new Develop window that runs `codex --cd <develop-worktree>
resume --last`. `--last` therefore resumes in the same
project worktree instead of accidentally selecting a session from another
project.

Use `status` at any time to show the effective local workflow config and
recorded worktree paths. Add `--no-launch` to create or synchronize worktrees
without opening GUI windows, or `--dry-run` to inspect a command without
changing files.

## Testing an unmerged workflow helper

When testing a branch that changes `fpasoterm-agent-workflow` itself, separate
the **helper being executed** from the **project that owns workflow state**.
The source project, usually `~/src/fpasoterm` (which can remain on `main`),
holds `.codex/fpasoterm-agent-workflow.json`. The helper under test lives in
the feature branch's Develop worktree.

First, ask the source project for its saved Develop path:

```sh
mise exec node@22 -- node bin/fpasoterm-agent-workflow status --project ~/src/fpasoterm
```

Change into the reported `develop:` directory and execute the helper from that
branch, while keeping `--project` pointed at the source project:

```sh
cd ~/src/.fpasoterm-fpasoterm-worktrees/<workflow-id>/develop
mise exec node@22 -- node bin/fpasoterm-agent-workflow guided --project ~/src/fpasoterm
```

In this case, omitting `--project` is also safe: the guided menu finds the
saved workflow and displays the source project as its default. Press Enter to
accept it. Enter another path, or pass `--project <path>`, only when using a
different project.

This lets an unmerged helper use the existing workflow-to-worktree mapping.
Running `bin/` from the source project instead runs the helper from `main`, so
it is not appropriate for trying a feature branch's guided UI or fixes.

## Herdr and MCP

This workflow deliberately uses OS windows, so it neither splits nor sends
input to Herdr panes. Existing Herdr workspaces remain independent. If you
want to operate Herdr panes as well, run Herdr's pane commands from inside a
Herdr-managed pane (`HERDR_ENV=1`); do not target an existing Herdr session
from an unrelated terminal.

The workflow does not add, remove, or alter Codex MCP server declarations.
Check the existing CLI MCP configuration with:

```sh
codex mcp list
```

## Restore the prior project configuration

Review the displayed backup path, then restore it explicitly:

```sh
fpasoterm workflow restore --project ~/src/fpasoterm --yes
```

`restore` runs only when the workflow-created or workflow-updated config still
exactly matches the content written at setup. If it was edited later, it leaves
both the config and workflow state untouched; compare the current file with its
backup, reconcile the intended changes, and then run `restore` again. `restore`
does not delete worktrees; use Git's normal worktree inspection and removal
commands after confirming that those worktrees are clean.

Guided menu **12** opens the most recent Develop launched by this workflow, regardless of the current directory. The project, branch and agent category are stored in `~/.fpasoterm/recent-develop.json`; launch the desired workflow once first. Delete that file to clear the location. Older sessions are not discovered automatically.

Guided menu **13** opens an existing or new Develop worktree with GitHub Copilot CLI (`copilot`), Google Antigravity CLI (`agy`), Ollama + OpenCode (`ollama launch opencode`), or a user-supplied shell command such as a Grok CLI. Creating a workflow also prepares the existing workflow-managed Codex configuration, but does not require Codex authentication or launch. Install and authenticate the desired tool separately. Confirm the command and directory, then select the model and any existing session inside that tool. Sessions are not transferred between agents. Menus **3** and **9** also allow these external agents for Review. If a branch entered in menu 9 also has a saved local workflow, choose explicitly between the origin branch and the local workflow; the latter uses its saved base. For a dirty Develop worktree you can explicitly create a Review snapshot of the current tracked files and non-ignored untracked files. Ignored files are excluded; the original branch, HEAD and staging area remain unchanged. A dedicated `refs/fpasoterm/review-snapshots/` Git ref retains each snapshot. The workflow neither pushes nor automatically deletes these refs; commands such as `git push --mirror` can push them, including their captured contents. Stop editing while a snapshot is created. Conflicts, submodules, nested repositories, assume-unchanged and skip-worktree entries are not supported. Copilot and Antigravity receive the review prompt automatically when you specify a model or choose their default with Enter. The prompt requests the three-dot Git diff from the merge base to the review commit. Enter `s` to choose the model inside the tool and paste the displayed prompt yourself. Ollama and custom commands also use the displayed prompt. On Unix, custom Review commands run in the Review terminal's configured shell. External Review leaves tracked Codex configuration unchanged and does not run the Codex-specific configuration matching checks. External reviews are interactive; on Unix the supervisor continues waiting if the agent remains running after Ctrl+C. Agent permissions apply, read-only behavior is not enforced, and results are not automatically captured or handed off. Check repository configuration and tool permissions, especially when reviewing an untrusted branch or PR. Menus 5, 6 and 10 remain specific to Codex records. Copy external Review results from the agent itself; menu 10 cannot copy them.

Availability, platform support and charges depend on the tool, account, plan and model. Ollama also offers cloud models: explicitly select a local model for local inference. See the [Copilot plans](https://docs.github.com/en/copilot/get-started/plans), [Copilot CLI requirements](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli), [Antigravity documentation](https://antigravity.google/docs/getting-started/), and [Ollama quickstart](https://docs.ollama.com/quickstart).

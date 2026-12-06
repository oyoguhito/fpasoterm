# Codex workflow windows

`fpasoterm-agent-workflow` runs a small development workflow in independent
fpasoterm application windows. It does not create fpasoterm tabs or splits and
does not control an existing Herdr session.

The workflow has two Git worktrees:

- **Develop** is a normal feature branch worktree. Codex can edit only there.
- **Review** is a separate detached worktree. It is moved to the latest clean,
  committed Develop revision immediately before `codex review --base <base>`.

This separation keeps a reviewer from changing the developer's working tree.
An optional **Test** window runs a user-supplied command in the Review
worktree. Publishing, tagging, and merge actions are intentionally absent.
Use the repository's release branch, final review, and CI process for those
operations.

## Beginner interactive mode

Run the command with no arguments from an interactive terminal:

```sh
fpasoterm-agent-workflow
```

It opens a numbered helper instead of requiring you to remember commands. The
menu asks for a project directory and then offers:

1. Set up the project's safe Codex configuration.
2. Create a feature branch, two isolated worktrees, and a Develop window.
3. Review the latest committed work and optionally run tests.
4. Resume the latest Codex task for that feature branch.
5. Show the saved workflow paths and configuration.

Each operation that writes configuration or creates worktrees asks for `y`
first. Enter `0` to leave the helper. The menu needs a real terminal; scripts
and CI should use the commands in the rest of this document. You can also
start it explicitly with `fpasoterm-agent-workflow guided`.

## First-time setup

The command is installed with fpasoterm. From a source checkout, run it with
Node if the package bin link has not been installed yet:

```sh
node bin/fpasoterm-agent-workflow init --project .
```

For an installed package:

```sh
fpasoterm-agent-workflow init --project ~/src/fpasoterm
```

The command creates or extends only that project's ignored
`.codex/config.toml`. Existing keys are not replaced. It adds a missing
`sandbox_mode = "workspace-write"`, `approval_policy = "on-request"`, and
`approvals_reviewer = "auto_review"`. When it changes an existing config, it
writes a timestamped backup beside it. The project config is deliberately
local; it is not added to Git.

Set up each local project independently:

```sh
for project in ~/src/fpasoterm ~/src/fpasoterm-plugins ~/src/fpasobrowser; do
  fpasoterm-agent-workflow init --project "$project"
done
```

`auto_review` can approve eligible low- and medium-risk requests. It does not
turn a public action such as `npm publish` into an unreviewed operation.

## Normal workflow

Create the isolated developer and reviewer worktrees. This opens one fpasoterm
window for development; the review window is deferred until there is a clean
commit to inspect.

```sh
fpasoterm-agent-workflow start \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --base main
```

Work in the **Develop** window and commit the checkpoint you want reviewed.
Then sync and review it, optionally starting the project test command in a
third independent window:

```sh
fpasoterm-agent-workflow sync-review \
  --project ~/src/fpasoterm \
  --branch feat/example \
  --test "npm test"
```

`sync-review` refuses to use a Develop worktree that has uncommitted changes.
The review command is `codex review --base main`; it reports findings and does
not edit the Review worktree.

After the Review window (and optional Test window) opens, the helper runs
`fpasoterm --tile`. This lays out all currently running fpasoterm application
windows in the same grid used by the **Tile** menu command; with Develop,
Review, and Test it is a 2-by-2 grid with one empty cell. Use `--no-tile` when
you want to keep your existing window placement.

To reopen the most recent interactive Codex session for this workflow:

```sh
fpasoterm-agent-workflow resume \
  --project ~/src/fpasoterm \
  --branch feat/example
```

It opens a new Develop window that runs `codex --cd <develop-worktree>
--approve-for-me resume --last`. `--last` therefore resumes in the same
project worktree instead of accidentally selecting a session from another
project.

Use `status` at any time to show the effective local workflow config and
recorded worktree paths. Add `--no-launch` to create or synchronize worktrees
without opening GUI windows, or `--dry-run` to inspect a command without
changing files.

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
fpasoterm-agent-workflow restore --project ~/src/fpasoterm --yes
```

For a config created by the workflow, restore removes it only when it still
exactly matches the generated content. It refuses to discard later manual
changes. `restore` does not delete worktrees; use Git's normal worktree
inspection and removal commands after confirming that those worktrees are
clean.

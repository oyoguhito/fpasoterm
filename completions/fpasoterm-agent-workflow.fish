# Fish completion for fpasoterm-agent-workflow.

function __fpasoterm_agent_workflow_refs
    command git for-each-ref --format='%(refname:short)' refs/heads refs/remotes 2>/dev/null
end

complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a guided -d 'Open the numbered beginner menu'
complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a init -d 'Set up safe Codex configuration'
complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a status -d 'Show saved workflow state'
complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a start -d 'Create Develop and Review worktrees'
complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a sync-review -d 'Review committed changes'
complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a resume-review -d 'Continue the latest interrupted Review session'
complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a resume-feedback -d 'Re-send the latest saved Review feedback to Develop'
complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a resume -d 'Resume the latest Develop Codex session'
complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a restore -d 'Restore the saved project configuration'
complete -c fpasoterm-agent-workflow -n '__fish_use_subcommand' -a help -d 'Show help'

complete -c fpasoterm-agent-workflow -s h -l help -d 'Show help'
complete -c fpasoterm-agent-workflow -l project -r -F -d 'Project repository directory'
complete -c fpasoterm-agent-workflow -l branch -r -a '(__fpasoterm_agent_workflow_refs)' -d 'Feature branch'
complete -c fpasoterm-agent-workflow -l base -r -a '(__fpasoterm_agent_workflow_refs)' -d 'Comparison base'
complete -c fpasoterm-agent-workflow -l test -r -d 'Optional Review test command'
complete -c fpasoterm-agent-workflow -l terminal -r -d 'fpasoterm launcher command'
complete -c fpasoterm-agent-workflow -l codex -r -d 'Codex CLI command'
complete -c fpasoterm-agent-workflow -l locale -r -a 'auto en ja' -d 'Display and review language'
complete -c fpasoterm-agent-workflow -l completion -r -a 'bash zsh fish powershell' -d 'Print completion script'
complete -c fpasoterm-agent-workflow -l completion-install -r -a 'bash zsh fish powershell' -d 'Install persistent completion'
complete -c fpasoterm-agent-workflow -l completion-uninstall -r -a 'bash zsh fish powershell' -d 'Remove persistent completion'
complete -c fpasoterm-agent-workflow -l handoff -d 'Return successful Review feedback to Develop in planning-only mode'
complete -c fpasoterm-agent-workflow -l no-launch -d 'Do not open fpasoterm windows'
complete -c fpasoterm-agent-workflow -l no-tile -d 'Do not Tile workflow windows'
complete -c fpasoterm-agent-workflow -l dry-run -d 'Print planned changes only'
complete -c fpasoterm-agent-workflow -l yes -d 'Confirm restore'

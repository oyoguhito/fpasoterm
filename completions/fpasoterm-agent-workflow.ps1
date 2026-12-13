# PowerShell completion for fpasoterm-agent-workflow. Install with:
# fpasoterm-agent-workflow --completion powershell | Out-String | Invoke-Expression

$fpasotermAgentWorkflowCompletion = {
  param($wordToComplete, $commandAst, $cursorPosition)

  $shells = @('bash', 'zsh', 'fish', 'powershell')
  $commands = @(
    @('guided', 'Open the numbered beginner menu'), @('init', 'Set up safe Codex configuration'),
    @('status', 'Show saved workflow state'), @('start', 'Create Develop and Review worktrees'),
    @('sync-review', 'Review committed changes'), @('resume-review', 'Continue the latest interrupted Review session'),
    @('resume-feedback', 'Re-send the latest saved Review feedback to Develop'),
    @('resume', 'Resume the latest Develop Codex session'),
    @('restore', 'Restore the saved project configuration'), @('help', 'Show help')
  )
  $options = @(
    @('--help', 'Show help'), @('-h', 'Show help'), @('--project', 'Project repository directory'),
    @('--branch', 'Feature branch'), @('--base', 'Comparison base'), @('--test', 'Optional Review test command'),
    @('--terminal', 'fpasoterm launcher command'), @('--codex', 'Codex CLI command'),
    @('--locale', 'Display and review language'), @('--completion', 'Print completion script'),
    @('--completion-install', 'Install persistent completion'), @('--completion-uninstall', 'Remove persistent completion'),
    @('--handoff', 'Return successful Review feedback to Develop in planning-only mode'),
    @('--no-launch', 'Do not open fpasoterm windows'), @('--no-tile', 'Do not Tile workflow windows'),
    @('--dry-run', 'Print planned changes only'), @('--yes', 'Confirm restore')
  )

  $elements = @($commandAst.CommandElements | ForEach-Object { $_.Extent.Text })
  $previous = if ($elements.Count -gt 1) { $elements[$elements.Count - 2] } else { '' }
  if ($previous -in '--completion', '--completion-install', '--completion-uninstall') {
    foreach ($shell in $shells | Where-Object { $_ -like "$wordToComplete*" }) {
      [System.Management.Automation.CompletionResult]::new($shell, $shell, 'ParameterValue', "workflow completion for $shell")
    }
    return
  }
  if ($previous -eq '--locale') {
    foreach ($locale in @('auto', 'en', 'ja') | Where-Object { $_ -like "$wordToComplete*" }) {
      [System.Management.Automation.CompletionResult]::new($locale, $locale, 'ParameterValue', 'Workflow display language')
    }
    return
  }
  if ($previous -in '--branch', '--base') {
    $refs = & git for-each-ref --format='%(refname:short)' refs/heads refs/remotes 2>$null
    foreach ($ref in $refs | Where-Object { $_ -like "$wordToComplete*" }) {
      [System.Management.Automation.CompletionResult]::new($ref, $ref, 'ParameterValue', 'Local Git ref')
    }
    return
  }
  if ($elements.Count -le 2 -and $wordToComplete -notlike '-*') {
    foreach ($command in $commands | Where-Object { $_[0] -like "$wordToComplete*" }) {
      [System.Management.Automation.CompletionResult]::new($command[0], $command[0], 'ParameterValue', $command[1])
    }
    return
  }
  foreach ($option in $options | Where-Object { $_[0] -like "$wordToComplete*" }) {
    [System.Management.Automation.CompletionResult]::new($option[0], $option[0], 'ParameterName', $option[1])
  }
}

Register-ArgumentCompleter -Native -CommandName fpasoterm-agent-workflow, fpasoterm-agent-workflow.cmd, fpasoterm-agent-workflow.exe, bin/fpasoterm-agent-workflow, .\bin\fpasoterm-agent-workflow -ScriptBlock $fpasotermAgentWorkflowCompletion

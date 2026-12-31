# PowerShell completion for fpasoterm. Install with:
# fpasoterm --completion powershell | Out-String | Invoke-Expression

$fpasotermCompletion = {
  param($wordToComplete, $commandAst, $cursorPosition)

  $shells = @('bash', 'zsh', 'fish', 'powershell')
  $options = @(
    @('--help', 'Show help'), @('-h', 'Show help'), @('--version', 'Show version and build commit'), @('-v', 'Show version and build commit'), @('--update-check', 'Compare installed version with npm latest'), @('--doctor', 'Check updates, npm audit, and config health'),
    @('--list', 'List running windows'), @('-l', 'List running windows'), @('--tile', 'Arrange running windows in a grid'), @('--close', 'Close a PID, exact title, or all'), @('-q', 'Close a PID, exact title, or all'),
    @('--broadcast', 'Send text to local windows'), @('--broadcast-target', 'Limit Broadcast targets'), @('--broadcast-sync', 'Include the sync channel'),
    @('--dev', 'Rebuild local debug binary'), @('-d', 'Rebuild local debug binary'), @('--foreground', 'Keep launcher attached'), @('-F', 'Keep launcher attached'),
    @('--console-diagnostics', 'Print diagnostics to stderr'), @('-C', 'Print diagnostics to stderr'), @('--config', 'Use a config.toml file'), @('-c', 'Use a config.toml file'),
    @('--profile', 'Apply a named profile'), @('-p', 'Apply a named profile'), @('--profile-list', 'List named profiles'), @('--show-config', 'Print resolved config'),
    @('--config-check', 'Validate config'), @('--config-path', 'Print config path'), @('--config-example', 'Print config example'), @('--diagnostics', 'Print diagnostics report'),
    @('--open-log-dir', 'Open terminal log directory'), @('--copy-diagnostics', 'Copy diagnostics report'), @('--plugin-list', 'List local User/plugins files'), @('--plugins-list', 'Alias for --plugin-list'), @('--plugin-path', 'Print plugin directory'),
    @('--plugin-info', 'Show plugin information'), @('--plugin-uninstall', 'Remove local plugin files'), @('--plugin-search', 'Search official public plugin ports'), @('--plugin-install', 'Install a port from GitHub or --plugin-ports-dir'), @('--plugin-ports-dir', 'Install --plugin-install from a local checkout'), @('--plugin-tcp-target', 'Set one RDP or noVNC target while installing'), @('--plugin-install-file', 'Copy a trusted local .js/.ts plugin'), @('--plugin-update-all', 'Update installed official public plugins'), @('--force', 'Replace an existing plugin during install'), @('--enable', 'Enable a plugin installed by an install command'), @('--enable-plugin', 'Enable plugins'), @('--disable-plugin', 'Disable plugins'), @('--plugin-enable', 'Alias for enable-plugin'),
    @('--plugin-disable', 'Alias for disable-plugin'), @('--plugin-run', 'Invoke a registered plugin command after launch'), @('--plugin-args', 'JSON value passed to plugin-run'), @('--plugin-enable-all', 'Enable all discovered plugins'), @('--plugin-disable-all', 'Disable all plugins'),
    @('--update-config', 'Add missing config defaults'), @('--prune-config', 'Remove unsupported config settings'), @('--setup-sync', 'Configure a sync folder'),
    @('--sync-status', 'Show sync health'), @('--sync-clean', 'Remove expired sync commands'), @('--sync-diagnostics', 'Print sync diagnostics'),
    @('--self-update', 'Update an npm installation'), @('--self-update-checkout', 'Update a git checkout'), @('--update-desktop', 'Refresh desktop integration'),
    @('--shell', 'Override shell'), @('-s', 'Override shell'), @('--cwd', 'Start terminal in this directory'), @('-o', 'Start terminal in this directory'), @('--command', 'Run command after launch'), @('-e', 'Run command after launch'),
    @('--title', 'Override titlebar title'), @('-t', 'Override titlebar title'), @('--titlebar-color', 'Override titlebar color'), @('-b', 'Override titlebar color'),
    @('--reset-window-state', 'Delete saved window size'), @('-r', 'Delete saved window size'), @('--reset-config', 'Restore default config'), @('-R', 'Restore default config'),
    @('--width', 'Override window width'), @('-W', 'Override window width'), @('--height', 'Override window height'), @('-H', 'Override window height'),
    @('--size', 'Override window size'), @('-z', 'Override window size'), @('--debug-keys', 'Enable key diagnostics'), @('-k', 'Enable key diagnostics'),
    @('--plugin-activity', 'Show live plugin command/API activity in the window'), @('--opaque-terminal', 'Force an opaque WebView background for rendering diagnostics'), @('--disable-dmabuf', 'Disable Linux DMA-BUF renderer'),
    @('--completion', 'Print completion script'), @('--completion-install', 'Install persistent completion'), @('--install-completion', 'Alias for completion-install'), @('--completion-uninstall', 'Remove persistent completion'), @('--uninstall-completion', 'Alias for completion-uninstall')
  )

  $elements = @($commandAst.CommandElements | ForEach-Object { $_.Extent.Text })
  $prior = @($elements)
  if ($wordToComplete -and $prior.Count -gt 1 -and $prior[-1] -eq $wordToComplete) {
    $prior = @($prior[0..($prior.Count - 2)])
  }
  if ($prior.Count -ge 2 -and $prior[1] -eq 'workflow') {
    $workflowCommands = @('guided', 'init', 'status', 'start', 'sync-review', 'resume-review', 'resume-feedback', 'resume', 'restore', 'help')
    $workflowOptions = @('--help', '-h', '--project', '--branch', '--base', '--test', '--codex', '--locale', '--review-model', '--review-effort', '--develop-model', '--develop-effort', '--handoff', '--apply-feedback', '--no-launch', '--no-tile', '--dry-run', '--yes')
    $previousWorkflow = $prior[-1]
    $values = @()
    switch ($previousWorkflow) {
      '--locale' { $values = @('auto', 'en', 'ja') }
      { $_ -in '--review-effort', '--develop-effort' } { $values = @('default', 'low', 'medium', 'high', 'xhigh') }
      { $_ -in '--review-model', '--develop-model' } { $values = @('default') }
      { $_ -in '--branch', '--base' } {
        $project = '.'
        for ($i = 2; $i -lt $prior.Count - 1; $i++) {
          if ($prior[$i] -eq '--project') { $project = $prior[$i + 1].Trim([char[]]@(39, 34)); break }
        }
        $values = @(& git -C $project for-each-ref '--format=%(refname:short)' refs/heads refs/remotes 2>$null)
      }
      { $_ -in '--project', '--test', '--codex' } { return }
      default {
        $hasCommand = $false
        for ($i = 2; $i -lt $prior.Count; $i++) {
          if ($prior[$i] -in '--project', '--branch', '--base', '--test', '--codex', '--locale', '--review-model', '--review-effort', '--develop-model', '--develop-effort') { $i++; continue }
          if ($prior[$i] -in $workflowCommands) { $hasCommand = $true }
        }
        $values = $workflowOptions
        if (-not $hasCommand) { $values += $workflowCommands }
      }
    }
    foreach ($value in $values | Where-Object { $_.StartsWith($wordToComplete, [System.StringComparison]::OrdinalIgnoreCase) }) {
      $insertion = if ($previousWorkflow -in '--branch', '--base') { "'" + $value.Replace("'", "''") + "'" } else { $value }
      [System.Management.Automation.CompletionResult]::new($insertion, $value, 'ParameterValue', 'Workflow')
    }
    return
  }
  if ($prior.Count -eq 1 -and 'workflow' -like "$wordToComplete*") {
    [System.Management.Automation.CompletionResult]::new('workflow', 'workflow', 'ParameterValue', 'Open the agent workflow')
  }
  $previous = ''
  if ($commandAst.CommandElements.Count -gt 1) {
    $previous = $commandAst.CommandElements[$commandAst.CommandElements.Count - 2].Extent.Text
  }
  if ($previous -in '--completion', '--completion-install', '--install-completion', '--completion-uninstall', '--uninstall-completion') {
    foreach ($shell in $shells | Where-Object { $_ -like "$wordToComplete*" }) {
      [System.Management.Automation.CompletionResult]::new($shell, $shell, 'ParameterValue', "fpasoterm completion for $shell")
    }
    return
  }
  if ($previous -eq '--plugin-install') {
    $elements = @($commandAst.CommandElements | ForEach-Object { $_.Extent.Text })
    $portsDirectory = ''
    # PowerShell does not use backslash to escape a quote. Keep the two trim
    # characters as numeric chars so this completion file parses in both
    # Windows PowerShell and PowerShell 7.
    $quoteCharacters = [char[]]@(39, 34)
    for ($index = 0; $index -lt $elements.Count; $index += 1) {
      if ($elements[$index] -eq '--plugin-ports-dir' -and $index + 1 -lt $elements.Count) {
        $portsDirectory = $elements[$index + 1].Trim($quoteCharacters)
        break
      }
    }
    if ($portsDirectory -and (Test-Path -LiteralPath (Join-Path $portsDirectory 'ports'))) {
      $ports = Get-ChildItem -LiteralPath (Join-Path $portsDirectory 'ports') -Filter port.toml -File -Recurse -ErrorAction SilentlyContinue | ForEach-Object {
        $_.DirectoryName.Substring((Join-Path $portsDirectory 'ports').Length).TrimStart('\', '/') -replace '\\', '/'
      }
    } else {
      $ports = & fpasoterm --plugin-search 2>$null | ForEach-Object {
        if ($_ -match '^    install: fpasoterm --plugin-install ([^ ]+) --enable$') { $Matches[1] }
      }
    }
    foreach ($port in $ports | Where-Object { $_ -like "$wordToComplete*" }) {
      [System.Management.Automation.CompletionResult]::new($port, $port, 'ParameterValue', 'Official public plugin port')
    }
    return
  }

  foreach ($option in $options | Where-Object { $_[0] -like "$wordToComplete*" }) {
    [System.Management.Automation.CompletionResult]::new($option[0], $option[0], 'ParameterName', $option[1])
  }
}

Register-ArgumentCompleter -Native -CommandName fpasoterm, fpasoterm.cmd, fpasoterm.exe, bin/fpasoterm, .\bin\fpasoterm -ScriptBlock $fpasotermCompletion

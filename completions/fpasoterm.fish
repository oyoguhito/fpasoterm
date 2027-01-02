# Fish completion for fpasoterm. Install with: fpasoterm --completion fish | source

function __fpasoterm_public_plugin_ports
    command fpasoterm --plugin-search 2>/dev/null | string match -r -g '^    install: fpasoterm --plugin-install ([^ ]+) --enable$'
end

function __fpasoterm_local_plugin_ports
    set -l tokens (commandline -opc)
    set -l ports_dir
    for index in (seq (count $tokens))
        if test "$tokens[$index]" = '--plugin-ports-dir'
            set -l value_index (math $index + 1)
            set ports_dir $tokens[$value_index]
            break
        end
    end
    if test -n "$ports_dir" -a -d "$ports_dir/ports"
        find "$ports_dir/ports" -type f -name port.toml -print 2>/dev/null | while read -l manifest
            string replace -- "$ports_dir/ports/" '' -- $manifest | string replace -r '/port\\.toml$' ''
        end
    end
end

function __fpasoterm_plugin_install_ports
    set -l ports (__fpasoterm_local_plugin_ports)
    if test (count $ports) -gt 0
        printf '%s\n' $ports
    else
        __fpasoterm_public_plugin_ports
    end
end

complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s h -l help -d 'Show help'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s v -l version -d 'Show version and build commit'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l update-check -d 'Compare installed version with npm latest'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l doctor -d 'Check updates, npm audit, and config health'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s l -l list -d 'List running windows'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s q -l close -r -d 'Close a PID, exact title, or all'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l broadcast -r -d 'Send text to local windows'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l broadcast-target -r -d 'Limit Broadcast targets'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l broadcast-sync -d 'Include the sync channel'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s d -l dev -d 'Rebuild local debug binary'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s F -l foreground -d 'Keep launcher attached'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s C -l console-diagnostics -d 'Print diagnostics to stderr'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s c -l config -r -F -d 'Use a config.toml file'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s p -l profile -r -d 'Apply a named profile'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l profile-list -d 'List named profiles'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l show-config -d 'Print resolved config'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l config-check -d 'Validate config'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l config-path -d 'Print config path'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l config-example -d 'Print config example'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l diagnostics -d 'Print diagnostics report'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l open-log-dir -d 'Open terminal log directory'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l copy-diagnostics -d 'Copy diagnostics report'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-list -d 'List local User/plugins files'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugins-list -d 'Alias for --plugin-list'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-path -d 'Print plugin directory'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-info -r -d 'Show plugin information'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-uninstall -r -d 'Remove local plugin files'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-search -d 'Search official public plugin ports'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-install -r -a '(__fpasoterm_plugin_install_ports)' -d 'Install a public port or one from --plugin-ports-dir'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-ports-dir -r -F -d 'Install --plugin-install from this local checkout'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-tcp-target -r -d 'Set one RDP or noVNC target while installing'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-install-file -r -F -d 'Copy a trusted local .js/.ts plugin'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-update-all -d 'Update installed official public plugins'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l force -d 'Replace an existing plugin during install'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l enable -d 'Enable a plugin installed by an install command'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l enable-plugin -r -d 'Enable plugins'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l disable-plugin -r -d 'Disable plugins'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-enable -r -d 'Alias for enable-plugin'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-disable -r -d 'Alias for disable-plugin'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-run -r -d 'Invoke a registered plugin command after launch'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-args -r -d 'JSON value passed to plugin-run'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-enable-all -d 'Enable all discovered plugins'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-disable-all -d 'Disable all plugins'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l update-config -d 'Add missing config defaults'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l prune-config -d 'Remove unsupported config settings'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l setup-sync -d 'Configure a sync folder'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l sync-status -d 'Show sync health'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l sync-clean -d 'Remove expired sync commands'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l sync-diagnostics -d 'Print sync diagnostics'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l self-update -d 'Update an npm installation'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l self-update-checkout -d 'Update a git checkout'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l update-desktop -d 'Refresh desktop integration'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s s -l shell -r -d 'Override shell'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s o -l cwd -r -F -d 'Start terminal in this directory'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s e -l command -r -d 'Run command after launch'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s t -l title -r -d 'Override titlebar title'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s b -l titlebar-color -r -d 'Override titlebar color'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s r -l reset-window-state -d 'Delete saved window size'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s R -l reset-config -d 'Restore default config'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s W -l width -r -d 'Override window width'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s H -l height -r -d 'Override window height'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s z -l size -r -d 'Override window size'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -s k -l debug-keys -d 'Enable key diagnostics'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l plugin-activity -d 'Show live plugin command/API activity in the window'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l opaque-terminal -d 'Force an opaque WebView background for rendering diagnostics'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l disable-dmabuf -d 'Disable Linux DMA-BUF renderer'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l completion -r -a 'bash zsh fish powershell' -d 'Print completion script'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l completion-install -r -a 'bash zsh fish powershell' -d 'Install persistent completion'
complete -c fpasoterm -n 'not __fpasoterm_in_workflow' -l completion-uninstall -r -a 'bash zsh fish powershell' -d 'Remove persistent completion'

# The native workflow must be the first argument to fpasoterm.
function __fpasoterm_in_workflow
    set -l words (commandline -opc)
    test (count $words) -ge 2; and test "$words[2]" = workflow
end
function __fpasoterm_workflow_needs_command
    __fpasoterm_in_workflow; or return 1
    set -l words (commandline -opc)
    set -l skip 0
    for word in $words[3..-1]
        if test $skip -eq 1
            set skip 0
            continue
        end
        switch $word
            case --project --branch --base --test --codex --locale --review-model --review-effort --develop-model --develop-effort
                set skip 1
            case guided init status start sync-review resume-review resume-feedback resume restore help
                return 1
        end
    end
    return 0
end
function __fpasoterm_workflow_refs
    set -l words (commandline -opc)
    set -l project $PWD
    for i in (seq (count $words))
        if test "$words[$i]" = --project; and test $i -lt (count $words)
            set project $words[(math $i + 1)]
        end
    end
    command git -C "$project" for-each-ref --format='%(refname:short)' refs/heads refs/remotes 2>/dev/null
end
complete -c fpasoterm -n '__fish_use_subcommand' -a workflow -d 'Open the agent workflow'
complete -c fpasoterm -n __fpasoterm_workflow_needs_command -f -a 'guided init status start sync-review resume-review resume-feedback resume restore help' -d 'Workflow command'
complete -c fpasoterm -n __fpasoterm_in_workflow -s h -l help -d 'Show workflow help'
complete -c fpasoterm -n __fpasoterm_in_workflow -l project -r -F -d 'Project repository'
complete -c fpasoterm -n __fpasoterm_in_workflow -l branch -r -f -a '(__fpasoterm_workflow_refs)' -d 'Workflow branch'
complete -c fpasoterm -n __fpasoterm_in_workflow -l base -r -f -a '(__fpasoterm_workflow_refs)' -d 'Comparison base'
complete -c fpasoterm -n __fpasoterm_in_workflow -l locale -r -f -a 'auto en ja' -d 'Display language'
complete -c fpasoterm -n __fpasoterm_in_workflow -l review-effort -r -f -a 'default low medium high xhigh' -d 'Review effort'
complete -c fpasoterm -n __fpasoterm_in_workflow -l develop-effort -r -f -a 'default low medium high xhigh' -d 'Develop effort'
complete -c fpasoterm -n __fpasoterm_in_workflow -l review-model -r -f -a default -d 'Review model'
complete -c fpasoterm -n __fpasoterm_in_workflow -l develop-model -r -f -a default -d 'Develop model'
complete -c fpasoterm -n __fpasoterm_in_workflow -l codex -r -d 'Codex command'
complete -c fpasoterm -n __fpasoterm_in_workflow -l test -r -d 'Test command'
complete -c fpasoterm -n __fpasoterm_in_workflow -l handoff -d 'Prepare a feedback plan'
complete -c fpasoterm -n __fpasoterm_in_workflow -l apply-feedback -d 'Approve feedback fixes'
complete -c fpasoterm -n __fpasoterm_in_workflow -l no-launch -d 'Do not open windows'
complete -c fpasoterm -n __fpasoterm_in_workflow -l no-tile -d 'Do not tile windows'
complete -c fpasoterm -n __fpasoterm_in_workflow -l dry-run -d 'Preview actions'
complete -c fpasoterm -n __fpasoterm_in_workflow -l yes -d 'Confirm restore'

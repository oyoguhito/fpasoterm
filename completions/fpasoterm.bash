# Bash completion for fpasoterm. Install with: source <(fpasoterm --completion bash)

_fpasoterm_profile_names() {
  command fpasoterm --profile-list 2>/dev/null | sed -n 's/^  //p'
}

_fpasoterm_plugin_names() {
  command fpasoterm --plugin-list 2>/dev/null | sed -n 's/^  plugins\/\([^ ]*\).*/\1/p'
}

_fpasoterm_public_plugin_ports() {
  command fpasoterm --plugin-search 2>/dev/null \
    | sed -n 's/^    install: fpasoterm --plugin-install \([^ ]*\) --enable$/\1/p'
}

_fpasoterm_local_plugin_ports() {
  local ports_dir='' index manifest port_dir
  for ((index = 0; index < ${#COMP_WORDS[@]}; index += 1)); do
    if [[ "${COMP_WORDS[index]}" == '--plugin-ports-dir' ]]; then
      ports_dir="${COMP_WORDS[index + 1]}"
      break
    fi
  done
  [[ -n "$ports_dir" && -d "$ports_dir/ports" ]] || return

  while IFS= read -r manifest; do
    port_dir="${manifest%/port.toml}"
    printf '%s\n' "${port_dir#"$ports_dir"/ports/}"
  done < <(find "$ports_dir/ports" -type f -name port.toml -print 2>/dev/null)
}

_fpasoterm_plugin_install_ports() {
  local local_ports
  local_ports="$(_fpasoterm_local_plugin_ports)"
  if [[ -n "$local_ports" ]]; then
    printf '%s\n' "$local_ports"
  else
    _fpasoterm_public_plugin_ports
  fi
}

_fpasoterm() {
  local cur prev options
  cur="${COMP_WORDS[COMP_CWORD]}"
  prev="${COMP_WORDS[COMP_CWORD - 1]}"
  if [[ ${COMP_WORDS[1]} == workflow ]]; then
    _fpasoterm_workflow
    return
  fi
  options='-h --help -v --version --update-check --doctor -l --list --tile -q --close --broadcast --broadcast-target --broadcast-sync -d --dev -F --foreground -C --console-diagnostics -c --config -p --profile --profile-list --show-config --config-check --config-path --config-example --diagnostics --open-log-dir --copy-diagnostics --plugin-list --plugins-list --plugin-path --plugin-info --plugin-uninstall --plugin-search --plugin-install --plugin-ports-dir --plugin-tcp-target --plugin-install-file --plugin-update-all --force --enable --plugin-run --plugin-args --update-config --prune-config --setup-sync --sync-status --sync-clean --sync-diagnostics --self-update --self-update-checkout --update-desktop -s --shell -o --cwd -e --command -t --title -b --titlebar-color -r --reset-window-state -R --reset-config --enable-plugin --disable-plugin --plugin-enable-all --plugin-disable-all --plugin-enable --plugin-disable -W --width -H --height -z --size -k --debug-keys --plugin-activity --opaque-terminal --disable-dmabuf --completion --completion-install --completion-uninstall'

  case "$prev" in
    --completion|--completion-install|--completion-uninstall)
      COMPREPLY=( $(compgen -W 'bash zsh fish powershell' -- "$cur") )
      return
      ;;
    --profile|-p)
      COMPREPLY=( $(compgen -W "$(_fpasoterm_profile_names)" -- "$cur") )
      return
      ;;
    --enable-plugin|--disable-plugin|--plugin-enable|--plugin-disable|--plugin-info|--plugin-uninstall)
      COMPREPLY=( $(compgen -W "$(_fpasoterm_plugin_names)" -- "$cur") )
      return
      ;;
    --plugin-install)
      COMPREPLY=( $(compgen -W "$(_fpasoterm_plugin_install_ports)" -- "$cur") )
      return
      ;;
    --plugin-ports-dir|--plugin-tcp-target|--plugin-install-file)
      COMPREPLY=( $(compgen -f -- "$cur") )
      return
      ;;
    --config|-c|--cwd|-o)
      COMPREPLY=( $(compgen -f -- "$cur") )
      return
      ;;
    --shell|-s)
      COMPREPLY=( $(compgen -c -- "$cur") )
      return
      ;;
    --close|-q|--broadcast-target)
      COMPREPLY=( $(compgen -W "all $(command fpasoterm --list 2>/dev/null | awk '{print $1}')" -- "$cur") )
      return
      ;;
  esac

  [[ $COMP_CWORD -eq 1 ]] && options="workflow $options"
  COMPREPLY=( $(compgen -W "$options" -- "$cur") )
}

_fpasoterm_unquote_path() {
  local input=$1 output='' quote='' c next i
  for ((i=0; i<${#input}; i++)); do
    c=${input:i:1}
    if [[ $quote == "'" ]]; then
      if [[ $c == "'" ]]; then quote=''; else output+=$c; fi
    elif [[ $quote == '"' ]]; then
      if [[ $c == '"' ]]; then quote=''
      elif [[ $c == '\' && $((i+1)) -lt ${#input} ]]; then
        next=${input:i+1:1}
        if [[ $next == '$' || $next == '`' || $next == '"' || $next == '\' ]]; then output+=$next; ((i++)); else output+=$c; fi
      else output+=$c; fi
    elif [[ $c == "'" || $c == '"' ]]; then quote=$c
    elif [[ $c == '\' && $((i+1)) -lt ${#input} ]]; then ((i++)); output+=${input:i:1}
    else output+=$c; fi
  done
  [[ -z $quote ]] || return 1
  REPLY=$output
}

_fpasoterm_workflow() {
  local cur="${COMP_WORDS[COMP_CWORD]}" prev="${COMP_WORDS[COMP_CWORD - 1]}" project="$PWD" index candidate seen_command=0
  local commands='guided init status start sync-review resume-review resume-feedback resume restore help'
  local options='-h --help --project --branch --base --test --codex --locale --review-model --review-effort --develop-model --develop-effort --handoff --apply-feedback --no-launch --no-tile --dry-run --yes'
  for ((index = 2; index < COMP_CWORD; index++)); do
    case ${COMP_WORDS[index]} in
      --project)
        ((index++))
        if ((index < COMP_CWORD)); then
          _fpasoterm_unquote_path "${COMP_WORDS[index]}" || return
          project=$REPLY
          case ${COMP_WORDS[index]} in
            '~'|'~/'*) [[ -z ${HOME:-} ]] || project=$HOME${REPLY:1} ;;
          esac
        fi ;;
      --branch|--base|--test|--codex|--locale|--review-model|--review-effort|--develop-model|--develop-effort) ((index++)) ;;
      guided|init|status|start|sync-review|resume-review|resume-feedback|resume|restore|help) seen_command=1 ;;
    esac
  done
  case "$prev" in
    --project)
      COMPREPLY=()
      while IFS= read -r candidate; do COMPREPLY+=("$candidate"); done < <(compgen -d -- "$cur")
      compopt -o filenames 2>/dev/null || :
      return ;;
    --branch|--base)
      COMPREPLY=()
      while IFS= read -r candidate; do
        if [[ $candidate == "$cur"* ]]; then
          printf -v candidate '%q' "$candidate"
          COMPREPLY+=("$candidate")
        fi
      done < <(git -C "$project" for-each-ref --format='%(refname:short)' refs/heads refs/remotes 2>/dev/null)
      compopt -o filenames 2>/dev/null || :
      return ;;
    --locale) COMPREPLY=( $(compgen -W 'auto en ja' -- "$cur") ); return ;;
    --review-effort|--develop-effort) COMPREPLY=( $(compgen -W 'default low medium high xhigh' -- "$cur") ); return ;;
    --review-model|--develop-model) COMPREPLY=( $(compgen -W 'default' -- "$cur") ); return ;;
    --codex) COMPREPLY=( $(compgen -c -- "$cur") ); return ;;
    --test) COMPREPLY=(); return ;;
  esac
  ((seen_command)) && commands=''
  COMPREPLY=( $(compgen -W "$commands $options" -- "$cur") )
}

complete -F _fpasoterm fpasoterm bin/fpasoterm ./bin/fpasoterm

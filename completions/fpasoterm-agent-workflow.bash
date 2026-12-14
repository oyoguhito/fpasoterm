# Bash completion for fpasoterm-agent-workflow.
# Install with: source <(fpasoterm-agent-workflow --completion bash)

_fpasoterm_agent_workflow_project() {
  local index
  for ((index = 0; index < ${#COMP_WORDS[@]}; index += 1)); do
    if [[ "${COMP_WORDS[index]}" == '--project' ]]; then
      printf '%s\n' "${COMP_WORDS[index + 1]}"
      return
    fi
  done
  pwd
}

_fpasoterm_agent_workflow_refs() {
  local project
  project="$(_fpasoterm_agent_workflow_project)"
  command git -C "$project" for-each-ref --format='%(refname:short)' refs/heads refs/remotes 2>/dev/null
}

_fpasoterm_agent_workflow() {
  local cur prev command options
  cur="${COMP_WORDS[COMP_CWORD]}"
  prev="${COMP_WORDS[COMP_CWORD - 1]}"
  command="${COMP_WORDS[1]}"
  options='-h --help --project --branch --base --test --terminal --codex --locale --completion --completion-install --completion-uninstall --handoff --no-launch --no-tile --dry-run --yes'

  case "$prev" in
    --project)
      COMPREPLY=( $(compgen -d -- "$cur") )
      return
      ;;
    --branch|--base)
      COMPREPLY=( $(compgen -W "$(_fpasoterm_agent_workflow_refs)" -- "$cur") )
      return
      ;;
    --locale)
      COMPREPLY=( $(compgen -W 'auto en ja' -- "$cur") )
      return
      ;;
    --completion|--completion-install|--completion-uninstall)
      COMPREPLY=( $(compgen -W 'bash zsh fish powershell' -- "$cur") )
      return
      ;;
    --terminal|--codex)
      COMPREPLY=( $(compgen -c -- "$cur") )
      return
      ;;
  esac

  if [[ "$COMP_CWORD" -eq 1 ]]; then
    COMPREPLY=( $(compgen -W 'guided init status start sync-review resume-review resume-feedback resume restore help' -- "$cur") )
    return
  fi
  COMPREPLY=( $(compgen -W "$options" -- "$cur") )
}

complete -F _fpasoterm_agent_workflow fpasoterm-agent-workflow bin/fpasoterm-agent-workflow ./bin/fpasoterm-agent-workflow

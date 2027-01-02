#!/usr/bin/env node

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.resolve(__dirname, '..', '..');
const pkg = require(path.join(root, 'package.json'));
const lock = require(path.join(root, 'package-lock.json'));
assert.equal(pkg.bin['fpasoterm-agent-workflow'], undefined);
assert.equal(lock.packages[''].bin['fpasoterm-agent-workflow'], undefined);
for (const name of ['fpasoterm.bash', '_fpasoterm', 'fpasoterm.fish', 'fpasoterm.ps1']) {
  const source = fs.readFileSync(path.join(root, 'completions', name), 'utf8');
  for (const value of ['workflow', 'resume-feedback', 'apply-feedback', 'develop-effort']) {
    assert.ok(source.includes(value), `${name} includes ${value}`);
  }
}
if (process.platform !== 'win32') {
  const script = `
source completions/fpasoterm.bash
git init -q "$TEST_PROJECT" || exit 1
git -C "$TEST_PROJECT" -c user.name=Test -c user.email=test@example.invalid commit --allow-empty -qm base || exit 1
git -C "$TEST_PROJECT" branch -M main || exit 1
check() {
  local expected=$1
  shift
  COMP_WORDS=(fpasoterm "$@")
  COMP_CWORD=$((\${#COMP_WORDS[@]} - 1))
  _fpasoterm
  printf '%s\\n' "\${COMPREPLY[@]}" | command grep -Fx -- "$expected" >/dev/null || exit 1
}
check workflow wor
check --profile --pro
check resume-feedback workflow resume-f
check --apply-feedback workflow sync-review --apply
check ja workflow status --locale j
check high workflow --review-effort h
check main workflow --project "$TEST_PROJECT" --base ma
HOME="$TEST_PROJECT" check main workflow --project '~/' --branch ma
mkdir -p "$TEST_PROJECT/dir with spaces"
check "$TEST_PROJECT/dir with spaces" workflow --project "$TEST_PROJECT/dir"
git init -q "$TEST_PROJECT/dir with spaces" || exit 1
git -C "$TEST_PROJECT/dir with spaces" -c user.name=Test -c user.email=test@example.invalid commit --allow-empty -qm base || exit 1
git -C "$TEST_PROJECT/dir with spaces" branch -M main || exit 1
quoted="'$TEST_PROJECT/dir with spaces'"
doublequoted='"'"$TEST_PROJECT/dir with spaces"'"'
escaped="$TEST_PROJECT/dir\\\\ with\\\\ spaces"
check main workflow --project "$quoted" --base ma
check main workflow --project "$doublequoted" --base ma
check main workflow --project "$escaped" --base ma
HOME="$TEST_PROJECT" check main workflow --project '~/dir\\ with\\ spaces' --base ma
git -C "$TEST_PROJECT" update-ref 'refs/remotes/origin/$(fpasoterm_marker)' HEAD || exit 1
printf -v escaped_ref '%q' 'origin/$(fpasoterm_marker)'
check "$escaped_ref" workflow --project "$TEST_PROJECT" --branch 'origin/$'
[[ ! -e "$TEST_PROJECT/executed" ]] || exit 1
COMP_WORDS=(fpasoterm workflow status res)
COMP_CWORD=3
_fpasoterm
[[ " \${COMPREPLY[*]} " != *" resume "* ]] || exit 1
`;
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'fpasoterm-completion-test-'));
  try {
    fs.writeFileSync(path.join(repo, 'fpasoterm_marker'), '#!/bin/sh\ntouch "$TEST_PROJECT/executed"\n', { mode: 0o755 });
    const result = spawnSync('bash', ['-c', script], {
      cwd: root,
      env: { ...process.env, TEST_PROJECT: repo, PATH: `${repo}${path.delimiter}${process.env.PATH}` },
      encoding: 'utf8',
    });
    assert.equal(result.status, 0, `${result.error || ''}\n${result.stderr}`);
  } finally {
    fs.rmSync(repo, { recursive: true, force: true });
  }
  const interactive = spawnSync('python3', [path.join(__dirname, 'bash-completion-readline.py')], {
    cwd: root,
    encoding: 'utf8',
  });
  assert.equal(interactive.status, 0, `${interactive.error || ''}\n${interactive.stderr}`);
}
console.log('workflow completion tests passed');

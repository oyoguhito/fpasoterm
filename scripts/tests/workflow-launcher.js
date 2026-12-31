#!/usr/bin/env node
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const root = path.resolve(__dirname, '..', '..');
if (process.platform !== 'win32') {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'fpasoterm-workflow-forward-'));
  try {
    const nativeStub = path.join(temporary, 'native-workflow-stub');
    fs.writeFileSync(nativeStub, '#!/usr/bin/env node\nlet input = ""; process.stdin.on("data", c => input += c); process.stdin.on("end", () => { process.stdout.write(JSON.stringify({args: process.argv.slice(2), input})); process.exitCode = 7; });\n', { mode: 0o755 });
    const forwarded = spawnSync(process.execPath, [path.join(root, 'bin', 'fpasoterm'), 'workflow', 'guided', '--locale', 'ja'], {
      env: { ...process.env, FPASOTERM_TAURI_BIN: nativeStub }, encoding: 'utf8', input: '10\n',
    });
    assert.ifError(forwarded.error);
    assert.equal(forwarded.status, 7, forwarded.stderr);
    assert.deepEqual(JSON.parse(forwarded.stdout), { args: ['workflow', 'guided', '--locale', 'ja'], input: '10\n' });
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
}
console.log('workflow launcher test passed');

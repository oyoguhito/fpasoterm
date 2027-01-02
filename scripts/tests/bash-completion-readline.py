#!/usr/bin/env python3
"""Exercise inserted Bash completion text through Readline and shell parsing."""
import os
import pathlib
import pty
import select
import subprocess
import tempfile
import time

ROOT = pathlib.Path(__file__).resolve().parents[2]
with tempfile.TemporaryDirectory(prefix="fpasoterm-readline-") as temporary:
    directory = pathlib.Path(temporary)
    repo = directory / "project"
    repo.mkdir()
    subprocess.run(["git", "init", "-q", str(repo)], check=True)
    subprocess.run(["git", "-C", str(repo), "-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "--allow-empty", "-qm", "base"], check=True)
    for name in ["safe&marker", "inj$(marker)"]:
        subprocess.run(["git", "-C", str(repo), "update-ref", "refs/heads/" + name, "HEAD"], check=True)
    env = os.environ.copy()
    env.update(TERM="dumb", PS1="READY> ", TEST_PROJECT=str(repo), ARG_OUTPUT=str(directory / "args"), MARKER=str(directory / "executed"))
    pid, master = pty.fork()
    if pid == 0:
        os.chdir(ROOT)
        os.execvpe("bash", ["bash", "--noprofile", "--norc", "-i"], env)
    def until_prompt():
        output = bytearray()
        deadline = time.monotonic() + 15
        while b"READY> " not in output:
            if time.monotonic() >= deadline:
                raise AssertionError(f"Bash prompt timed out: {output!r}")
            ready, _, _ = select.select([master], [], [], 0.2)
            if ready:
                output.extend(os.read(master, 65536))
        return output
    try:
        until_prompt()
        os.write(master, b"set +o history; source completions/fpasoterm.bash; fpasoterm() { printf '%s\\0' \"$@\" > \"$ARG_OUTPUT\"; }; marker() { : > \"$MARKER\"; }\n")
        until_prompt()
        for prefix, expected in [(b"safe", b"safe&marker"), (b"inj", b"inj$(marker)")]:
            output = directory / "args"
            output.unlink(missing_ok=True)
            os.write(master, b'fpasoterm workflow --project ' + str(repo).encode() + b' --branch ' + prefix + b'\t\n')
            terminal_output = until_prompt()
            if not output.exists():
                raise AssertionError((prefix, terminal_output))
            args = output.read_bytes().split(b"\0")
            assert args == [b"workflow", b"--project", str(repo).encode(), b"--branch", expected, b""], args
            assert not (directory / "executed").exists(), "completion executed shell syntax"
        os.write(master, b"exit\n")
    finally:
        os.close(master)
        try:
            os.kill(pid, 15)
        except ProcessLookupError:
            pass
        os.waitpid(pid, 0)
print("Bash Readline completion tests passed")

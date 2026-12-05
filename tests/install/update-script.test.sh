#!/bin/bash
# Tests install/5-restart-site.sh (CAP-12) with stubbed sudo, git, npm, systemctl and journalctl.
# Run it only through tests/install/run-in-container.sh: it never touches a real service, but the
# script under test expects a host-like environment and must not run on the live host.
set -uo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SCRIPT="$HERE/../../install/5-restart-site.sh"
PORT=18080
WORK="$(mktemp -d)"
trap 'kill_server; rm -rf "$WORK"' EXIT

mkdir -p "$WORK/bin" "$WORK/home/.nvm" "$WORK/home/titful-org"
: > "$WORK/home/.nvm/nvm.sh"

# The "web" user: insist on `-u web -H`, then run the heredoc script under a fake HOME.
cat > "$WORK/bin/sudo" <<'STUB'
#!/bin/bash
echo "sudo $*" >> "$CALLS"
[ "$1 $2 $3" = "-u web -H" ] || exit 99
shift 3
[ "$1" = bash ] || exit 98
HOME="$FAKE_HOME" exec "$@"
STUB

cat > "$WORK/bin/git" <<'STUB'
#!/bin/bash
echo "git $*" >> "$CALLS"
[ "$1" = pull ] && exit "${FAKE_PULL_EXIT:-0}"
exit 0
STUB

cat > "$WORK/bin/npm" <<'STUB'
#!/bin/bash
echo "npm $*" >> "$CALLS"
if [ "$1" = ci ]; then exit "${FAKE_CI_EXIT:-0}"; fi
if [ "$1" = run ] && [ "$2" = build ]; then exit "${FAKE_BUILD_EXIT:-0}"; fi
exit 0
STUB

cat > "$WORK/bin/journalctl" <<'STUB'
#!/bin/bash
echo "fake journal line"
exit "${FAKE_STATUS_EXIT:-0}"
STUB

# systemctl restart starts the fake site, depending on FAKE_SERVER: ok, error, slow or none.
# FAKE_STATUS_EXIT makes `status` (and journalctl) exit non-zero, as a crashed service does.
cat > "$WORK/bin/systemctl" <<'STUB'
#!/bin/bash
echo "systemctl $*" >> "$CALLS"
case "$1" in
  restart)
    [ "${FAKE_RESTART_EXIT:-0}" -ne 0 ] && exit "$FAKE_RESTART_EXIT"
    [ "${FAKE_SERVER:-none}" = none ] && exit 0
    python3 "$SERVER_PY" "${FAKE_PORT:-$PORT}" "$FAKE_SERVER" >/dev/null 2>&1 </dev/null &
    echo $! > "$SERVER_PID"
    ;;
  *) echo "fake status"; exit "${FAKE_STATUS_EXIT:-0}" ;;
esac
exit 0
STUB

cat > "$WORK/server.py" <<'PY'
import sys, time
from http.server import BaseHTTPRequestHandler, HTTPServer

port, mode = int(sys.argv[1]), sys.argv[2]
if mode == "slow":
    time.sleep(2)

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(500 if mode == "error" else 200)
        self.end_headers()
        self.wfile.write(b"site")
    def log_message(self, *args):
        pass

HTTPServer(("127.0.0.1", port), Handler).serve_forever()
PY

chmod +x "$WORK"/bin/*

export PATH="$WORK/bin:$PATH"
export FAKE_HOME="$WORK/home"
export CALLS="$WORK/calls.log"
export SERVER_PY="$WORK/server.py"
export SERVER_PID="$WORK/server.pid"
export PORT
export HEALTH_URL="http://127.0.0.1:$PORT/"

# Stop the fake site and wait until it is gone, so the next case never meets a dying server.
kill_server() {
    [ -f "$SERVER_PID" ] || return 0
    local pid
    pid="$(cat "$SERVER_PID")"
    kill "$pid" 2>/dev/null
    while kill -0 "$pid" 2>/dev/null; do sleep 0.1; done
    rm -f "$SERVER_PID"
}

failures=0
CURRENT=""
OUT="$WORK/stdout.log"
ERR="$WORK/stderr.log"
ALL="$WORK/all.log"

check_failed() {
    echo "FAIL - $CURRENT: $1"
    failures=$((failures + 1))
}

reset_env() {
    unset FAKE_PULL_EXIT FAKE_CI_EXIT FAKE_BUILD_EXIT FAKE_RESTART_EXIT FAKE_SERVER FAKE_STATUS_EXIT FAKE_PORT NO_HEALTH_URL
    export HEALTH_TIMEOUT=3
}

# run_case NAME zero|nonzero -- run the script with the FAKE_* variables the caller set.
# NO_HEALTH_URL=1 runs it without HEALTH_URL, so the script's own defaults apply.
run_case() {
    CURRENT="$1"
    local expect="$2" status
    : > "$CALLS"
    kill_server
    if [ -n "${NO_HEALTH_URL:-}" ]; then
        env -u HEALTH_URL bash "$SCRIPT" > "$OUT" 2> "$ERR"
    else
        bash "$SCRIPT" > "$OUT" 2> "$ERR"
    fi
    status=$?
    cat "$OUT" "$ERR" > "$ALL"
    if [ "$expect" = zero ] && [ "$status" -ne 0 ]; then
        check_failed "exit status $status, expected 0"
        sed 's/^/       | /' "$ALL"
    elif [ "$expect" = nonzero ] && [ "$status" -eq 0 ]; then
        check_failed "exit status 0, expected non-zero"
    else
        echo "ok   - $CURRENT"
    fi
}

# Both streams, unless noted.
expect_output() {
    grep -Eq -- "$1" "$ALL" || { check_failed "output lacks /$1/"; sed 's/^/       | /' "$ALL"; }
}

expect_no_output() {
    ! grep -Eq -- "$1" "$ALL" || check_failed "output has /$1/"
}

expect_stderr() {
    grep -Eq -- "$1" "$ERR" || check_failed "stderr lacks /$1/"
}

expect_no_stderr() {
    ! grep -Eq -- "$1" "$ERR" || check_failed "stderr has /$1/"
}

expect_last_stdout_line() {
    tail -n 1 "$OUT" | grep -Eq -- "$1" || check_failed "last stdout line is not /$1/"
}

expect_call() {
    grep -Eq -- "$1" "$CALLS" || check_failed "missing call /$1/"
}

expect_no_call() {
    ! grep -Eq -- "$1" "$CALLS" || check_failed "unexpected call /$1/"
}

# expect_call_order A B C... -- the calls appear in this order (each a fixed string).
expect_call_order() {
    local previous=0 line
    for call in "$@"; do
        line="$(grep -nFx -- "$call" "$CALLS" | head -n 1 | cut -d: -f1)"
        if [ -z "$line" ] || [ "$line" -le "$previous" ]; then
            check_failed "call '$call' missing or out of order"
            return
        fi
        previous="$line"
    done
}

reset_env
FAKE_SERVER=ok run_case "good update" zero
expect_output '^Update succeeded'
expect_last_stdout_line '^Update succeeded'
expect_no_stderr 'Update failed'
expect_call 'sudo -u web -H bash'
expect_call_order 'git pull --ff-only' 'npm ci' 'npm run build' 'systemctl restart titful-org-sveltekit'

reset_env
FAKE_BUILD_EXIT=1 FAKE_SERVER=ok run_case "build fails" nonzero
expect_stderr 'Update failed: update or build'
expect_no_output 'Update succeeded'
expect_no_call 'systemctl restart'

reset_env
FAKE_PULL_EXIT=1 FAKE_SERVER=ok run_case "pull fails" nonzero
expect_stderr 'Update failed: update or build'
expect_no_output 'Update succeeded'
expect_no_call 'systemctl restart'

reset_env
FAKE_CI_EXIT=1 FAKE_SERVER=ok run_case "npm ci fails" nonzero
expect_stderr 'Update failed: update or build'
expect_no_output 'Update succeeded'
expect_no_call 'systemctl restart'

# A crashed service makes `systemctl status` and journalctl exit non-zero; the message must still print.
reset_env
FAKE_RESTART_EXIT=1 FAKE_STATUS_EXIT=3 run_case "restart fails" nonzero
expect_stderr 'Update failed: restart'
expect_output 'fake status'
expect_output 'fake journal line'
expect_no_output 'Update succeeded'

reset_env
FAKE_SERVER=none FAKE_STATUS_EXIT=3 run_case "startup fails" nonzero
expect_stderr 'Update failed: no HTTP answer'
expect_output 'fake status'
expect_output 'fake journal line'
expect_no_output 'Update succeeded'

reset_env
FAKE_SERVER=error run_case "site answers 500" nonzero
expect_stderr 'Update failed: no HTTP answer'
expect_no_output 'Update succeeded'

reset_env
HEALTH_TIMEOUT=10 FAKE_SERVER=slow run_case "slow start" zero
expect_output '^Update succeeded'

# The script's own default URL is the service's host and port (127.0.0.1:3000).
reset_env
NO_HEALTH_URL=1 FAKE_PORT=3000 FAKE_SERVER=ok run_case "default health URL" zero
expect_output '^Update succeeded: http://127\.0\.0\.1:3000/'

if [ "$failures" -ne 0 ]; then
    echo "$failures check(s) failed"
    exit 1
fi
echo "all update-script cases passed"

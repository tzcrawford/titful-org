#!/bin/bash
# Tests install/0, 3 and 4 (CAP-13: reinstalls keep HTTPS) with stubbed nginx, systemctl, dig,
# curl, certbot, apt, su, sudo, id, adduser and usermod, and a fake nginx directory.
# Run it only through tests/install/run-in-container.sh. It never calls the real commands,
# but it must not run on the live host.
set -uo pipefail

if [ -z "${IN_TEST_CONTAINER:-}" ]; then
    echo "Run this through tests/install/run-in-container.sh, never on the live host." >&2
    exit 2
fi

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INSTALL="$HERE/../../install"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

mkdir -p "$WORK/bin"

# Stubs that only log their call and succeed.
for name in apt adduser usermod su sudo certbot; do
    cat > "$WORK/bin/$name" <<'STUB'
#!/bin/bash
echo "$(basename "$0") $*" >> "$CALLS"
exit 0
STUB
done

# `id web` succeeds, so script 1 skips adduser.
cat > "$WORK/bin/id" <<'STUB'
#!/bin/bash
exit 0
STUB

# nginx -t and systemctl log their calls; a TLS config in the fake nginx directory is untouched by them.
for name in nginx systemctl; do
    cat > "$WORK/bin/$name" <<'STUB'
#!/bin/bash
echo "$(basename "$0") $*" >> "$CALLS"
exit 0
STUB
done

# dig answers from FAKE_ROOT_IP and FAKE_WWW_IP (empty means "not found").
cat > "$WORK/bin/dig" <<'STUB'
#!/bin/bash
echo "dig $*" >> "$CALLS"
case "$*" in
  *www.titful.org*) [ -n "${FAKE_WWW_IP:-}" ] && echo "$FAKE_WWW_IP" ;;
  *) [ -n "${FAKE_ROOT_IP:-}" ] && echo "$FAKE_ROOT_IP" ;;
esac
exit 0
STUB

# curl answers the public-IP lookup with FAKE_PUBLIC_IP, and succeeds for anything else (script 5's health check).
cat > "$WORK/bin/curl" <<'STUB'
#!/bin/bash
echo "curl $*" >> "$CALLS"
case "$*" in
  *api.ipify.org*) echo "${FAKE_PUBLIC_IP:-203.0.113.7}" ;;
esac
exit 0
STUB

chmod +x "$WORK"/bin/*

export PATH="$WORK/bin:$PATH"
export CALLS="$WORK/calls.log"
export NGINX_DIR="$WORK/nginx"
export SYSTEMD_DIR="$WORK/systemd"

SITE="$NGINX_DIR/sites-available/titful-org-sveltekit-nginx"
ENABLED="$NGINX_DIR/sites-enabled/titful-org-sveltekit-nginx"
OUT="$WORK/stdout.log"
ERR="$WORK/stderr.log"
ALL="$WORK/all.log"
LIVE_TLS="$WORK/live-tls.conf"
STATUS=0

# What Certbot leaves in the live file: the HTTP server block plus HTTPS lines.
cat > "$LIVE_TLS" <<'CONF'
server {
    server_name titful.org www.titful.org;
    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/titful.org/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/titful.org/privkey.pem; # managed by Certbot
    location / { proxy_pass http://127.0.0.1:3000; }
}
server {
    listen 80;
    server_name titful.org www.titful.org;
    return 301 https://$host$request_uri; # managed by Certbot
}
CONF

failures=0
CURRENT=""

check_failed() {
    echo "FAIL - $CURRENT: $1"
    failures=$((failures + 1))
}

# begin NAME [tls] -- a fresh fake host: empty nginx and systemd directories, DNS ready.
# With "tls", the live site config is the Certbot-edited one.
begin() {
    CURRENT="$1"
    rm -rf "$NGINX_DIR" "$SYSTEMD_DIR"
    mkdir -p "$NGINX_DIR/sites-available" "$NGINX_DIR/sites-enabled" "$SYSTEMD_DIR"
    : > "$NGINX_DIR/sites-enabled/default"
    [ "${2:-}" = tls ] && cp "$LIVE_TLS" "$SITE"
    : > "$CALLS"
    : > "$OUT"
    : > "$ERR"
    export FAKE_PUBLIC_IP=203.0.113.7 FAKE_ROOT_IP=203.0.113.7 FAKE_WWW_IP=203.0.113.7
    CASE_FAILURES_BEFORE="$failures"
}

dns_not_ready() {
    export FAKE_WWW_IP=198.51.100.9
}

# run SCRIPT [ARGS...] -- run an install script, appending to the case's stdout and stderr.
run() {
    local script="$1"
    shift
    bash "$INSTALL/$script" "$@" >> "$OUT" 2>> "$ERR"
    STATUS=$?
    cat "$OUT" "$ERR" > "$ALL"
}

expect_status() {
    [ "$STATUS" -eq "$1" ] || { check_failed "exit status $STATUS, expected $1"; sed 's/^/       | /' "$ALL"; }
}

expect_nonzero() {
    [ "$STATUS" -ne 0 ] || check_failed "exit status 0, expected non-zero"
}

end() {
    [ "$failures" -eq "$CASE_FAILURES_BEFORE" ] && echo "ok   - $CURRENT"
}

expect_stderr() {
    grep -Eq -- "$1" "$ERR" || { check_failed "stderr lacks /$1/"; sed 's/^/       | /' "$ERR"; }
}

expect_stdout() {
    grep -Eq -- "$1" "$OUT" || { check_failed "stdout lacks /$1/"; sed 's/^/       | /' "$OUT"; }
}

expect_call() {
    grep -Eq -- "$1" "$CALLS" || check_failed "missing call /$1/"
}

expect_no_call() {
    ! grep -Eq -- "$1" "$CALLS" || check_failed "unexpected call /$1/"
}

expect_no_calls() {
    [ ! -s "$CALLS" ] || { check_failed "unexpected calls"; sed 's/^/       | /' "$CALLS"; }
}

# The live config is the Certbot-edited one, byte for byte.
expect_tls_kept() {
    cmp -s "$SITE" "$LIVE_TLS" || check_failed "live config changed"
    grep -q '^[[:space:]]*ssl_certificate ' "$SITE" || check_failed "ssl_certificate line is gone"
}

expect_http_config() {
    cmp -s "$SITE" "$INSTALL/titful-org-sveltekit-nginx" || check_failed "live config is not the HTTP-only template"
}

# Fresh install, DNS ready.
begin "fresh install, DNS ready"
run 3-root-service-setup.sh
expect_status 0
expect_http_config
[ -L "$ENABLED" ] || check_failed "site is not enabled"
[ ! -e "$NGINX_DIR/sites-enabled/default" ] || check_failed "default site still enabled"
[ -f "$SYSTEMD_DIR/titful-org-sveltekit.service" ] || check_failed "service unit not installed"
run 4-ssl-setup.sh
expect_status 0
expect_call 'certbot .*--redirect'
expect_call '^certbot .*-d titful\.org -d www\.titful\.org'
end

# A comment or ssl_certificate_key alone is not TLS: the template replaces the file.
begin "live config only mentions ssl_certificate in a comment or as ssl_certificate_key"
{
    cat "$INSTALL/titful-org-sveltekit-nginx"
    echo "# ssl_certificate /etc/letsencrypt/live/titful.org/fullchain.pem;"
    echo "ssl_certificate_key /etc/letsencrypt/live/titful.org/privkey.pem;"
} > "$SITE"
run 3-root-service-setup.sh
expect_status 0
expect_http_config
end

# Rerun, TLS present, DNS ready.
begin "rerun, TLS present, DNS ready" tls
run 3-root-service-setup.sh
expect_status 0
expect_tls_kept
expect_call '^nginx -t'
expect_call '^systemctl reload nginx'
expect_stdout 'already has TLS'
run 4-ssl-setup.sh
expect_status 0
expect_call 'certbot .*--redirect'
expect_tls_kept
end

# Rerun, TLS present, DNS not ready.
begin "rerun, TLS present, DNS not ready" tls
dns_not_ready
run 3-root-service-setup.sh
expect_status 0
run 4-ssl-setup.sh
expect_status 1
expect_tls_kept
expect_stderr 'DNS is not ready'
expect_stderr '198\.51\.100\.9'
expect_stderr '--http-only'
expect_no_call '^certbot'
expect_no_call '^apt'
end

# Fresh install, DNS not ready.
begin "fresh install, DNS not ready"
dns_not_ready
run 3-root-service-setup.sh
run 4-ssl-setup.sh
expect_status 1
expect_stderr 'DNS is not ready'
expect_stderr 'www\.titful\.org: +198\.51\.100\.9'
expect_stderr 'Server: +203\.0\.113\.7'
expect_stderr '4-ssl-setup\.sh --http-only'
expect_no_call '^certbot'
expect_no_call '^apt'
end

# Only the root record is wrong: www and the server agree.
begin "fresh install, root DNS record wrong only"
export FAKE_ROOT_IP=198.51.100.9
run 4-ssl-setup.sh
expect_status 1
expect_stderr 'DNS is not ready'
expect_no_call '^certbot'
expect_no_call '^apt'
end

# DNS not found at all (empty dig answers) also fails.
begin "fresh install, DNS records missing"
FAKE_ROOT_IP="" FAKE_WWW_IP="" run 4-ssl-setup.sh
expect_status 1
expect_stderr 'not found'
expect_no_call '^certbot'
end

# HTTP-only chosen, no live TLS.
begin "HTTP-only chosen"
run 3-root-service-setup.sh
run 4-ssl-setup.sh --http-only
expect_status 0
expect_stdout 'HTTP-only'
expect_http_config
expect_no_call '^certbot'
expect_no_call '^dig'
expect_no_call '^apt'
end

# HTTP-only chosen, TLS present.
begin "HTTP-only chosen, TLS present" tls
dns_not_ready
run 3-root-service-setup.sh
run 4-ssl-setup.sh --http-only
expect_status 0
expect_stdout 'TLS.* stays'
expect_tls_kept
expect_no_call '^certbot'
expect_no_call '^dig'
end

# Full install, DNS not ready: script 4 fails the run and script 5 never runs.
begin "full install, DNS not ready"
dns_not_ready
run 0-full-install.sh
expect_nonzero
expect_stderr 'DNS is not ready'
expect_call '^nginx -t'
expect_no_call '^sudo'
expect_no_call '^certbot'
end

# Full install, DNS ready: all five scripts run.
begin "full install, DNS ready"
run 0-full-install.sh
expect_status 0
expect_call '^certbot .*--redirect'
expect_call '^apt update'
expect_call '^su - web'
expect_call '^sudo -u web'
end

# Full install, TLS present, DNS not ready: the config survives and the run still fails.
begin "full install, TLS present, DNS not ready" tls
dns_not_ready
run 0-full-install.sh
expect_nonzero
expect_tls_kept
expect_no_call '^sudo'
end

# Full install, HTTP-only: script 4 gets the flag, and script 5 runs.
begin "full install, HTTP-only"
dns_not_ready
run 0-full-install.sh --http-only
expect_status 0
expect_stdout 'HTTP-only'
expect_http_config
expect_no_call '^certbot'
expect_no_call '^dig'
expect_call '^sudo -u web'
end

# Unknown arguments exit 2 with a usage line, and nothing else runs.
begin "unknown argument to script 4"
run 4-ssl-setup.sh --foo
expect_status 2
expect_stderr '^Usage: '
expect_no_calls
end

begin "unknown argument to script 0"
run 0-full-install.sh --foo
expect_status 2
expect_stderr '^Usage: '
expect_no_calls
end

begin "extra argument to script 4"
run 4-ssl-setup.sh --http-only --foo
expect_status 2
expect_stderr '^Usage: '
expect_no_calls
end

if [ "$failures" -ne 0 ]; then
    echo "$failures check(s) failed"
    exit 1
fi
echo "all reinstall-https cases passed"

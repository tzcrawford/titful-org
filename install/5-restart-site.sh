#!/bin/bash
set -euo pipefail

SERVICE=titful-org-sveltekit
# The service's own host and port (see titful-org-sveltekit.service). Tests override both.
HEALTH_URL="${HEALTH_URL:-http://127.0.0.1:3000/}"
HEALTH_TIMEOUT="${HEALTH_TIMEOUT:-30}"

fail() {
    echo "Update failed: $1" >&2
    exit 1
}

show_status() {
    systemctl --no-pager --full status "$SERVICE" || true
}

show_journal() {
    journalctl --no-pager -n 30 -u "$SERVICE" || true
}

sudo -u web -H bash <<'EOF' || fail "update or build stopped (git pull, npm ci or npm run build). The site was not restarted, but a build that stopped midway can leave the running site's files partial. Read the output above."
set -euo pipefail

export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"

cd "$HOME/titful-org"

git pull --ff-only
npm ci
npm run build
EOF

if ! systemctl restart "$SERVICE"; then
    show_status
    show_journal
    fail "restart of $SERVICE failed. Read the status and journal above."
fi

deadline=$((SECONDS + HEALTH_TIMEOUT))
until curl --fail --silent --output /dev/null --max-time 5 "$HEALTH_URL"; do
    if [ "$SECONDS" -ge "$deadline" ]; then
        show_status
        show_journal
        fail "no HTTP answer from $HEALTH_URL within ${HEALTH_TIMEOUT}s. Read the status and journal above, or run: journalctl -u $SERVICE"
    fi
    sleep 1
done

show_status
echo "Update succeeded: $HEALTH_URL answered."

#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# Tests point these at a temp directory.
NGINX_DIR="${NGINX_DIR:-/etc/nginx}"
SYSTEMD_DIR="${SYSTEMD_DIR:-/etc/systemd/system}"
SITE_FILE="$NGINX_DIR/sites-available/titful-org-sveltekit-nginx"

cp "$SCRIPT_DIR/titful-org-sveltekit.service" "$SYSTEMD_DIR/titful-org-sveltekit.service"

systemctl daemon-reload
systemctl enable --now titful-org-sveltekit

# The template is HTTP-only. Once Certbot has added TLS to the live file, copying the
# template over it would drop HTTPS, so keep that file as it is.
if [ -f "$SITE_FILE" ] && grep -Eq '^[[:space:]]*ssl_certificate[[:space:]]' "$SITE_FILE"; then
    echo "Keeping $SITE_FILE: it already has TLS (ssl_certificate)."
else
    cp "$SCRIPT_DIR/titful-org-sveltekit-nginx" "$SITE_FILE"
fi
ln -sfn "$SITE_FILE" "$NGINX_DIR/sites-enabled/titful-org-sveltekit-nginx"

rm -f "$NGINX_DIR/sites-enabled/default"

nginx -t
systemctl reload nginx

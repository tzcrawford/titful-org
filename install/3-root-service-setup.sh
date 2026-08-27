#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

cp "$SCRIPT_DIR/titful-org-sveltekit.service" /etc/systemd/system/titful-org-sveltekit.service

systemctl daemon-reload
systemctl enable --now titful-org-sveltekit

cp "$SCRIPT_DIR/titful-org-sveltekit-nginx" /etc/nginx/sites-available/titful-org-sveltekit-nginx
ln -sfn /etc/nginx/sites-available/titful-org-sveltekit-nginx /etc/nginx/sites-enabled/titful-org-sveltekit-nginx

rm -f /etc/nginx/sites-enabled/default

nginx -t
systemctl reload nginx


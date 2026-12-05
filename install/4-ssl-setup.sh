#!/bin/bash
set -euo pipefail

DOMAIN="titful.org"
YOUR_EMAIL="contact@titful.org"
# Tests point this at a temp directory.
NGINX_DIR="${NGINX_DIR:-/etc/nginx}"
SITE_FILE="$NGINX_DIR/sites-available/titful-org-sveltekit-nginx"

HTTP_ONLY=0
case "$#" in
    0) ;;
    1)
        if [ "$1" = "--http-only" ]; then
            HTTP_ONLY=1
        else
            echo "Usage: $0 [--http-only]" >&2
            exit 2
        fi
        ;;
    *)
        echo "Usage: $0 [--http-only]" >&2
        exit 2
        ;;
esac

if [ "$HTTP_ONLY" -eq 1 ]; then
    if [ -f "$SITE_FILE" ] && grep -Eq '^[[:space:]]*ssl_certificate[[:space:]]' "$SITE_FILE"; then
        echo "--http-only: skipping DNS check and Certbot. The site already has TLS, and it stays."
    else
        echo "--http-only: skipping DNS check and Certbot. The site is HTTP-only."
    fi
    exit 0
fi

ROOT_IP="$(dig +short A "$DOMAIN" | tail -n1)"
WWW_IP="$(dig +short A "www.$DOMAIN" | tail -n1)"
PUBLIC_IP="$(curl -4 -fsS https://api.ipify.org)"

if [ "$ROOT_IP" != "$PUBLIC_IP" ] || [ "$WWW_IP" != "$PUBLIC_IP" ]; then
    {
        echo "DNS is not ready, so HTTPS was not set up:"
        echo "$DOMAIN:     ${ROOT_IP:-not found}"
        echo "www.$DOMAIN: ${WWW_IP:-not found}"
        echo "Server:      $PUBLIC_IP"
        echo "Fix DNS and rerun, or set up HTTP-only on purpose with: bash $0 --http-only"
    } >&2
    exit 1
fi

apt install -y certbot python3-certbot-nginx

certbot --nginx --non-interactive --agree-tos --email "$YOUR_EMAIL" --redirect -d "$DOMAIN" -d "www.$DOMAIN"

certbot renew --dry-run

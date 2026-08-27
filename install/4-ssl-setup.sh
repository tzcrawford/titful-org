#!/bin/bash
set -euo pipefail

DOMAIN="titful.org"
YOUR_EMAIL="contact@titful.org"

ROOT_IP="$(dig +short A "$DOMAIN" | tail -n1)"
WWW_IP="$(dig +short A "www.$DOMAIN" | tail -n1)"
PUBLIC_IP="$(curl -4 -fsS https://api.ipify.org)"

if [ "$ROOT_IP" != "$PUBLIC_IP" ] || [ "$WWW_IP" != "$PUBLIC_IP" ]; then
    echo "DNS is not ready:"
    echo "$DOMAIN:     ${ROOT_IP:-not found}"
    echo "www.$DOMAIN: ${WWW_IP:-not found}"
    echo "Server:      $PUBLIC_IP"
    exit 0
fi

apt install -y certbot python3-certbot-nginx

certbot --nginx -d "$DOMAIN" -d www.$DOMAIN
certbot --nginx --non-interactive --agree-tos --email "$YOUR_EMAIL" --redirect -d "$DOMAIN" -d "www.$DOMAIN"

certbot renew --dry-run


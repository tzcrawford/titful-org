#!/bin/bash
set -euo pipefail

apt update
apt upgrade -y
apt install -y sudo nginx git curl build-essential dnsutils
if ! id web >/dev/null 2>&1; then
    adduser --disabled-password --gecos "" web
fi
usermod -aG web


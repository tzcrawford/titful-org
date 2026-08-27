#!/bin/bash
set -euo pipefail
export TERM=xterm-256color
export DEBIAN_FRONTEND=noninteractive

apt update
apt upgrade -y
apt install -y sudo nginx git curl build-essential dnsutils openssh-server
if ! id web >/dev/null 2>&1; then
    adduser --disabled-password --gecos "" web
fi
usermod -aG sudo web


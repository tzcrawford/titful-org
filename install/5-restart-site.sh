#!/bin/bash
set -euo pipefail

sudo -u web -H bash <<'EOF'
set -euo pipefail

export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"

cd "$HOME/titful-org"

git pull --ff-only
npm ci
npm run build
EOF

systemctl restart titful-org-sveltekit
systemctl --no-pager --full status titful-org-sveltekit


#!/bin/bash
set -euo pipefail

export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"

cd "$HOME/titful-org"

git pull --ff-only
npm ci
npm run build

sudo systemctl restart titful-org-sveltekit
sudo systemctl --no-pager --full status titful-org-sveltekit


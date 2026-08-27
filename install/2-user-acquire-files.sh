#!/bin/bash
set -euo pipefail

export NVM_DIR="$HOME/.nvm"

if [ ! -s "$NVM_DIR/nvm.sh" ]; then
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.7/install.sh | bash
fi

source "$NVM_DIR/nvm.sh"

nvm install 24
nvm use 24
nvm alias default 24
node --version
npm --version

mkdir -p "$HOME/bin"

NODE_PATH="$(command -v node)"
ln -sfn "$NODE_PATH" "$HOME/bin/node"

cd $HOME
if [ ! -d "$HOME/titful-org" ]; then
    git clone https://github.com/tzcrawford/titful-org.git
else
    git -C "$HOME/titful-org" pull --ff-only
fi
cd $HOME/titful-org || exit
npm ci
npm run build


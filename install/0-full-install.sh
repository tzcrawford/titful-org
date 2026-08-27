#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

bash "$SCRIPT_DIR/1-root-install.sh"
su - web -c "bash -s" < "$SCRIPT_DIR/2-user-acquire-files.sh"
bash "$SCRIPT_DIR/3-root-service-setup.sh"
bash "$SCRIPT_DIR/4-ssl-setup.sh"
bash "$SCRIPT_DIR/5-restart-site.sh"


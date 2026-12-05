#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Script 4 sets up HTTPS and fails when it can't. --http-only is the only way to skip that.
SSL_ARGS=()
case "$#" in
    0) ;;
    1)
        if [ "$1" = "--http-only" ]; then
            SSL_ARGS=(--http-only)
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

bash "$SCRIPT_DIR/1-root-install.sh"
su - web -c "bash -s" < "$SCRIPT_DIR/2-user-acquire-files.sh"
bash "$SCRIPT_DIR/3-root-service-setup.sh"
bash "$SCRIPT_DIR/4-ssl-setup.sh" ${SSL_ARGS[@]+"${SSL_ARGS[@]}"}
bash "$SCRIPT_DIR/5-restart-site.sh"

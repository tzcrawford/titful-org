#!/bin/bash
# Runs an install test inside a throwaway Docker container with no network,
# so nothing here can touch the host's services. Needs Docker and a local image with
# bash, curl, python3 and sudo, named in UPDATE_TEST_IMAGE (nothing is pulled).
# Optional argument: the test file under tests/install (default update-script.test.sh).
set -euo pipefail

if [ -z "${UPDATE_TEST_IMAGE:-}" ]; then
    echo "Set UPDATE_TEST_IMAGE to a local Docker image that has bash, curl, python3 and sudo." >&2
    exit 2
fi

TEST="${1:-update-script.test.sh}"
[ -f "$(dirname "${BASH_SOURCE[0]}")/$TEST" ] || { echo "No such test: tests/install/$TEST" >&2; exit 2; }

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

docker run --rm --pull never --network none \
    -e IN_TEST_CONTAINER=1 \
    -v "$REPO/install:/repo/install:ro" \
    -v "$REPO/tests/install:/repo/tests/install:ro" \
    "$UPDATE_TEST_IMAGE" \
    bash "/repo/tests/install/$TEST"

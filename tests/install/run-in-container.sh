#!/bin/bash
# Runs the update-script test inside a throwaway Docker container with no network,
# so nothing here can touch the host's services. Needs Docker and a local image with
# bash, curl, python3 and sudo, named in UPDATE_TEST_IMAGE (nothing is pulled).
set -euo pipefail

if [ -z "${UPDATE_TEST_IMAGE:-}" ]; then
    echo "Set UPDATE_TEST_IMAGE to a local Docker image that has bash, curl, python3 and sudo." >&2
    exit 2
fi

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

docker run --rm --pull never --network none \
    -v "$REPO/install:/repo/install:ro" \
    -v "$REPO/tests/install:/repo/tests/install:ro" \
    "$UPDATE_TEST_IMAGE" \
    bash /repo/tests/install/update-script.test.sh

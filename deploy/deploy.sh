#!/usr/bin/env bash
# Run on YOUR PC (Git Bash / WSL).  Usage:
#   ./deploy.sh path/to/uh-website-linux.tar.gz     upload + switch to the new release
#   ./deploy.sh --rollback                          switch back to the previous release
set -euo pipefail
cd "$(dirname "$0")"

[ -f config.env ] || { echo "Copy config.env.example to config.env and fill it in first."; exit 1; }
# shellcheck disable=SC1091
source config.env
for v in SSH_HOST SSH_USER SSH_PORT DEPLOY_PATH SERVICE APP_PORT; do
  [ -n "${!v:-}" ] || { echo "$v is empty in config.env"; exit 1; }
done
case "$SSH_HOST$SSH_USER" in *YOUR_*) echo "config.env still has YOUR_... placeholders."; exit 1;; esac

SSH_OPTS=(-p "$SSH_PORT" -o StrictHostKeyChecking=accept-new)
SCP_OPTS=(-P "$SSH_PORT" -o StrictHostKeyChecking=accept-new)
if [ -n "${SSH_KEY:-}" ]; then SSH_OPTS+=(-i "$SSH_KEY"); SCP_OPTS+=(-i "$SSH_KEY"); fi
REMOTE_ENV="DEPLOY_PATH='$DEPLOY_PATH' SERVICE='$SERVICE' APP_PORT='$APP_PORT'"

if [ "${1:-}" = "--rollback" ]; then
  ssh "${SSH_OPTS[@]}" "$SSH_USER@$SSH_HOST" "$REMOTE_ENV bash -s -- rollback" < remote-release.sh
  exit 0
fi

ARCHIVE="${1:-}"
[ -f "$ARCHIVE" ] || { echo "Usage: ./deploy.sh path/to/uh-website-linux.tar.gz | --rollback"; exit 1; }
tar -tzf "$ARCHIVE" | grep -q 'server\.js$' || { echo "That archive has no server.js - wrong file?"; exit 1; }

REL="$(date +%Y%m%d-%H%M%S)"
echo "Uploading $ARCHIVE as release $REL ..."
ssh "${SSH_OPTS[@]}" "$SSH_USER@$SSH_HOST" "mkdir -p '$DEPLOY_PATH/incoming'"
scp "${SCP_OPTS[@]}" "$ARCHIVE" "$SSH_USER@$SSH_HOST:$DEPLOY_PATH/incoming/$REL.tar.gz"
ssh "${SSH_OPTS[@]}" "$SSH_USER@$SSH_HOST" "$REMOTE_ENV bash -s -- '$REL'" < remote-release.sh

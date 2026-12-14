#!/usr/bin/env bash
# Runs ON THE SERVER (sent over SSH by deploy.sh) as the site's deploy user.
# Unpacks a release beside the old one, switches the `current` link, restarts the service,
# checks it answers, and switches straight back if it doesn't. Old releases are kept for rollback.
set -euo pipefail
: "${DEPLOY_PATH:?}" "${SERVICE:?}" "${APP_PORT:?}"
ARG="${1:?release id or 'rollback'}"
cd "$DEPLOY_PATH"

healthy() {
  for _ in $(seq 1 20); do
    curl -fsS --max-time 4 -o /dev/null "http://127.0.0.1:$APP_PORT/" && return 0
    sleep 1
  done
  return 1
}
switch_to() {
  ln -sfn "$1" current.new && mv -Tf current.new current
  sudo -n systemctl restart "$SERVICE"
}

if [ "$ARG" = "rollback" ]; then
  CUR="$(basename "$(readlink -f current)")"
  PREV="$(ls -1dt releases/*/ | sed 's:/$::; s:^releases/::' | grep -vx "$CUR" | head -1 || true)"
  [ -n "$PREV" ] || { echo "No previous release to roll back to."; exit 1; }
  switch_to "$DEPLOY_PATH/releases/$PREV"
  healthy && echo "Rolled back to $PREV." || { echo "Site not answering after rollback - check: journalctl -u $SERVICE"; exit 1; }
  exit 0
fi

REL="$ARG"
ARCHIVE="incoming/$REL.tar.gz"
[ -f "$ARCHIVE" ] || { echo "Missing $DEPLOY_PATH/$ARCHIVE"; exit 1; }

# Refuse to start if the disk is nearly full (other systems share it).
AVAIL_MB="$(df -Pm . | awk 'NR==2 {print $4}')"
[ "$AVAIL_MB" -ge 500 ] || { echo "Only ${AVAIL_MB} MB free; need 500. Aborting."; exit 1; }

mkdir -p "releases/$REL"
# Low priority so unpacking never competes with the other systems on this server.
LOW="nice -n 10"; command -v ionice >/dev/null 2>&1 && LOW="$LOW ionice -c3"
$LOW tar -xzf "$ARCHIVE" -C "releases/$REL"
[ -f "releases/$REL/server.js" ] || { rm -rf "releases/$REL"; echo "Archive has no server.js."; exit 1; }

PREV="$(readlink -f current 2>/dev/null || true)"
switch_to "$DEPLOY_PATH/releases/$REL"
if healthy; then
  echo "Release $REL is live."
else
  echo "Release $REL did not start - switching back."
  if [ -n "$PREV" ] && [ -d "$PREV" ]; then switch_to "$PREV"; healthy && echo "Back on $(basename "$PREV")."; fi
  echo "Logs: journalctl -u $SERVICE -n 50"
  exit 1
fi

rm -f "$ARCHIVE"
# Keep the 3 newest releases.
ls -1dt releases/*/ | tail -n +4 | xargs -r rm -rf

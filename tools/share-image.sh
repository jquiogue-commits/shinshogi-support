#!/bin/bash
# Draws assets/share-image.jpg from share-image.html. Needs a Mac with Google Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --no-first-run --force-prefers-reduced-motion --allow-file-access-from-files --user-data-dir="$WORK/profile" \
  --window-size=1200,630 --virtual-time-budget=4000 --screenshot="$WORK/share.png" \
  "file://$PWD/tools/share-image.html" >/dev/null 2>&1
sips -s format jpeg -s formatOptions 85 "$WORK/share.png" --out assets/share-image.jpg >/dev/null
echo "assets/share-image.jpg: $(sips -g pixelWidth -g pixelHeight assets/share-image.jpg | awk '/:/{printf "%s ", $2}')$(stat -f %z assets/share-image.jpg) bytes"

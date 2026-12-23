#!/bin/sh
# Presses Back until the Launcher's exit dialog shows, then Cancel: returns to the Launcher. Usage: tools/home.sh. Cases: U1S-a Launcher rows.
D=$(cygpath -m "$(cd "$(dirname "$0")/.." && pwd)"); ROOT=$(cygpath -m "$(cd "$(dirname "$0")/../../../../../../.." && pwd)")
export MSYS_NO_PATHCONV=1
for i in 1 2 3 4 5 6; do
  if node "$ROOT/scripts/device-android.ts" "$D" texts 2>/dev/null | grep -q "Do you want to close PhotoDirector"; then
    node "$ROOT/scripts/device-android.ts" "$D" lbl Cancel >/dev/null; echo "at Launcher"; exit 0; fi
  node "$ROOT/scripts/device-android.ts" "$D" back >/dev/null 2>&1; sleep 1.5
done
echo "not at Launcher"; exit 1

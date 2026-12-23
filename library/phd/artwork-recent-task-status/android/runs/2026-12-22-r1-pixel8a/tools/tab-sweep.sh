#!/usr/bin/env bash
# Taps every My AI Artwork tab in turn (names as arguments, left to right) through device-android.ts and prints, per
# tab, whether the 「Failed」 switch (failed_filter_switch) is on screen and its state, with a screenshot TC-007-<n>.
# Usage: MSYS_NO_PATHCONV=1 tools/tab-sweep.sh "AI Art" "AI Background" ...   Serves TC-007 (and TC-006).
# Starts on My AI Artwork with the tab bar at its start. Stops when a tab cannot be found.
RUN="$(cd "$(dirname "$0")/.." && pwd)"; ROOT="$(cd "$RUN/../../../../../.." && pwd)"
RUNREL="${RUN#$ROOT/}"  # relative: node does not read /c/... paths when MSYS_NO_PATHCONV=1
D() { (cd "$ROOT" && node scripts/device-android.ts "$RUNREL" "$@"); }
n=0
for tab in "$@"; do
  n=$((n+1)); found=0
  for i in 1 2 3 4 5 6; do
    if D els 2>/dev/null | grep -q "^LinearLayout |  |  | $tab |"; then found=1; break; fi
    D drag 800 300 450 300 >/dev/null 2>&1
  done
  [ $found = 1 ] || { echo "STOP: tab \"$tab\" not found"; exit 1; }
  D lbl "$tab" >/dev/null 2>&1; sleep 2
  sel=$(D els 2>/dev/null | grep "^LinearLayout |  |  | $tab |" | grep -c selected)
  sw=$(D els 2>/dev/null | grep "failed_filter_switch" | head -1)
  empty=$(D texts 2>/dev/null | grep -c "Nothing yet")
  D shot "TC-007-$(printf %02d $n)" >/dev/null 2>&1
  echo "$n $tab | selected=$sel | switch=${sw:-none} | nothing-yet=$empty"
done

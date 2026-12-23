#!/bin/sh
# uma.sh — print the [PHD-A][UMA] (and Mixpanel user-property) lines of this run's live logcat capture
# from a time on, optionally filtered. Usage: tools/uma.sh HH:MM:SS [egrep-pattern]
# Serves every row of segment RCS-a (event checks).
D="$(cd "$(dirname "$0")/.." && pwd)"
F=$(ls -t "$D"/logs/.live/*.txt "$D"/logs/*/logcat-live.txt 2>/dev/null | head -1)
awk -v t="$1" '{ if ($2 >= t) print }' "$F" | grep -a -E '\[PHD-A\]\[UMA\]|setUserProperties|UMA server url' | grep -a -E "${2:-.}" | sed 's/^2026-12-23 //; s/ [0-9]* [0-9]* [IDW] / /' | cut -c1-400

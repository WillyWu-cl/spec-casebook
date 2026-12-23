#!/bin/sh
# Prints the [PHD-A][UMA] event lines, UMA server url and recordEvent lines of the live logcat capture after a time.
# Usage: tools/uma.sh <HH:MM:SS> [grep pattern]   Cases: every row of U1S-a (log judging).
D=$(dirname "$0")/..
L=$(ls -t "$D"/logs/.live/*.txt | head -1)
awk -v t="$1" '{ if ($2 >= t) print }' "$L" | grep -E "\[PHD-A\]\[UMA\]|UMA server url|recordEvent" | grep -E "${2:-.}" | sed -E 's/^2026-12-23 //; s/ [0-9]+ +[0-9]+ I \[PHD-A\]\[UMA\]: / UMA /' | cut -c1-330

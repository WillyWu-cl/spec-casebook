#!/usr/bin/env bash
# uma.sh — print the [PHD-A][UMA] tracking lines logged since the last mark, from the run's live logcat capture.
# Usage: tools/uma.sh mark      (remember the current end of the newest .live capture file)
#        tools/uma.sh [all]     (print UMA lines since the mark; "all" also prints the Mixpanel lines)
# Serves: every R1 case (a row's verdict rests on the UMA lines logged while it ran). Reads only files; no phone commands.
D="$(cd "$(dirname "$0")/.." && pwd)"
F="$(ls -t "$D"/logs/.live/logcat-*.txt 2>/dev/null | head -1)"
M="$D/tools/.mark"
if [ "$1" = "mark" ]; then echo "$F $(wc -l < "$F")" > "$M"; echo "marked $(wc -l < "$F") lines of $(basename "$F")"; exit 0; fi
read MF ML < "$M" 2>/dev/null
[ "$MF" != "$F" ] && ML=0
PAT='\[PHD-A\]\[UMA\]'; [ "$1" = "all" ] && PAT='\[PHD-A\]\[(UMA|Mixpanel)\]|setCurFrom'
tail -n +$((ML+1)) "$F" | grep -E "$PAT" | sed -E 's/^[0-9-]+ ([0-9:.]+) +[0-9]+ +[0-9]+ I /\1 /' | cut -c1-600

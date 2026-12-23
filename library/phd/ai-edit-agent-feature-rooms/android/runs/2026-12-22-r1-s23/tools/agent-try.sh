#!/usr/bin/env bash
# agent-try.sh — one AI Edit Agent request try for the room rows (TC-017, TC-025 – TC-038) of R1-b.
# Usage: tools/agent-try.sh <shot name> [prompt]
#   Types <prompt> into the composer (or sends what the composer holds, e.g. a GAI chip's request), sends it,
#   waits for the composer to come back, takes <shot name>.png and prints the reply's texts and the newest
#   room-chip payload (iris-action://open-edit-room…) seen in the live logcat, with its time.
# Drives the phone only through device-android.ts. Paths from this file's folder.
RUN="$(cd "$(dirname "$0")/.." && pwd)"; ROOT="$(cd "$RUN/../../../../../.." && pwd)"; RUN="${RUN#$ROOT/}"; cd "$ROOT"
export MSYS_NO_PATHCONV=1; D="node scripts/device-android.ts $RUN"
if [ -n "$2" ]; then $D id chat_edit_text >/dev/null || { sleep 3; $D tapif OK >/dev/null; $D id chat_edit_text >/dev/null; }; $D type "$2" >/dev/null; fi
$D hidekb >/dev/null 2>&1; $D shot "$1-c" >/dev/null; $D id edit_text_enter_btn | tail -1; sleep 8
$D waitfor "Used Up|Network Error|went wrong|Tell AI Edit Agent your requirements" --bottom --timeout 280 | tail -1
$D shot "$1" >/dev/null; $D texts | tail -9
grep -h "open-edit-room" "$RUN"/logs/.live/*.txt 2>/dev/null | tail -1 | cut -c1-23
grep -h "open-edit-room" "$RUN"/logs/.live/*.txt 2>/dev/null | tail -1 | grep -o '"label":"[^"]*","value":"iris-action://open[^"]*"'

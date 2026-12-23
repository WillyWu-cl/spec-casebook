#!/usr/bin/env bash
# room-row.sh — one room row (TC-025 – TC-038, TC-017) of R1-b: new Agent chat, pick a photo of 00PHDa_Testing_Material,
# then up to 3 I2I tries with tools/agent-try.sh, stopping after the first try whose reply carries a room chip
# (an iris-action://open-edit-room payload logged after the row started).
# Usage: tools/room-row.sh <ID> <x> <y> <scrolls> "<prompt1>" "<prompt2>" "<prompt3>"
#   Env: NOBACK=1 starts on the Launcher; TARGET=<tool> (e.g. background) stops only on a chip for that room; N0=<n> numbers tries after n.
#   x y: the photo tile in the picker, scrolled to the top (scrolls 0) or the bottom (1) of the album. Drives the phone only through device-android.ts.
HERE="$(cd "$(dirname "$0")" && pwd)"; RUN="$(cd "$HERE/.." && pwd)"; ROOT="$(cd "$RUN/../../../../../.." && pwd)"; REL="${RUN#$ROOT/}"
export MSYS_NO_PATHCONV=1; cd "$ROOT"; D="node scripts/device-android.ts $REL"
ID=$1; X=$2; Y=$3; S=$4; shift 4
$D case $ID >/dev/null
B="?back ;; "; [ -n "$NOBACK" ] && B=""   # NOBACK=1: start on the Launcher (after launch), not in a chat
$D do "$B?tapif Cancel ;; lbl AI Edit Agent ;; ?tapif close_btn ;; waitfor \"Tell AI Edit Agent your requirements\" --timeout 15 ;; id expand_upload_btn ;; waitfor \"Stock\" --timeout 10" | tail -1
if [ "$S" = 0 ]; then for i in 1 2; do $D fingerdrag 540 500 540 1900 12 >/dev/null; done; else for i in 1 2; do $D fingerdrag 540 1900 540 500 12 >/dev/null; done; fi
$D tap $X $Y | tail -1; $D shot $ID-photo >/dev/null; $D lbl Next | tail -1; sleep 2; $D tapif OK >/dev/null 2>&1
START=$(date "+%H:%M:%S")
n=${N0:-0}
for p in "$@"; do n=$((n+1)); echo "== try $n: $p"
  bash "$HERE/agent-try.sh" $ID-r$n "$p" 2>&1 | tail -12 | grep -v "^\[EditText\]" | tee "$RUN/tools/.last"
  L=$(grep -h "open-edit-room" "$RUN"/logs/.live/*.txt 2>/dev/null | tail -1 | cut -c12-19)
  if grep -q "^Today.s AI Chats Are Used Up" "$RUN/tools/.last" 2>/dev/null; then echo "LIMIT"; break; fi
  if [ -n "$L" ] && [[ "$L" > "$START" ]]; then if [ -z "$TARGET" ] || grep -q "tool=$TARGET\"" "$RUN/tools/.last"; then echo "ROOM CHIP after try $n"; break; fi; fi   # TARGET=<tool>: stop only on that room
done

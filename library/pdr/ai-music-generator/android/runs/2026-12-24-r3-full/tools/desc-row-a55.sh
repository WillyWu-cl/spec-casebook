#!/bin/bash
# One 「Description against settings」 row on the A55: form with the QA description, one song, then its charge in Credit Details.
# Serves TC-106 to TC-119. Usage, from the repo root: bash <run dir>/tools/desc-row-a55.sh TC-106 [-b]   (-b: the one repeat of a row)
# Starts on a Launcher tab, My AI Music, the generator, Credit Details or the editor. Ends on Credit Details. row-a55.sh with vocal-check-a55.sh,
# for a song whose title is its description. Volume 1 while it plays, then 0. Stops on any discrepancy. Metrics: analyse-song.sh.
set -euo pipefail
run=$(cd "$(dirname "$0")/.." && pwd); run=${run#"$PWD"/}; serial=$(cat "$run/.serial"); id=$1; n=$id${2:-}
[[ "$serial" == R5CXA1FBTFJ && "$id" =~ ^TC-(10[6-9]|11[0-9])$ && ! -f "$run/files/$n-1.mp3" ]] || exit 2
text=library/pdr/ai-music-generator/android/runs/2026-12-22-r1-full/files/desc/$id.txt; recipes=library/pdr/ai-music-generator/android/recipes
title=$(python3 -c 'import sys; print(open(sys.argv[1], encoding="utf-8").readline().strip()[:14])' "$text")
d() { node scripts/device-android.ts "$run" "$@"; }
media() { adb -s "$serial" shell cmd media_session volume --stream 3 --set "$1" >/dev/null; }
if d els creditAmount | grep -q creditAmount; then d do 'back ;; wait 1 ;; back ;; waitfor "Charge 5 credits per song" --timeout 30' | tail -1; fi
node "$run/tools/music-form-a55.ts" "$run" "$id" "$text"
d case "$id" >/dev/null
node scripts/pull-songs.ts "$run" "$n" before | tail -1
echo "press $(adb -s "$serial" shell date +%T) pill $(d els tv_credit | awk -F ' \\| ' '$2=="tv_credit"{print $3}')"
d id btn_generate >/dev/null
node scripts/run-log.ts "$run" wait "$id" start in-place >/dev/null
d do $recipes/description-task.steps "$n" | tail -1
for i in {1..16}; do
  page=$(d els); head=$(awk -F ' \\| ' '$2=="tv_my_music_header_date"{print $3; exit}' <<<"$page")
  [[ "$head" != *Failed* && "$head" != *Retry* ]] || { node scripts/run-log.ts "$run" wait "$id" end; d shot "$n-failed"; echo "top task: $head"; exit 1; }
  song=$(awk -F ' \\| ' '$2=="iv_my_music_song_play"&&!p{print;p=1} $2=="tv_my_music_song_title"&&!t{print $3;t=1} $2=="tv_my_music_song_duration"&&!u{print $3;u=1}' <<<"$page")
  [[ "$song" == *"$title"* && "$song" == *iv_my_music_song_play* ]] || { echo "inspect the top song: $song"; exit 1; }
  [[ "$song" == *disabled* ]] || break; d wait 1 >/dev/null
done
[[ "$song" != *disabled* ]]
node scripts/run-log.ts "$run" wait "$id" end | tail -1; echo "$head | $song"
node scripts/pull-songs.ts "$run" "$n" pull 1
trap 'media 0' EXIT; media 1
d do $recipes/vocal-play.steps "$n" | tail -1
media 0; trap - EXIT
python3 "$run/tools/task-fields.py" 1
d do $recipes/credits-from-history.steps "$n" | tail -1
top() { d els | awk -F ' \\| ' '$2=="creditExpiryDate"{print $3; exit}'; }
# The page can show the last list first (TC-074): reopen it once when its top line is older than the press.
now=$(adb -s "$serial" shell date -d @$(( $(date +%s) - 150 )) '+%Y/%m/%d,%H:%M'); [[ "$(top | tr ' ' ',')" > "$now" ]] || d do "back ;; wait 1 ;; id btn_detail ;; waitfor creditAmount --timeout 20 ;; wait 1 ;; shot $n-ledger --settle" | tail -1
d els | awk -F ' \\| ' '$2=="creditAmount"{a=$3} $2=="creditExpiryDate"{print "ledger", $3, a}' | head -4

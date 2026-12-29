#!/bin/bash
# R2's vocal-check.sh for the Samsung A55: one QA song of TC-068 to TC-105, after music-form-a55.ts filled the form. Usage, from the
# repo root: bash <run dir>/tools/vocal-check-a55.sh TC-068 [-b]   (-b: the one repeat of a row)
# Starts on the filled form. Generates, waits in place, pulls the one new file of this phone, plays it at volume 1, then 0.
# Prints press time, pill, song state and task fields. Stops on any discrepancy. Metrics: song-queue.sh.
set -euo pipefail
run=$(dirname "$0")/..; serial=$(cat "$run/.serial"); id=$1; name=$id${2:-}
[[ "$serial" == R5CXA1FBTFJ && "$id" =~ ^TC-(06[89]|0[7-9][0-9]|10[0-5])$ && ! -f "$run/files/$name-1.mp3" ]] || exit 2
device() { node scripts/device-android.ts "$run" "$@"; }
media() { adb -s "$serial" shell cmd media_session volume --stream 3 --set "$1" >/dev/null; }
title="A pop song about a summer trip with friends"
device case "$id" >/dev/null; device expect "$title" >/dev/null
node scripts/pull-songs.ts "$run" "$name" before
echo "press $(adb -s "$serial" shell date +%T) pill $(device els tv_credit | awk -F ' \\| ' '$2=="tv_credit"{print $3}')"
device id btn_generate >/dev/null
node scripts/run-log.ts "$run" wait "$id" start in-place >/dev/null
device do "$run/../../recipes/vocal-task.steps" "$name" | tail -1
for i in {1..16}; do
  page=$(device els); head=$(awk -F ' \\| ' '$2=="tv_my_music_header_date"{print $3; exit}' <<<"$page")
  [[ "$head" != *Failed* && "$head" != *Retry* ]] || { node scripts/run-log.ts "$run" wait "$id" end; device shot "$name-failed"; echo "top task: $head"; exit 1; }
  song=$(awk -F ' \\| ' '$2=="iv_my_music_song_play"&&!p{print;p=1} $2=="tv_my_music_song_title"&&!t{print $3;t=1} $2=="tv_my_music_song_duration"&&!d{print $3;d=1}' <<<"$page")
  [[ "$song" == *"1. $title"* && "$song" == *iv_my_music_song_play* ]] || { echo "inspect the top song: $song"; exit 1; }
  [[ "$song" == *disabled* ]] || break; device wait 1 >/dev/null
done
[[ "$song" != *disabled* ]]
node scripts/run-log.ts "$run" wait "$id" end | tail -1; echo "$head | $song"
node scripts/pull-songs.ts "$run" "$name" pull 1
trap 'media 0' EXIT; media 1
device do "$run/../../recipes/vocal-play.steps" "$name" | tail -1
media 0; trap - EXIT
python3 "$run/tools/task-fields.py" 1

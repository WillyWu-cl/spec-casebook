#!/bin/bash
# Records one voice row and, when Inconclusive, its line in files/listen.md. Serves TC-068 to TC-105. Usage, from the repo root:
# bash <run dir>/tools/rec-voice.sh TC-069 <Pass|Inconclusive> <form shot> "<result text>" ["<what to listen for>"]
set -e; run=$(dirname "$0")/..; run=$(cd "$run" && pwd); run=${run#"$PWD"/}; id=$1; res=$2; form=$3
node scripts/run-log.ts "$run" set "$id" "$res" "$4" screenshots/$form.png screenshots/$id-task.png screenshots/$id-list.png screenshots/$id-play.png screenshots/$id-ledger.png files/$id-1.mp3 files/$id-metrics.json files/$id-words.txt | tail -2
[ -z "${5:-}" ] || echo "| $id | files/$id-1.mp3 | $5 | $res |" >> "$run/files/listen.md"

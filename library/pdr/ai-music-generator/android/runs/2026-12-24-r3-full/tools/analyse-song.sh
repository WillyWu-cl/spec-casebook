#!/bin/bash
# Metrics (files/<name>-metrics.json) and heard words (files/<name>-words.txt) of one pulled song, one Whisper at a time.
# Serves TC-068 to TC-105. Usage, from the repo root: bash <run dir>/tools/analyse-song.sh TC-068 [--force hi,en]
set -e; run=$(dirname "$0")/..; n=$1; shift
node scripts/song-check.ts "$@" "$run/files/$n-1.mp3" > "$run/files/$n-metrics.json"
"$HOME/.spec-agent-v2/whisper/venv/bin/python" "$run/tools/song-words.py" "$@" "$run/files/$n-1.mp3" > "$run/files/$n-words.txt" 2>/dev/null
echo "== analysis $n"; cat "$run/files/$n-metrics.json" "$run/files/$n-words.txt"
ffmpeg -nostdin -v info -i "$run/files/$n-1.mp3" -af silencedetect=-50dB:d=0.8 -f null - 2>&1 | grep -oE "silence_(start|end).*" || true

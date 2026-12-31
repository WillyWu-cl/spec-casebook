#!/bin/bash
# usage: TEST_ROOT=<root> ADB_SERIAL=<serial> bash run_anim.sh "ChipName:CatDir" ... > $TEST_ROOT/run_all.log 2>&1
# Screen must be in the Animated Stickers room (grey canvas). Resumes automatically (skips app_idx already in batch_log.jsonl).
# Stop: checkpoint.py pause --kill <outdir> (any OS), or by command line:
#   macOS/Linux: pkill -f 'run_anim.sh|anim_batch.py'
#   Windows (PowerShell): Get-CimInstance Win32_Process | ? { $_.CommandLine -match 'run_anim.sh|anim_batch.py' } | % { Stop-Process -Id $_.ProcessId -Force }
export PYTHONIOENCODING=utf-8
S="$(cd "$(dirname "$0")" && pwd)"
PY="${PYTHON:-$(command -v python3 || command -v python)}"   # macOS/Linux: python3; Windows Git Bash: python
R=${TEST_ROOT:?set TEST_ROOT}
for P in "$@"; do
  CHIP="${P%%:*}"; DIR="${P#*:}"
  export CATEGORY="$CHIP" TEST_OUTDIR="$R/cat_$DIR"
  echo "=== $DIR select $(date +%T)"
  "$PY" "$S/../sticker_static/cat.py" "$CHIP"
  echo "=== $DIR batch $(date +%T)"
  "$PY" "$S/anim_batch.py" >> "$TEST_OUTDIR/run.log" 2>&1 || echo "BATCH_CRASH $DIR"
  tail -2 "$TEST_OUTDIR/run.log"
  echo "=== $DIR done $(date +%T) pass=$(grep -c '"status": "PASS' "$TEST_OUTDIR/batch_log.jsonl") fail=$(grep -c '"status": "FAIL"' "$TEST_OUTDIR/batch_log.jsonl")"
done
echo ALL_DONE

#!/bin/bash
# Enumerate (if no app_map.json yet) + batch-apply each category in turn.
# usage: TEST_ROOT=<root> ADB_SERIAL=<serial> bash run_all.sh Cat1 Cat2 ... > $TEST_ROOT/run_all.log 2>&1
# Screen must be on the open Static Stickers sheet (cat.py <Cat> enter gets there from Home).
# Stopping: TaskStop on the background task does NOT kill this loop or its python child.
#   Kill by command line instead: checkpoint.py pause --kill <outdir> (any OS), or
#   macOS/Linux: pkill -f 'run_all.sh|batch_apply.py|enum_tiles.py'
#   Windows (PowerShell): Get-CimInstance Win32_Process | ? { $_.CommandLine -match 'run_all.sh|batch_apply.py|enum_tiles.py' } | % { Stop-Process -Id $_.ProcessId -Force }
#   Killing only the python batch (macOS/Linux: pkill -f batch_apply.py; Windows: Name='python.exe' + batch_apply.py) makes the loop move on to the next category.
export PYTHONIOENCODING=utf-8
S="$(cd "$(dirname "$0")" && pwd)"
PY="${PYTHON:-$(command -v python3 || command -v python)}"   # macOS/Linux: python3; Windows Git Bash: python
R=${TEST_ROOT:?set TEST_ROOT}
for C in "$@"; do
  export CATEGORY=$C TEST_OUTDIR=$R/cat_$C
  echo "=== $C enum $(date +%T)"
  if [ ! -f "$TEST_OUTDIR/app_map.json" ]; then
    "$PY" "$S/enum_tiles.py" > "$TEST_OUTDIR/enum.log" 2>&1 || { echo "ENUM_FAILED $C"; tail -5 "$TEST_OUTDIR/enum.log"; continue; }
    grep -E "TOTAL|MAP|WARN" "$TEST_OUTDIR/enum.log"
  else
    "$PY" "$S/cat.py" "$C"
  fi
  echo "=== $C batch $(date +%T)"
  "$PY" "$S/batch_apply.py" >> "$TEST_OUTDIR/run.log" 2>&1 || echo "BATCH_CRASH $C"
  echo "=== $C done $(date +%T) pass=$(grep -c '"status": "PASS' "$TEST_OUTDIR/batch_log.jsonl") fail=$(grep -c '"status": "FAIL"' "$TEST_OUTDIR/batch_log.jsonl")"
done
echo ALL_DONE

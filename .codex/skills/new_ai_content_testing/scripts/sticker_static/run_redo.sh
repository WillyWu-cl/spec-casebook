#!/bin/bash
# Re-run parts of categories (resume, or specific slots).
# usage: TEST_ROOT=<root> ADB_SERIAL=<serial> bash run_redo.sh "Cat[:START[:ONLY]]" ...
#   Food:29          -> Food from app #29 to the end
#   Seasons::31,32   -> only app #31 and #32
# batch_log.jsonl is appended; the last record per app_idx wins.
export PYTHONIOENCODING=utf-8
S="$(cd "$(dirname "$0")" && pwd)"
PY="${PYTHON:-$(command -v python3 || command -v python)}"   # macOS/Linux: python3; Windows Git Bash: python
R=${TEST_ROOT:?set TEST_ROOT}
for spec in "$@"; do
  IFS=: read C ST ON <<< "$spec"
  export CATEGORY=$C TEST_OUTDIR=$R/cat_$C
  unset START_IDX ONLY_IDX
  [ -n "$ST" ] && export START_IDX=$ST
  [ -n "$ON" ] && export ONLY_IDX=$ON
  echo "=== $C start=$ST only=$ON $(date +%T)"
  "$PY" "$S/cat.py" "$C"
  "$PY" "$S/batch_apply.py" >> "$TEST_OUTDIR/run.log" 2>&1 || echo "BATCH_CRASH $C"
  echo "=== $C done $(date +%T)"
done
echo REDO_DONE

#!/bin/bash
# One voice row on the A55: form, song, then the charge in Credit Details. Serves TC-068 to TC-105.
# Usage, from the repo root: bash <run dir>/tools/row-a55.sh TC-069 [-b]   Starts on My AI Music, the generator, Credit Details or the editor.
set -euo pipefail
run=$(dirname "$0")/..; run=${run#./}; run=$(cd "$run" && pwd); run=${run#"$PWD"/}; id=$1; n=$id${2:-}
d() { node scripts/device-android.ts "$run" "$@"; }
if d els creditAmount | grep -q creditAmount; then d do 'back ;; wait 1 ;; back ;; waitfor "Charge 5 credits per song" --timeout 30' | tail -1; fi
node "$run/tools/music-form-a55.ts" "$run" "$id"
bash "$run/tools/vocal-check-a55.sh" "$id" ${2:-}
d do library/pdr/ai-music-generator/android/recipes/credits-from-history.steps "$n" | tail -1
top() { d els | awk -F ' \\| ' '$2=="creditExpiryDate"{print $3; exit}'; }
# The page can show the last list first (TC-074): reopen it once when its top line is older than the press.
now=$(adb -s "$(cat "$run/.serial")" shell date -d @$(( $(date +%s) - 150 )) '+%Y/%m/%d,%H:%M'); [[ "$(top | tr ' ' ',')" > "$now" ]] || d do "back ;; wait 1 ;; id btn_detail ;; waitfor creditAmount --timeout 20 ;; wait 1 ;; shot $n-ledger --settle" | tail -1
d els | awk -F ' \\| ' '$2=="creditAmount"{a=$3} $2=="creditExpiryDate"{print "ledger", $3, a}'
sleep 1; python3 "$run/tools/ledger-log.py" "$(date -u -v-6M +%Y-%m-%dT%H:%M)"

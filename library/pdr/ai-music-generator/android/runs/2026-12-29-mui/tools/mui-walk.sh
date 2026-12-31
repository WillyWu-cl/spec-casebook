#!/bin/bash
# Plays the whole MUI truncation walk (recipes mui-walk-1 to 4) in one app language.
# Usage: tools/mui-walk.sh PREFIX code [part …]   e.g. TC-218 zh-Hant-TW ; parts: open form images music land search (default all, in order)
# Serves TC-218 to TC-243. Nothing is generated, deleted or renamed. Screenshots <PREFIX>-<screen>.png/.txt; the element bounds of every
# screen go to mui/walk-<PREFIX>.log. The language stays set at the end: finish with `device-android.ts <run dir> locale reset`.
# The phone's serial comes from <run dir>/.serial; every press goes through device-android.ts; only the rotation uses adb (restored on exit).
RUN="$(cd "$(dirname "$0")/.." && pwd)"; REPO="$(cd "$RUN" && git rev-parse --show-toplevel)"; SN="$(tr -d '[:space:]' < "$RUN/.serial")"
REC="$(cd "$RUN/../../recipes" && pwd)"
P=$1; CODE=$2; shift 2; PARTS="${*:-open form images music land search}"
LOG="$RUN/mui/walk-$P.log"; cd "$REPO" || exit 1
D(){ node scripts/device-android.ts "$RUN" "$@"; }
upright(){ adb -s "$SN" shell "wm user-rotation lock 0; wm fixed-to-user-rotation default; settings put system accelerometer_rotation 1" >/dev/null; }
trap upright EXIT
play(){ local n=$1; shift; echo "## $n" >>"$LOG"; D do "$REC/$n.steps" "$@" >>"$LOG" 2>&1 || { echo "STOP in $n:"; tail -4 "$LOG"; exit 1; }; }
D case "$P" >/dev/null
for part in $PARTS; do
  t=$SECONDS
  case $part in
    open) D launch --lang "$CODE" | tail -1; sleep 8
      for _ in 1 2 3 4; do e="$(D els)"
        if grep -q '| cancel_button |' <<<"$e"; then D id cancel_button >/dev/null; elif grep -q '| btn_close |' <<<"$e"; then D id btn_close >/dev/null; else break; fi; sleep 2; done
      adb -s "$SN" shell cmd locale get-app-locales com.cyberlink.powerdirector.DRA140225_01; play ai-magic-music-card-any-language "$P-card" ;;
    form) play mui-walk-1-form "$P" "${CARDX:-290}" "${CARDY:-1570}" ;;
    images) play mui-walk-2-images "$P" ;;
    music) play mui-walk-3-my-music "$P" ;;
    land) adb -s "$SN" shell "wm fixed-to-user-rotation enabled; wm user-rotation lock 1"; sleep 3
      play mui-walk-4-landscape "$P"; upright; sleep 3 ;;
    search) D do "id iv_back ;; wait 3 ;; id tv_home ;; wait 4" >/dev/null || { echo "STOP: Launcher not reached"; exit 1; }
      y=$(D els | grep '| layout_edit_entry |' | head -1 | sed -E 's/.*\| +[0-9]+,([0-9]+),[0-9]+,([0-9]+).*/\1 \2/' | awk '{print int($1+$2*0.27)}')
      [ -n "$y" ] || { echo "STOP: no New Project tile"; exit 1; }
      play mui-walk-4-search-notice "$P" "$y" ;;
  esac
  echo "$P $part $((SECONDS-t))s"
done

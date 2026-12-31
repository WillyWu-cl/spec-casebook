#!/bin/bash
# Captures the Music page's first-use bubble (「Start creating with Lyria 3」, once per app data) in each language.
# Usage: tools/bubble-pass.sh TAG=code [TAG=code …]   e.g. CHT=zh-Hant-TW JPN=ja-JP
# Serves the MUI walks TC-218 to TC-243 (setup, before any fixture exists: IT CLEARS THE APP DATA for every language).
# Per language: pm clear, permissions, launch in the language, first-launch pages closed by id, New Project, Add Media's
# back, the audio track's 「Add Music」 (by position, A53 1080 x 2400), then `texts bubble-<TAG>`. No label is used.
# The phone's serial comes from <run dir>/.serial; every press goes through device-android.ts.
RUN="$(cd "$(dirname "$0")/.." && pwd)"
REPO="$(cd "$RUN" && git rev-parse --show-toplevel)"
SN="$(tr -d '[:space:]' < "$RUN/.serial")"
FEATURE=pdr/ai-music-generator
PKG=com.cyberlink.powerdirector.DRA140225_01
cd "$REPO" || exit 1
# one copy at a time: two would clear the app under each other
LOCK="$RUN/tools/.bubble-pass.lock"; mkdir "$LOCK" 2>/dev/null || { echo "STOP: already running ($LOCK)"; exit 1; }
trap 'rmdir "$LOCK"' EXIT
D(){ node scripts/device-android.ts "$RUN" "$@"; }
adb -s "$SN" shell ls /sdcard/cyberlink/PDR/testserver.config >/dev/null 2>&1 || { echo "STOP: testserver.config missing (Stage)"; exit 1; }
D case SETUP-BUBBLE >/dev/null 2>&1
one(){
  local tag=$1 code=$2 t0=$SECONDS els y
  adb -s "$SN" shell pm clear "$PKG" | grep -q Success || { echo "$tag: pm clear failed"; return 1; }
  node scripts/phone-settings.ts permissions "$SN" --feature $FEATURE grant-all >/dev/null || { echo "$tag: permissions failed"; return 1; }
  node scripts/phone-settings.ts notifications "$SN" --feature $FEATURE on >/dev/null
  D launch --lang "$code" >/dev/null || return 1
  # first-launch pages, until the Launcher's New Project tile is on screen with nothing over it
  y=
  for _ in $(seq 1 25); do
    els="$(D els 2>/dev/null)"
    if   grep -q '| gdpr_accept_button |' <<<"$els"; then D id gdpr_accept_button >/dev/null 2>&1
    elif grep -q '| btn_close |' <<<"$els"; then D id btn_close >/dev/null 2>&1
    elif grep -q '| cancel_button |' <<<"$els"; then D id cancel_button >/dev/null 2>&1
    elif grep -q 'IAP_Back' <<<"$els"; then D lbl '[AID]IAP_Back' >/dev/null 2>&1
    elif grep -q '| layout_edit_entry |' <<<"$els"; then
      grep -q 'Stage_Server' <<<"$els" || { echo "$tag: not on Stage"; return 1; }
      y=$(grep '| layout_edit_entry |' <<<"$els" | head -1 | sed -E 's/.*\| +[0-9]+,([0-9]+),[0-9]+,([0-9]+).*/\1 \2/' | awk '{print int($1+$2*0.27)}'); break
    fi
    sleep 1
  done
  [ -n "$y" ] || { D shot "bubble-$tag-stop" >/dev/null; echo "$tag: Launcher not reached"; return 1; }
  D do "tap 199 $y ;; waitfor top_toolbar_back --timeout 20 ;; id top_toolbar_back ;; waitfor empty_project_tips --timeout 20 ;; wait 1 ;; tap 650 1857 ;; waitfor ai_music_lyria3_library_bubble_text --timeout 25 ;; ? waitfor first_title --timeout 45 ;; wait 2" >/dev/null 2>&1 \
    || { D shot "bubble-$tag-stop" >/dev/null; echo "$tag: Music page or bubble not reached (bubble-$tag-stop.png)"; return 1; }
  D texts "bubble-$tag" >/dev/null || return 1
  echo "$tag $((SECONDS-t0))s: $(D els | grep 'lyria3_library_bubble_text' | cut -c1-200)"
}
rc=0
for a in "$@"; do one "${a%%=*}" "${a#*=}" || rc=1; done
exit $rc

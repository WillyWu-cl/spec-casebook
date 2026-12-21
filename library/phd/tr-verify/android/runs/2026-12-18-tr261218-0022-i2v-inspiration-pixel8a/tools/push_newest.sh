#!/usr/bin/env bash
# push_newest.sh - copy one phone photo to /sdcard/Pictures/I2V_TR0022/<tag>_<src name> with a fresh mtime and media-scan it,
# so it becomes the first tile of the app's "All" photo picker. Usage: bash push_newest.sh <serial> <phone src path> <tag>
export MSYS_NO_PATHCONV=1
S="$1"; SRC="$2"; TAG="$3"; DST="/sdcard/Pictures/I2V_TR0022/${TAG}_$(basename "$SRC")"
adb -s "$S" shell "mkdir -p /sdcard/Pictures/I2V_TR0022 && cp '$SRC' '$DST' && touch '$DST'"
adb -s "$S" shell am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d "file://$DST" >/dev/null
sleep 2; echo "$DST"

#!/bin/bash
# volstate.sh <label> <outdir>: icon screenshot + the app track's gain (0 = sound, -inf = muted) from
# dumpsys media.audio_flinger, taken at the same moment, plus the template name
S=R5CXA1FBTFJ; pid=$(adb -s $S shell pidof com.cyberlink.powerdirector.DRA140225_01 | tr -d '\r')
adb -s $S exec-out screencap -p > "$2/$1.png"
t=$(adb -s $S shell date +%H:%M:%S | tr -d '\r')
g=$(adb -s $S shell dumpsys media.audio_flinger | grep -E " yes +$pid/" | awk '{for(i=1;i<=NF;i++) if($i=="yes"){print "track " $(i-1) " gain " $(i+13) " dB, L vol " $(i+27)}}' | tr '\n' ';')
n=$(node /Users/ethanhsu/Desktop/pdr-spec-casebook/scripts/device-android.ts "$(cd "$(dirname "$0")/.."; pwd)" els tv_name | awk -F'|' '{print $3}' | tr '\n' '/')
echo "$t | $1 |$n| $g"

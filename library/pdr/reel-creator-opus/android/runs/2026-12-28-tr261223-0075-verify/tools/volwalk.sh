#!/bin/bash
# volwalk.sh <outdir>: P0188 walk from Walking Shift with sound on; each line = state after the step
V="$(dirname "$0")/volstate.sh"; O=$1; I="adb -s R5CXA1FBTFJ shell input"
up(){ $I swipe 540 1600 540 500 250; sleep 3; }; dn(){ $I swipe 540 500 540 1600 250; sleep 3; }; tp(){ $I tap 961 1845; sleep 0.7; }
n=0; for s in enter tp up tp dn tp dn tp tp up up dn tp up dn dn tp; do n=$((n+1)); [ $s = enter ] || $s; "$V" "$(printf '%02d_%s' $n $s)" "$O"; done

#!/bin/bash
# pickvid.sh <m:ss as 00:40>: in the system photo picker, tap the newest video with that length, then Done
D="bash $(dirname $0)/d.sh"; for w in "duration $1" "Done"; do R=$($D els | grep "$w" | head -1 | grep -oE '[0-9]+,[0-9]+,[0-9]+,[0-9]+' | tail -1); IFS=, read X Y W H <<<"$R"; adb -s RFCW2198L7B shell input tap $((X+W/2)) $((Y+(H>200?100:H/2))); sleep 1.5; done

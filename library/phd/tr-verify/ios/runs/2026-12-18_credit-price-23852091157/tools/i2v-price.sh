#!/bin/zsh
# I2V Custom price reader (2026-12-18, credit-price check). Run from the repo root:
#   tools/i2v-price.sh <run dir> <duration 5|10|15> <quality button id suffix> <Off|On> [shot name]
# Opens the Custom panel (CMS-local_custom), taps button_<dur>, button_<quality>, button_<sound>, prints the panel's
# selected buttons (value 1) to prove the state, confirms with btn_ok_n and prints the price on the main Generate button.
# The model and the prompt must already be set in the panel.
R=$1; dur=$2; q=$3; snd=$4; shot=$5
D(){ node scripts/device.ts $R "$@"; }
D id CMS-local_custom >/dev/null 2>&1; sleep 2
for b in button_$dur button_$q button_$snd; do D id $b >/dev/null 2>&1; sleep 0.6; done
sel=$(D els | grep -E '^Button \| button_.*\| 1 \|' | cut -d'|' -f3 | tr -d ' ' | paste -sd, -)
[ -n "$shot" ] && D shot ${shot}_panel >/dev/null
D id btn_ok_n >/dev/null 2>&1; sleep 3.5
p=$(D els | grep -E 'StaticText \| [0-9]+ \|' | awk -F'|' '{split($5,a,","); if (a[2]>700) print $2}' | tail -1 | tr -d ' ')
[ -n "$shot" ] && D shot $shot >/dev/null
echo "want=$dur,$q,$snd selected=$sel price=$p"

#!/bin/zsh
# I2V Custom model picker (2026-12-18, credit-price check): tools/i2v-model.sh <run dir> "<model name>"
# Opens the Custom panel, opens the model list, scrolls to the top, then down until the model shows, taps it and prints
# the panel's buttons (button_* with selected value) so the caller sees which options this model offers.
R=$1; m=$2
D(){ node scripts/device.ts $R "$@"; }
D id CMS-local_custom >/dev/null 2>&1; sleep 2
D tap 187 275 >/dev/null; sleep 2
for i in 1 2 3 4; do D drag 187 250 187 700 400 >/dev/null; done
for i in 1 2 3 4 5 6; do
  y=$(D els | grep -E "StaticText \| $m \|" | head -1 | awk -F'|' '{split($5,a,","); print a[2]+9}')
  if [ -n "$y" ] && [ "$y" -gt 150 ] && [ "$y" -lt 760 ]; then D tap 100 $y >/dev/null; break; fi
  D drag 187 650 187 350 500 >/dev/null; sleep 0.8
done
sleep 2.5
echo "model=$m"; D els | grep -E '^Button \| button_' | awk -F'|' '{print $3"("$4")"}' | tr -d ' ' | paste -sd' ' -

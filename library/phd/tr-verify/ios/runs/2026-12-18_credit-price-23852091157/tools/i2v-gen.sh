#!/bin/zsh
# I2V real generation with charge check (2026-12-18, credit-price part 2). Run from the repo root:
#   tools/i2v-gen.sh <run dir> "<model>" <dur> <quality> <On|Off> <shot>
# Picks the model, sets the options (i2v-price.sh), reads the balance, taps Generate, goes back from My AI Artwork
# and reads the balance again. Prints model, selected options, shown price, balance before/after and the charge.
R=$1; m=$2; dur=$3; q=$4; snd=$5; shot=$6; T=$R/tools
D(){ node scripts/device.ts $R "$@"; }
bal(){ D els | grep -E '^Button \| navCreditButton' | cut -d'|' -f3 | tr -d ' '; }
zsh $T/i2v-model.sh $R "$m" >/dev/null 2>&1
D els | grep -q 'TextView | textView |  | [A-Za-z]' || echo "WARN prompt empty"
p=$(zsh $T/i2v-price.sh $R $dur $q $snd ${shot})
b0=$(bal)
D id creditGenerateButton >/dev/null; sleep 5
D shot ${shot}_artwork >/dev/null
D id btnBack >/dev/null 2>&1; sleep 3
b1=$(bal)
echo "model=$m $p before=$b0 after=$b1 charged=$((b0-b1))"

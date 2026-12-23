#!/bin/zsh
# CS generation with charge check (2026-12-18 part 2): tools/cs-gen.sh <run dir> <shot>. The screen must be ready to Generate.
R=$1; shot=$2; D(){ node scripts/device.ts $R "$@"; }
bal(){ D els | grep -E '^Button \| aiCreativeStudioRouter_creditButton' | cut -d'|' -f3 | tr -d ' '; }
p=$(D els | grep -E 'StaticText \| [0-9]+ \|' | awk -F'|' '{split($5,a,","); if (a[2]>700) print $2}' | tail -1 | tr -d ' ')
b0=$(bal); D shot ${shot}_ready >/dev/null
D tap 187 746 >/dev/null; sleep 45
D shot ${shot}_artwork >/dev/null
D id btnBack >/dev/null 2>&1 || D lbl "btn top goback n" >/dev/null 2>&1; sleep 3
b1=$(bal); echo "$shot price=$p before=$b0 after=$b1 charged=$((b0-b1))"

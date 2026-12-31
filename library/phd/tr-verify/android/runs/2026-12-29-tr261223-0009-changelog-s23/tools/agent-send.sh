#!/bin/bash
# In an open Agent chat: types $1 (spaces ok), sends it, and prints the time. agent-send.sh "<prompt>"
S=RFCW2198L7B; D="bash $(dirname $0)/d.sh"
R=$($D els EditText | head -1 | sed 's/.*| *\([0-9]*\),\([0-9]*\),\([0-9]*\),\([0-9]*\).*/\1 \2 \3 \4/')
set -- "$1" $R; adb -s $S shell input tap $(( $2 + $4/2 )) $(( $3 + $5/2 )); sleep 1
adb -s $S shell input text "$(echo "$1" | sed 's/ /%s/g')"; sleep 1
$D id edit_text_enter_btn; date +%T

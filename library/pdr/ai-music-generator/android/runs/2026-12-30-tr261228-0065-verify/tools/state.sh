#!/bin/bash
# Prints the prompt text, its counter and every selected tag chip on screen, and saves a screenshot. Usage: state.sh <run dir> <name> (from the repo root)
o=$(node scripts/device-android.ts "$1" els)
echo "--- $2"; echo "$o" | grep -E "et_prompt|tv_word_count"; echo "$o" | grep "tv_tag_chip" | grep selected
echo "chips on screen: $(echo "$o" | grep tv_tag_chip | awk -F' \\| ' '{printf "%s; ",$3}')"
node scripts/device-android.ts "$1" shot "$2" >/dev/null

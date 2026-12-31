#!/bin/bash
# Files entry <n> of upload_filing/bodies.json, uploads its files. Usage: file_one.sh <n>. Never retries a create.
cd "$(dirname "$0")/../upload_filing" || exit 1; R=../../../../../../..; S=$R/.claude/skills/ebug-tr-filer/scripts; export ECL_TOKEN="$(cat ~/.ecl_token)"
K=AI-Music-Generator-MUI-2-0$1; X=""; [ "$1" = 5 ] && X="--format-arg=--allow-s4=$K"
python3 -c "import json,sys;b=json.load(open('bodies.json'));json.dump({sys.argv[1]:b[sys.argv[1]]},open('one.json','w'),ensure_ascii=False,indent=1)" $K
python3 $S/ecl_if3.py create one.json --tr TR261228-0065 --template-id 23475 --creator ETHAN_HSU --version 17.1.0 --build 2612281 --due-date 2027-01-13 --mui $R/library/pdr/ai-music-generator/mui.json $X || { echo "CREATE FAILED: search eCL by title before anything else"; exit 1; }
C=$(python3 -c "import json,sys;d=json.load(open('filed_formcodes.json'))[sys.argv[1]];print(d if isinstance(d,str) else d.get('FormCode') or d.get('code') or d.get('bugcode'))" $K); echo "CODE $C"
python3 -c "import json,sys;print('\n'.join(json.load(open('one.json'))[sys.argv[1]]['files']))" $K | tr '\n' '\0' | xargs -0 python3 $S/ecl_if3.py upload $C

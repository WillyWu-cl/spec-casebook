#!/bin/bash
# Rebuilds the drafts, frames, bodies, boxed copies and review page. Files nothing.
[ -f upload_filing/filed_formcodes.json ] && [ -z "$BASH_SOURCE_SKIP" ] && { echo "Already filed: run build.py and scripts/ebug-review.ts only"; exit 1; }; true
cd "$(dirname "$0")/.." || exit 1; N=20261229_eBug_drafts_AI-Music-Generator-MUI-2_17.1.0; S=../../../../../../.claude/skills
rm -rf upload upload_filing "${N}_images"; python3 generators/build.py || exit 1
python3 $S/ebug-draft-generator/scripts/drafts_to_bodies.py $N.md --out upload/bodies.json --stage upload/ || exit 1
python3 $S/ebug-tr-filer/scripts/make_filing_sheets.py upload/ --boxes boxes.json --no-sheet --out upload_filing/ | tail -2
for f in upload_filing/*.jpg; do b=$(basename "$f"); t=$(ls "${N}"_images/*/"$b" 2>/dev/null); [ -n "$t" ] && cp "$f" "$t"; done
cd ../../../../../.. && node scripts/ebug-review.ts library/pdr/ai-music-generator/android/ebugs/2026-12-29-mui-2

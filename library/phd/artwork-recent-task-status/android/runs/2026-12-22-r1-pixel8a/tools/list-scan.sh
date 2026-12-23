#!/usr/bin/env bash
# Scrolls the open My AI Artwork list to its end through device-android.ts, printing each screen's entries
# (y, date, title/prompt start, 「View Detail」/「Processing…」/「Expires on」) so the whole list can be read for order,
# duplicates and failed tiles; a screenshot <prefix>-NN per screen. Usage: tools/list-scan.sh <prefix> [max screens]
# Serves TC-018. Stops when two screens in a row show the same entries (end of list).
RUN="$(cd "$(dirname "$0")/.." && pwd)"; ROOT="$(cd "$RUN/../../../../../.." && pwd)"; RUNREL="${RUN#$ROOT/}"
D() { (cd "$ROOT" && node scripts/device-android.ts "$RUNREL" "$@"); }
prefix=${1:-scan}; max=${2:-30}; prev=""
for n in $(seq 1 "$max"); do
  cur=$(D els 2>/dev/null | awk -F' \\| ' '$2=="create_date_text_view"||$2=="feature_name"||$2=="template_name_text_view"||$2=="view_detail_btn"||$2=="processing_text_view"||$2=="expire_date_text_view"{split($5,a,",");printf "%s %s %.40s\n",a[2],$2,$3}' | sort -n)
  D shot "$prefix-$(printf %02d $n)" >/dev/null 2>&1
  echo "== screen $n"; echo "$cur" | sed 's/create_date_text_view/date/;s/template_name_text_view/prompt/;s/expire_date_text_view/expires/;s/view_detail_btn/VIEW-DETAIL/;s/processing_text_view/PROCESSING/;s/feature_name/name/'
  [ "$cur" = "$prev" ] && { echo "END after $n screens"; exit 0; }
  prev="$cur"
  D drag 540 2000 540 1000 >/dev/null 2>&1; sleep 1.5
done
echo "STOP: $max screens without reaching the end"

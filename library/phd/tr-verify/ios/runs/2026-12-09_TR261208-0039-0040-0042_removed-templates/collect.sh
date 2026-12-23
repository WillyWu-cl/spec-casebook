#!/bin/zsh
# usage: collect.sh <out-name> <x> <y1> <y2> [maxIdle]
# scrolls the visible list, collecting Cell identifiers starting with CMS-
cd /Users/umac/Desktop/spec_agent_v2
export PATH=~/.local/node/bin:$PATH SPEC_AGENT_V2_WDA_PORT=8101 SPEC_AGENT_V2_APP_BUNDLE=com.cyberlink.photodirector
R=library/phd/tr-verify/ios/runs/2026-12-09_TR261208-0039-0040-0042_removed-templates
out=$R/app-lists/$1.txt; mkdir -p $R/app-lists; : > $out.raw
idle=0; max=${5:-3}; n=0; prev=0
while (( idle < max )); do
  node scripts/device.ts $R els 2>/dev/null | awk -F' \\| ' '$1=="Cell" && $2 ~ /^CMS-/ {print $2" | "$3" | "$4}' >> $out.raw
  sort -u $out.raw > $out
  cnt=$(wc -l < $out | tr -d ' ')
  if (( cnt == prev )); then idle=$((idle+1)); else idle=0; fi
  prev=$cnt; n=$((n+1))
  node scripts/device.ts $R drag $2 $3 $2 $4 400 >/dev/null 2>&1
  sleep 1
done
echo "$1: $cnt cells after $n screens"

cd /Users/umac/Desktop/spec_agent_v2
export PATH=$HOME/.local/node/bin:$PATH SPEC_AGENT_V2_APP_BUNDLE=com.cyberlink.photodirector SPEC_AGENT_V2_WDA_PORT=8101
R=library/phd/tr-verify/ios/runs/2026-12-10_template-catalog-video
V=$R/video
D(){ node scripts/device.ts $R "$@"; }
now(){ perl -MTime::HiRes=time -e 'printf "%.3f", time'; }
C(){ printf '{"t":%s,"text":%s}\n' "$(now)" "$(printf '%s' "$1" | python3 -c 'import json,sys;print(json.dumps(sys.stdin.read()))')" >> $V/captions.jsonl; }
# scroll down until the page stops changing (max N drags); prints the count
SE(){ local n=0 max=${1:-15} prev cur; prev=$(D els | grep -E "^Cell" | md5); while [ $n -lt $max ]; do D drag 160 540 160 220 450 >/dev/null; sleep 1.0; n=$((n+1)); cur=$(D els | grep -E "^Cell" | md5); [ "$cur" = "$prev" ] && break; prev=$cur; done; echo "scrolls=$n"; }
# GAP: mark the idle time between my command chunks so make.py cuts it out
GAPA(){ printf '{"a":%s}\n' "$(now)" >> $V/gaps.jsonl; }
GAPB(){ printf '{"b":%s}\n' "$(now)" >> $V/gaps.jsonl; }
# SCR x y1 x2 y2 max dwell: drag repeatedly until the list stops changing
SCR(){ local x1=$1 y1=$2 x2=$3 y2=$4 max=${5:-60} dw=${6:-0.6} n=0 prev cur; prev=$(D els | grep -E "^Cell" | md5); while [ $n -lt $max ]; do D drag $x1 $y1 $x2 $y2 550 >/dev/null; sleep $dw; n=$((n+1)); cur=$(D els | grep -E "^Cell" | md5); [ "$cur" = "$prev" ] && break; prev=$cur; done; echo "scrolls=$n"; }
F () {
	printf '{"t":%s,"n":%s,"name":"%s"}\n' "$(now)" "$1" "$2" >> $V/steps.jsonl
}

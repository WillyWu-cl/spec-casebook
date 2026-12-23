cd /Users/umac/Desktop/spec_agent_v2
export PATH=$HOME/.local/node/bin:$PATH SPEC_AGENT_V2_APP_BUNDLE=com.cyberlink.photodirector SPEC_AGENT_V2_WDA_PORT=8101
R=library/phd/tr-verify/ios/runs/2026-12-09_submission-video
V=$R/video
D(){ node scripts/device.ts $R "$@"; }
now(){ perl -MTime::HiRes=time -e 'printf "%.3f", time'; }
# C "caption text"  — the caption shown from now until the next C
C(){ printf '{"t":%s,"text":%s}\n' "$(now)" "$(printf '%s' "$1" | python3 -c 'import json,sys;print(json.dumps(sys.stdin.read()))')" >> $V/captions.jsonl; }

cd /Users/umac/Desktop/spec_agent_v2
export PATH=$HOME/.local/node/bin:$PATH SPEC_AGENT_V2_APP_BUNDLE=com.cyberlink.photodirector SPEC_AGENT_V2_WDA_PORT=8101 SPEC_AGENT_V2_WDA_TEAM=5F3J5DT3D2 SPEC_AGENT_V2_WDA_BUNDLE=com.cyberlinkqa.qaappqa.WebDriverAgentRunner
R=library/phd/tr-verify/ios/runs/2026-12-10_submission-video-v2
V=$R/video
D(){ node scripts/device.ts $R "$@"; }
now(){ perl -MTime::HiRes=time -e 'printf "%.3f", time'; }
C(){ printf '{"t":%s,"text":%s}\n' "$(now)" "$(printf '%s' "$1" | python3 -c 'import json,sys;print(json.dumps(sys.stdin.read()))')" >> $V/captions.jsonl; }
# S n "name": script step marker
S(){ printf '{"t":%s,"n":%s,"name":%s}\n' "$(now)" "$1" "$(printf '%s' "$2" | python3 -c 'import json,sys;print(json.dumps(sys.stdin.read()))')" >> $V/steps.jsonl; }
# idle gap between my command chunks: cut out by make.py
GAPA(){ printf '{"a":%s}\n' "$(now)" >> $V/gaps.jsonl; }
GAPB(){ printf '{"b":%s}\n' "$(now)" >> $V/gaps.jsonl; }

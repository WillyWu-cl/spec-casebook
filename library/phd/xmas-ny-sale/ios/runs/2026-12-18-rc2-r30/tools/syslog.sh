#!/bin/bash
# syslog.sh <segment> — append the iPhone's system log lines buffered by the Appium session (since its last read) to
# <run dir>/logs/<segment>-syslog/syslog.txt, one "<ISO time> <line>" per line, and print how many PhotoDirector
# lines came in. Read-only: it never presses the phone. Why: app-setup.ts pull-logs is PowerDirector's (it looks for
# PowerDirector's Launcher ids) and PhotoDirector iOS has no log pull yet, so the run reads the app's os_log lines from
# the device syslog instead. Served R1-a of the xmas-ny-sale iOS run (TC-002 and the interstitial rows, TC-060).
# Usage: tools/syslog.sh R1-a   (reads .session and .wda-port from the run folder; Appium on 4723)
set -e
RUN="$(cd "$(dirname "$0")/.." && pwd)"
SID="$(cat "$RUN/.session")"; SEG="${1:-segment}"
OUT="$RUN/logs/$SEG-syslog"; mkdir -p "$OUT"
curl -s -m 120 -X POST -H 'Content-Type: application/json' -d '{"type":"syslog"}' \
  "http://127.0.0.1:${APPIUM_PORT:-4723}/session/$SID/se/log" \
| python3 -c '
import json,sys,datetime
v=json.load(sys.stdin).get("value",[])
n=0
with open(sys.argv[1],"a") as f:
  for e in v:
    t=datetime.datetime.fromtimestamp(e["timestamp"]/1000).isoformat(timespec="milliseconds")
    m=e["message"].replace("\n"," ")
    f.write(t+" "+m+"\n")
    if " photodirector" in m: n+=1
print(f"{len(v)} lines, {n} photodirector -> {sys.argv[1]}")
' "$OUT/syslog.txt"

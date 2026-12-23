#!/bin/bash
# mjpeg-grab.sh <seconds> <name> — record WDA's MJPEG screenshot stream (port = .wda-port + 1000, e.g. 9101) for
# <seconds> into <run dir>/screenshots/<name>/frame-NNN.jpg (with the time of each frame in the name order), in place
# of a screen recording: XCTest screen recording dropped the WDA connection on this phone (2026-12-17) and there is no
# ffmpeg. Read-only: it never presses the phone. Start it in the background, then launch the app with device.ts.
# Served the splash rows of the xmas-ny-sale iOS run (TC-070).
# Usage: tools/mjpeg-grab.sh 8 TC-070_splash
set -e
RUN="$(cd "$(dirname "$0")/.." && pwd)"
PORT=$(( $(cat "$RUN/.wda-port") + 1000 )); OUT="$RUN/screenshots/$2"; mkdir -p "$OUT"
curl -s -m "$1" "http://127.0.0.1:$PORT" -o "$OUT/stream.mjpeg" || true
python3 - "$OUT" <<'PY'
import sys,os
d=sys.argv[1]; b=open(os.path.join(d,"stream.mjpeg"),"rb").read(); i=n=0
while True:
  s=b.find(b"\xff\xd8",i)
  if s<0: break
  e=b.find(b"\xff\xd9",s)
  if e<0: break
  open(os.path.join(d,"frame-%03d.jpg"%n),"wb").write(b[s:e+2]); n+=1; i=e+2
os.remove(os.path.join(d,"stream.mjpeg")); print(n,"frames ->",d)
PY

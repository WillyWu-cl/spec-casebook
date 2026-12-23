#!/usr/bin/env python3
"""Capture an app screenshot plus a metadata sidecar.

`adb exec-out screencap -p` returns only the device display, so the image is
already scoped to the foreground app - no desktop cropping needed, and the
evidence stays small enough to be cheap to review.

Usage:
    python capture.py OUT.png --serial R5CX30YHZHV [--max-width 1080] [--no-resize]
"""
import argparse
import json
import os
import subprocess
import sys


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out")
    ap.add_argument("--serial", required=True)
    ap.add_argument("--adb", default=os.environ.get("ADB_PATH", "adb"))
    ap.add_argument("--max-width", type=int, default=1080)
    ap.add_argument("--no-resize", action="store_true")
    ap.add_argument("--no-meta", action="store_true")
    a = ap.parse_args()

    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    r = subprocess.run([a.adb, "-s", a.serial, "exec-out", "screencap", "-p"],
                       capture_output=True, timeout=120)
    data = r.stdout
    if not data:
        print("ERROR empty capture:", r.stderr.decode("utf-8", "replace")[:200])
        return 3
    with open(a.out, "wb") as f:
        f.write(data)

    native = resized = None
    try:
        from PIL import Image
        im = Image.open(a.out)
        native = im.size
        if not a.no_resize and im.width > a.max_width:
            h = round(im.height * a.max_width / im.width)
            im.convert("RGB").resize((a.max_width, h)).save(a.out)
            resized = (a.max_width, h)
    except Exception:
        pass

    if not a.no_meta:
        meta = {
            "serial": a.serial,
            "native_resolution": list(native) if native else None,
            "saved_resolution": list(resized) if resized else (list(native) if native else None),
            "capture_mode": "device_display_only (adb exec-out screencap)",
            "resized": bool(resized),
        }
        with open(a.out + ".json", "w", encoding="utf-8") as f:
            json.dump(meta, f, indent=1)

    kb = os.path.getsize(a.out) // 1024
    print("OK  %s  %d KB  device=%s  res=%s" %
          (a.out, kb, a.serial, "x".join(map(str, native)) if native else "?"))
    return 0


sys.exit(main())

#!/bin/bash
# Short form of device-android.ts for this run folder: d.sh <command> [args]
cd "$(git rev-parse --show-toplevel)"
export SPEC_AGENT_V2_SERIAL=RFCW2198L7B
exec node scripts/device-android.ts library/phd/tr-verify/android/runs/2026-12-29-tr261223-0009-changelog-s23 "$@"

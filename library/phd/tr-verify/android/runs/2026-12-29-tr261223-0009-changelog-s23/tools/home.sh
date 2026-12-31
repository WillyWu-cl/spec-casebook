#!/bin/bash
# home.sh [tab]: relaunch to Home, optional bottom tab
D="bash $(dirname $0)/d.sh"; $D terminate >/dev/null 2>&1; sleep 1; $D launch >/dev/null; sleep 5; [ -n "$1" ] && { $D lbl "$1" >/dev/null; sleep 3; }

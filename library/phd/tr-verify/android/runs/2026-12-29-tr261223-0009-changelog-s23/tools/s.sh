#!/bin/bash
# shot + look + texts in one: s.sh <name> [seconds to wait first]
T=$(dirname $0); sleep ${2:-3}; bash $T/d.sh shot $1 >/dev/null; bash $T/d.sh look $1 >/dev/null; bash $T/d.sh texts | tr '\n' '/' | cut -c1-900; echo

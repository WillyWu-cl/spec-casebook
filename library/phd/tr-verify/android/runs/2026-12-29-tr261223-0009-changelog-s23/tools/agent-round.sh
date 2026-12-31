#!/bin/bash
# New Agent chat from the Launcher, photo at picker tile (x y), one request, waits for the reply, prints texts.
# agent-round.sh <shot name> <x> <y> "<prompt>"
S=RFCW2198L7B; T=$(dirname $0); D="bash $T/d.sh"
$D terminate >/dev/null 2>&1; sleep 1; $D launch >/dev/null; sleep 6; $D lbl "AI Edit Agent" >/dev/null; sleep 4
$D id expand_upload_btn >/dev/null; sleep 3; $D tap $2 $3 >/dev/null; sleep 1; $D lbl Next >/dev/null; sleep 3
bash $T/agent-send.sh "$4"
L=$(ls $T/../logs/.live/logcat-*.txt | tail -1); N=$(grep -ac "AIEditAgent_Response_Received" $L)
for i in $(seq 1 30); do sleep 3; [ $(grep -ac "AIEditAgent_Response_Received" $L) -gt $N ] && break; done
sleep 5; $D bottom >/dev/null; sleep 1; $D shot $1 >/dev/null; $D texts | tail -14 | tr '\n' '/'; echo
grep -aoE '"reply_language":"[^"]*"' $L | tail -1; grep -aioE "iris-action://open[a-z?=_-]+" $L | tail -3 | tr '\n' ' '

#!/bin/bash
# agent-turn.sh "<prompt>": send in the open chat, wait up to 90 s for the reply, print language and last texts
T=$(dirname $0); D="bash $T/d.sh"; L=$(ls $T/../logs/.live/logcat-*.txt | tail -1); a=$(grep -ac '"reply_language"' $L); n=$(grep -ac "AIEditAgent_Response_Received" $L)
bash $T/agent-send.sh "$1" >/dev/null; for i in $(seq 1 30); do sleep 3; [ $(grep -ac "AIEditAgent_Response_Received" $L) -gt $n ] && break; done; sleep 4
echo "[$1] => $(grep -aoE '"reply_language":"[^"]*"' $L | tail -n +$((a+1)) | sort | uniq -c | tr '\n' ' ')"; $D bottom >/dev/null; $D texts | tail -8 | tr '\n' '/'; echo

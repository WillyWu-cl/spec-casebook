#!/bin/bash
# One listening reel for the voice rows TC-068 to TC-105 (no agent can hear): each clip is the spoken case number, then 8 s of that
# case's song. Adapted from round 1's tool: TC-074 uses its repeat, songs whose words start late or that go silent near 0:30 get their own start.
# Usage: tools/voice-reel.sh   (from anywhere; writes files/voice-reel.mp3; macOS `say` and ffmpeg)
set -e; D="$(cd "$(dirname "$0")/../files" && pwd)"; W=$(mktemp -d)
one(){ n=$1; f="$D/TC-$n-1.mp3"; [ "$n" = 074 ] && f="$D/TC-074-b-1.mp3"
  L=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); S=$(echo "$L*0.45" | bc)
  case $n in 076|105) S=32;; 092|101) S=16;; esac
  say -v Samantha -o "$W/$n.aiff" "$((10#$n))"
  ffmpeg -v error -y -i "$W/$n.aiff" -ss "$S" -t 8 -i "$f" -filter_complex "[0:a]aresample=44100,aformat=channel_layouts=stereo,apad=pad_dur=0.3[a];[1:a]aresample=44100,aformat=channel_layouts=stereo,afade=t=out:st=7.5:d=0.5[b];[a][b]concat=n=2:v=0:a=1" "$W/$n.wav"
  echo "$n $L $S $(ffmpeg -hide_banner -ss "$S" -t 8 -i "$f" -af volumedetect -f null - 2>&1 | grep -o 'mean_volume.*')"; }
for i in $(seq 68 105); do one $(printf %03d $i) & (( (i-67) % 6 == 0 )) && wait; done; wait
for i in $(seq 68 105); do echo "file '$W/$(printf %03d $i).wav'"; done > "$W/l.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$W/l.txt" -b:a 160k "$D/voice-reel.mp3"; ls "$W"/*.wav | wc -l; ffprobe -v error -show_entries format=duration -of csv=p=0 "$D/voice-reel.mp3"

#!/bin/bash
# Times one song from the Generate press until it plays. Serves TC-216. Usage: tools/timed-song.sh <try 1-5>
# Starts on the generator page, filled (01:30, 1 song, three images). Ends on the generator page, still filled.
# The task cache is watched by tools/observe-music-timing.py; presses go only through device-android.ts.
set -e
D="$(cd "$(dirname "$0")/.." && pwd)"; cd "$D/../../../../../.."; N=$1; SER=$(cat "$D/.serial")
d() { node scripts/device-android.ts "$D" "$@"; }
now() { python3 -c 'import time;print(time.time())'; }
node scripts/pull-songs.ts "$D" TC-216-$N before
python3 "$D/tools/observe-music-timing.py" $N > "$D/logs/TC-216-$N-observe.log" 2>&1 & O=$!
sleep 1; d els "Reference Image(3/10)" | grep -q . || { echo "form not filled"; kill $O; exit 1; }
P=$(now); echo "press $(adb -s $SER shell date +%T)"; d id btn_generate >/dev/null
node scripts/run-log.ts "$D" wait TC-216 start in-place >/dev/null
d do "waitfor btn_go_to_my_ai_music --timeout 60 --every 0.35 ;; shot TC-216-$N-dialog ;; id btn_go_to_my_ai_music ;; waitfor Generating --timeout 15 --every 0.3" | tail -1
d waitfor Generating --gone --every 0.7 --timeout 330 | tail -1
for i in 1 2 3 4 5 6 7 8; do
  if d els song_play | head -1 | grep -vq disabled; then break; fi; sleep 0.5
done
d do "id layout_my_music_song_leading ;; waitfor tv_my_music_playing_time --every 0.3 --timeout 5" | tail -2
Q=$(now); node scripts/run-log.ts "$D" wait TC-216 end | tail -1
d shot TC-216-$N-play >/dev/null; d id layout_my_music_song_leading >/dev/null
python3 -c "print('try $N: press to playing %.1f s' % ($Q-$P))"
wait $O || echo "observer failed"; cat "$D/logs/TC-216-$N-observe.log" | tail -3
node scripts/pull-songs.ts "$D" TC-216-$N pull 1 | grep -o 'duration=.*'
d do "id iv_my_music_back ;; waitfor btn_generate --timeout 8 ;; shot TC-216-$N-form" | tail -1

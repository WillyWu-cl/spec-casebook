# Last routes of segment R3-c: 12 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-049
No list: it used a screen recording. 13 presses.
```
back
waitfor [AID]TimeLine_Home --timeout 8
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl Home
waitfor STAGE --timeout 10
shot TC-049-1
id iv_menu
shot TC-049-2
back
lbl Mine
waitfor credit_point_textview --timeout 10
shot TC-049-3
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
shot TC-049-4
# by hand: a screen recording (record start)
id btn_generate
waitfor "Go to My AI Music" --timeout 12
shot TC-049-5
wait 3
shot TC-049-6
lbl "Go to My AI Music"
shot TC-049-7
# by hand: a screen recording (record stop TC-049-dialog)
```

## TC-051
No list: it waited up to 400 s for a result (a generation). 3 presses.
```
waitfor "Copy & Generate" --timeout 400
shot TC-051-1
shot TC-051-2
shot TC-051-3
# read: els song_add|song_more|song_play|song_favorite
id iv_my_music_back
shot TC-051-4
id layout_credit
waitfor btn_detail --timeout 10
shot TC-051-5
id btn_detail
waitfor creditAmount --timeout 20
shot TC-051-6
```

## TC-052
No list: it used `drag` at coordinates, which cannot be checked when played back. 14 presses, 4 at coordinates.
```
back
back
id iv_history
waitfor "Copy & Generate" --timeout 8
shot TC-052-1
drag 980 1 980 1820 600   # at coordinates: look after it
fingerdrag 940 12 940 1580 6   # at coordinates: look after it
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
wait 1
tap 546 939 --on scroll_indicator_touch_container
lbl "Screen recorder"
wait 1
shot TC-052-2
lbl "Start recording"
wait 5
tap 701 2118 --on button1
wait 5
waitfor iv_my_music_song_play --timeout 10
shot TC-052-3
tap 87 684 --on layout_my_music_song_leading
waitfor tv_my_music_playing_time --timeout 5
shot TC-052-4
shot TC-052-5
waitfor 01:21|01:22|01:23 --every 0.5 --timeout 90
shot TC-052-6
wait 6
shot TC-052-7
tap 87 1003 --on layout_my_music_song_leading
waitfor 00:01|00:02|00:03 --every 0.4 --timeout 7
shot TC-052-8
waitfor 01:23|01:24|01:25 --every 0.5 --timeout 96
shot TC-052-9
wait 6
shot TC-052-10
shot TC-052-11
waitfor 01:22|01:23|01:24 --every 0.5 --timeout 90
shot TC-052-12
wait 6
shot TC-052-13
shot TC-052-14
tap 972 173 --on iv_my_music_home
wait 3
shot TC-052-15
```

## TC-053
No list: it waited up to 390 s for a result (a generation). 12 presses.
```
back
id layout_credit
waitfor btn_detail --timeout 15
id btn_detail
waitfor creditAmount --timeout 20
back
back
tap 105 1725 --on 1.0
shot TC-053-1
id btn_generate
waitfor btn_generating_cancel --timeout 20
shot TC-053-2
id btn_generating_cancel
shot TC-053-3
id iv_history
shot TC-053-4
waitfor Generating --gone --every 1 --timeout 390
shot TC-053-5
shot TC-053-6
back
id layout_credit
shot TC-053-7
?tapif Details
shot TC-053-8
shot TC-053-9
```

## TC-054
No list: it waited up to 300 s for a result (a generation). 4 presses.
```
setval et_prompt "A short calm solo piano piece for a rainy evening."
hidekb
shot TC-054-1
id btn_generate
waitfor btn_generating_cancel --timeout 20
shot TC-054-2
id btn_go_to_my_ai_music
shot TC-054-3
shot TC-054-4
shot TC-054-5
waitfor Generating --gone --timeout 300 --every 1
shot TC-054-6
shot TC-054-7
```

## TC-055
No list: a `tap` hit a spot with no element recorded under it. 12 presses, 3 at coordinates.
```
back
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
shot TC-055-1
id btn_generate
waitfor btn_generating_cancel --timeout 20
shot TC-055-2
tap 239 2332   # at coordinates: look after it
wait 1
shot TC-055-3
fingerdrag 920 1020 120 1020 5   # at coordinates: look after it
wait 1
shot TC-055-4
fingerdrag 540 1400 540 200 4   # at coordinates: look after it
wait 1
shot TC-055-5
wait 180
launch
waitfor STAGE --timeout 50
shot TC-055-6
# by hand: a log capture (logcat status)
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
shot TC-055-7
id iv_history
waitfor Generated --timeout 12
shot TC-055-8
waitfor Generating --gone --timeout 300
wait 3
shot TC-055-9
shot TC-055-10
```

## TC-057
No list: it used `burst` at coordinates, which cannot be checked when played back. 12 presses, 1 at coordinates.
```
back
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
tap 105 1725 --on 1.0
shot TC-057-1
burst 540 2039 2   # at coordinates: look after it
waitfor btn_go_to_my_ai_music --timeout 20
shot TC-057-2
id btn_go_to_my_ai_music
shot TC-057-3
waitfor Generating --gone --timeout 320 --every 1
wait 3
shot TC-057-4
wait 3
shot TC-057-5
back
id layout_credit
waitfor btn_detail --timeout 10
id btn_detail
waitfor creditAmount --timeout 15
shot TC-057-6
back
back
id iv_history
```

## TC-058
No list: it waited up to 340 s for a result (a generation). 9 presses.
```
back
id layout_reference_image_empty
shot TC-058-1
tap 880 830 --on album_area
tap 198 830 --on source_image_view
tap 540 830 --on album_area
shot TC-058-2
lbl Next
shot TC-058-3
id btn_generate
waitfor btn_go_to_my_ai_music|Uploading|error --every 0.35 --timeout 30
shot TC-058-4
shot TC-058-5
shot TC-058-6
shot TC-058-7
?tapif "Go to My AI Music"
shot TC-058-8
waitfor Generating --gone --every 1 --timeout 340
wait 4
shot TC-058-9
tap 87 684 --on layout_my_music_song_leading
shot TC-058-10
shot TC-058-11
shot TC-058-12
shot TC-058-13
```

## TC-059
No list: it waited up to 390 s for a result (a generation). 14 presses.
```
id layout_reference_image_empty
wait 4
shot TC-059-1
tap 198 830 --on source_image_view
tap 540 830 --on album_area
tap 880 830 --on album_area
tap 198 1100 --on album_area
tap 540 1100 --on album_area
tap 880 1100 --on album_area
tap 198 1440 --on album_area
tap 540 1440 --on album_area
tap 880 1440 --on album_area
tap 198 1750 --on album_area
shot TC-059-2
lbl Next
wait 4
shot TC-059-3
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 60
shot TC-059-4
id btn_go_to_my_ai_music
shot TC-059-5
waitfor Generating --gone --timeout 390 --every 1
shot TC-059-6
shot TC-059-7
shot TC-059-8
```

## TC-060
No list: it waited up to 320 s for a result (a generation). 19 presses.
```
back
back
waitfor [AID]TimeLine_Home --timeout 8
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
shot TC-060-1
tap 105 1725 --on 1.0
id layout_genre_pill
scrollto Jazz 523 985 1420
shot TC-060-2
lbl Jazz
id layout_mood_pill
lbl Happy
id layout_theme_pill
lbl Travel
shot TC-060-3
id layout_theme_pill
shot TC-060-4
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 40
shot TC-060-5
id btn_go_to_my_ai_music
waitfor Generating --timeout 10
shot TC-060-6
waitfor Generating --gone --timeout 320 --every 1
wait 4
shot TC-060-7
shot TC-060-8
tap 87 684 --on layout_my_music_song_leading
waitfor tv_my_music_playing_time --timeout 8
shot TC-060-9
wait 10
shot TC-060-10
tap 87 684 --on layout_my_music_song_leading
```

## TC-063
No list: it waited up to 350 s for a result (a generation). 6 presses.
```
back
id iv_trash
shot TC-063-1
setval et_prompt "A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumental piece for a slow morning. Acoustic guitar carries the melody, a soft piano answers it, and a low cello holds long notes underneath. The tempo stays near seventy beats per minute. The first part is quiet, the middle part grows a little warmer with light brushed drums, and the last part returns to the first melody and fades out gently. A calm instrumen"
hidekb
shot TC-063-2
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 60
shot TC-063-3
id btn_go_to_my_ai_music
waitfor Generating --timeout 10
shot TC-063-4
waitfor Generating --gone --every 1 --timeout 350
shot TC-063-5
wait 5
shot TC-063-6
```

## TC-216
No list: it waited up to 120 s for a result (a generation). 38 presses, 1 at coordinates.
```
back
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
shot TC-216-1
id layout_reference_image_empty
wait 4
tap 880 830 --on album_area
tap 198 830 --on source_image_view
tap 540 830 --on album_area
lbl Next
waitfor "Import Reference Image(3/10)" --timeout 20
shot TC-216-2
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120 --every 0.35
shot TC-216-3
id btn_go_to_my_ai_music
waitfor Generating --timeout 20
shot TC-216-4
waitfor Generating --gone --every 0.7 --timeout 390
wait 3
shot TC-216-5
tap 87 684 --on layout_my_music_song_leading
waitfor tv_my_music_playing_time --every 0.3 --timeout 4
wait 1
shot TC-216-6
back
shot TC-216-7
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120 --every 0.35
shot TC-216-8
id btn_go_to_my_ai_music
waitfor Generating --timeout 20
shot TC-216-9
waitfor Generating --gone --every 0.7 --timeout 390
wait 5
shot TC-216-10
tap 87 684 --on layout_my_music_song_leading
waitfor tv_my_music_playing_time --every 0.3 --timeout 4
wait 1
shot TC-216-11
back
shot TC-216-12
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120 --every 0.35
shot TC-216-13
id btn_go_to_my_ai_music
waitfor Generating --timeout 20
shot TC-216-14
waitfor Generating --gone --every 0.7 --timeout 390
wait 5
shot TC-216-15
tap 87 684 --on layout_my_music_song_leading
waitfor tv_my_music_playing_time --every 0.3 --timeout 4
wait 1
shot TC-216-16
back
shot TC-216-17
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120 --every 0.35
shot TC-216-18
id btn_go_to_my_ai_music
waitfor Generating --timeout 20
shot TC-216-19
waitfor Generating --gone --every 0.7 --timeout 390
wait 5
shot TC-216-20
tap 87 684 --on layout_my_music_song_leading
waitfor tv_my_music_playing_time --every 0.3 --timeout 4
wait 1
shot TC-216-21
back
shot TC-216-22
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 120 --every 0.35
shot TC-216-23
id btn_go_to_my_ai_music
waitfor Generating --timeout 20
shot TC-216-24
waitfor Generating --gone --every 0.7 --timeout 390
wait 5
shot TC-216-25
tap 87 684 --on layout_my_music_song_leading
waitfor tv_my_music_playing_time --every 0.3 --timeout 4
wait 1
shot TC-216-26
back
shot TC-216-27
id layout_credit
waitfor btn_detail --timeout 15
id btn_detail
waitfor creditAmount --timeout 15
shot TC-216-28
fingerdrag 540 1720 540 1250 6   # at coordinates: look after it
shot TC-216-29
back
back
back
waitfor [AID]TimeLine_Home --timeout 10
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
shot TC-216-30
# by hand: a log pull (pull-logs R2-c)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
# by hand: a log capture (logcat start)
# by hand: a build check
shot TC-216-31
```

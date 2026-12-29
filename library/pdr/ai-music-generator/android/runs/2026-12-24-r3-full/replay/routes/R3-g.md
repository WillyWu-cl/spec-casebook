# Last routes of segment R3-g: 8 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-121
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 24 presses, 14 at coordinates.
```
lbl Mine
waitfor Free --timeout 10
shot TC-121-1
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A cheerful ukulele tune about a picnic"
hidekb
shot TC-121-2
fingerdrag 455 1556 60 1556   # at coordinates: look after it
shot TC-121-3
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-121-4
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-121-5
waitfor iv_my_music_song_play --timeout 20
waitfor Generating... --gone --timeout 180 --every 1
shot TC-121-6
id iv_my_music_back
waitfor iv_history --timeout 8
shot TC-121-7
id iv_history
waitfor tv_my_music_header_date --timeout 6
shot TC-121-8
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-9
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-10
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-11
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-12
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-13
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-14
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-15
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-16
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-17
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-18
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-19
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-20
drag 540 2150 540 650   # at coordinates: look after it
shot TC-121-21
```

## TC-123
No list: it used a screen recording. 21 presses, 4 at coordinates.
```
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
id iv_history
waitfor iv_my_music_song_play --timeout 8
shot TC-123-1
# by hand: a screen recording (record start)
fingerdrag 900 845 400 845 15   # at coordinates: look after it
shot TC-123-2
tap 87 684 --on layout_my_music_song_leading
shot TC-123-3
tap 87 684 --on 4212.0
id iv_history
id iv_my_music_back
waitfor iv_my_music_song_play --timeout 8
shot TC-123-4
# by hand: a screen recording (record start)
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
wait 1
shot TC-123-5
tap 546 939 --on scroll_indicator_touch_container
lbl "Screen recorder"
shot TC-123-6
shot TC-123-7
tap 701 2118 --on button1
wait 5
tap 87 684 --on layout_my_music_song_leading
waitfor layout_my_music_playing_waveform --timeout 7
shot TC-123-8
fingerdrag 900 845 435 845 20   # at coordinates: look after it
shot TC-123-9
tap 87 684 --on 16204.0
shot TC-123-10
tap 87 684 --on 16605.0
shot TC-123-11
wait 2
tap 87 1007 --on layout_my_music_song_leading
wait 2
shot TC-123-12
tap 87 865 --on 2936.0
shot TC-123-13
tap 972 173 --on iv_my_music_home
wait 3
```

## TC-124
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 6 presses, 2 at coordinates.
```
shot TC-124-1
# read: els layout_my_music_song_leading
# read: els playing
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
wait 1
shot TC-124-2
tap 546 939 --on scroll_indicator_touch_container
lbl "Screen recorder"
wait 1
shot TC-124-3
tap 701 2118 --on button1
wait 5
tap 87 1707 --on layout_my_music_song_leading
shot TC-124-4
waitfor 00:34|00:35|00:36|00:37 --timeout 45 --every 0.75
shot TC-124-5
wait 5
shot TC-124-6
```

## TC-125
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 2 at coordinates.
```
tap 87 684 --on layout_my_music_song_leading
waitfor layout_my_music_playing_waveform --timeout 6
wait 2
shot TC-125-1
id tv_my_music_tab_favorite
shot TC-125-2
id tv_my_music_tab_generated
shot TC-125-3
tap 87 684 --on layout_my_music_song_leading
waitfor layout_my_music_playing_waveform --timeout 6
wait 2
shot TC-125-4
id iv_my_music_back
shot TC-125-5
id iv_history
shot TC-125-6
shot TC-125-7
id iv_history
waitfor iv_my_music_song_play --timeout 8
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
wait 1
shot TC-125-8
tap 546 939 --on scroll_indicator_touch_container
lbl "Screen recorder"
wait 1
shot TC-125-9
tap 701 2118 --on button1
wait 5
tap 87 684 --on layout_my_music_song_leading
waitfor layout_my_music_playing_waveform --timeout 6
wait 2
shot TC-125-10
home
shot TC-125-11
shot TC-125-12
shot TC-125-13
tap 972 173 --on iv_my_music_home
wait 3
```

## TC-127
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 13 presses, 2 at coordinates.
```
shot TC-127-1
tap 1012 866 --on iv_my_music_song_more
wait 1
shot TC-127-2
tap 230 1829 --on action_bar_root
wait 1
shot TC-127-3
# read: els ukulele
shot TC-127-4
# read: els File Manager
lbl "File Manager +"
waitfor Downloads|Save --timeout 10
shot TC-127-5
lbl Downloads
waitfor Save --timeout 8
lbl Save
waitfor "2. A cheerful ukulele" --timeout 9
shot TC-127-6
# read: els 2. A cheerful ukulele
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
wait 1
shot TC-127-7
tap 546 939 --on scroll_indicator_touch_container
lbl "Screen recorder"
wait 1
shot TC-127-8
tap 701 2118 --on button1
wait 5
lbl "2. A cheerful ukulele tune about a picnic (1).mp3"
waitfor Stop --timeout 8
wait 3
shot TC-127-9
lbl Stop
shot TC-127-10
tap 972 173 --on "More options"
wait 3
waitfor iv_my_music_song_play --timeout 8
shot TC-127-11
```

## TC-156
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 3 at coordinates.
```
id iv_my_music_back
setval et_prompt "A smooth evening song about city lights in the rain"
hidekb
id layout_genre_pill
shot TC-156-1
scrollto Jazz 540 1010 1400
shot TC-156-2
lbl Jazz
id layout_genre_pill
shot TC-156-3
id layout_vocal_gender_dropdown
id switch_vocal
wait 1
shot TC-156-4
tap 641 1388 --on Settings
id layout_language_dropdown
wait 1
shot TC-156-5
tap 600 1001 --on "Describe your idea"
fingerdrag 540 1500 540 1100   # at coordinates: look after it
shot TC-156-6
fingerdrag 450 1640 267 1640   # at coordinates: look after it
shot TC-156-7
fingerdrag 284 1819 455 1819   # at coordinates: look after it
shot TC-156-8
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-156-9
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-156-10
waitfor iv_my_music_song_play --timeout 20
waitfor Generating... --gone --timeout 180 --every 1
wait 3
shot TC-156-11
id iv_my_music_back
waitfor iv_history --timeout 7
shot TC-156-12
id iv_history
waitfor tv_my_music_header_date --timeout 8
shot TC-156-13
tap 365 544 --on "Copy & Generate"
waitfor Japanese --timeout 8
shot TC-156-14
id layout_genre_pill
shot TC-156-15
scrollto Jazz 540 891 1250
shot TC-156-16
# read: els Jazz
```

## TC-159
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 11 presses, 3 at coordinates.
```
id iv_history
waitfor tv_my_music_header_date --timeout 8
shot TC-159-1
tap 365 544 --on "Copy & Generate"
waitfor Japanese --timeout 8
fingerdrag 540 1500 540 1100   # at coordinates: look after it
shot TC-159-2
fingerdrag 455 1819 60 1819   # at coordinates: look after it
shot TC-159-3
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-159-4
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-159-5
waitfor Generating... --gone --timeout 180 --every 1
waitfor iv_my_music_song_play --timeout 20
shot TC-159-6
id iv_my_music_back
shot TC-159-7
id iv_history
waitfor tv_my_music_header_date --timeout 8
shot TC-159-8
tap 365 881 --on "Copy & Generate"
waitfor Japanese --timeout 5
fingerdrag 540 1500 540 1100   # at coordinates: look after it
shot TC-159-9
id iv_history
waitfor tv_my_music_header_date --timeout 8
shot TC-159-10
```

## TC-133
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 1 at coordinates.
```
shot TC-133-1
tap 1012 684 --on iv_my_music_song_more
wait 1
shot TC-133-2
tap 230 2097 --on action_bar_root
wait 1
shot TC-133-3
tap 731 1343 --on action_bar_root
waitfor iv_my_music_song_play --timeout 7
shot TC-133-4
id iv_history
id iv_my_music_back
waitfor iv_my_music_song_play --timeout 8
shot TC-133-5
id iv_my_music_home
lbl Mine
waitfor Free --timeout 8
shot TC-133-6
# read: els credit_point_textview
id credit_point_textview
waitfor Details --timeout 8
shot TC-133-7
# read: els Details
id btn_detail
waitfor "AI Music Generator|2026-11|2026-12" --timeout 12
wait 1
shot TC-133-8
fingerdrag 544 1910 544 910 10   # at coordinates: look after it
shot TC-133-9
back
waitfor Details --timeout 6
back
waitfor Free --timeout 8
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
shot TC-133-10
# by hand: a log pull (pull-logs R2-g)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
shot TC-133-11
# by hand: a log capture (logcat start)
# by hand: a build check
```

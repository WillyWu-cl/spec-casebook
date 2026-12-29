# Last routes of segment R3-j: 3 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-203
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 4 at coordinates.
```
fingerdrag 900 2050 700 2050 15   # at coordinates: look after it
# read: els playingTime
shot TC-203-1
fingerdrag 900 2050 850 2050 10   # at coordinates: look after it
# read: els playingTime
shot TC-203-2
lbl "AI Music Generator"
lbl Audio
waitfor "Charge 5 credits per song" --timeout 60
shot TC-203-3
lbl "AI Music Generator"
shot TC-203-4
id iv_history
waitfor Generated --timeout 30
shot TC-203-5
# read: els iv_my_music_song_add
waitfor iv_my_music_song_add --timeout 12
shot TC-203-6
# read: els iv_my_music_song_add
# read: els tv_my_music_song_title
tap 910 684 --on iv_my_music_song_add
shot TC-203-7
shot TC-203-8
# read: els item_view_title
# read: els playingTime
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
fingerdrag 950 15 950 1650 5   # at coordinates: look after it
# read: els Screen recorder
# read: els scroll_indicator_touch_container
tap 546 939 --on scroll_indicator_touch_container
waitfor "Screen recorder" --timeout 5
lbl "Screen recorder"
waitfor "Start recording" --timeout 8
# read: els Media
# read: els button1
shot TC-203-9
tap 701 2118 --on button1
waitfor playingTime --timeout 8
wait 4
shot TC-203-10
lbl [AID]TimeLine_Play
waitfor "Double tap on preview|btn_close|playingTime" --timeout 8
shot TC-203-11
?tapif "Double tap on preview to watch your video at full screen."
waitfor playingTime --timeout 10
shot TC-203-12
# read: els playingTime
# read: els TimeLine_P
wait 3
shot TC-203-13
# read: els playingTime
lbl [AID]TimeLine_Play
shot TC-203-14
tap 972 173 --on Export
shot TC-203-15
id btn_undo
waitfor btn_add_music --timeout 6
shot TC-203-16
# read: els playingTime
# read: els item_view_title
```

## TC-206
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 14 presses, 1 at coordinates.
```
shot TC-206-1
# read: els label
fingerdrag 1000 2230 250 2230 9   # at coordinates: look after it
# read: els label
shot TC-206-2
lbl "AI Magic"
waitfor "AI Music Generator" --timeout 8
shot TC-206-3
lbl "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 10
shot TC-206-4
setval et_prompt "Warm piano"
hidekb
id layout_genre_pill
waitfor Acoustic --timeout 15
lbl Acoustic
wait 1
shot TC-206-5
id layout_genre_pill
wait 1
id layout_reference_image_empty
wait 4
tap 198 830 --on source_image_view
lbl Next
waitfor "Import Reference Image(1/10)" --timeout 20
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
shot TC-206-6
id iv_history
waitfor Generated --timeout 30
wait 2
shot TC-206-7
id iv_back
waitfor "Charge 5 credits per song" --timeout 30
wait 2
shot TC-206-8
shot TC-206-9
```

## TC-136
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 8 presses, 3 at coordinates.
```
fingerdrag 1000 2230 200 2230 10   # at coordinates: look after it
shot TC-136-1
# read: els tool_entry_label
# read: els playingTime
fingerdrag 1000 2230 200 2230 10   # at coordinates: look after it
shot TC-136-2
# read: els tool_entry_label
lbl Replace
shot TC-136-3
fingerdrag 900 438 300 438 10   # at coordinates: look after it
shot TC-136-4
back
id btn_home
id layout_project
shot TC-136-5
lbl Mine
shot TC-136-6
# by hand: a log pull (pull-logs R1-j)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
# by hand: a build check
# by hand: a log capture (logcat status)
```

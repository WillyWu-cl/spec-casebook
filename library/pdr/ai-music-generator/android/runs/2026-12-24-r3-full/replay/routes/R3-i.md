# Last routes of segment R3-i: 7 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-169
No list: it used `drag` at coordinates, which cannot be checked when played back. 9 presses, 3 at coordinates.
```
id iv_back
waitfor TimeLine_Home|\bLater\b|Mine --timeout 8
?tapif [AID]TimeLine_Home
waitfor Mine|Later --timeout 8
?tapif Later
shot TC-169-1
# read: els Mine|Home|AI Magic
# read: els Mine
lbl Mine
waitfor "qau2 CLT" --timeout 6
shot TC-169-2
# read: els credit_point_textview
lbl AI Magic
waitfor "AI Storytelling" --timeout 15
scrollto "AI Music Generator"
shot TC-169-3
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
shot TC-169-4
waitfor "Charge 5 credits per song" --timeout 10
shot TC-169-5
drag 2230 700 2230 200   # at coordinates: look after it
shot TC-169-6
drag 2230 700 2230 200   # at coordinates: look after it
shot TC-169-7
drag 2230 200 2230 700   # at coordinates: look after it
shot TC-169-8
```

## TC-172
No list: it used `drag` at coordinates, which cannot be checked when played back. 17 presses, 3 at coordinates.
```
id iv_trash
drag 2230 700 2230 400   # at coordinates: look after it
shot TC-172-1
# read: els layout_reference_image_empty
id layout_reference_image_empty
waitfor source_image_view --timeout 12
shot TC-172-2
# read: els source_image_view
tap 2085 690 --on album_area
tap 230 690 --on source_image_view
tap 495 690 --on album_area
tap 760 690 --on album_area
tap 1025 690 --on album_area
tap 1290 690 --on album_area
tap 1555 690 --on album_area
tap 1820 690 --on album_area
shot TC-172-3
fingerdrag 2220 740 2220 540 10   # at coordinates: look after it
shot TC-172-4
# read: els source_image_view
tap 465 740 --on album_area
tap 200 740 --on album_area
shot TC-172-5
# read: els mediaPickerStoryboardTip
id mediaPickerStoryboardOK
waitfor tv_reference_image_title --timeout 12
shot TC-172-6
# read: els iv_reference_image_close
# read: els tv_reference_image
fingerdrag 1900 610 500 610 10   # at coordinates: look after it
shot TC-172-7
# read: els iv_reference_image_close
tap 2132 499 --on iv_reference_image_close
shot TC-172-8
# read: els tv_reference_image_title
```

## TC-173
No list: it used `drag` at coordinates, which cannot be checked when played back. 22 presses, 6 at coordinates.
```
id iv_reference_image_close
id iv_reference_image_close
id iv_reference_image_close
id iv_reference_image_close
id iv_reference_image_close
id iv_reference_image_close
id iv_reference_image_close
id iv_reference_image_close
id iv_reference_image_close
waitfor layout_reference_image_empty --timeout 6
shot TC-173-1
# read: els tv_reference_image_title
drag 2230 200 2230 750   # at coordinates: look after it
shot TC-173-2
id switch_vocal
shot TC-173-3
drag 2230 700 2230 100   # at coordinates: look after it
shot TC-173-4
id layout_vocal_gender_dropdown
shot TC-173-5
tap 1800 467 --on "Estimated song length"
expect tv_vocal_gender_value
id layout_language_dropdown
shot TC-173-6
# read: els tv_vocal_gender_value
fingerdrag 1880 960 1880 420 8   # at coordinates: look after it
shot TC-173-7
fingerdrag 1880 960 1880 420 8   # at coordinates: look after it
shot TC-173-8
fingerdrag 1880 960 1880 420 8   # at coordinates: look after it
shot TC-173-9
fingerdrag 1880 960 1880 420 8   # at coordinates: look after it
shot TC-173-10
tap 1750 1022 --on "Charge 5 credits per song"
shot TC-173-11
# read: els tv_language_value
id iv_vocal_gender_info
shot TC-173-12
id iv_language_info
shot TC-173-13
```

## TC-175
No list: it used `drag` at coordinates, which cannot be checked when played back. 9 presses, 3 at coordinates.
```
drag 2230 200 2230 750   # at coordinates: look after it
shot TC-175-1
id switch_vocal
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
shot TC-175-2
drag 2230 700 2230 150   # at coordinates: look after it
shot TC-175-3
# read: els slider_song
fingerdrag 679 730 280 730 8   # at coordinates: look after it
shot TC-175-4
# read: els tv_generate_credit
# read: els tv_credit
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 15
shot TC-175-5
id btn_go_to_my_ai_music
waitfor "A short instrumental acoustic guitar piece" --timeout 15
waitfor iv_my_music_back --timeout 12
shot TC-175-6
waitfor Generating... --gone --timeout 200 --every 1
shot TC-175-7
# read: els iv_my_music_song_play
shot TC-175-8
id iv_my_music_back
waitfor tv_credit --timeout 8
shot TC-175-9
# read: els tv_credit
```

## TC-176
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 30 presses, 12 at coordinates.
```
waitfor tv_credit --timeout 10
shot TC-176-1
# read: els et_prompt
id layout_genre_pill
lbl Acoustic
id layout_mood_pill
shot TC-176-2
# read: els tv_tag_chip
# read: els et_prompt
hidekb
id layout_genre_pill
tap 423 1020 --on Ambient
id layout_mood_pill
tap 379 1020 --on Dark
id layout_mood_pill
shot TC-176-3
# read: els et_prompt
id layout_reference_image_empty
waitfor source_image_view --timeout 12
shot TC-176-4
tap 540 830 --on album_area
tap 198 830 --on source_image_view
lbl Next
waitfor "Import Reference Image(2/10)" --timeout 15
id switch_vocal
shot TC-176-5
fingerdrag 540 1700 540 700 10   # at coordinates: look after it
shot TC-176-6
id layout_language_dropdown
shot TC-176-7
# read: els slider
tap 600 1398 --on "Vocal Gender"
shot TC-176-8
# read: els tv_language_value
fingerdrag 452 1639 170 1639 10   # at coordinates: look after it
shot TC-176-9
# read: els tv_length_value
# read: els slider_length
fingerdrag 105 1819 454 1819 10   # at coordinates: look after it
shot TC-176-10
# read: els tv_song_count_value
# read: els slider_song_count
tap 189 1639 --on 14.0
shot TC-176-11
# read: els tv_length_value
# read: els slider_length
tap 171 1639 --on 18.0
shot TC-176-12
# read: els tv_length_value
# read: els slider_length
fingerdrag 208 1639 174 1639 10   # at coordinates: look after it
shot TC-176-13
# read: els tv_length_value
# read: els slider_length
fingerdrag 145 1639 189 1639 10   # at coordinates: look after it
shot TC-176-14
# read: els tv_length_value
# read: els slider_length
fingerdrag 202 1639 172 1639 10   # at coordinates: look after it
shot TC-176-15
# read: els tv_length_value
# read: els slider_length
fingerdrag 195 1639 203 1639 8   # at coordinates: look after it
shot TC-176-16
# read: els tv_length_value
# read: els slider_length
fingerdrag 214 1639 182 1639 10   # at coordinates: look after it
shot TC-176-17
# read: els tv_length_value
# read: els slider_length
shot TC-176-18
# read: els et_prompt
waitfor tv_credit --timeout 8
shot TC-176-19
drag 2230 200 2230 800   # at coordinates: look after it
shot TC-176-20
drag 2230 750 2230 150   # at coordinates: look after it
shot TC-176-21
drag 2230 750 2230 150   # at coordinates: look after it
shot TC-176-22
waitfor tv_credit --timeout 8
shot TC-176-23
# read: els tv_length_value
# read: els tv_song_count_value
fingerdrag 1050 600 1050 1700 8   # at coordinates: look after it
shot TC-176-24
```

## TC-177
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 13 presses, 1 at coordinates.
```
id iv_back
waitfor "TimeLine_Home|Leave this page|Mine" --timeout 8
shot TC-177-1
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
shot TC-177-2
# read: els slider_song
fingerdrag 278 1725 60 1725 8   # at coordinates: look after it
shot TC-177-3
# read: els tv_generate_credit
# read: els tv_credit
# by hand: a screen recording (record start)
id btn_generate
waitfor btn_go_to_my_ai_music --timeout 12
shot TC-177-4
waitfor btn_go_to_my_ai_music --timeout 8
shot TC-177-5
shot TC-177-6
waitfor btn_go_to_my_ai_music --timeout 8
shot TC-177-7
shot TC-177-8
id btn_go_to_my_ai_music
waitfor "A short instrumental acoustic guitar piece" --timeout 15
waitfor iv_my_music_back --timeout 12
shot TC-177-9
waitfor Generating... --gone --timeout 200 --every 1
shot TC-177-10
# read: els iv_my_music_song_play
shot TC-177-11
id iv_my_music_back
waitfor tv_credit --timeout 8
shot TC-177-12
id layout_credit
waitfor Details --timeout 10
shot TC-177-13
lbl Details
waitfor "AI Music Generator" --timeout 14
shot TC-177-14
```

## TC-181
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 61 presses, 54 at coordinates.
```
back
waitfor "My Credits" --timeout 12
back
waitfor iv_history --timeout 12
id iv_history
waitfor tv_my_music_manage --timeout 10
shot TC-181-1
waitfor tv_my_music_manage --timeout 10
shot TC-181-2
id tv_my_music_manage
shot TC-181-3
# read: els check
id iv_my_music_song_checkbox
shot TC-181-4
# read: els manage_count
id tv_my_music_select_all
shot TC-181-5
# read: els manage_count
# read: els checkbox
fingerdrag 1300 860 1300 400 6   # at coordinates: look after it
shot TC-181-6
fingerdrag 1300 860 1300 400 6   # at coordinates: look after it
shot TC-181-7
drag 1300 906 1300 385 580   # at coordinates: look after it
shot TC-181-8
drag 1300 906 1300 385 580   # at coordinates: look after it
shot TC-181-9
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-10
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-11
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-12
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-13
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-14
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-15
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-16
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-17
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-18
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-19
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-20
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-21
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-22
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-23
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-24
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-25
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-26
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-27
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-28
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-29
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-30
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-31
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-32
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-33
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-34
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-35
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-36
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-37
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-38
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-39
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-40
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-41
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-42
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-43
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-44
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-45
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-46
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-47
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-48
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-49
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-50
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-51
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-52
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-53
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-54
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-55
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-56
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-57
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-58
expect "79 songs selected"
drag 1300 850 1300 450 500   # at coordinates: look after it
shot TC-181-59
# read: els my_music_song_duration
# read: els checkbox
# read: els manage_count
shot TC-181-60
id tv_my_music_cancel
waitfor tv_my_music_manage --timeout 8
shot TC-181-61
```

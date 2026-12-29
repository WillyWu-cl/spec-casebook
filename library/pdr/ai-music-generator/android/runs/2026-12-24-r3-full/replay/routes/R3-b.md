# Last routes of segment R3-b: 9 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-031
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 4 at coordinates.
```
shot TC-031-1
tap 198 780 --on source_image_view
waitfor 1/10 --timeout 8
shot TC-031-2
tap 198 1750 --on album_area
tap 540 780 --on album_area
tap 880 780 --on album_area
tap 198 1100 --on album_area
tap 540 1100 --on album_area
tap 880 1100 --on album_area
tap 198 1440 --on album_area
tap 540 1440 --on album_area
tap 880 1440 --on album_area
shot TC-031-3
# read: els mediaPickerStoryboardTip
tap 540 1750 --on album_area
shot TC-031-4
shot TC-031-5
# read: els mediaPickerStoryboardTip
lbl Next
waitfor Image(10/10) --timeout 8
shot TC-031-6
# read: els tv_reference_image_title
fingerdrag 900 1340 100 1340 12   # at coordinates: look after it
shot TC-031-7
fingerdrag 900 1340 100 1340 12   # at coordinates: look after it
shot TC-031-8
fingerdrag 200 1340 1000 1340 8   # at coordinates: look after it
shot TC-031-9
fingerdrag 200 1340 1000 1340 8   # at coordinates: look after it
shot TC-031-10
```

## TC-032
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 8 presses, 1 at coordinates.
```
tap 449 1250 --on iv_reference_image_close
tap 449 1250 --on iv_reference_image_close
tap 246 1250 --on iv_reference_image_close
tap 449 1250 --on iv_reference_image_close
tap 449 1250 --on iv_reference_image_close
tap 449 1250 --on iv_reference_image_close
shot TC-032-1
# read: els reference
fingerdrag 900 1340 350 1340 12   # at coordinates: look after it
shot TC-032-2
# read: els iv_reference_image_close
tap 571 1250 --on iv_reference_image_close
shot TC-032-3
# read: els tv_reference_image_title
```

## TC-033
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 1 at coordinates.
```
id layout_add_reference_image
shot TC-033-1
tap 198 1100 --on album_area
shot TC-033-2
lbl Next
shot TC-033-3
id layout_add_reference_image
shot TC-033-4
tap 540 1100 --on album_area
tap 880 1100 --on album_area
shot TC-033-5
lbl Next
shot TC-033-6
shot TC-033-7
id layout_add_reference_image
waitfor 6/10
shot TC-033-8
# read: els mediaPickerStoryboardTip
tap 880 1100 --on album_area
tap 198 1100 --on album_area
tap 540 1100 --on album_area
waitfor "photos (3/10)"
lbl Next
waitfor Image(3/10)
shot TC-033-9
id layout_add_reference_image
waitfor "photos (3/10)"
shot TC-033-10
tap 880 1100 --on album_area
tap 540 1100 --on album_area
waitfor "photos (5/10)"
shot TC-033-11
lbl Next
waitfor Image(5/10)
shot TC-033-12
fingerdrag 900 1340 100 1340 12   # at coordinates: look after it
shot TC-033-13
```

## TC-034
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 6 presses, 1 at coordinates.
```
# read: els iv_reference_image_close
fingerdrag 180 1340 960 1340 6   # at coordinates: look after it
shot TC-034-1
tap 449 1250 --on iv_reference_image_close
tap 449 1250 --on iv_reference_image_close
tap 449 1250 --on iv_reference_image_close
tap 449 1250 --on iv_reference_image_close
shot TC-034-2
# read: els tv_reference_image_title
id iv_reference_image_close
shot TC-034-3
# read: els tv_reference_image_title
# read: els shape
```

## TC-041
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 12 presses, 8 at coordinates.
```
shot TC-041-1
id layout_language_dropdown
shot TC-041-2
fingerdrag 700 1440 700 960 15   # at coordinates: look after it
shot TC-041-3
fingerdrag 700 1440 700 960 15   # at coordinates: look after it
shot TC-041-4
fingerdrag 700 1440 700 960 15   # at coordinates: look after it
shot TC-041-5
fingerdrag 700 1440 700 960 15   # at coordinates: look after it
shot TC-041-6
fingerdrag 700 960 700 1480 6   # at coordinates: look after it
shot TC-041-7
fingerdrag 700 960 700 1480 6   # at coordinates: look after it
shot TC-041-8
fingerdrag 700 960 700 1480 6   # at coordinates: look after it
shot TC-041-9
fingerdrag 700 960 700 1480 6   # at coordinates: look after it
shot TC-041-10
tap 600 1000 --on "Describe your idea"
shot TC-041-11
# read: els tv_language_value
id layout_language_dropdown
shot TC-041-12
tap 200 1360 --on Settings
shot TC-041-13
# read: els tv_language_value
```

## TC-047
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 9 presses, 7 at coordinates.
```
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
# read: els et_prompt
# read: els slider_song
shot TC-047-1
fingerdrag 279 1725 40 1725 12   # at coordinates: look after it
shot TC-047-2
# read: els tv_generate_credit
fingerdrag 105 1725 279 1725 10   # at coordinates: look after it
shot TC-047-3
# read: els tv_generate_credit
fingerdrag 279 1725 453 1725 10   # at coordinates: look after it
shot TC-047-4
# read: els tv_generate_credit
fingerdrag 453 1725 627 1725 10   # at coordinates: look after it
shot TC-047-5
# read: els tv_generate_credit
fingerdrag 627 1725 801 1725 10   # at coordinates: look after it
shot TC-047-6
# read: els tv_generate_credit
fingerdrag 801 1725 975 1725 10   # at coordinates: look after it
shot TC-047-7
# read: els tv_generate_credit
fingerdrag 975 1725 1070 1725 6   # at coordinates: look after it
shot TC-047-8
# read: els tv_generate_credit
```

## TC-043
No list: it needs app-language. 8 presses, 1 at coordinates.
```
# by hand: a language change (locale status)
launch --lang ja-JP
# by hand: a language change (locale status)
# by hand: a log capture (logcat status)
id cancel_button
waitfor layout_ai_magic|IAP_Back|iv_close --timeout 15
shot TC-043-1
id iv_close
waitfor layout_ai_magic --timeout 10
shot TC-043-2
# by hand: a log capture (logcat status)
id layout_ai_magic
wait 6
fingerdrag 540 1900 540 500 12   # at coordinates: look after it
wait 3
shot TC-043-3
# read: els tv_title
tap 290 1570 --on "AI 音楽生成"
waitfor switch_vocal --timeout 25
shot TC-043-4
id switch_vocal
waitfor tv_language_value --timeout 10
shot TC-043-5
# read: els tv_language_value
# read: els tv_vocal_gender
# read: els tv_generate_credit
waitfor tv_generate_credit --timeout 40
shot TC-043-6
# read: els tv_language_value
launch
# by hand: a language change (locale status)
# by hand: a log capture (logcat status)
waitfor cancel_button|iv_close|IAP_Back|layout_ai_magic --timeout 25
shot TC-043-7
```

## TC-044
No list: it needs app-language. 6 presses, 1 at coordinates.
```
launch --lang ru-RU
# by hand: a language change (locale status)
# by hand: a log capture (logcat status)
waitfor cancel_button|iv_close|IAP_Back|layout_ai_magic --timeout 25
shot TC-044-1
waitfor layout_ai_magic --timeout 10
shot TC-044-2
# by hand: a log capture (logcat status)
id layout_ai_magic
wait 6
fingerdrag 540 1900 540 500 12   # at coordinates: look after it
wait 3
shot TC-044-3
# read: els tv_title
tap 290 1570 --on "ИИ-Генератор музыки"
waitfor switch_vocal --timeout 25
shot TC-044-4
id switch_vocal
waitfor tv_language_value --timeout 10
shot TC-044-5
# read: els tv_language_value
# read: els tv_vocal_gender
# read: els tv_generate_credit
waitfor tv_generate_credit --timeout 40
shot TC-044-6
# read: els tv_language_value
launch
# by hand: a language change (locale status)
# by hand: a log capture (logcat status)
waitfor cancel_button|iv_close|IAP_Back|layout_ai_magic --timeout 25
shot TC-044-7
```

## TC-045
No list: it needs app-language. 9 presses, 1 at coordinates.
```
launch --lang ar-SA
# by hand: a language change (locale status)
# by hand: a log capture (logcat status)
waitfor cancel_button|iv_close|IAP_Back|layout_ai_magic --timeout 25
shot TC-045-1
waitfor layout_ai_magic --timeout 10
shot TC-045-2
# by hand: a log capture (logcat status)
id layout_ai_magic
wait 6
fingerdrag 540 1900 540 500 12   # at coordinates: look after it
wait 3
shot TC-045-3
# read: els tv_title
tap 290 1570 --on "مولد موسيقى AI"
waitfor switch_vocal --timeout 25
shot TC-045-4
id switch_vocal
waitfor tv_language_value --timeout 10
shot TC-045-5
# read: els tv_language_value
# read: els tv_vocal_gender
# read: els tv_generate_credit
waitfor tv_generate_credit --timeout 40
shot TC-045-6
# read: els tv_language_value
launch
# by hand: a language change (locale status)
# by hand: a log capture (logcat status)
waitfor cancel_button|iv_close|IAP_Back|layout_ai_magic --timeout 25
shot TC-045-7
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
shot TC-045-8
# read: els tv_credit
# by hand: a log capture (logcat status)
# by hand: a log pull (pull-logs R2-b)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
shot TC-045-9
# by hand: a log capture (logcat start)
# by hand: a build check
```

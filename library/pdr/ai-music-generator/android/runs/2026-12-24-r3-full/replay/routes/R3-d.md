# Last routes of segment R3-d: 20 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-068
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 2 at coordinates.
```
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
waitfor Mine --timeout 10
lbl Home
shot TC-068-1
lbl Mine
waitfor qau2 --timeout 12
shot TC-068-2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
shot TC-068-3
id btn_generate
shot TC-068-4
waitfor "btn_go_to_my_ai_music|AIGC Watermark|iv_my_music_back|Failed" --timeout 100
shot TC-068-5
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 10
shot TC-068-6
waitfor Generating... --gone --fail Failed|Retry --timeout 160 --every 1
id iv_my_music_song_play
wait 3
shot TC-068-7
id iv_my_music_song_play
```

## TC-069
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
shot TC-069-1
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-069-2
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 12
expect "A pop song about a summer trip with friends"
shot TC-069-3
waitfor Generating... --gone --fail Failed|Retry --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-069-4
id iv_my_music_song_play
```

## TC-070
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
shot TC-070-1
tap 600 998 --on "Describe your idea"
wait 1
shot TC-070-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-070-3
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 12
expect "A pop song about a summer trip with friends"
shot TC-070-4
waitfor Generating... --gone --fail Failed|Retry --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-070-5
id iv_my_music_song_play
```

## TC-071
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 19 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
shot TC-071-1
tap 600 998 --on "Describe your idea"
wait 1
shot TC-071-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-071-3
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 12
expect "A pop song about a summer trip with friends"
shot TC-071-4
waitfor Generating... --gone --fail Failed|Retry --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-071-5
id iv_my_music_song_play
```

## TC-072
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
shot TC-072-1
tap 600 1111 --on "Import Reference Image"
wait 1
shot TC-072-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-072-3
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 12
expect "A pop song about a summer trip with friends"
shot TC-072-4
waitfor Generating... --gone --fail Failed|Retry --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-072-5
id iv_my_music_song_play
```

## TC-073
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 43 presses, 4 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
shot TC-073-1
tap 600 1111 --on "Import Reference Image"
wait 1
shot TC-073-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-073-3
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 12
expect "A pop song about a summer trip with friends"
shot TC-073-4
id tv_my_music_song_view_details
wait 1
shot TC-073-5
tap 540 1301 --on action_bar_root
waitfor iv_my_music_back --timeout 8
shot TC-073-6
id iv_my_music_back
waitfor tv_credit --timeout 10
shot TC-073-7
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl Mine
waitfor credit_point_textview --timeout 10
shot TC-073-8
id credit_point_textview
waitfor btn_detail --timeout 10
id btn_detail
waitfor "Credit Details" --timeout 10
wait 2
shot TC-073-9
back
waitfor btn_detail --timeout 8
back
waitfor Mine --timeout 12
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
shot TC-073-10
tap 600 1111 --on "Import Reference Image"
wait 1
shot TC-073-11
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-073-12
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 12
expect "A pop song about a summer trip with friends"
shot TC-073-13
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-073-14
id iv_my_music_song_play
```

## TC-074
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
shot TC-074-1
tap 600 1224 --on "Add images"
wait 1
shot TC-074-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-074-3
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 12
expect "A pop song about a summer trip with friends"
shot TC-074-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-074-5
id iv_my_music_song_play
```

## TC-075
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 19 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
shot TC-075-1
tap 600 1224 --on "Add images"
wait 1
shot TC-075-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-075-3
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 12
expect "A pop song about a summer trip with friends"
shot TC-075-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-075-5
id iv_my_music_song_play
```

## TC-076
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
shot TC-076-1
tap 600 1337 --on Settings
wait 1
shot TC-076-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-076-3
?tapif "Go to My AI Music"
waitfor iv_my_music_back --timeout 12
expect iv_my_music_back
waitfor "A pop song about a summer trip with friends" --timeout 12
shot TC-076-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-076-5
id iv_my_music_song_play
```

## TC-077
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 19 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
shot TC-077-1
tap 600 1337 --on Settings
wait 1
shot TC-077-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-077-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-077-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-077-5
id iv_my_music_song_play
```

## TC-078
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 17 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
shot TC-078-1
tap 600 1450 --on "Vocal Gender"
wait 1
shot TC-078-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-078-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-078-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-078-5
id iv_my_music_song_play
```

## TC-079
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 19 presses, 2 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
shot TC-079-1
tap 600 1450 --on "Vocal Gender"
wait 1
shot TC-079-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-079-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-079-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-079-5
id iv_my_music_song_play
```

## TC-080
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 3 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-080-1
tap 600 1202 --on "Add images"
wait 1
shot TC-080-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-080-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-080-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-080-5
id iv_my_music_song_play
```

## TC-081
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 20 presses, 3 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-081-1
tap 600 1202 --on "Add images"
wait 1
shot TC-081-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-081-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-081-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-081-5
id iv_my_music_song_play
```

## TC-082
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 3 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-082-1
tap 600 1315 --on "Describe your idea"
wait 1
shot TC-082-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-082-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-082-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-082-5
id iv_my_music_song_play
```

## TC-083
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 20 presses, 3 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-083-1
tap 600 1315 --on "Describe your idea"
wait 1
shot TC-083-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-083-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-083-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-083-5
id iv_my_music_song_play
```

## TC-084
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 3 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-084-1
tap 600 1428 --on "Vocal Gender"
wait 1
shot TC-084-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-084-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-084-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-084-5
id iv_my_music_song_play
```

## TC-085
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 20 presses, 3 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-085-1
tap 600 1428 --on "Vocal Gender"
wait 1
shot TC-085-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-085-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-085-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-085-5
id iv_my_music_song_play
```

## TC-086
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 3 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-086-1
tap 600 1541 --on "Vocal Gender"
wait 1
shot TC-086-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-086-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-086-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-086-5
id iv_my_music_song_play
```

## TC-087
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 33 presses, 7 at coordinates.
```
id iv_my_music_back
wait 2
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "A pop song about a summer trip with friends"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_vocal_gender_dropdown
wait 1
tap 641 1388 --on Settings
wait 1
id layout_language_dropdown
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-087-1
tap 600 1541 --on "Vocal Gender"
wait 1
shot TC-087-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-087-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-087-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-087-5
id iv_my_music_song_play
id iv_my_music_back
waitfor tv_credit --timeout 10
shot TC-087-6
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl Mine
waitfor credit_point_textview --timeout 10
shot TC-087-7
id credit_point_textview
waitfor btn_detail --timeout 10
id btn_detail
waitfor "Credit Details" --timeout 10
wait 2
shot TC-087-8
fingerdrag 540 1900 540 700   # at coordinates: look after it
wait 1
shot TC-087-9
fingerdrag 540 1900 540 700   # at coordinates: look after it
wait 1
shot TC-087-10
fingerdrag 540 1900 540 700   # at coordinates: look after it
wait 1
shot TC-087-11
fingerdrag 540 1900 540 700   # at coordinates: look after it
wait 1
shot TC-087-12
back
waitfor btn_detail --timeout 8
back
waitfor Mine --timeout 12
lbl Home
wait 2
shot TC-087-13
# by hand: a Wi-Fi change (wifi status)
# by hand: a log pull (pull-logs R2-d)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
shot TC-087-14
# by hand: a build check
# by hand: a log capture (logcat start)
```

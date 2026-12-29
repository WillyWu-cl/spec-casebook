# Last routes of segment R3-e: 18 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-088
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 18 presses, 5 at coordinates.
```
lbl Mine
waitfor qau2
shot TC-088-1
# read: els qau2|Free|credit|CLT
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-088-2
tap 600 938 --on Theme
wait 1
shot TC-088-3
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-088-4
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-088-5
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-088-6
id iv_my_music_song_play
```

## TC-089
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 5 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-089-1
tap 600 938 --on Theme
wait 1
shot TC-089-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-089-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-089-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-089-5
id iv_my_music_song_play
```

## TC-090
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 20 presses, 5 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-090-1
tap 600 1050 --on "Import Reference Image"
wait 1
shot TC-090-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-090-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-090-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-090-5
id iv_my_music_song_play
```

## TC-091
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 5 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-091-1
tap 600 1050 --on "Import Reference Image"
wait 1
shot TC-091-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-091-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-091-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-091-5
id iv_my_music_song_play
```

## TC-092
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 20 presses, 5 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-092-1
tap 600 1163 --on "Add images"
wait 1
shot TC-092-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-092-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-092-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-092-5
id iv_my_music_song_play
```

## TC-093
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 5 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-093-1
tap 600 1163 --on "Add images"
wait 1
shot TC-093-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-093-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-093-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-093-5
id iv_my_music_song_play
```

## TC-094
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-094-1
tap 600 945 --on Theme
wait 1
shot TC-094-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-094-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-094-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-094-5
id iv_my_music_song_play
```

## TC-095
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 24 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-095-1
tap 600 945 --on Theme
wait 1
shot TC-095-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-095-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-095-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-095-5
id iv_my_music_song_play
```

## TC-096
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-096-1
tap 600 1058 --on "Import Reference Image"
wait 1
shot TC-096-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-096-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-096-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-096-5
id iv_my_music_song_play
```

## TC-097
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 24 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-097-1
tap 600 1058 --on "Import Reference Image"
wait 1
shot TC-097-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-097-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-097-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-097-5
id iv_my_music_song_play
```

## TC-098
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-098-1
tap 600 1171 --on "Add images"
wait 1
shot TC-098-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-098-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-098-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-098-5
id iv_my_music_song_play
```

## TC-099
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 24 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-099-1
tap 600 1171 --on "Add images"
wait 1
shot TC-099-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-099-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-099-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-099-5
id iv_my_music_song_play
```

## TC-100
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-100-1
tap 600 1284 --on "Describe your idea"
wait 1
shot TC-100-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-100-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-100-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-100-5
id iv_my_music_song_play
```

## TC-101
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 24 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-101-1
tap 600 1284 --on "Describe your idea"
wait 1
shot TC-101-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-101-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-101-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-101-5
id iv_my_music_song_play
```

## TC-102
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-102-1
tap 600 1397 --on Settings
wait 1
shot TC-102-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-102-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-102-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-102-5
id iv_my_music_song_play
```

## TC-103
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 24 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-103-1
tap 600 1397 --on Settings
wait 1
shot TC-103-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-103-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-103-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-103-5
id iv_my_music_song_play
```

## TC-104
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 22 presses, 7 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-104-1
tap 600 1510 --on "Vocal Gender"
wait 1
shot TC-104-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-104-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-104-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-104-5
id iv_my_music_song_play
```

## TC-105
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 40 presses, 10 at coordinates.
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
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
fingerdrag 700 1500 700 1100   # at coordinates: look after it
wait 1
shot TC-105-1
tap 600 1510 --on "Vocal Gender"
wait 1
shot TC-105-2
expect "A pop song about a summer trip with friends"
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-105-3
?tapif "Go to My AI Music"
waitfor "A pop song about a summer trip with friends" --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-105-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-105-5
id iv_my_music_song_play
id iv_my_music_back
waitfor 24411 --timeout 12
shot TC-105-6
id iv_back
waitfor TimeLine_Home --timeout 12
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl Mine
waitfor 24411 --timeout 12
shot TC-105-7
lbl Home
waitfor Stage_Server --timeout 12
shot TC-105-8
lbl Mine
waitfor 24411
id credit_point_textview
waitfor Details
lbl Details
shot TC-105-9
id iv_back
waitfor Details
lbl Details
waitfor Credit Details
wait 4
shot TC-105-10
expect AI Music Generator
fingerdrag 540 1900 540 700   # at coordinates: look after it
wait 1
shot TC-105-11
expect AI Music Generator
fingerdrag 540 1900 540 700   # at coordinates: look after it
wait 1
shot TC-105-12
expect AI Music Generator
fingerdrag 540 1900 540 700   # at coordinates: look after it
wait 1
shot TC-105-13
back
waitfor btn_detail --timeout 8
back
waitfor Mine --timeout 12
lbl Home
waitfor Stage_Server --timeout 12
shot TC-105-14
# by hand: a log pull (pull-logs R2-e)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
# by hand: a log capture (logcat start)
# by hand: a build check
shot TC-105-15
# read: els Mine
```

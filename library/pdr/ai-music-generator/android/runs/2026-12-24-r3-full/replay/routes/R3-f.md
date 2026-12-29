# Last routes of segment R3-f: 17 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-106
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 2 at coordinates.
```
id tv_premium
waitfor credit_point_textview
shot TC-106-1
# read: els credit_point_textview|Free|qau2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
lbl AI Magic
waitfor "AI Storytelling" --timeout 60
wait 2
scrollto "AI Music Generator"
tap 215 1750 --on "AI Music Generator"
waitfor "Charge 5 credits per song" --timeout 60
setval et_prompt "An upbeat pop song about a summer trip to the sea with friends, with bright synths and a catchy chorus"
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
shot TC-106-2
tap 600 1111 --on "Import Reference Image"
wait 1
shot TC-106-3
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-106-4
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-106-5
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-106-6
id iv_my_music_song_play
```

## TC-107
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 2 at coordinates.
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
setval et_prompt 一首輕快的流行歌，描述和朋友一起去海邊的夏日旅行，有明亮的合成器和朗朗上口的副歌
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
shot TC-107-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-107-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-107-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-107-4
id iv_my_music_song_play
```

## TC-108
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 16 presses, 1 at coordinates.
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
setval et_prompt "A cheerful pop song. Use these lyrics:
Morning bus is leaving town
Paper maps are upside down
Maggie brought her old guitar
Oliver has named the car
Salty wind and lemonade
Seven postcards never sent
Count the lanterns on the pier
Meet me back here every year"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
id layout_language_dropdown
wait 1
shot TC-108-1
tap 600 1111 --on "Import Reference Image"
wait 1
shot TC-108-2
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-108-3
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-108-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-108-5
id iv_my_music_song_play
```

## TC-109
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 14 presses, 1 at coordinates.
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
setval et_prompt "一首開心的流行歌。請使用這些歌詞：
清晨巴士離開小鎮
紙地圖拿反了方向
小梅帶著舊吉他
阿傑替車子取了名
鹹鹹海風配檸檬水
七張明信片沒寄出
數著碼頭上的燈籠
每年都回到這裡見"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
shot TC-109-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-109-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-109-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-109-4
id iv_my_music_song_play
```

## TC-110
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
setval et_prompt 請用英文演唱：一首輕快的流行歌，描述和朋友一起去海邊的夏日旅行，歌詞必須是英文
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
shot TC-110-1
tap 600 1111 --on "Import Reference Image"
wait 1
shot TC-110-2
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-110-3
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-110-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-110-5
id iv_my_music_song_play
```

## TC-111
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 2 at coordinates.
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
setval et_prompt 請用英文演唱：一首輕快的流行歌，描述和朋友一起去海邊的夏日旅行，歌詞必須是英文
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
shot TC-111-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-111-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-111-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-111-4
id iv_my_music_song_play
```

## TC-112
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 2 at coordinates.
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
setval et_prompt "An upbeat pop song about a summer trip to the sea with friends. Sing it in Chinese, the lyrics must be in Chinese"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
shot TC-112-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-112-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-112-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-112-4
id iv_my_music_song_play
```

## TC-113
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
setval et_prompt "An upbeat pop song about a summer trip to the sea with friends. Sing it in Chinese, the lyrics must be in Chinese"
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
shot TC-113-1
tap 600 1111 --on "Import Reference Image"
wait 1
shot TC-113-2
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-113-3
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-113-4
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-113-5
id iv_my_music_song_play
```

## TC-114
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
setval et_prompt "A pop song about a summer trip with friends, sung by a female singer with a soft high voice"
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
shot TC-114-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-114-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-114-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-114-4
id iv_my_music_song_play
```

## TC-115
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 2 at coordinates.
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
setval et_prompt "A pop song about a summer trip with friends, sung by a male singer with a deep low voice"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
shot TC-115-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-115-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-115-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-115-4
id iv_my_music_song_play
```

## TC-116
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 14 presses, 2 at coordinates.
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
setval et_prompt "A pop song about a summer trip with friends, sung by a singer with clear English lyrics from start to end"
hidekb
wait 1
fingerdrag 380 1554 30 1554   # at coordinates: look after it
wait 1
fingerdrag 230 1735 30 1735   # at coordinates: look after it
wait 1
shot TC-116-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-116-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-116-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-116-4
id iv_my_music_song_play
```

## TC-117
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 15 presses, 2 at coordinates.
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
setval et_prompt "A purely instrumental pop tune about a summer trip, no voice, no singing, no vocals at all"
hidekb
id switch_vocal
waitfor layout_language_dropdown --timeout 10
wait 1
fingerdrag 380 1791 30 1791   # at coordinates: look after it
wait 1
fingerdrag 230 1971 30 1971   # at coordinates: look after it
wait 1
shot TC-117-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-117-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-117-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-117-4
id iv_my_music_song_play
```

## TC-118
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 13 presses, 1 at coordinates.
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
setval et_prompt "A cheerful pop song. Lyrics:
Morning bus is leaving town
Paper maps are upside down
Maggie brought her old guitar
Oliver has named the car
Salty wind and lemonade
Seven postcards never sent
Count the lanterns on the pier
Meet me back here every year"
hidekb
wait 1
fingerdrag 230 1735 30 1735   # at coordinates: look after it
wait 1
shot TC-118-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-118-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-118-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-118-4
id iv_my_music_song_play
```

## TC-119
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 13 presses, 1 at coordinates.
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
setval et_prompt "A 30-second song: a short, happy pop tune about a summer trip. The whole song must last exactly 30 seconds"
hidekb
wait 1
fingerdrag 230 1735 30 1735   # at coordinates: look after it
wait 1
shot TC-119-1
# read: els et_prompt
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-119-2
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-119-3
waitfor Generating... --gone --timeout 180 --every 1
wait 1
id iv_my_music_song_play
wait 3
shot TC-119-4
id iv_my_music_song_play
```

## TC-162
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 11 presses, 3 at coordinates.
```
id iv_my_music_back
waitfor tv_credit
shot TC-162-1
id tv_credit
waitfor btn_detail
id btn_detail
waitfor creditExpandableTitle
shot TC-162-2
fingerdrag 540 2000 540 700   # at coordinates: look after it
wait 1
shot TC-162-3
fingerdrag 540 2000 540 700   # at coordinates: look after it
wait 1
shot TC-162-4
fingerdrag 540 2000 540 700   # at coordinates: look after it
wait 1
shot TC-162-5
back
back
shot TC-162-6
id iv_history
waitfor Generated --timeout 15
scrollto "Dec 24 - Failed" 540 570 2130
shot TC-162-7
id iv_my_music_header_info
shot TC-162-8
shot TC-162-9
```

## TC-167
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 28 presses, 3 at coordinates.
```
id iv_back
waitfor tv_credit_hint
id iv_my_music_back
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
shot TC-167-1
setval et_prompt "A short instrumental acoustic guitar piece, warm and relaxing."
hidekb
wait 1
fingerdrag 380 1554 30 1554   # at coordinates: look after it
wait 1
shot TC-167-2
fingerdrag 268 1735 1030 1735   # at coordinates: look after it
wait 1
shot TC-167-3
id btn_generate
waitfor btn_go_to_my_ai_music|iv_my_music_back --fail "AIGC Watermark|Failed" --timeout 90
shot TC-167-4
?tapif "Go to My AI Music"
waitfor tv_my_music_header_date --timeout 12
waitfor iv_my_music_back --timeout 12
shot TC-167-5
waitfor Generating... --gone --timeout 180 --every 1
shot TC-167-6
shot TC-167-7
id tv_my_music_song_view_details
shot TC-167-8
tap 540 1301 --on action_bar_root
wait 1
shot TC-167-9
# read: els iv_my_music_song_play
id iv_my_music_song_play
wait 3
shot TC-167-10
id iv_my_music_song_play
id iv_my_music_back
waitfor tv_credit
shot TC-167-11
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
waitfor tv_credit
waitfor "Charge 5 credits per song" --timeout 60
shot TC-167-12
id iv_back
wait 2
?tapif [AID]TimeLine_Home
wait 3
?tapif Later
id tv_premium
waitfor credit_point_textview
shot TC-167-13
id credit_point_textview
waitfor btn_detail
id btn_detail
waitfor creditExpandableTitle
shot TC-167-14
# read: els creditTitle
fingerdrag 540 1600 540 965   # at coordinates: look after it
wait 1
shot TC-167-15
```

## TC-153
No list: it used a log pull. 15 presses.
```
back
waitfor btn_detail
back
waitfor credit_point_textview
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
waitfor Generated
wait 1
shot TC-153-1
scrollto "Dec 24 - Failed" 540 570 2130
shot TC-153-2
id tv_my_music_manage
shot TC-153-3
tap 1001 1491 --on iv_my_music_song_checkbox
shot TC-153-4
expect "1 song selected"
id iv_my_music_manage_delete
shot TC-153-5
tap 731 1343 --on action_bar_root
shot TC-153-6
shot TC-153-7
id iv_history
waitfor tv_credit
id iv_my_music_back
waitfor Generated
shot TC-153-8
id iv_my_music_home
waitfor tv_home
id tv_home
shot TC-153-9
# by hand: a log pull (pull-logs R2-f)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
# by hand: a log capture (logcat start)
# by hand: a build check
shot TC-153-10
```

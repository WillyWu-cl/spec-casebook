# Last routes of segment R3-a: 5 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-160
No list: it used a log pull. 44 presses, 1 at coordinates.
```
id layout_home
shot TC-160-1
id layout_premium
shot TC-160-2
# read: els tv_account_name|tv_free_card_title|credit_point_textview
lbl AI Magic
waitfor "AI Creation" --timeout 15
scrollto "AI Music Generator"
shot TC-160-3
tap 215 1750 --on "AI Music Generator"
waitfor "Describe your idea" --timeout 35
id iv_history
waitfor "My AI Music" --timeout 20
shot TC-160-4
id iv_my_music_home
waitfor "AI Magic" --timeout 12
id layout_home
waitfor "New Project" --timeout 20
shot TC-160-5
# by hand: a log pull (pull-logs R2-a-pre-legacy --end)
# by hand: an app stop
# by hand: a build check
# by hand: a log capture (logcat start)
launch
shot TC-160-6
shot TC-160-7
id gdpr_accept_button
id btn_close
waitfor "New Project" --timeout 10
shot TC-160-8
id layout_premium
waitfor "User Sign in" --timeout 15
lbl "User Sign in"
waitfor "Forgot Password" --timeout 50
shot TC-160-9
wait 2
tap 414 1355 --on "Sign In"
shot TC-160-10
shot TC-160-11
back
id got_it_button
shot TC-160-12
# by hand: a log capture (logcat status)
lbl AI Magic
waitfor "AI Creation" --timeout 15
scrollto "AI Music Generator"
shot TC-160-13
tap 215 1750 --on "AI Music Generator"
waitfor "Acoustic|Genre|Try It Now" --timeout 22
shot TC-160-14
lbl "Try It Now"
waitfor Acoustic|Genre --timeout 20
shot TC-160-15
lbl "Ads & Trailers"
lbl Acoustic
lbl Dreamy
shot TC-160-16
id btn_generate
shot TC-160-17
tap 540 1490 --on action_bar_root
waitfor Generated|Retry|Failed --timeout 12
shot TC-160-18
waitfor "Copy & Generate|Retry|Generation failed" --timeout 185
shot TC-160-19
back
waitfor "Generate for" --timeout 15
shot TC-160-20
# read: els tv_credit
# by hand: a log pull (pull-logs R2-a-fixture --end)
# by hand: an app stop
# by hand: a build check
# by hand: a log capture (logcat start)
launch
waitfor "New Project|Continue|Get 7-Day|Try It Now|Get Started" --timeout 22
shot TC-160-21
id cancel_button
waitfor "New Project|Get 7-Day|Trial|Subscription|IAP_Back" --timeout 15
shot TC-160-22
id btn_close
waitfor "New Project" --timeout 15
shot TC-160-23
id layout_premium
waitfor "qau2 CLT" --timeout 18
shot TC-160-24
# by hand: a log capture (logcat status)
lbl "AI Magic"
scrollto "AI Music Generator"
shot TC-160-25
tap 215 1750 --on "AI Music Generator"
shot TC-160-26
shot TC-160-27
id iv_history
waitfor "Copy & Generate" --timeout 15
shot TC-160-28
# by hand: a screen recording (record start 50)
tap 87 684 --on layout_my_music_song_leading
wait 3
shot TC-160-29
tap 87 1007 --on layout_my_music_song_leading
wait 3
shot TC-160-30
# by hand: a screen recording (record stop TC-160-play)
id layout_my_music_copy_generate
shot TC-160-31
id layout_genre_pill
shot TC-160-32
id layout_mood_pill
shot TC-160-33
id layout_theme_pill
shot TC-160-34
id switch_vocal
id layout_theme_pill
shot TC-160-35
shot TC-160-36
id layout_mood_pill
fingerdrag 540 1370 540 1080 10   # at coordinates: look after it
shot TC-160-37
```

## TC-017
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 10 presses, 8 at coordinates.
```
# read: els layout_genre_pill
# read: els scroll_tag_chips
id layout_genre_pill
shot TC-017-1
# read: els scroll_tag_chips
# read: els tv_tag_chip
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
# by hand: a log capture (logcat status)
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
shot TC-017-2
# read: els layout_genre_pill
# read: els tv_tag_chip
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
shot TC-017-3
id layout_genre_pill
shot TC-017-4
# read: els scroll_tag_chips
```

## TC-018
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 8 presses, 6 at coordinates.
```
# read: els layout_mood_pill
# read: els scroll_tag_chips
id layout_mood_pill
shot TC-018-1
# read: els scroll_tag_chips
# read: els tv_tag_chip
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
shot TC-018-2
# read: els layout_mood_pill
# read: els tv_tag_chip
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
shot TC-018-3
id layout_mood_pill
shot TC-018-4
# read: els scroll_tag_chips
```

## TC-019
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 8 presses, 6 at coordinates.
```
# read: els layout_theme_pill
# read: els scroll_tag_chips
id layout_theme_pill
shot TC-019-1
# read: els scroll_tag_chips
# read: els tv_tag_chip
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1352 540 1056 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
shot TC-019-2
# read: els layout_theme_pill
# read: els tv_tag_chip
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
fingerdrag 540 1056 540 1352 10   # at coordinates: look after it
wait 1
# read: els tv_tag_chip
# read: els scroll_tag_chips
shot TC-019-3
id layout_theme_pill
shot TC-019-4
# read: els scroll_tag_chips
```

## TC-026
No list: it used a build check. 27 presses.
```
id iv_trash
type "Acoustic, soft, Acoustic"
shot TC-026-1
shot TC-026-2
hidekb
shot TC-026-3
tap 878 405 --on "Acoustic, soft, Acoustic"
shot TC-026-4
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
shot TC-026-5
tap 229 402 --on "Acoustic, soft,"
shot TC-026-6
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
tap 995 2025 --on "Describe your idea"
shot TC-026-7
hidekb
shot TC-026-8
id iv_trash
id layout_genre_pill
expect 0/5000
shot TC-026-9
# read: els tv_credit
# by hand: a build check
# by hand: a log pull (pull-logs R2-a)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
shot TC-026-10
# by hand: a log capture (logcat start)
# by hand: a build check
back
waitfor [AID]TimeLine_Home|Mine --timeout 12
?tapif [AID]TimeLine_Home
waitfor Mine --timeout 12
shot TC-026-11
# read: els Mine
# read: els layout_home
id tv_premium
waitfor Free|Pro+ --timeout 10
shot TC-026-12
# read: els credit_point_textview
# read: els qau2
```

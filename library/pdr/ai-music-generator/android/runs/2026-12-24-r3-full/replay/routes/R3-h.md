# Last routes of segment R3-h: 2 rows with no replay list, as each passed in 2026-12-24-r2-full

A route is the commands that passed the row last time, in order. It is a reference, not a list: do not play the
file. Bring about the Precondition, then send a stretch of it as one `do "cmd ;; cmd ;; …"` (up to the next line
marked `# at coordinates`, `# by hand` or a long `waitfor`), look, and go on; where the phone differs, find the way
as for any row. Take your own screenshots where the Expected Result needs them and judge from this build only
(run.md step 3, *Last route*).

## TC-149
No list: it used `fingerdrag` at coordinates, which cannot be checked when played back. 35 presses, 30 at coordinates.
```
id iv_history
waitfor "Charge 5 credits per song" --timeout 12
id iv_my_music_back
waitfor Manage --timeout 12
shot TC-149-1
id tv_my_music_manage
shot TC-149-2
id tv_my_music_select_all
shot TC-149-3
# read: els manage_count
# read: els check
# read: els song_title
shot TC-149-4
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-5
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-6
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-7
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-8
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-9
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-10
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-11
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-12
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-13
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-14
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-15
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-16
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-17
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-18
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-19
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-20
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-21
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-22
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-23
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-24
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-25
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-26
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-27
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-28
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-29
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-30
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-31
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-32
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-33
# read: els song_title
# read: els check
fingerdrag 500 1900 500 1000 12   # at coordinates: look after it
shot TC-149-34
id tv_my_music_select_all
shot TC-149-35
# read: els check
# read: els manage_
```

## TC-152
No list: it used a log pull. 16 presses.
```
id tv_my_music_cancel
waitfor Manage --timeout 10
scrollto Mango
shot TC-152-1
# read: els song_title
id tv_my_music_manage
waitfor "Select Songs" --timeout 12
tap 450 1008 --on Mango
tap 450 672 --on "10. Date"
waitfor "2 songs selected" --timeout 10
shot TC-152-2
# read: els checkbox
id iv_my_music_manage_delete
wait 2
shot TC-152-3
tap 348 1343 --on action_bar_root
waitfor "2 songs selected" --timeout 10
shot TC-152-4
# read: els checkbox
# read: els song_title
id iv_my_music_manage_delete
shot TC-152-5
tap 731 1343 --on action_bar_root
wait 4
shot TC-152-6
id tv_my_music_manage
waitfor "Select Songs" --timeout 8
id tv_my_music_select_all
waitfor "77 songs selected" --timeout 8
shot TC-152-7
id iv_history
id tv_my_music_cancel
waitfor "Charge 5 credits per song" --timeout 10
id iv_my_music_back
waitfor Manage --timeout 10
shot TC-152-8
id tv_my_music_tab_favorite
shot TC-152-9
id iv_my_music_back
waitfor "Charge 5 credits per song" --timeout 8
shot TC-152-10
# by hand: a log pull (pull-logs R2-h)
# by hand: a log capture (logcat status)
# by hand: a restart of the automation server
shot TC-152-11
# by hand: a log capture (logcat start)
# by hand: a build check
```

# Observations — 2026-12-22-r1-pixel8a

## O-1 · spec · TC-001 · R1-a
Batch Edit Room tool bar labels the tool 「Adjustments」 (plural); the table rows write 「Adjustment」. Table wording, not judged a defect.
Evidence: screenshots/TC-001-room.png
Outcome: table — Next draft writes 「Adjustments」 as the app labels the tool

## O-2 · finding · TC-043 · R1-b
Background Art in Batch Edit: after Undo of a Background ✓ and a second Background › same background › 「All」 › ✓, the two no-subject photos (plain sky / dusk) are no longer left unchanged: the background covers the whole frame (photo 2 half-blended with the sky). On the first apply in a fresh room they were left unchanged. Neither pass shows the skip toast or badge (TC-043).
Evidence: screenshots/TC-043-after3.png screenshots/TC-043-p2b.png screenshots/TC-043-p4b.png
Outcome: ticket — PHA262026P0292

## O-3 · environment · TC-043 · R1-b
No photo on the Pixel 8a is a landscape without a subject: Casebook seascape and HairColor pano are grid test charts and 1_Scene photos are landmarks; the subject detector found subjects in all of these. TC-043 used two generated plain-gradient landscapes in /sdcard/Pictures/TC043/ (with copies of 3 portraits); fixtures.md should name a real no-subject landscape.
Evidence: screenshots/TC-043-after2.png
Outcome: none — Fixture gap handled by generated stand-ins; fixtures.md already says to use the closest photo

## O-4 · knowledge · TC-010 · R1-b
Batch Edit 「Adjustments」 › Exposure shows an EV value (a tap at +30 % of the slider's half range reads 「1.07」), not ±100: rows that say 「Exposure +30」 mean any visible Exposure change. The picker's 「All」 lists newest first, so each batch save (and any file copied to the phone) shifts the tiles a coordinate recipe picks (recipes/batch5.steps).
Evidence: screenshots/TC-010-exposure.png
Outcome: knowledge — I-088

## O-5 · tooling · TC-017 · R1-c
device-android.ts lbl on a dialog button (「Remove」 in the Delete Confirm Dialog, 「Start」 in 「Enhance 4 photos?」) reported 「clicked」 but the dialog stayed open: lbl matched an element of the covered page; id left_button / right_button works. Rows used id for every dialog button after.
Outcome: none — Worked around: dialog buttons pressed by id (left_button / right_button)

## O-6 · knowledge · TC-030 · R1-c
Batch AI Enhance on 20.20.0 (Premium, Test Server) enhances every photo of the batch at once (「Enhance 4 photos?」 / 「Processing takes a moment and cannot be canceled once started.」), took 29 s for 4 photos and charged no credits (772 before and after).
Evidence: screenshots/TC-030-0-enhancing.png
Outcome: knowledge — I-089

## O-7 · spec · TC-046 · R1-c
Only the Adjustments room has the ⓘ (batchInfoBtn 「Help」) at the top left; Crop & Rotate shows ‹ (Cancel) there, and AI Enhance, Filter, Text, Sticker and Background Art show nothing there. The Adjustments Exposure slider reads in EV-like decimals (a tap at 65% of the track gives 1.07), so the table's 「Exposure +30」 cannot be set as written.
Evidence: screenshots/TC-018-1-deletemode.png screenshots/TC-024-0-exposure.png
Outcome: ebug — ISS-BUX-02

## O-8 · knowledge · TC-014 · wrap-up
The 「Don't show again today」 tick keeps only the date it was ticked on and compares for equality: after ticking on a moved clock (Dec 23, TC-013) and returning to the real date (Dec 22), the Delete Confirm Dialog showed again on Dec 22 although it had been ticked on Dec 22 in TC-011. A tick on a later date replaces the earlier one; moving the clock back does not keep it hidden.
Evidence: screenshots/TC-014-0.png
Outcome: knowledge — I-090

## O-9 · spec · TC-013 · wrap-up
In a feature room (Adjustments), removing a photo from the room's strip alone leaves ✓ disabled; the room could only be confirmed after an adjustment was made (TC-013 step 5 needed an Exposure tap to enable ✓). Whether a removal alone should enable ✓ is not stated by the spec.
Evidence: screenshots/TC-013-3.png
Outcome: none — Agrees with R-052: a removal alone is no edit, so ✓ stays disabled

## O-10 · tooling · TC-050 · wrap-up
At the phase wrap-up TC-050 was played again (clock moved one day so the Delete Confirm Dialog shows): system Back leaves the page exactly as 「Cancel」 does (dimmed controls, same enabled flags). R1-a's Fail read the controls as no longer dimmed, which its own screenshot TC-050-back does not show; the row is now Pass. TC-004 replayed at the same time: a tap on 「Adjustments」 in delete mode still closes delete mode without opening the room.
Evidence: screenshots/TC-050-r-back.png screenshots/TC-050-r-cancel.png screenshots/TC-004-r-after.png
Outcome: fixed — TC-050 re-run at the wrap-up and re-recorded Pass

## O-11 · tooling · - · wrap-up
coverage-page.ts reads only <run>/taps.jsonl; device-android.ts writes actions.jsonl and no taps.jsonl, so the coverage page built at the wrap-up (android/coverage.html) shows 0 presses: controls by result only (27 ran, 8 not run, 22 n/a), no tap proof. Same gap as batch-editing-phase2 R1 O-19.
Outcome: none — Script gap for the orchestrator (coverage-page.ts should read actions.jsonl); not the app

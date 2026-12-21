# Observations — 2026-12-18-r1

## O-1 · spec · TC-013 · R1-b
On 20.20.0 removing the second-to-last photo (Batch Edit Room or a feature room) opens an unspecced dialog 「Only 1 photo left」 / 「Continue editing this photo in Single Photo mode to access more tools? Your current edits will be applied to the photo.」 with 「Continue in Single Edit」 and 「Stay in Batch Edit」; 「Stay in Batch Edit」 (a one-photo batch) is not covered by any row and was not pressed.
Evidence: screenshots/TC-013-4.png screenshots/TC-018-1.png
Outcome: ebug — ISS-BEP-01

## O-2 · finding · TC-015 · R1-b
A feature room opens on the photo last made current in the previous feature room, not on the main screen's current photo: after tapping photo 2 in Crop & Rotate and leaving with Discard, the main strip showed photo 1 selected, yet Adjustments opened on photo 2; the same after tapping photo 2 in Adjustments then opening AI Enhance. No row covers which photo a room opens on.
Evidence: screenshots/TC-015-1.png screenshots/TC-019-0.png
Outcome: table — next draft: a row for which photo a feature room opens on

## O-3 · environment · TC-010 · R1-b
S23 gallery: the album fixtures.md names (/sdcard/Pictures/Spec-Agent-v2/) does not exist; the stand-ins are still in /sdcard/Pictures/Casebook/ (casebook_s3_*.jpg, old name). Album AnYuJin (15 photos) is mostly square (750x750, 420x420), so a Square crop is a no-op on photo 1; this segment used album Set01 (13 portrait 1537x2049 photos) via recipes/batch-pick.steps <album>. The picker keeps the last album used for a batch.
Outcome: table — fixtures.md at the next draft: stand-ins in /sdcard/Pictures/Casebook (album 「Casebook」), people photos in album Set01

## O-4 · tooling · - · R1-b
recipes/batch-pick.steps written (Launcher › Edit › Batch, 12 tiles of the current album, Next); first version tapped tiles while the picker was still on 「Single」 and opened the single-photo Edit Room, fixed by waiting for 「(0/20)」 after the Batch tab; last step waits for 「Photo 1 of 12」 (photo 12 is off screen). Dialog buttons: 「Remove」/「Discard」 are id left_button (lbl matches the dialog title first).
Outcome: fixed — recipes/batch-pick.steps written and waits for the Batch tab

## O-5 · knowledge · TC-040 · R1-b
Filter room Undo: after choosing a filter on photo 1 and tapping 「All」, the second Undo removes only the 「All」 step; photo 1 keeps its own filter (an earlier history step) and 「All」 turns normal again. TC-040 step 3 reads 「Warm is gone from every photo」, which holds only for the photos 「All」 reached.
Evidence: screenshots/TC-040-3.png screenshots/TC-040-3b.png
Outcome: knowledge — I-073

## O-6 · tooling · TC-028 · R1-c
device-android.ts lbl matches a substring of text: 「lbl Discard」 hit the dialog title 「Discard changes?」 and 「lbl Start」 hit the message 「… once started.」, so dialog buttons were pressed by id (left_button / right_button) instead. Nothing pressed wrongly beyond a no-op tap on the title/message.
Outcome: none — a tool matching quirk; dialog buttons pressed by id, nothing pressed wrongly

## O-7 · spec · TC-064 · R1-c
Text Room ✓ on 20.20.0 opens an unspecced dialog before leaving: 「Save changes?」 / 「All the items will merge into one image and cannot be modified again.」 / 「Later」 / 「Yes」; 「Yes」 commits and returns to the Batch Edit Room main screen. The table's Text and Sticker ✓ rows do not list it.
Evidence: screenshots/TC-064-0-savedialog.png
Outcome: table — next draft: Text / Sticker ✓ rows list the 「Save changes?」 merge dialog; noted in ISS-BEP-08

## O-8 · knowledge · TC-065 · R1-d
In the Text and Text Bubble rooms a default 「Text here」 object is added on entry (selected, Undo enabled), so ✕ always shows the Discard Dialog (TC-065) and an 「All」 with 「no text」 needs that object deleted first (TC-052). The Sticker Room adds nothing. A tap on a selected text opens its input bar; the left pencil (eraserBtn) is Brush / Eraser, not text edit; the object toolbar's mirror flips the text's box and gradient, not the letters.
Evidence: screenshots/TC-050-room.png screenshots/TC-056-1c.png
Outcome: knowledge — I-074 (also in ISS-BEP-07)

## O-9 · environment · TC-059 · R1-d
Section 3 stand-ins are picked through album 「Casebook」, reached by the picker's album dropdown (rows not in the page source; scroll by drags and read a screenshot); the picker keeps the last album used (it was 「All」 after ⊕ › 「Add Photo」). recipes/batch-pick-s3.steps written (starts in the picker on Casebook). For TC-059 a 300 px orange-disc PNG with transparency was pushed to /sdcard/Pictures/SpecAgentLogo/spec_agent_v2_logo.png (album 「SpecAgentLogo」, shows first in 「All」). No ☀️ / ⭐ / 🎃 on the first Sticker page of this server: star stickers from 「Trending」 stood in.
Outcome: fixed — recipes/batch-pick-s3.steps written

## O-10 · tooling · TC-094 · R1-d
The two Discard dialogs put their buttons in opposite places: in a feature room (Background Art ✕/Back) left_button = 「Discard」, right_button = 「Keep Editing」; on the Batch Edit main screen (Home) left_button = 「Keep」 (Keep Editing), right_button = 「Discard」. A recipe or row pressing by position must check the label; R1-d's first Home › left_button kept the batch instead of discarding it (no result affected).
Outcome: ebug — ISS-BEP-03

## O-11 · tooling · TC-087 · R1-d
device-android.ts scrollto sweeps vertically over the middle of the screen; in the Background Art Room that drag lands on the canvas and moves the cut-out subject (photo 6's subject was pushed off the photo while looking for 「Photo 12 of 12」). Scroll the photo strip horizontally with drag on the strip instead; the move was undone before the row was judged.
Outcome: none — tooling only: no scrollto over the Background Art canvas; the move was undone before judging

## O-12 · spec · TC-083 · R1-e
Background Art Room on 20.20.0 runs subject detection for the whole batch when the room opens (blocking overlay 「Detecting subjects n / 12」 + progress bar + 「Please do not leave this page or quit the app.」, about 14 s for 12 photos, every entry, also after a Discard) and its ✓ shows another blocking overlay 「Applying n / 12」 (about 15 s for 12); 「All」 itself is instant. Neither overlay is in the spec; the table expects the wait after 「All」 (TC-083).
Evidence: screenshots/TC-081-1.png screenshots/TC-090-3.png
Outcome: ebug — ISS-BEP-10

## O-13 · environment · TC-086 · R1-e
S23 gallery: new album SpecAgentP2 (/sdcard/Pictures/SpecAgentP2/) made for TC-086: copies of the first 10 Set01 photos (p2_person_01–10.jpg) and two plain-gradient no-subject stand-ins spec_agent_v2_p2_nosubject_1/2.jpg (1537x2049), file times set so the picker grid shows the stand-ins at positions 3 and 7; picked with recipes/batch-pick.steps SpecAgentP2. The album is reached in the picker's album dropdown just below SpecAgentLogo.
Outcome: table — fixtures.md at the next draft: album SpecAgentP2 for TC-086

## O-14 · knowledge · TC-087 · R1-e
A Getty / iStock background picked in the Background Art Room logs one Stock_Usage (UMA, source GettyImagesFree) and one Photo_Feature_Apply {feature: getty} at the pick; 「All」, ✓ and the batch save add none (BatchEdit_Result_Save carries used_features [background], photo_count 12). Batch save of a background batch logs BatchEditRunner lines per image.
Outcome: ebug — ISS-BEP-11 (knowledge I-075)

## O-15 · knowledge · TC-088 · wrap-up
Free tier, Batch Background Art: the photo-add tile's Stock › Getty / iStock photos (all crowned) open 「PhotoDirector Premium」 at the pick, before anything is applied; Pexels photos carry no crown and apply, 「All」 and ✓ with no upgrade for a Free user (KP-166 says Getty is Premium, Pexels free).
Evidence: screenshots/TC-088-stock.png screenshots/TC-088-step1.png screenshots/TC-088-pexels.png
Outcome: ebug — ISS-BEP-12 (knowledge I-076)

## O-16 · knowledge · TC-026 · wrap-up
After pm clear on 20.20.0 the first Mine visit shows a 「Check Backup Protection」 dialog (「Back up now」 / 「Later」 / 「Don't show again」), not listed in KP-137's after-clear sequence; 「Later」 closed it.
Evidence: screenshots/TC-026-backup-dialog.png
Outcome: knowledge — I-077

## O-17 · knowledge · TC-026 · wrap-up
In a feature room with delete mode on, ✕ is greyed: the first ✕ press only closes delete mode, a second ✕ leaves the room.
Evidence: screenshots/TC-026-step2.png screenshots/TC-026-step2b.png
Outcome: knowledge — I-078

## O-18 · environment · TC-026 · wrap-up
After pm clear the picker opens on 「All」, whose first tiles were this run's screenshots (Mine page captures, KP-153); TC-026 / TC-027 batches used them, which does not matter for the delete rows. Credits read 1986 after the clear (was 1779 before; KP-148: the clear drops the fake credit UUID).
Evidence: screenshots/TC-026-batch.png
Outcome: none — no effect on the delete rows; credits not used this segment

## O-19 · tooling · - · wrap-up
coverage-page.ts reads only <run>/taps.jsonl; device-android.ts writes actions.jsonl (1400 actions this run) and no taps.jsonl, so the coverage page shows 0 taps and every control and arrow as not run.
Outcome: none — a script gap for the orchestrator: the coverage counts of this run are not usable until coverage-page.ts reads actions.jsonl

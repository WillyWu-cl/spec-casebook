# Batch Edit

How the Batch Edit Room behaves on the phone, shared by every Batch Edit feature (batch-editing,
batch-editing-phase2, batch-editing-ux-refinement). Promoted from their `KF-001` – `KF-004` on 2026-12-22.

## KP-179 「Rate Us」 dialog after some batch saves
- kind: quirk · platform: android · use: run · tags: save, rate-us, dialog, batch
- source: batch-editing run 2026-11-09-r1 O-8, O-17; run 2026-11-13-r3 R3-e, R3-f; batch-editing-phase2 run 2026-12-18-r1 (S23) (promoted from KF-001 of both, 2026-12-22); artwork-recent-task-status run 2026-12-22-r1-pixel8a TC-012 (Pixel 8a) · verified: 20.20.0 (90202000) (2026-12-22)

「Your photo looks perfect! Enjoying PhotoDirector?」 (「Not Now」 / 「Totally!」) can come up on the Batch Save page
after a batch save, seemingly counted per save, not per photo (after the 1st, 2nd, 3rd or 5th save in past runs); the
trigger count is unknown (RD). It also came up opening a finished video from My AI Artwork (its Save & Share page).
Tap 「Not Now」 and carry on.

## KP-180 Newest first in the picker: saves and copied files shift the tiles
- kind: quirk · platform: android · use: run · tags: picker, save, recipes, batch
- source: batch-editing run 2026-11-09-r1 O-18; run 2026-11-13-r3 R3-a, R3-c, R3-e; batch-editing-phase2 run 2026-12-18-r1 (S23); batch-editing-ux-refinement run 2026-12-22-r1-pixel8a O-4 (Pixel 8a; inbox I-088) (promoted from KF-002, 2026-12-22) · verified: 20.20.0 (90202000) (2026-12-22)

The picker's 「All」 grid lists newest first: every batch save puts its photos at the top, and so does any file
copied to the phone or a screenshot written to /sdcard (media-scanned). Fixed tile positions (recipes such as
`pick12.steps`, `batch5.steps`) then pick other photos: pick from the 「Spec Agent v2」 album or re-read the grid.

## KP-181 Adjustment slider scales (Batch Edit Room)
- kind: howto · platform: android · use: analysis, run · tags: adjustment, slider, exposure, batch
- source: batch-editing run 2026-11-09-r1 O-12; run 2026-11-13-r3 TC-071, R3-d; batch-editing-phase2 run 2026-12-18-r1 (S23); batch-editing-ux-refinement run 2026-12-22-r1-pixel8a O-4, O-7, TC-010, TC-024 (Pixel 8a; inbox I-088) (promoted from KF-003, 2026-12-22) · verified: 20.20.0 (90202000) (2026-12-22)

The tool is labelled 「Adjustments」. Exposure is EV: progress 0–880, label −4.0 … +4.0, non-linear (528 = 「0.48」,
540 = 「0.6」, 572 = 「0.92」; a tap at +30 % of the half range reads 「1.07」), so a row's 「Exposure +30」 means any
visible Exposure change. Contrast / Saturation 0–220 with a dead zone round the centre (above it label = progress −
120); Sharpness 0–100 linear; HSL Hue 0–220 (140 = 「(20)」). A thumb drag makes one Undo step per finger-up; setting
a Light slider directly (`setval`) shows the label but makes no Undo step (HSL ones did), so use thumb drags.

## KP-182 Batch runner log lines
- kind: fact · platform: android · use: run, ebug · tags: logs, ai-enhance, network, save, batch
- source: batch-editing run 2026-11-09-r1 O-13, TC-094; run 2026-11-13-r3 O-3; batch-editing-ux-refinement run 2026-12-22-r1-pixel8a logs R1-a (Pixel 8a, save lines) (promoted from KF-004, 2026-12-22) · verified: 20.20.0 (90202000) (2026-12-22)

`BatchEditRunner` processes one photo at a time: `batch of 5 (maxInFlight=1) took 5041 ms`, one `image N: load …
-> Succeeded` line per photo. A failed AI Enhance photo logs `BatchEditRunner: image N failed: NETWORK_ERROR`, shown
as 「Connection lost. Check your connection and retry.」; an upload timeout to the S3 accelerate host
(`executeWithAuthRetry: … SocketTimeoutException`, 30 s) causes it now and then on working Wi-Fi, and 「Retry Failed
(n)」 then succeeds.

## KP-183 Batch AI Enhance: one confirmation, no credits
- kind: fact · platform: android · use: analysis, run, ebug · tags: ai-enhance, credits, batch
- source: batch-editing-ux-refinement run 2026-12-22-r1-pixel8a O-6, TC-030 (Pixel 8a, Premium, Test Server; inbox I-089); TR261217-0050 verify 2026-12-18 (inbox I-061: Advanced, GAIEnhance engine, saved unsigned) · verified: 20.20.0 (90202000) (2026-12-22)

AI Enhance in the Batch Edit Room asks once, 「Enhance 4 photos?」 / 「Processing takes a moment and cannot be canceled
once started.」 (「Start」), then enhances every photo of the batch; 4 photos took 29 s. It charges no credits (772
before and after) and the saved result is not C2PA-signed (`usedGenerativeAi=false`).

## KP-184 「Don't show again today」 keeps one date, compared for equality
- kind: quirk · platform: android · use: analysis, run · tags: dialog, delete, date, clock, batch
- source: batch-editing-ux-refinement run 2026-12-22-r1-pixel8a O-8, TC-011 – TC-014 (Pixel 8a; inbox I-090) · verified: 20.20.0 (90202000) (2026-12-22)

The Delete Confirm Dialog's 「Don't show again today」 stores only the date it was ticked on: a tick on a later date
replaces the earlier one, and the dialog shows on any other date, earlier ones included (ticked on Dec 22, ticked
again on a moved clock Dec 23, back on Dec 22: shown again). To see the dialog after a tick, move the clock one day
ahead (KP-143); a Free user's launch on the moved date may first open the yearly subscription offer page (Back closes it).

## KP-185 Press dialog buttons by id, not by label
- kind: quirk · platform: android · use: run · tags: tools, dialog, appium, batch
- source: batch-editing-ux-refinement run 2026-12-22-r1-pixel8a O-5, TC-017, TC-030 (Pixel 8a) · verified: 20.20.0 (90202000) (2026-12-22)

`device-android.ts lbl` on a dialog button (「Remove」 in the Delete Confirm Dialog, 「Start」 in 「Enhance 4 photos?」)
reports 「clicked」 but the dialog stays: it matched an element of the page underneath. Press the dialog's buttons by
id instead: `left_button` / `right_button`.

## KP-186 In delete mode a tap outside the photo strip exits delete mode (by design)
- kind: decision · platform: android · use: analysis, run, ebug · tags: delete, dimmed, tap, batch
- source: user ruling on the eBug review page, F-1 / ISS-BUX-01 held (2026-12-22; batch-editing-ux-refinement REQ-005; inbox I-093) · verified: 20.20.0 (90202000) (2026-12-22)

With delete mode on in the Batch Edit Room, a tap anywhere outside the photo strip, on a dimmed control or a blank
area, only exits delete mode; it is not a bug. Assert that the tap exits delete mode, not that a dimmed control does
nothing. A dimmed control's own action is reached only after delete mode is off (✕ in a feature room: KF-009 of
batch-editing-phase2).

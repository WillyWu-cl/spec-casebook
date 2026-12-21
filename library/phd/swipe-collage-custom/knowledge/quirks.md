# Quirks (Swipe Collage Custom)

## KF-004 Collage toolbar names differ from the photo editor's
- kind: quirk · platform: android · use: analysis, run, ebug · tags: toolbar, labels, enhance, removal
- source: run 2026-12-18-r1-pixel8a O-9 (Pixel 8a, TC-083 / TC-082; inbox I-072) · verified: 20.20.0 (90202000) (2026-12-18)

The Swipe Collage image toolbar labels Enhance 「AI Enhance」 and Removal 「Removal」, while the photo editor labels
Removal 「AI Removal」. Match rows to these on-screen names (the table wrote 「Enhance」 / 「Removal」).

## KF-005 The Removal room's Gen AI intro shows until its tick is set
- kind: quirk · platform: android · use: run, ebug · tags: removal, intro, generative-ai, dialog
- source: run 2026-12-18-r1-pixel8a O-9 and run-state R1-d (Pixel 8a, opened from the Swipe Collage toolbar; inbox I-072) · verified: 20.20.0 (90202000) (2026-12-18)

Opening Removal first shows the intro 「Edit As a Pro with Generative AI!」 (Try First / Don't show again) every time
until 「Don't show again」 is ticked; closing it with ✕ leaves it on for the next entry. Seen only from Swipe Collage,
so kept at feature scope until another feature shows it.

## KF-006 The Layers sheet's ⌄ may not close it
- kind: quirk · platform: android · use: run · tags: layers, sheet, close
- source: run 2026-12-18-r1-pixel8a O-2 (Pixel 8a, TC-011, seen once) · verified: 20.20.0 (90202000) (2026-12-18)

After deleting layers from the Layers sheet, its ⌄ (bottom_sheet_close_btn) did nothing on two presses; dragging the
sheet's handle down closed it. The Background and Text sheets' ⌄ closed normally. A table row covers it next draft.

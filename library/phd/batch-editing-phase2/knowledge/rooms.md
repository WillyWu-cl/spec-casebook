# Batch Edit feature rooms

How the Batch Edit Room's feature rooms (Filter, Text, Sticker, delete mode…) behave on Android where the spec is
silent.

## KF-007 Filter room Undo after 「All」 removes only the 「All」 step
- kind: quirk · platform: android · use: analysis, run · tags: filter, undo, all, history
- source: batch-editing-phase2 run 2026-12-18-r1 O-5, TC-040 (S23; inbox I-073) · verified: 20.20.0 (90202000) (2026-12-18)

After a filter is chosen on the current photo and 「All」 tapped, Undo takes back only the 「All」 step: the other
photos lose the filter, the current photo keeps its own (an earlier history step) and 「All」 turns normal again. A
row expecting the filter gone from every photo after one Undo holds only for the photos 「All」 reached.

## KF-008 Text and Text Bubble rooms add a 「Text here」 object on entry
- kind: fact · platform: android · use: analysis, run, ebug · tags: text, text-bubble, sticker, discard, undo
- source: batch-editing-phase2 run 2026-12-18-r1 O-8, TC-050, TC-052, TC-056, TC-065 (S23; inbox I-074) · verified: 20.20.0 (90202000) (2026-12-18)

Entering the Text or Text Bubble room adds a default 「Text here」 object (selected, Undo enabled), so ✕ there always
opens the Discard Dialog, and an 「All」 with no text needs that object deleted first; the Sticker room adds nothing.
A tap on a selected text opens its input bar; the left pencil (`eraserBtn`) is Brush / Eraser, not text edit; the
object toolbar's mirror flips the text's box and gradient, not the letters.

## KF-009 With delete mode on, ✕ first closes delete mode
- kind: fact · platform: android · use: analysis, run · tags: delete, close, navigation
- source: batch-editing-phase2 run 2026-12-18-r1 O-17, TC-026 (S23; inbox I-078) · verified: 20.20.0 (90202000) (2026-12-18)

In a feature room with delete mode on, ✕ is greyed: the first ✕ only closes delete mode, a second ✕ leaves the room.

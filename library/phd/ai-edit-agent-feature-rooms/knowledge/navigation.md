# Feature rooms: navigation

## KF-001 Back from the chat after Agent › room › Edit Room › Agent
- kind: rule · platform: android · use: analysis, run, ebug · tags: back, navigation, edit-room, discard · authority: spec
- source: user, Cases page answers to Q-1, Q-4, Q-8, 2026-12-22 (REQ-004; inbox I-081)

After Agent › feature room › Edit Room › 「AI Edit Agent」, the chat's back arrow returns to where the chat was first
opened (e.g. the Launcher); with a change made in the room, back first asks whether to discard it. On 20.20.0 leaving
to the Launcher showed the Edit Room's 「Do you want to continue editing? You have an unsaved image from a previous
edit.」 (Cancel / Continue) there (run 2026-12-22-r1-s23 O-3; no row covers it yet).

## KF-002 The Wire Removal chip opens AI Removal on its One-Tap tab
- kind: rule · platform: android · use: analysis, run · tags: wire-removal, ai-removal, chips, rooms · authority: spec
- source: user, Cases page answer to Q-8, 2026-12-22 (REQ-004; inbox I-081); run 2026-12-22-r1-s23 TC-030 (S23) · verified: 20.20.0 (90202000) (2026-12-22)

A Wire Removal chip (「iris-action://open-edit-room?tool=wire_removal」, e.g. 「Remove overhead wires」) opens the AI
Removal room on its 「One-Tap」 tab, where 「Wire Removal」 sits, with the result image and nothing applied.

## KF-003 ✕ in a room opened from the Agent acts as back
- kind: rule · platform: android · use: analysis, run, ebug · tags: close, back, discard, rooms · authority: spec
- source: PM Meg Chen, knowledge center question #30b8d970b911; user, Cases page Q-10, 2026-12-22 (REQ-005; inbox I-082)

In a feature room opened from the Agent, ✕ acts like ‹: no change → straight back to the same chat; with a change →
the discard dialog, then the chat; never the Edit Room. RD still to confirm it can be built. The new suggestions start
in app 20.20.0. On 20.20.0 ✕ and system Back still go to the Edit Room (run 2026-12-22-r1-s23 TC-007, TC-048, TC-052: eBug drafts).

## KF-004 A room opened from a chip has ✕ and ✓ only
- kind: fact · platform: android · use: run, ebug · tags: rooms, chips, close, navigation
- source: run 2026-12-22-r1-s23 TC-004, TC-011 (S23) · verified: 20.20.0 (90202000) (2026-12-22)

The Beautify and Filter rooms opened from a chip show ✕ (bottom left), undo / redo and ✓ (bottom right), no ‹ top
left, the same as those rooms opened from the Edit Room. A row that needs ‹ is run with ✕ or system Back.

## KF-005 ✓ in a chip's room opens the Edit Room on that room's own tab
- kind: fact · platform: android · use: run · tags: rooms, apply, edit-room, tabs
- source: run 2026-12-22-r1-s23 TC-039, TC-040, TC-045 (S23, Free and Premium) · verified: 20.20.0 (90202000) (2026-12-22)

The room's ✓ opens the Edit Room with the edited image on the tab the room belongs to: Beautify → Portrait, Filter →
Enhance. There 「AI Edit Agent」 reopens the chat the chip came from, with its history.

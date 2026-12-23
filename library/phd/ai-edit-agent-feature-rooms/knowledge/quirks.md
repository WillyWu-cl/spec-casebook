# Feature rooms: quirks seen in runs

## KF-006 Back from the Edit Room the composer carries the edited image
- kind: quirk · platform: android · use: run · tags: composer, attachment, chips, edit-room, tools
- source: run 2026-12-22-r1-s23 O-5, O-15, TC-010 (S23) · verified: 20.20.0 (90202000) (2026-12-22)

Each return from the Edit Room through 「AI Edit Agent」 adds the edited image to the composer as an attachment
(two returns: two, @Image1 @Image2). The taller composer covers the lower chips, so a chip tap lands on it: remove the
attachment (cancel_btn) and scroll before tapping a chip.

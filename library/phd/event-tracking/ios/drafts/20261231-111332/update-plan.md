# Update plan — phd/event-tracking / ios: new table → draft 20261231-111332

First iOS table (REQ-024). It starts from the 91 rows of the Android table v3; 10 are left out and 10 iOS-only rows added.

## iOS-only rows
- TC-022 floating-button drag; TC-055 AI Face Swap; TC-137 「Wait, don't leave」 offer; TC-138 its text version.
- TC-165 Premium page for a Pro user (Pro+ upgrade); TC-166 sale interstitial; TC-167 AI Enhance Advanced and the Generative AI toggle; TC-168 free chats used up on Pro+; TC-169 AR sticker; TC-170 PowerDirector promotion on the save page.

## Not added (value check)
- TC-044, TC-132 AI Hair Color: drop — the feature is on Android only (KC code docs).
- TC-100, TC-164 Swipe Collage room and template events: park — not ticked for iOS, not found in iOS code (Q-11).
- TC-133 premium items used in Swipe Collage: drop — used_swipe_collage is not ticked for iOS.
- TC-103 Batch Editing, TC-120 and TC-121 My Artwork category list and save: park — the sheet's tabs have Android columns only (Q-11).
- TC-136 a completed subscription: drop — on iOS a subscription stops at the App Store sheet (REQ-003).
- TC-160 rating dialog: drop — not ticked for iOS, iOS has none.
- Launcher content dialog: drop — removed from iOS in 20.16.7 (KP-210). Launcher_EventPage_Appear: drop — no longer tracked (KC #ece05a864a80).
- AI Scene and Image Fusion: drop — no longer offered on iOS (KC code docs).

## Questions already open in KC that bear on iOS
- #b964da6831a3 (update_intro_new_user spelling), #c1ca54406085 (AI Art's value on GenAI_Feature_Generate), #ece05a864a80 (event page).

## Questions for PM
- Q-5 to Q-11 in requirements.md (not sent).

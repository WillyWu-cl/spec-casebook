# Segment C — AI Expand, AI Replace, AI Removal (2026-12-08)

PhotoDirector iOS 20.16.6 (2612072005), iPhone 16, Pro+ by debug plan (kept: Mine shows 「Hello VIP!」 at the end; the app was never relaunched). Credits 2580 → 2576 (Expand 2, Replace 2; Removal free with the PRO+ toggle).

| ID | Entry point | Result | Actual |
| --- | --- | --- | --- |
| C01 | AI Expand result | Pass | reportButton 245,67 circular (ring), label 「Report」; only after a result; Send Feedback General/empty; Back intact |
| C02 | Edit Room after Expand ✓ | Pass | Same Edit Room button as A10 |
| C03 | AI Replace result + result strip | Pass | topView_reportButton 261,63 plain bubble, label 「Report」; only after a result; Back keeps the selected result |
| C04 | AI Replace artwork list / preview | Pass | Artwork button opens My Artwork › AI Replace; list and preview buttons as A01/A03 |
| C05 | AI Removal (Edit Room tool), app Light Mode | Pass | reportButton 52,67 white circle + ring; present before a result; Send Feedback light, Attach heading and + visible |
| C06 | AI Removal from Home (dark) | Pass | Same screen, circular dark fill; Back keeps the result |
| C07 | Appearance on a C result | Pass | Light renders correctly; restored to System Default |
| C08 | Icon shape across C screens | Note | Circular on Expand (ring) and Removal (fill); plain bubble on Replace |

## AI Expand (C01, C02)
AI Photos › AI Expand › Try now › photo picker (People indoor photo 1). `AIExpandViewController` setup has only the credits
pill at the top; after Generate (Custom, 2 credits) **Report** (`reportButton`, 37×36 at 245,67) appears left of the credits:
a circle with a thin grey ring, dark inside, white speech-bubble-!. Send Feedback: General, e-mail and content empty, no
image; swipe-down does not dismiss; Back returns to the same result. Compare is an inline toggle (button stays). ✓ opens the
Edit Room with the A10 button.

## AI Replace (C03, C04)
AI Photos › AI Replace › Try now › photo 1 › Box over the head › Next › Describe with Text 「a red hat」. Setup bar: back,
picker, credits, artwork (no report). Result (two variations in a strip): Back, Home, **Report** (`topView_reportButton`,
36×36 at 261,63), Edit, Save; plain white bubble, no circle. Send Feedback General/empty/no image for both variations; Back
keeps the selected one. Back from the result returns to the setup with no prompt; the artwork button opens My Artwork on
the AI Replace tab (A01/A03 buttons, Back intact).

## AI Removal (C05, C06, C07)
Both the Edit Room tool and Home › AI Removal open `RemovalViewController`. **Report** (`reportButton`, 36×36 at 52,67) is
there before a removal too. Dark: circular dark fill, white icon. Light (app Light Mode): white circle, grey ring, dark
icon; Send Feedback light with 「Attach Screenshots (Images)」 dark and the + visible. Manual brush removal worked (tie,
camera); Send Feedback General/empty/no image; swipe-down does not dismiss; Back keeps the result. App appearance restored
to System Default.

## Other observations
- Report shows before any result on AI Removal (like Glow Up / AI Background) but only after a result on Expand and Replace.
- Removal › Manual hides the Info button; Report stays at 52,67, leaving an empty slot at the top left.
- Three report looks in this segment: Expand ring-circle, Removal filled circle, Replace plain bubble (see A13, B09).
- Accessibility: every report button is 「Report」; Replace's back, home, edit, save and artwork buttons have empty labels;
  Expand/Removal neighbours use asset names (「ic edit compare n」, 「ic info n」, 「ic edit undo n」).
- Same as A/B: nothing prefilled, General tab, no result image attached.

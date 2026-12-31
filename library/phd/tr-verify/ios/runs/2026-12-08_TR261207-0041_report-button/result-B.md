# Segment B — Artistic Avatar, AI Glow Up, AI Background (2026-12-08)

PhotoDirector iOS 20.16.6 (2612072005), iPhone 16, Pro+ by debug plan (kept: Mine shows 「Hello VIP!」 at the end; the app was never relaunched). Credits 2586 → 2580 (three generations, 2 each).

| ID | Entry point | Result | Actual |
| --- | --- | --- | --- |
| B01 | Artistic Avatar (AI Art) result | Pass | btnReport 265,74 in the top bar, label 「Report」, plain speech bubble; Send Feedback General/empty; Back intact |
| B02 | AI Glow Up result | Pass | reportButton 52,63 circular, label 「Report」; Send Feedback General/empty; Back keeps the result |
| B03 | Edit Room after Glow Up ✓ | Pass | Same Edit Room button as A10 |
| B04 | Send Feedback under iOS Light (app System Default) | Note | Feedback screen turns light but 「Attach Screenshots (Images)」 stays white and the + is missing |
| B05 | AI Background result | Pass | btnReport 52,63 circular, label 「Report」; Back keeps the result |
| B06 | My Artwork › AI Background tab and preview | Pass | Same list/preview buttons as A01/A03 |
| B07 | My Artwork › AI Glow Up tab and preview | Pass | Same preview button as A03 |
| B08 | Appearance (app Settings Light Mode) | Pass | Icons readable in light; Send Feedback correct; restored to System Default |
| B09 | Icon shape across B screens | Note | Circular only on Glow Up and AI Background tool screens |

## Artistic Avatar (B01)
Reached as AI Photos › AI Art (the feature is 「AI Art」 in the UI; ArtisticAvatar* view controllers). Setup page has no
report button. Result screen `ArtisticAvatarResultViewController`: Back, Home, credits, **Report** (`btnReport`, 24×24 at
265,74), Edit, Save. White speech-bubble-! outline, no circle. Send Feedback: General, e-mail and content empty, no image.
Back returns to the same result. Tapping the image or the thumbnail stays on this one screen (no second result view).

## AI Glow Up (B02, B03, B07)
Editor-style screen: top left circular Info and **Report** (`reportButton`, 36×36 at 52,63), circular dark fill with white
icon; it is there before generating too. After Natural Cool: Send Feedback General/empty/no image; swipe-down does not
dismiss it; Back keeps the result (style selected, Retry, undo on). ✓ opens the Edit Room (A10 button). The result is in
My Artwork › AI Glow Up; its preview has the A03 button.

## AI Background (B05, B06)
An Edit Room tool opened from AI Photos: circular Info and **Report** (`btnReport`, 36×36 at 52,63), same look as Glow Up.
After Style 1: Send Feedback General/empty; Back keeps the result. Cancel › Discard returns to the Edit Room. The result is
saved to My Artwork › AI Background (list and preview buttons as in A).

## Appearance (B04, B08)
- App Settings › Light Mode (B08): preview icon dark on light; AI Background tool report = white circle with grey ring, dark
  icon; Send Feedback light and fully readable. Restored to System Default.
- iOS switched to Light while the app (System Default) runs (B04): the app's screens stay dark, but Send Feedback opens light
  with the 「Attach Screenshots (Images)」 heading white on light grey and the + missing from the add box. Seen 3 times (from
  Glow Up twice, from a My Artwork preview once). Needs a repro after a launch in iOS Light, which could not be done here
  (relaunch would drop Pro+). iOS restored to Dark.

## Other observations
- Report icon is circular only on the Glow Up and AI Background tool screens; Artistic Avatar result, Edit Room and My Artwork
  use the plain bubble (B09, see A13).
- In light, Info beside the circular Report loses its circle while Report keeps a ring.
- Every report button is labelled 「Report」. Neighbours still expose asset names or nothing: Artistic Avatar `btnBack` has an
  empty label, `btn top home n`, `ic edit photo`, `Btn Save N`, `ic info n`, `ic edit compare n`.
- No entry point prefilled the description, selected AI Issues or attached the result image (same as A).

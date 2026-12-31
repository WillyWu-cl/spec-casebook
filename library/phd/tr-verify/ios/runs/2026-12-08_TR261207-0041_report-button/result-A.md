# Segment A — My Artwork, short-task previews, Edit Room, appearance (2026-12-08)

PhotoDirector iOS 20.16.6 (2612072005), iPhone 16, Pro+ by debug plan (kept: Mine shows 「Hello VIP!」 at the end; the app was never relaunched).

| ID | Entry point | Result | Actual |
| --- | --- | --- | --- |
| A01 | My Artwork list (Recent › Photo) | Pass | btnReport top right 353,75, label 「Report」, Send Feedback General/empty; Back intact |
| A02 | My Artwork list (Recent › Video) | Pass | Button stays; Back keeps the Video tab |
| A03 | Single photo preview | Pass | btnReport 48,75 beside Back; Back returns to the same preview |
| A04 | Single video preview | **Fail** | Opens Save & Share (VideoExportViewController) — no report button |
| A05 | Select mode | Note | Button works; Back cancels Select mode and drops the selection |
| A06 | Other category tabs | Pass | Button on AI Anime Video and AI Art tabs |
| A07 | AI Anime Video failed-item 「Report」 | Note | Shows an error alert pointing to Settings › Send Feedback, not the feedback screen |
| A08 | AI Anime Video result preview | **Fail** | Save & Share, no report button (as A04) |
| A09 | AI Art result preview | Pass | Same short-task preview as A03 |
| A10 | Edit Room | Pass | reportButton 272,68 between Library and Save, label 「Report」; Back keeps the photo |
| A11 | Task Center | Note | Credits task list, no artwork previews, no report entry point |
| A12 | Appearance light/dark | Pass | Icon dark on light, white on dark; restored to System Default |
| A13 | Icon shape | Note | Speech-bubble-with-! outline, not circular, everywhere in A |

## My Artwork list (A01, A02, A05, A06)
Top bar: Back, title, circular Info, then Report (`btnReport`, 28×28 pt at 353,75, label 「Report」). In dark the icon is a
white outline speech bubble with 「!」; no circle or fill. Present on Recent › Photo, Recent › Video, Select mode (with
and without a selection), AI Anime Video and AI Art tabs. Send Feedback opens on General, e-mail and content empty, no
attached image (even with an item selected). Back returns to the list with the tab kept; in Select mode the mode is
cancelled and the selection lost. Swipe-down and left-edge swipe do not dismiss Send Feedback (full-screen; Back only).

## Single previews (A03, A04, A08, A09)
Photo results (AI Enhance from Recent, the AI Art item) open `AIStudioAIArtworkShortTaskPackPreviewViewController`
with Report at 48,75 beside Back, label 「Report」; Send Feedback as above; Back returns to the same preview. Video
results (Recent › Video: Character Motion Swap, Cinematic Reel Creator; AI Anime Video: Cyber) open
`VideoExportViewController` 「Save & Share」 with no report button: GAI video results in My Artwork have no report entry.

## Failed AI Anime Video item (A07)
Failed items carry a capsule 「Report」 button; it shows 「Uh oh, an error has occurred」 with a task id and the path
Settings > FAQ & Send Feedback > Send Feedback, instead of opening the feedback screen. Probably the older failed-task
button; noted because the change log says a report button opens the feedback screen.

## Task Center (A11)
`ic task center launcher` on Mine opens the credits Task Center (daily claim, Invite Friends, Share Artwork, follow
tasks). No artwork previews there; Share Artwork opens the photo picker. Short-task artwork previews were checked
through My Artwork (A03, A09).

## Edit Room (A10)
From the AI Art preview › Edit: `EditViewController` top bar Home, Library, **Report** (`reportButton`, 24×24 at
272,68, label 「Report」), Save, Settings. Same speech-bubble icon. Send Feedback General/empty/no image; Back returns
to the editor with the photo loaded (also in light mode).

## Appearance (A12)
Original: System Default (phone in dark). Light Mode: icon dark on the light top bar on the list, preview and Edit
Room; Send Feedback light. Dark Mode: white on black. Restored to System Default.

## Other observations
- No entry point prefilled the description or attached an image; every one opened the General tab (not AI Issues),
  although these are GAI results — worth confirming with RD whether AI Issues or the result image was intended.
- Accessibility: every report button is labelled 「Report」. Neighbouring buttons still expose asset names
  (「btn top goback n」, 「btn top info n」, 「aiavatar btn edit n」, 「Btn Save N」, 「ic back n」 on Send Feedback).
- Pressed state could not be captured (a hold opens the screen on release).

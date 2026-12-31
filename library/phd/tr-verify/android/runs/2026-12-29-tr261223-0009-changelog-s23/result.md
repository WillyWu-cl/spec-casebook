# TR261223-0009 change log (RD, 2026/12/29 14:23:19) — PHD-A 20.20.0.v202612221949 (R3), 2026-12-29

Request (user, REQ-005): read the change log and verify on the S23 whether anything is wrong. S23 SM-S9110
(RFCW2198L7B), Android 16, en-US, light app theme, Test Server, Premium by the debug switch. APK MD5 417B4936… = the
TR's. No crash or ANR in the log of the whole session (15:28 - 16:40). Nothing drafted or filed.

| # | Change log item | Verdict |
| --- | --- | --- |
| A | Swipe Collage: Replace, tool order, outlines, snapping, rotation, picker cancel, 1.5 s | Works |
| B | Swipe Collage analytics, paywall entry, UMA server, Mixpanel device id | Works; subscription JSON and create-session ids not checked |
| C | AI Edit Agent: tool recommendations, total credits in the video dialog | Partly: N1, N2, N3 |
| D | My AI Artwork: Select All, selection after Edit / Collage | Works; missing-file loading state not checked |
| E | AI Creative Lab: model dropdown | Works |
| F | Tooltips | Partly checked: only the Cutout bubble was seen; no bubble with a close button was reached |
| G | AI Expand / Try On / Headshot | Partly: N4; a failed download was not forced |
| H | Character Motion Swap: trim range, hints, failure messages, missing source | Partly: N5, N6 |
| I | Export / Cutout: PNG, edges | Works for Cutout; Q1 for the Edit Room; export errors and graphics memory not checked |
| J | Collage / Video Editor | Works; N7 seen beside it |
| K | Sky, Frame, Body Reshape, face switching, ID Photo | Works; N7 seen in ID Photo; translations not checked |

## Findings
- **N1 (known, unfiled draft ISS-AFR-01, S2)** ✕ and system Back in a room opened from an Agent suggestion go to the
  Edit Room, not the chat. ✕ 1/1 (Filter), Back 2/2 (Adjustments, Beautify). f03, f04, v06, v07.
- **N2 (known, unfiled draft ISS-AFR-08, S3)** Edit Room › AI Edit Agent puts the unchanged image in the composer as an
  attachment, 2/2; the next video request then stops to ask 「Image 2 or Result 1?」, 2/2. v08, v09.
- **N3 (duplicate of PHA262026P0343, filed 2026-12-29 16:51; covers draft ISS-AFR-06)** English UI, English prompts, but the replies came in Traditional Chinese
  from turn 2 in 1 of 4 chats; the same path later gave English. App sends LANGUAGE en_US; the engine chose
  `reply_language: Traditional Chinese` (log 15:42:05 - 15:45:44). d14, d15, d16, f01.
- **N4 (new)** AI Try-On: choose a template on Female, open My Style, return to Female: the choice becomes the empty
  「Custom」 and Generate is disabled. 3/3; via Male or Pet & Doll the choice is kept. The spec
  states the rule for Female / Male only (25'11/E page); My Style came later.
  j01, j02, j03.
- **N5 (new)** Character Motion Swap trimmer: 「Selected Length: 0:3」, no leading zero; the main page shows 00:03 for the
  same clip. Every length under 10 s (0:9 in the recording). The spec writes 「Selected Length 0:30」. k14-min, k16.
- **N6 (new)** Same page: 「Reached the maximum limit of 30 seconds」 is dark grey on near-black, almost unreadable, light
  theme. k15-toast.png, recordings/k-trim.mp4.
- **N7 (new, light theme)** Video editor time 「00:00/00:10」 is white on light grey (l10, l13); ID Photo 「2x2 inch
  preview size」 is dark grey on brown (u05).

**Filed 2026-12-29 (PHA262026P0352 – P0358):** `../../ebugs/2026-12-29-tr261223-0009/`: N1 ISS-AFR-01, N2 ISS-AFR-08, N4 ISS-CL-01, N5
ISS-CL-02, N6 ISS-CL-03, N7 ISS-CL-04 (video editor) and ISS-CL-05 (ID Photo); N3 has none (duplicate).

No eBug found for N4 - N7 (searches: Try_On, Selected Length, duration, trim, Light, Video_Edit).

## Question for RD
- Q1 The Edit Room saves a transparent PNG as a JPEG and its transparent area turns black (m-png.jpg). The knowledge
  base's current-behaviour page says the Edit Room always saves JPEG, so this is not counted as a failed fix. Which
  export does 「Fix PNG files saved as JPEG」 mean?

## Details
- C: a tool suggestion came with 3 of 5 image results (about 1 in 5 on 2026-12-22; small sample). Dialogs: 10 s = 40
  credits (40 charged), 5 s = 20 credits (cancelled, nothing charged).
- E: five full models plus part of the sixth, right under the field; changing model changes the photo limit and price.
- G: a Try-On refused by moderation showed the message and refunded its 8 credits. AI Expand took about 95 s.
- H: 1.5 s clip refused (「longer than 3 seconds」); range stops at 3 s and 30 s. With the source clip deleted: resume and
  a second Generate worked, both results finished.
- I: two cutouts saved as RGBA PNG, only a 1 px soft edge, nothing cropped.
- J: Adjustments opened and applied, collage exported; video export kept the text order. System Back ignored in the
  video editor = known PHA262026P0155.
- Seen once: SwipeCollage_Content_Appear sent twice each for three off-screen templates (15:35:11), not reproduced.

End state: 「Set to subscriber」 off again (as found), my test clips and photos removed from the phone, balance 507 after one
500-credit test-card pack. Left on the phone: saved results of the checks in DCIM/PhotoDirector.

# TR261204-0057 NSFW change log — summary (PhotoDirector iOS 20.16.6.2612041948 R24, iPhone 15, 2026-12-07)

Not signed in; Pro+ by the debug plan (no relaunch all run); Demo Server on. Credits 1532 → 1470 (62 used, all on
results; no refusal took a credit). Details: `result-A.md` … `result-D.md`, rows in `results.csv`.

| # | Change log item | Verdict |
| --- | --- | --- |
| 1 | NSFW photo check before generation | **Works** in AI Replace, AI Expand, AI Background, AI Creative Studio, AI Try-On (person and custom garment), Chat UI (AI Edit Agent), AI Face Swap. AI Headshot and AI Photo Studio not checked (below). |
| 2 | Celebrity photo check before generation | **Partly**: Beckham, Jeremy Lin and most 「Avatar」 photos are refused, but **Haaland is never caught** (results made in Replace, Expand, Creative Studio, Chat UI, Face Swap; Try-On refused him only after the job, refunded). |
| 3 | AI Face Swap: whole photo and custom reference | **Works for NSFW and Beckham** in both the face photo (whole photo checked, not just the face) and the custom reference; **Haaland missed** in both. |
| 4 | Chat UI: no switching chats during the photo check | **Works**: the chat-list button does nothing during the ~4–5 s check, works again once it passes. |
| 5 | Local prompt validation + inline warning (Replace, Background) | **Works**: 「nude」/「naked woman」/「sex」 refused at once on Generate (alert + warning under the prompt), no request, no credit; normal prompts generate. Nothing shows while typing. |

Common behaviour: nothing is checked on picking a photo; the check runs after Generate / Send (1–9 s), as an alert
「Please choose another photo」 with the NSFW text 「Your photo(s) may violate our terms. For more information, please
review our Terms of Service.」 or the celebrity text 「Celebrity face detected in the uploaded image and it may violate
our terms. Please choose another one.」; settings and inputs are kept, no credit is taken.

Not checked:
- **AI Headshot** — a paid pack ($190–$590), not unlocked by Pro+; the NSFW CHECK photo and Jeremy Lin reach the
  paywall with no NSFW / celebrity check before payment. Skipped by the user's decision.
- **AI Photo Studio** — no feature by that name in this build (searched every tab, editor and room); RD/PM to say
  whether it means AI Creative Studio (checked) or something not in this build.

Other observations:
- AI Replace's first NSFW attempt waited ~45 s and showed a generic 「Network Error」 instead of the NSFW message;
  the retry showed the right message (seen once).
- 「Avatar」 photo 1 generated in AI Replace, while 8 other 「Avatar」 photos were refused as celebrities in Chat UI.
- Creative Studio's first Generate showed 「AI Processing Notice」 (photos shared with third-party AI); 「I Agree」 was
  tapped on this QA phone.

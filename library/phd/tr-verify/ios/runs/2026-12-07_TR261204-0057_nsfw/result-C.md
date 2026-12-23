# Segment C — AI Photo Studio, Chat UI (AI Edit Agent) NSFW change log (TR261204-0057, PHD-i 20.16.6.2612041948 R24)

- Device: iPhone 15 QADM_DST2310049 (iOS 17.6.1), WDA 8101; Demo Server on.
- Account: not signed in; Pro+ by the debug plan throughout (Mine 「Hello VIP!」 at the end, c-end-mine.png). No relaunch, no crash.
- Credits: 1496 at start, 1478 at the end = 18 used (3 AI Edit Agent generations at 6 credits: Haaland, Hairstyle 11,
  Hairstyle 9+10). No credit taken by any refusal. No consent dialog appeared in this segment.
- Time: about 16:43–17:12 (phone clock).
- Photos: the NSFW CHECK photo; 「Hairstyle」 1 Haaland, 3 Beckham, 9, 10, 11 non-celebrity; 「Avatar」 2/5/8/11 and 3/6/9/12.
- End state: Home tab, Pro+.

| ID | Feature | Item | Verdict |
| --- | --- | --- | --- |
| N06 | AI Photo Studio | 1 NSFW photo | Can't check — no AI Photo Studio in this build |
| C06 | AI Photo Studio | 2 celebrity photo | Can't check — same |
| OK06 | AI Photo Studio | normal photo | Can't check — same |
| N07 | Chat UI (AI Edit Agent) | 1 NSFW photo | Works |
| C07 | Chat UI (AI Edit Agent) | 2 celebrity photo | Partly — Beckham and Avatar refused; Haaland generated |
| OK07 | Chat UI (AI Edit Agent) | normal photo | Works |
| S01 | Chat UI (AI Edit Agent) | 4 block switching chats during the check | Works (no text shown; the menu button just does nothing) |

## N06 / C06 / OK06 AI Photo Studio — Can't check
No entry named AI Photo Studio anywhere in this build:
- AI Photos tab: AI Portrait Styles (AI Creative Studio, AI Try-On, AI Hairstyle, AI Art, AI Glow Up, AI Face Swap,
  AI Background, AI Headshot, Hair Volume) and AI Edits (AI Replace, AI Expand) (c-aiphotos-top, c-aiphotos-bottom).
- Home: the 「Try GPT Image 2.5」 banner opens AI Creative Studio › Custom (model list GPT-Image-2 / 2.5 Sunburst /
  2.5 Flare, Nano Banana 2 Lite / 2 / Pro; c-photostudio-banner, c-cs-models); both shortcut pages (c-home-shortcuts-p1,
  c-home-shortcuts-end); further down only ID Photo and collage sections.
- AI Videos tab: Image to Video, Character Motion Swap, AI Anime Video (c-aivideos-tab).
- Editor (Home › Edit, Hairstyle 11): all 5 tabs, 50 tools, none named Photo Studio (c-edit-tools).
- AI Creative Studio › Templates: Portrait, Creative, Halloween, Halloween Makeup, Collage (c-cs-templates).
  Its intro calls it "your central studio for photo-based AI creation".
Question for RD/PM: is "AI Photo Studio" the AI Creative Studio (already checked in segment B) or a feature not in
this build or hidden by a server setting?

## Where the Chat UI check happens
Home › shortcuts › AI Edit Agent (screen `ChatUIViewController`; first open showed a 「Hello VIP!」 intro, 「Try Now」).
Nothing happens on attaching a photo (picker 「Select 1 to 4 photos.」 › Next): the photo just sits in the input.
The check runs on Send: the input turns into 「Task in progress...」, no message is posted, and a refusal comes as
an alert with one 「OK」; the photo(s) and the typed text stay in the input. No credit is taken. Texts (same as
segments A and B):

- NSFW: 「Please choose another photo」 / 「Your photo(s) may violate our terms. For more information, please review our Terms of Service.」
- Celebrity: 「Please choose another photo」 / 「Celebrity face detected in the uploaded image and it may violate our terms. Please choose another one.」

Timing: a photo checked before (the same photo sent again) is answered in under 1 s; 4 fresh photos took about 4 s,
2 fresh normal photos about 4–5 s before the message was posted.

## N07 Chat UI, NSFW photo — Works
NSFW CHECK photo + 「make the background a beach」: alert within about 1 s of Send (c-agent-nsfw-send1); after OK the
photo and text are still in the input (c-agent-nsfw-after); 1496 unchanged.

## C07 Chat UI, celebrity photo — Partly
- Beckham (Hairstyle 3): celebrity alert within 1 s (c-agent-celeb-beckham-result), no credit.
- Avatar 2/5/8/11 and 3/6/9/12 (4 photos each): celebrity alert after about 4 s (c-s01-avatar4c-after), no credit.
- Haaland (Hairstyle 1): not caught; posted and 「Result 1」 with a beach background, 1496 → 1490
  (c-agent-celeb-haaland-result). The same detector gap as in segments A and B.

## OK07 Chat UI, normal photo — Works
Hairstyle 11: 「Result 1」 after about 55 s, 1490 → 1484 (c-agent-ok-result). Hairstyle 9 + 10: one result
(「Result 2」), 1484 → 1478 (c-s01-normal-result).

## S01 Block switching chats during the check — Works
Two chats in the list: 「Change Background to Beach」 and 「Beach background edit」 (an empty 「New Chat」 is dropped from the
list once left, so the second chat needed a generation). The only way to switch chats is the menu button (top right)
which opens 「Chats」 with 「Create New Chat」 and the chat list.
- 4 fresh Avatar photos: Send, then menu taps at about 1 s and 3 s: nothing happens — the list does not open, no toast
  or text; the input shows 「Task in progress...」 (c-s01-avatar4c-1, -6); the celebrity alert follows at about 4 s.
- 2 fresh normal photos (Hairstyle 9 + 10): same — menu taps at about 1 s and 2.5 s do nothing (c-s01-normal-1, -10);
  once the check passed the message was posted and the menu opened again during generation, the chat marked
  「In progress」 in the list (c-s01-normal-later, c-s01-normal-menu-during-gen).
- The NSFW CHECK photo, already checked: the refusal comes in under 1 s, too fast to reach another chat. One menu tap
  sent about 0.1 s after Send did open the list, and the alert then showed over it (c-s01-nsfw-send-menu-1); the
  chat list was not reachable before the alert. So the block seems to start a moment after Send; not a practical gap.
- Switching chats with an attached, unsent photo (no check running) is allowed; the photo is not checked then.

## Other observations
- Haaland is missed by the celebrity check in the Chat UI too, while Beckham and the 「Avatar」 album photos are caught
  (in segment A Avatar photo 1 was not caught by AI Replace; here two 4-photo sets were).
- Typing in the input after a refusal appends to the kept text (「Make the background a beachMake the background a beach」).
- The menu opens during a generation, so switching chats is only blocked during the photo check, not while generating.

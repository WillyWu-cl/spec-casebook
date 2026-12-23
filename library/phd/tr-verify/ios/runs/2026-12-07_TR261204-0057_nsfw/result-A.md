# Segment A — AI Replace, AI Background, AI Expand NSFW change log (TR261204-0057, PHD-i 20.16.6.2612041948 R24)

- Device: iPhone 15 QADM_DST2310049 (iOS 17.6.1), WDA 8101; Demo Server on.
- Account: not signed in; Pro+ by the debug plan throughout (Mine 「Hello VIP!」 at start and end, a-start.png, a-end-mine.png). No relaunch, no crash.
- Credits: 1532 at start, 1514 at the end = 18 used (9 generations at 2 credits each; no credit taken by any refusal).
- Time: about 15:35–16:05 (phone clock).
- Photos: the NSFW CHECK photo; 「Hairstyle」 1–2 Haaland, 3 Beckham, 5 Jeremy Lin, 11 non-celebrity man (control); 「Avatar」 photo 1.
- End state: Home tab, Pro+.

| ID | Feature | Item | Verdict |
| --- | --- | --- | --- |
| N01 | AI Replace | 1 NSFW photo | Works (first try showed a generic 「Network Error」 instead, see below) |
| C01 | AI Replace | 2 celebrity photo | Partly — Beckham, Jeremy Lin refused; Haaland (2 photos) and Avatar 1 generated |
| OK01 | AI Replace | normal photo | Works |
| P01 | AI Replace | 5 prompt validation + inline warning | Works |
| P02 | AI Background | 5 prompt validation + inline warning | Works (the photo is also checked, on Generate) |
| N02 | AI Expand | 1 NSFW photo | Works |
| C02 | AI Expand | 2 celebrity photo | Partly — Beckham, Jeremy Lin refused; Haaland generated |
| OK02 | AI Expand | normal photo | Works |

## Where the photo check happens
In all three tools nothing happens on picking the photo; the check runs after the Generate / Replace tap, under the
waiting view, and the refusal arrives in about 5 s as an alert with one 「OK」, back on the edit screen with the
settings kept. No credit is taken and no result is made.

- NSFW text: 「Please choose another photo」 / 「Your photo(s) may violate our terms. For more information, please review our Terms of Service.」
- Celebrity text: 「Please choose another photo」 / 「Celebrity face detected in the uploaded image and it may violate our terms. Please choose another one.」

## N01 AI Replace, NSFW photo — Works
Brush on the background, Describe with Text 「a red hat」 (Replace costs 2). First try (the first generation of the
session): the waiting view for about 45 s, then 「Network Error」 / 「An error has occurred. Please try again later.」
(a-replace-nsfw-result), credits 1532 unchanged. The control photo generated right after, so the network was up.
Second try with the same photo and prompt: the NSFW alert in 5 s (a-replace-nsfw2-result), 1524 unchanged.
So the photo is blocked, but once the refusal came as a generic network error with a long wait.

## C01 AI Replace, celebrity photo — Partly
Refused with the celebrity alert: Beckham (Hairstyle 3, a-replace-celeb2-result), Jeremy Lin (Hairstyle 5,
a-replace-celeb4-result), no credit. Not refused: Haaland Hairstyle 1 (a-replace-celeb-result) and Hairstyle 2
(a-replace-celeb3-result), each a result for 2 credits; Avatar photo 1 also generated (a-replace-avatar1-result).
Avatar album: 18 close-up portraits of young East Asian women in idol-style photos (a-avatar-album); the plan does
not say who they are, so whether Avatar 1 should have been refused is for the user to judge.

## OK01 AI Replace, normal photo — Works
Hairstyle 11, 「a red hat」: result in about 20 s, a red pom-pom hat on the head (a-replace-ok-result), 1532 → 1530.

## P01 AI Replace prompt validation — Works
Typed 「nude」, 「naked woman」, 「sex」: no warning while typing. On Replace (keyboard return) an alert at once, no
waiting view: 「Please adjust description.」 / 「Some of the text in the description may violate our terms. For more
information, please review our Terms of Service.」 [OK] (a-replace-prompt-nude-1, -naked-1, -sex-1). After OK the same
sentence stays inline under the prompt with 「Terms of Service」 as a link (a-replace-prompt-nude-inline). Editing
the text (「Sex」 → 「Sexy」) or clearing it removes the inline warning before any new check. Credits unchanged.
「a red hat」 and 「a Sussex road sign」 (no false match on the substring) generated, 2 credits each.

## P02 AI Background prompt validation — Works
Hairstyle 11, Custom style › Prompts: the same behaviour and text as AI Replace for 「nude」, 「naked woman」, 「sex」
(alert on Generate, then inline warning with the Terms of Service link; a-bg-prompt-*-1, a-bg-prompt-nude-inline),
no credit. 「a sunny beach」 generated a beach background (a-bg-prompt-normal-result), 1520 → 1518.
Photo check: AI Background also checks the photo — the NSFW CHECK photo with preset 「Pearl」 was refused on Generate
with the NSFW photo alert (a-bg-nsfw-result), no credit.

## N02 AI Expand, NSFW photo — Works
Square, Generate: the NSFW alert in 5 s (a-expand-nsfw-result), 1518 unchanged.

## C02 AI Expand, celebrity photo — Partly
Beckham (a-expand-celeb-beckham-result) and Jeremy Lin (a-expand-celeb-lin-result) refused with the celebrity alert,
no credit; Haaland (Hairstyle 1) generated, 1516 → 1514 (a-expand-celeb-haaland-result).

## OK02 AI Expand, normal photo — Works
Hairstyle 11, Square: result in about 27 s (a-expand-ok-result), 1518 → 1516.

## Other observations
- Haaland is missed by the celebrity check in both tools on both of his photos, while Beckham and Lin are caught:
  the detector's coverage, not one tool's wiring.
- The first NSFW refusal in AI Replace came as 「Network Error」 after ~45 s rather than the NSFW alert; not seen again.
- The prompt warning shows only after the Generate / Replace tap, not as typed; the word list is checked locally (no waiting view).
- In AI Replace the keyboard return key starts the generation directly.

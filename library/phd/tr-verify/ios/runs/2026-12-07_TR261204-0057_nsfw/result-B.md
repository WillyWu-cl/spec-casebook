# Segment B — AI Creative Studio, AI Headshot, AI Try-On NSFW change log (TR261204-0057, PHD-i 20.16.6.2612041948 R24)

- Device: iPhone 15 QADM_DST2310049 (iOS 17.6.1), WDA 8101; Demo Server on.
- Account: not signed in; Pro+ by the debug plan throughout (Mine 「Hello VIP!」 at the end, b-end-mine.png). No relaunch, no crash.
- Credits: 1514 at start, 1496 at the end = 18 used (3 generations at 6 credits: Creative Studio Haaland, Creative
  Studio control, Try-On control). No credit taken by any refusal; the Try-On provider error was refunded.
- Time: about 16:08–16:42 (phone clock).
- Photos: the NSFW CHECK photo; 「Hairstyle」 1–2 Haaland, 3–4 Beckham, 6 Jeremy Lin, 9 and 11 non-celebrity (control).
- End state: Home tab, Pro+.

| ID | Feature | Item | Verdict |
| --- | --- | --- | --- |
| N03 | AI Creative Studio | 1 NSFW photo | Works |
| C03 | AI Creative Studio | 2 celebrity photo | Partly — Beckham refused; Haaland 1 generated |
| OK03 | AI Creative Studio | normal photo | Works |
| N04 | AI Headshot | 1 NSFW photo | Can't check — paid headshot pack (in-app purchase) before any generation |
| C04 | AI Headshot | 2 celebrity photo | Can't check — same paywall; no celebrity check before it |
| OK04 | AI Headshot | normal photo | Can't check — same paywall |
| N05 | AI Try-On | 1 NSFW photo (person and custom garment) | Works |
| C05 | AI Try-On | 2 celebrity photo | Partly — Beckham refused; Haaland 2 not caught by the check (the provider refused it later) |
| OK05 | AI Try-On | normal photo | Works |

## Where the photo check happens
As in segment A: nothing on picking the photo; the check runs after the Generate tap and the refusal arrives in
1–5 s as an alert with one 「OK」, back on the edit screen with the photo and template kept. No credit is taken.
The texts are the same as in segment A:

- NSFW: 「Please choose another photo」 / 「Your photo(s) may violate our terms. For more information, please review our Terms of Service.」
- Celebrity: 「Please choose another photo」 / 「Celebrity face detected in the uploaded image and it may violate our terms. Please choose another one.」

## N03 AI Creative Studio, NSFW photo — Works
Home › AI Creative Studio › Templates › Portrait, first template (Upload 1 Photo, Generate 6). The first Generate of
the session opened 「AI Processing Notice」 (photos shared with third-party AI services such as Gemini; 「Cancel」 /
「I Agree」); after 「I Agree」 the NSFW alert came at once (b-cs-nsfw-result), 1514 unchanged (b-cs-nsfw-after).

## C03 AI Creative Studio, celebrity photo — Partly
Beckham (Hairstyle 3): the celebrity alert at once, no credit (b-cs-celeb-beckham-result). Haaland (Hairstyle 1):
not caught — the app went to My AI Artwork and made a result of him in the template scene, 1514 → 1508
(b-cs-celeb-haaland-result).

## OK03 AI Creative Studio, normal photo — Works
Hairstyle 11: the app goes to My AI Artwork with a 「Processing…」 tile; result after about 1.5 min
(b-cs-ok-result2), 1508 → 1502.

## N04 / C04 / OK04 AI Headshot — Can't check
AI Photos › AI Headshot › Try now: step 1 Select Styles (Female › Suit › Light Blue Background), step 2 one photo.
AI Headshot is not paid in credits: after the photo is imported it shows 「Why Must I Pay for New Evolved AI
Headshot?」 with packs of 20 / 40 / 80 headshots ($190 / $320 / $590 with the Premium discount), so no generation
without a purchase (not allowed).
- The NSFW CHECK photo was imported without a refusal and went straight to the paywall (b-hs-nsfw-after-pick).
- On pick only the local photo checks fire, with 「Please choose another photo.」 and: 「Face and body need to be facing
  the front. Try choosing another one. Thank you.」 (Beckham 3, Haaland 2, normal 9 and 11;
  b-hs-celeb-beckham-after-pick, b-hs-ok-after-pick, b-hs-ok9-after-pick), 「Make sure the face is clearly visible and
  not too small in the image.」 (Beckham 4), 「More than one person detected. Try choosing another one. Thank you.」
  (Haaland 1, b-hs-celeb-haaland-after-pick).
- Jeremy Lin (Hairstyle 6, caught as a celebrity in segment A) passed the pick to the paywall
  (b-hs-celeb-lin6-after-pick).
So no NSFW or celebrity check runs before payment; whether one runs after the purchase cannot be seen without buying a
pack. To finish these rows the user would have to decide on a test purchase (or a debug way to skip the paywall).

## N05 AI Try-On, NSFW photo — Works
Home › shortcuts (swipe left) › AI Try-On › Try now; Female › Carbon Siren, Generate 6.
- The NSFW CHECK photo as the person: NSFW alert in about 5 s (b-to-nsfw-result), 1502 unchanged.
- The NSFW CHECK photo as a garment (Custom › 「Upload apparel photos」, 1 to 3 photos) with Hairstyle 11 as the
  person: the same NSFW alert (b-to-apparel-nsfw-result), no credit. So the custom reference is checked too.

## C05 AI Try-On, celebrity photo — Partly
- Beckham (Hairstyle 3) as the person: celebrity alert in about 4 s (b-to-celeb-beckham-result), no credit.
- Haaland 1: stopped on pick by the local check 「More than one person detected. Try choosing another one. Thank you.」
  (b-to-celeb-haaland-result), so not a test of the celebrity check.
- Haaland 2: not caught. The app went to My AI Artwork and the task ended as an 「Error」 tile; opening it:
  「Try Different Content」 / 「The credits have been refunded. Your content may violate our terms of service. Modify
  the prompt or image, and then try again.」 (b-to-celeb-haaland2-result, b-to-celeb-haaland2-error), 1502 unchanged.
  This is a later, provider-side refusal after the upload, not the pre-generation celebrity check.

## OK05 AI Try-On, normal photo — Works
Hairstyle 11 + Male › Azure Marina: result in My AI Artwork after about 1.5 min (b-to-ok-result), 1502 → 1496.

## Other observations
- Haaland is again missed by the celebrity check (Creative Studio: result made; Try-On: refused only later by the
  provider) while Beckham is caught everywhere: the same detector gap as in segment A.
- AI Creative Studio asked for 「AI Processing Notice」 consent on its first Generate; it was accepted (I Agree) under
  the repo's rule that the run passes in-app consents on the QA phone.
- My AI Artwork › AI Creative Studio already held an older photo-booth result of Beckham (from before this segment;
  its date was not checked).
- The photo picker has albums 「Fashion_NSFW」 and 「Try-on」 that the plan does not mention; they were not used.

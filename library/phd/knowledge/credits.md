# Credits

## KP-017 Credit Detail lists every AI use with feature name and amounts
- kind: rule · platform: android · use: analysis, run, ebug · tags: credits, detail, refund · authority: team
- source: PHD domain confirmed-rules.md K36a (user, 2026-10-15); seen on creative-reel run 2026-11-17-r1 TC-118 – TC-120 (entries named 「Reel Creator」) · aka: K36a · verified: 20.19.0 (90201901) (2026-11-18)

After the Generate flow of any credit-using AI feature ends, Buy Credit › Detail (top right) lists the use under the
right feature name with the credits deducted and any refunded, amounts correct. Check the Detail entry, not only the
balance; a refund is required only when one happens.

## KP-018 Credit Auto Pass keeps its own name in the Detail
- kind: rule · platform: android · tags: credits, detail, credit-auto-pass · authority: spec
- source: PHD domain confirmed-rules.md K36d (PHA262026-0199) · aka: K36d

Credit Auto Pass shows its own name in the credit detail, never 「Yearly Credit Bonus」 (server-side copy).

## KP-019 A burst of Generate taps charges once
- kind: rule · platform: android · tags: credits, generate, rapid-tap · authority: spec
- source: PHD domain confirmed-rules.md K30 (PHA262026-0418); seen on creative-reel run 2026-11-17-r1 TC-117 · aka: K30 · verified: 20.19.0 (90201901) (2026-11-18)

Once the first Generate is accepted, further taps are blocked until the job takes over, including the gap before the
loading indicator appears: one charge, one result (seen on AI Expand).

## KP-020 Blue credit button opens Buy Credit
- kind: rule · platform: android · use: analysis, run, ebug · tags: credits, credit-button · authority: team
- source: PHD domain confirmed-rules.md K75 (user, 2026-11-03); seen on creative-reel run 2026-11-17-r1 TC-008 · aka: K75 · verified: 20.19.0 (90201901) (2026-11-18)

AI features show a blue button holding the current credit balance and a [+]; tapping it opens the Buy Credit page.
The balance shown must match the account's.

## KP-021 Premium chat quota is higher, not unlimited
- kind: rule · platform: android · tags: premium, agent, copy · authority: spec
- source: PHD domain confirmed-rules.md / decisions.md K44 (PHA262026-0351) · aka: K44

Premium chat copy promises a higher chat quota under normal server conditions, never 「unlimited」. No fixed number is
the rule (30 appeared once): do not assert one.

## KP-022 Credit costs seen on iOS 20.15
- kind: fact · platform: ios · tags: credits, price
- source: PHDi exploration editor-navigation-map.md (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

AI Removal (generative) 5, AI Replace (Describe text) 2, AI Creative Studio (GPT-Image-2) 6, AI Try-On 3 (badge), as
charged to a VIP account. Version-bound.

## KP-023 AI Enhance badge says 5 but VIP is charged 0
- kind: quirk · platform: ios · tags: credits, price, vip, ai-enhance
- source: PHDi exploration editor-navigation-map.md ISS-01 (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

The displayed price does not always equal the actual charge for VIP: match the ledger, not the badge.

## KP-149 Credit costs seen on Android 20.19.5
- kind: fact · platform: android · use: analysis, run · tags: credits, price, removal, ai-enhance
- source: swipe-collage run 2026-12-02-r2-pixel8a O-11, O-23, R2-c, R2-f, R2-g (Pixel 8a, Test Server; log getCreditHistory) · verified: 20.19.5 (90201950) (2026-12-02)
- status: superseded by KP-161

Premium (「Set to subscriber」 on): Removal 2 (ledger ObjectRemovalV2 −2), Standard Enhance 0, Advanced Enhance 6
(PhotoEnhanceV2 −6). Free: Removal (no price shown, 「VIP FREE TRIAL」 badge after a removal) and Standard Enhance cost
nothing. Version-bound: check the ledger, not this list.

## KP-150 AI Edit Agent charges at once; Free has 3 lifetime chats
- kind: fact · platform: android · use: analysis, run · tags: credits, price, agent
- source: tr-verify run 2026-11-25-tr261124-0075-verify segment B (S23; inbox I-013, one observation)
- status: superseded by KP-162

An Edit Agent image request charges 6 credits at once with no cost dialog; a video request shows one (4 credits per
second). A Free user gets 3 Edit Agent chats in all; 「Set to subscriber」 lifts the limit.

## KP-161 Credit costs seen on Android 20.19.5
- kind: fact · platform: android · use: analysis, run · tags: credits, price, removal, ai-enhance
- source: KP-149's sources (swipe-collage run 2026-12-02-r2-pixel8a); event-tracking run 2026-12-14-r1 R1-b, R1-d, R1-e, R1-f O-22 (S23, Test server; inbox I-025, I-030, I-032, I-035); supersedes KP-149 · verified: 20.19.5 (2026-12-15)

AI Scene 1; AI Art, AI Expand, Hair Volume, AI Glow Up 2; AI Hairstyle, AI Hair Color, AI Replace, AI Group Shot
image, Advanced Enhance 6; AI Creative Studio template 6–8; AI Exposure, AI Headshot 8; AI Background 9; Image to
Video 5 s Standard and Group Shot video 20; AI Anime Video packs 40 / 80 / 120; Reel Creator 48–90. Removal 2 on
Premium (ObjectRemovalV2); nothing for Standard Enhance or a Removal with PRO (Gen AI) off. Version-bound: check the ledger.

## KP-162 AI Edit Agent chats and costs on Android
- kind: fact · platform: android · use: analysis, run · tags: credits, price, agent, chats, premium
- source: KP-150's sources (tr-verify run 2026-11-25, inbox I-013); event-tracking run 2026-12-14-r1 R1-c O-7, R1-e, R1-f, R1-g (S23; inbox I-031, I-038, I-042); supersedes KP-150 · verified: 20.19.5 (2026-12-15)

A Free user has 3 Edit Agent chats in all; once used, Send opens the limit dialog whatever the credit balance. A
Premium user's text-only requests cost nothing, up to a daily limit (30 on the Test server 2026-12-14; KP-021: do not
assert a number), then 「Today's AI Chats Are Used Up」. An image request charged 6 at once with no cost dialog
(2026-11-25) while the info panel says 7 (2026-12-14); a video shows a cost dialog, 4 credits per second.

## KP-163 Cutting the network after Generate does not cancel an AI job
- kind: fact · platform: android · use: analysis, run · tags: credits, network, refund, generate
- source: event-tracking run 2026-12-14-r1 R1-b O-6 (S23, AI Creative Studio; inbox I-023) · verified: 20.19.5 (2026-12-14)

Airplane mode on before Generate: 「Network Error」, no charge, no job. On once the request is sent: still charged,
the server finishes the job, and the result reaches My AI Artwork when the network is back; no failure, no refund.
Seen on AI Creative Studio only; a forced failure needs another way.

## KP-164 Credit-center tasks pay when the share sheet opens; the daily bonus is claimed only there
- kind: fact · platform: android · use: analysis, run, ebug · tags: credits, task-center, daily-bonus, share
- source: event-tracking run 2026-12-14-r1 R1-d O-11 (S23, Test server, Free; inbox I-029) · verified: 20.19.5 (2026-12-14)

The credit center is Mine › gift icon (TaskCenterActivity). 「Share Artwork」 +1 and 「Invite Friends」 +2 are paid as
soon as the Android share sheet opens, even when it is cancelled; YouTube +2 and Instagram +2 pay after the app is
visited. The daily bonus (3 credits, valid 1 day) is claimed only there; Mine and the credit shop have no claim control.

## KP-171 A test subscription's bonus credits do not arrive at once
- kind: quirk · platform: android · use: run · tags: subscription, credits, premium, license-tester, mine
- source: event-tracking run 2026-12-14-r1 R1-f O-19 (S23, Google Play test account; inbox I-038) · verified: 20.19.5 (2026-12-15)

Right after the test Annual Subscription (sku annual_subscription_20261106_100credits) Mine shows 「Hello VIP!」 but the
balance is unchanged (2): the offer's bonus credits were not credited at once. Do not plan credits on them.

## KP-172 「Get Credit Refilled!」 shows only when the balance is below the cost
- kind: fact · platform: android · use: run · tags: credits, iap, hair-color, dialog
- source: event-tracking run 2026-12-14-r1 R1-f O-17, O-19 (S23, Free; inbox I-036) · verified: 20.19.5 (2026-12-15)

AI Hair Color's Generate with a balance below its cost (6) opens 「Get Credit Refilled!」 (「Get 10 for NT$100」, sku
phd_10_credit_freeuser) or the 「Upgrade for 1200 free credits」 path; with enough credits Generate just generates.
Spend the balance down to reach them.

## KP-174 Signing in brings the account's own credit balance
- kind: fact · platform: android · use: run · tags: credits, sign-in, account
- source: event-tracking run 2026-12-14-r1 R1-g TC-162 (S23, Test server, 2026-12-15 10:39; inbox I-043) · verified: 20.19.5 (2026-12-15)

After Settings › User Sign in the balance is the account's (1740 on the Test server), not the device's anonymous one
(2): a signed-in phone no longer has a low balance. Plan low-credit rows before a sign-in.

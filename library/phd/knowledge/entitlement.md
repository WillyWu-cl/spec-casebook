# Entitlement

## KP-012 Android has one paid mode: VIP = Pro = paid user
- kind: rule · platform: android · use: analysis, run, ebug · tags: entitlement, vip · authority: team
- source: PHD domain confirmed-rules.md K36b (user, 2026-10-16); Willy Wu (QA), chat 2026-12-14, PHDM Event sheet planning (inbox I-017) · aka: K36b, K36

VIP, Pro and 「paid user」 in any PHD Android spec name the same Android VIP mode, not tiers; a naming difference is
never an undefined entitlement. Prices and the out-of-credits path still come from each feature's spec. Android has
no Pro+: an Android premium user is Pro, though the event sheet notes it returns
`pro_plus_user_free_chats_exhausted` (KP-013).

## KP-013 iOS has two paid modes: Pro and Pro+
- kind: rule · platform: ios · use: analysis, run, ebug · tags: entitlement, pro · authority: team
- source: PHD domain confirmed-rules.md K36b (user, 2026-10-16); Willy Wu (QA), chat 2026-12-14, PHDM Event sheet planning (inbox I-017) · aka: K36b · verified: 20.16.7 (2612161920) (2026-12-17, xmas-ny-sale run 2026-12-17-r1: IAP page Pro and Pro+ tabs)

Pro and Pro+ are distinct modes on iOS; never apply them to Android. So the event sheet's `pro_plus` values
(`subscription_paid_plan=pro_plus`, `iap_layout` free_pro_pro_plus / pro_upgrade_pro_plus, `ai_enhance_pro_plus`,
a Pro+ `AIEditAgent` state) are iOS states.

## KP-014 AI Exposure is paid-only
- kind: rule · platform: android · tags: entitlement, ai-exposure, iap · authority: team
- source: PHD domain confirmed-rules.md K36c (user, 2026-10-16) · aka: K36c

Free user taps the entry → 「Upgrade to VIP」 dialog → Upgrade opens IAP (no Try Before Buy). Paid user → 「Try it」
dialog → Try it opens the feature screen (not Generate). No purchase needs to be completed; prices unchanged.

## KP-015 Mine refreshes entitlement after buying Premium
- kind: rule · platform: android · tags: entitlement, mine, premium · authority: spec
- source: PHD domain confirmed-rules.md K36e (PHA262026-0217) · aka: K36e

After buying Premium, Mine's entitlement styling updates when the user returns to it.

## KP-016 A one-time free trial is consumed at once
- kind: rule · platform: both · tags: entitlement, trial, cta · authority: spec
- source: PHD domain confirmed-rules.md K31 (PHA262026-0252, -0429, PHI262606-0078) · aka: K31

After the free use, returning shows the paid Generate, never 「1 Free Trial」 again; on entry the CTA never flashes
the paid price before showing Free Trial. Seen on AI Hairstyle, AI Expand (Android) and iOS Creative Studio.

## KP-160 Where a Free user meets the Premium page on Android 20.19.5
- kind: fact · platform: android · use: analysis, run · tags: entitlement, paywall, premium, free, iap
- source: event-tracking run 2026-12-14-r1 R1-b, R1-c, R1-d, R1-f O-9, O-22 (S23, Test server; inbox I-025, I-031, I-033, I-038); AI Glow Up again on TR261216-0065 verify 2026-12-22 (Pixel 8a, 20.20.0 build 202612161943: Generate opens the Premium page, iap_trigger_by 「Paid style applied」; inbox I-085) · verified: 20.19.5 (2026-12-15)

Paywalls open on the action, not on save. VIP-locked for Free (Premium page or 「UNLOCK TO VIP」): AI Removal's ✓
(Remove itself runs), AI Enhance apply, AI Enhance Advanced (an 「Unlock Pro Premium」 dialog, no generation, no
charge), AI Exposure (an 「Unlock AI Features」 dialog; KP-014 names it 「Upgrade to VIP」), Quick Actions (Auto),
AI Glow Up, premium filters / stickers on ✓, premium AI Hair Color colours and Reel Creator on Generate, Swipe
Collage premium background / sticker / frame on the tap and a premium template on ✓, AI Background crown styles
(「Sunset Beach」) on Generate. Closing a Premium page never showed the 「Wait, don't leave」 dialog for this user.

# Open questions

## KF-016 Which is_no_credit does a short balance send?
- kind: question · platform: android · use: analysis, ebug · tags: monetize, is-no-credit, paywall
- source: run 2026-12-14-r1 R1-d O-14 (S23, Free) · verified: 20.19.5 (2026-12-14)

Monetize_Subscription_Appear from AI Hair Color's Generate sent is_no_credit false with a balance (5) below the price
(6); Reel Creator's Generate with too few credits sent is_no_credit true with iap_trigger_by 「Credit dialog」. Ask RD
which the sheet means before asserting either.

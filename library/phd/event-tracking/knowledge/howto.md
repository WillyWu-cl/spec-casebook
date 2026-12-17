# How to reach events

## KF-011 Reaching the Monetize events on Android (Free, Test server)
- kind: howto · platform: android · use: run · tags: monetize, credits, iap, subscription, purchase
- source: run 2026-12-14-r1 R1-d, R1-f O-17, O-19 (S23, 2026-12-14 / 15; inbox I-039) · verified: 20.19.5 (2026-12-15)

Credit page: Image to Video › credit (+) sends Monetize_Credit_Appear (no sku) / _Buy / _Pay (「50 credits」 NT$340,
sku phd_50_credit_freeuser). AI Hair Color's 「Get Credit Refilled!」 (KP-172) sends only Monetize_Credit_Pay.
Subscription: AI Hair Color Generate › 「Upgrade for 1200 free credits」 › Yearly › Continue
(annual_subscription_20261106_100credits, NT$650, no trial); cancelling the sheet sends Monetize_Subscription_Pay failed, error 1. No
one-time pack (Monetize_IAP_*) page was found for Free; Image to Video with too few credits shows 「Upgrade to Premium!」.

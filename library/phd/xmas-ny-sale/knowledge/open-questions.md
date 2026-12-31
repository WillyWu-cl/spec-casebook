# Xmas & NY Sale open questions

## KF-003 What triggers the sale interstitial, and which clock its daily cap counts
- kind: question · platform: ios · use: analysis, run, ebug · tags: interstitial, daily, cap, sale
- source: xmas-ny-sale iOS run 2026-12-17-r1 O-3, O-5, O-7, O-8, O-10, O-11 (inbox I-115, I-118, I-119) · status: disputed: the spec says a free user gets the interstitial on each daily launch; the run saw it only after closing the IAP page

On 20.16.7 the interstitial never showed at a cold launch, only over the Launcher after the IAP page was closed (the
Launcher then shows one popup: the interstitial, or 「New Content」). The once-a-day cap is neither the real day nor the
phone day: Xmas showed once and not again on later phone dates or the next real day; NY showed the same real day on
phone 12/28 and 12/29 but not 12/30. Ask RD the trigger and the cap's clock and key; until then rows needing a fresh
showing are Blocked (observability), not Fail on the cap alone.

## KF-004 Is the summer-sale credit SKU meant for the Xmas pack?
- kind: question · platform: ios · use: analysis, ebug · tags: sku, credits, sale
- source: xmas-ny-sale iOS run 2026-12-17-r1 R1-e TC-066 (O-13)

The Xmas 「Santa’s bonus pack」 uses `phd_500_credit_freeuser_summer_sale` (Mixpanel Monetize_Credit_Appear / _Pay).
Ask RD whether reusing the summer-sale product id is intended.

## KF-005 Which subscription plan is on sale?
- kind: question · platform: ios · use: analysis · tags: iap, price, sale
- source: xmas-ny-sale iOS run 2026-12-17-r1 TC-012 (O-2)

Only Pro+ Monthly is discounted ($24.99 → $20.99); Pro keeps $9.99 with nothing struck through. The spec names one
sale SKU (`monthly_subscription_2026_xmas_newyear`) and counts Pro and Pro+ as paid users: for the owner to confirm.

# Update plan — phd/xmas-ny-sale / ios: new table → draft 20261217-150135

## Spec files
- Same spec set as the Android table: Xmas NY Sale - Design Figma 9627-6.md, Xmas NY Sale - PM Figma 14724-43579.md (Figma-only snapshots, spec set 2026-11-20). Figma was not re-checked for changes: figma-design and figma-pm are not signed in on this computer.

## Case changes
- New (59): started from the approved Android v1 rows (REQ-006), same IDs and six sections: Sale period, IAP page, Launcher IAP icon, Interstitial, Credit IAP page, Splash page and Mine.
- Rewritten for the iPhone in every row: iPhone clock (Settings › General › Date & Time), the app closed from the app switcher instead of force-stopped, Apple (App Store sandbox) accounts instead of Google accounts, Apple's purchase sheet and its Cancel instead of the Google Play checkout, the app log pulled with app-setup.ts instead of adb logcat, the app language set in iPhone Settings › PhotoDirector.
- Tier: Develop Info › 「Debug Subscription Plan」 (Free / Pro / Pro+) instead of 「Set to subscriber」. A relaunch turns the debug plan off, so: TC-036 / TC-037 set the plan and look at the Launcher without relaunching (TC-037 uses Pro, the other paid mode, KP-013); the paid-user launch checks moved to TC-054 and TC-071, which need an Apple account with an active subscription.
- Policy text rows (TC-014 – TC-016, TC-046, TC-047): the PM strings name 「Google Play > Subscriptions」; the iOS rows check the same sentences and that the cancel place is Apple's, never 「Google Play」 (Q-14).
- SKU rows (TC-018, TC-060, TC-063): the spec names Google Play SKU ids only; the iOS rows check the price on Apple's sheet and record the product id the app log names (Q-15).
- TC-065: the iOS edge swipe stands in for the Android system Back. TC-020: the Back step is left out.
- TC-066, TC-067 (credit packs): bought with the App Store sandbox account, item and price confirmed with you before the final tap (product profile).

## Found by the analysis
- Annotation trace and control trace carried over from the Android draft (same spec set); the control that only TC-023 pressed is still pressed by TC-005, TC-021 and others.
- New open questions for iOS: Q-14 policy text wording on iOS, Q-15 iOS product ids, Q-16 whether Pro and Pro+ both count as 「paid user」.

## Not added (value check)
- TC-023 (buying the sale monthly plan, R-023): PhotoDirector iOS runs never complete a subscription (product profile, 2026-12-14); Apple's sheet is checked and cancelled in TC-018.
- TC-052 (the interstitial closed with Android system Back): iOS has no system Back; the interstitial is closed with × (TC-051).
- The country rule 「Global」 (R-003): not testable beyond the iPhone's own App Store country — no row.
- The hidden IAP countdown row 「23 : 59 : 59」 and the hidden Design frames: not part of the spec — no row.
- What a trial user sees with Monthly chosen on the IAP page: the spec is silent (Q-4) — no row.

## PM-only rows
- Same as the Android table: TC-015, TC-016, TC-047, TC-030, TC-033 – TC-035, TC-038, TC-058 – TC-069, TC-070 – TC-075.

## Questions for PM / RD
- Q-1 – Q-13 as on the Android table (they are this table's own; Android answers do not carry over).
- Q-14 the iOS wording of the policy text · Q-15 the iOS product ids · Q-16 Pro and Pro+ as 「paid user」.

## Questions for you
- An Apple account with an active PhotoDirector subscription for TC-054 and TC-071 (else they stay parked).
- App Store sandbox accounts: one that can still take the free trial, one that already used it.

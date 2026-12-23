# PhotoDirector: push-notification

PhotoDirector's own rules for the `push-notification` skill (user, 2026-12-23).

- **Languages tested: every language in the MSR (user, 2026-12-23: 「請幫我把所有語言都測試了」「前面那一張也加測」).**
  The first run sent English, Traditional Chinese and Japanese only; the user then had both TRs tested in all 26
  languages, so every language the MSR's Localized Content lists is sent, on both platforms, unless the user names fewer.
- **The MSR changes every campaign.** The user gives the MSR link or the platform's TR before each test; nothing in
  this profile names one. Example of the layout: a PHDM MSR targets 「PhotoDirector (android), PhotoDirector (iOS)」
  with sub-MSRs `_0001` (android) and `_0002` (ios) and one TR each; the TR's Product is 「PhotoDirector Mobile for
  Android」 / 「… for iOS」.
- **Deep links** are given per platform in the MSR (Android `phd://navigate/page?name=…`, iOS
  `clphd://navigate/page?name=…`); the page named is the one the tap must open.
- **QR (user, 2026-12-23: 「沒問題就幫我發QR」).** A push TR has no eBugs: its QR is a text-only Standard Report like a
  CMS content TR (`qa-report.md` › CMS content TRs; Android template 14830). First one: QR261223-0037 on TR261222-0059.
  Short Description = the TR's + ` - Test Report`; Test Result `PHD-A Summary: Push Notification *26 Languages - OK`
  (the count the run sent); Details `1. Push notification title and message *26 languages (ENG, CHT, …) - OK` and
  `2. Deeplink <link> (<page>) - OK` (QR261223-0037 edited to this on 2026-12-23 after its 23 added languages;
  QR261223-0040 on TR261222-0051). A language that fails gets its own line with what it showed. A check not reached (no Action Name in the payload) stays off the QR.

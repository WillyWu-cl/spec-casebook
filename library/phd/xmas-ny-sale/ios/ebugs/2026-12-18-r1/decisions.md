# Decisions — Xmas & NY Sale iOS R1 batch, filed on R30 (2026-12-18-r1)

## User decisions (2026-12-18)

User, verbatim: 「把bug都發出去R30」, then 「先在 R30 重測」 and 「升到 R30」 (REQ-014). Read as: file every draft that reproduces on R30 on TR261217-0048, as drafted (severity, owner, type and Short Description of the drafts); hold what could not be rechecked on R30. UX cards (ISS-XNSI-09, -11) are filed under that 「all」.

Account: WILLY_WU (prefilled from tr-verify 2026-12-08-report-button-2; WILLY_WU is a tester on the TR) · Method: API · Source tag: [AIAgent] · TRCode: TR261217-0048 (R30, 20.16.7.2612171822)

| # | ISS | Sev | Belong | Type | Action | Short Description | Note |
|---|---|---|---|---|---|---|---|
| F-1 | ISS-XNSI-01 | 2 | RD | Functional | hold | PHD-i 20.16.7 - [AIAgent] Xmas_NY_Sale: Sale interstitial not shown at cold launch, only after closing IAP page | held: not rechecked on R30 |
| F-2 | ISS-XNSI-02 | 3 | RD | UI | file | PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: Splash shows regular app icon during Xmas Sale | reproduced on R30 (RC2-a) |
| F-3 | ISS-XNSI-03 | 3 | RD | UI | file | PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: IAP page: Sale banner followed by AI Edit Agent, not Object Removal / Body Reshape | reproduced on R30 (RC2-a) |
| F-4 | ISS-XNSI-04 | 3 | RD | UI | file | PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: IAP page: no gold sparkles around plan rows during sale | reproduced on R30 (RC2-a) |
| F-5 | ISS-XNSI-05 | 3 | RD | UI | file | PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: Credit IAP: sale pack has header bar, not SANTA BONUS OFFER tag | reproduced on R30 (RC2-a) |
| F-6 | ISS-XNSI-06 | 3 | PM | Functional | file | PHD-i 20.16.7 - [AIAgent] Xmas_NY_Sale: Credit IAP: 500 pack $54.99 is 21.4% off $69.99, not 20% — PM to confirm | reproduced on R30 (RC2-a) |
| F-7 | ISS-XNSI-07 | 4 | RD | Functional | hold | PHD-i 20.16.7 - [AIAgent] Xmas_NY_Sale: Launcher: countdown bubble not shown at 72:00:00 until relaunch | held: not rechecked on R30 |
| F-8 | ISS-XNSI-08 | 4 | PM | UI | hold | PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: Interstitial CTA Start vs Design Get 7-Day Free Trial — PM to confirm | held: not rechecked on R30 |
| F-9 | ISS-XNSI-09 | 3 | PM | UX | file | PHD-i 20.16.7 - [AIAgent][UX] Xmas_NY_Sale: Mine: paid user My Credits card has no Xmas decoration — PM to confirm | reproduced on R30 (RC2-a) |
| F-10 | ISS-XNSI-10 | 4 | PM | UI | file | PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: IAP page: iOS policy text under CTA vs PM sentences — PM to confirm | reproduced on R30 (RC2-a) |
| F-11 | ISS-XNSI-11 | 4 | PM | UX | file | PHD-i 20.16.7 - [AIAgent][UX] Xmas_NY_Sale: Credit IAP: edge swipe does not close page — PM to confirm | reproduced on R30 (RC2-a) |

## Follow-up (2026-12-18)

The user first said 「都直接發出去」 (file the three held entries too), then 「先不要」 before anything was sent: ISS-XNSI-01, -07 and -08 stay held.

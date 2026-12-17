# Decisions (user, 2026-12-15)

Account WILLY_WU · TR261208-0038 · API · PhotoDirector Mobile for Android (template PHD_Android_Generic 20.19).
The user listed three My AI Artwork select-mode bugs and asked to test them on the S23 with the AI Art tab (two
artworks) and file them (「請用S23幫我測試幾個bug是否會發生, 然後幫我發bug」): all three reproduced and were filed
without a review page.

| # | Sev | Belong | Type | Action | BugCode | Short Description |
|---|---|---|---|---|---|---|
| 1 | 3 | RD | Functional | file | PHA262026P0252 | PHD-A 20.19.5 - [AIAgent] My_AI_Artwork: The selection is cleared after going back from Edit or Collage in select mode |
| 2 | 3 | RD | Functional | file | PHA262026P0253 | PHD-A 20.19.5 - [AIAgent] My_AI_Artwork: [Select All] stays checked after unselecting artworks one by one |
| 3 | 3 | RD | Functional | file | PHA262026P0254 | PHD-A 20.19.5 - [AIAgent] My_AI_Artwork: After [Select All] and one unselect, back from Edit or Collage reselects all |

Severity, BugBelong and type chosen by the agent. Spec Link: the PM Figma draft section (「多選的行為比照現行」).
Evidence: Samsung S23 (RFCW2198L7B), 20.19.5 APK MD5 e04b222e… = TR261208-0038's build 202612081552; run folder
`library/phd/tr-verify/android/runs/2026-12-15-my-ai-artwork-select-s23/`. Edit room's top-left button is Home (goes
to the Launcher), so the Edit route was checked with system Back only.

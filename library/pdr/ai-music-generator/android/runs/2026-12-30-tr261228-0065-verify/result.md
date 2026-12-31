# TR261228-0065 bug verification: result

QA Report: [QR261230-0074](https://ecl.cyberlink.com/IF3/qr/BPM/FormView/QR261230-0074), filed 2026-12-30, OK 1, Fail 0. DRA262612P0257 closed.
Build 17.1.0.2612281, Samsung Galaxy A53 (SM-A5360) / Android 15, Stage. Account and tier: cltqauiap2@gmail.com (Free). Credits 24,656
before and after; nothing generated. Scope: bugs created by ETHAN_HSU (1 of 24); the TR's other 23 were not checked.

| Bug | Result | Summary |
|---|---|---|
| DRA262612P0257 | OK | unselecting 「Drill」 removes only 「Drill」; 「Sexy Drill」 stays whole and selected (2/2); Mood 「Sexy」 is not selected |

## DRA262612P0257: OK
RD note: a tag matched as any whole word → the longest catalog tag wins for contains, appending, removing and selectedTags.
- Filed steps, twice: 「Drill, Sexy Drill」 → 「Sexy Drill」 (10/5000); 「Sexy Drill」 selected, 「Drill」 not. Mood 「Sexy」 not selected (looked at in round 1).
- Other way round: 「Sexy Drill, Drill」, unselect 「Sexy Drill」 → 「Drill」, still selected, no comma left.
- Typed 「House, Tech House, Lofi Hip Hop, K-Pop」: House, Tech House and Lofi Hip Hop selected, Hip Hop not. Unselect 「House」 → 「Tech House」 stays whole and selected.
Side effects: none seen in portrait (places checked: Genre, Mood, Theme, text box, counter). Landscape not checked.
Spec: PM boards re-hashed 2026-12-30, unchanged; Design boards last checked 2026-12-29, unchanged.

## Not filed
- Typing 「K-Pop」 selects 「Pop」. RD's impact note gives this very pair as an example, but 「K-Pop」 is not among the 36 Genre tags
  (nor in Mood or Theme), so RD's rule for catalog tags is not broken. Whether a hyphen ends a word is not stated (R-026).

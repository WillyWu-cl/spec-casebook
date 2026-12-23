# How the build draws the failed-task control

## KF-001 On 20.20.0 the failed-task control is a 「Failed」 switch on Recent only
- kind: fact · platform: android · use: run, ebug · tags: failed, filter, recent, select
- source: run 2026-12-22-r1-pixel8a R1-a (Pixel 8a, TC-001 – TC-021; inbox I-096, I-097) · verified: 20.20.0 (90202000) (2026-12-22)

How the build is made, not the expectation (the spec's 「Show Failed Tasks」 check box on every category wins;
ISS-ART-01 – 03): a 「Failed」 toggle (`failed_filter_switch` in `failed_filter_container`) on its own row under
「Photo」 / 「Video」, on Recent only, none of the 21 feature tabs. On at every entry; kept across Photo / Video, the
viewer and Home; on again after Recent › feature tab › Recent; disabled in Select mode.

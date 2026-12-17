# My AI Artwork select-mode bugs on the S23 (2026-12-15)

- Device: Samsung S23 (SM-S9110, RFCW2198L7B), Android 16, Test Server. Build 20.19.5 (versionCode 90201950),
  installed APK MD5 e04b222e170e25a572490899f3e916d7 (TR261208-0038, 20.19.5.v202612081552).
- Data: My AI Artwork › AI Art tab, two artworks. User request; not a table run.

| Bug | Route | Result |
|---|---|---|
| 1 Select one › Edit / Collage › back | Edit + system Back; Collage + top-left ‹; Collage + system Back | Reproduced 3/3: still in select mode, nothing selected, bottom bar gone → PHA262026P0252 |
| 2 Select All › unselect manually | unselect 1 of 2, then 2 of 2 | Reproduced: Select All stays checked both times → PHA262026P0253 |
| 3 Select All › unselect to one › Edit / Collage › back | same three routes | Reproduced 3/3: both selected again, Select All checked → PHA262026P0254 |

Edit room's top-left button is Home (to the Launcher), not Back. Screenshots in `screenshots/`, images built by
`tools/redbox_panels.py`; logcat in `logs/` (no error lines relevant).

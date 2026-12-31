# R27 RD note re-check — PhotoDirector iOS 20.16.6.2612091907 (R27, TR261209-0090), iPhone 14 Pro Max, 2026-12-10

Request (user, 2026-12-09): verify the RD note of the new build on the iPhone 14 Pro Max. RD note items:

1. **Restored reshape entry points:** Face Reshape and Body Reshape entry points re-enabled. AI Video Try On and AI
   Group Shot stay hidden.
2. **Body Reshape review adjustments:** Resize (bust) and Hip hidden, their engine parameters forced to zero.
   Negative-direction effect of Waist, Arm, Shoulder, Body Width cut to 70 %; positive-direction effect of Leg Width
   and Height to 70 %; Leg Length to 50 %. Displayed slider ranges unchanged.
3. **Face Reshape review adjustments:** positive effects of Face, Eyes, Lips Size / Lift / Thickness capped at the
   previous +70 strength. Displayed slider values, preview and undo unchanged; related deep-link defaults adjusted.
4. **Naming and display:** Body Reshape renamed **Body Tuner** in English; the -100 intensity value no longer truncated.
5. **Report entry points:** report buttons added to AI Headshot, AI Face Swap and the AI video export 「Save & Share」
   screen; report button placement adjusted in the artwork top bar; AI Face Swap navigation title hidden to make room.
6. **Feedback routing:** Send Feedback opened from AI features defaults to the **AI Issues** tab.

No spec in the repo: each item is judged by what the RD note says. Roadmap item for 20.16.6 (GM 2026-12-10):
「Remove Face Reshape & Body Reshape」, 「Remove AI Group Shot & AI Video Try-on」, 「My Artwork: Add report button in
all GAI results」 (`library/phd/releases.json`). Previous report-button run (R25, iPhone 16):
`library/phd/tr-verify/ios/runs/2026-12-08_TR261207-0041_report-button/summary.md` (findings there: video results
had no report button; every entry opened the General tab).

## Phone and app

- iPhone 14 Pro Max QADM_DST2211006, UDID `00008120-000924243C93C01E`, iOS 26.5, screen **375 × 812 pt**
  (Display Zoom), WDA port **8100**. The iPhone 16 (8102) and iPhone 15 (8101) may belong to other conversations:
  never touch them, their WDA or the shared Appium server on 4723.
- PhotoDirector 20.16.6 (2612091907), R27 AdHoc, installed over R26 on 2026-12-10 (app data kept; camera,
  ATT and notifications already allowed).
- Develop Info: Demo Server ON, Force Allow Screenshot ON. Not signed in.
- Tier: **Pro+ by the backdoor** (Debug Subscription Plan = Pro+, Mine shows 「Hello VIP!」, 564 credits, set
  2026-12-10 10:0x). **Never relaunch the app** (no `D launch`, `D terminate`, `D restart`, no swipe-away) except in
  segment C. After a crash or relaunch redo: `D id btnSettings` › `D lbl About` › `D burst 36 133 10` › `D tap 342 366`
  (Debug Subscription Plan value) › `D lbl "Pro+"` › `D lbl Back` › `D id btnBack` (×2), then check Mine.
  No sign-in, no purchase. Credits may be spent as rows need.

## Commands (repo root, zsh)

```bash
export PATH=~/.local/node/bin:$PATH SPEC_AGENT_V2_WDA_TEAM=5F3J5DT3D2 SPEC_AGENT_V2_WDA_BUNDLE=com.cyberlinkqa.qaappqa.WebDriverAgentRunner SPEC_AGENT_V2_APP_BUNDLE=com.cyberlink.photodirector
R=library/phd/tr-verify/ios/runs/2026-12-10_TR261209-0090_R27_rd-note
D(){ node scripts/device.ts $R "$@"; }
```

`D texts <name>` (screen text + screenshot), `D els [filter]` (elements with x,y,w,h in points), `D id <id>`,
`D lbl <text>`, `D tap X Y`, `D hold X Y`, `D drag X1 Y1 X2 Y2 [ms]`, `D waitfor "A|B" --timeout 120`, `D shot <name>`,
`D case <ID>`, `D tapif <text>`. Full list: header of `scripts/device.ts`. Exit 75 / BLOCKER = phone locked or WDA
lost: stop and report it. Read a screenshot (Read tool on `$R/screenshots/<name>.png`) whenever looks matter.
Compare two screenshots numerically with Python + Pillow from the repo's `.venv` (`.venv/bin/python -I`).

## Where things are (seen in setup)

- Home tab `btnHome`; AI Videos `btnAIVideo` (Image to Video, Character Motion Swap, AI Anime Video — no AI Video
  Try On); AI Photos `btnStudio` (AI Portrait Styles, AI Creative Studio, AI Try-On, AI Hairstyle, AI Art, AI Glow
  Up, AI Face Swap, AI Background, AI Headshot, Hair Volume, AI Edits, AI Replace, AI Expand — no AI Group Shot);
  Mine `btnMyCredit` (My Artwork button, `ic task center launcher`).
- Home › Beautify (`LauncherButton-PHDM_Launcher_Shortcut_Beautify`) › photo picker (Recents; the 「BIRTHDAY」 woman
  photo is `photoCell-12` at about 60,640) › Beautify tools Auto Retouch, **Reshape** (= Face Reshape,
  `FacialFeatureReshapeViewController`: categories Shape / Face / Eyes / Eyebrows / Nose / …, options per category,
  `btn_cancel_n`, `ic_undo`, `ic_redo`, `btn_ok_n`), Smooth, Retouch, Makeup, Eye, Teeth Whiten, Plumpness.
  On first entry Reshape showed 「Looks Perfect! Join PhotoDirector Premium to unlock the current effect.」 although
  the tier is Pro+ — check it.
- Leaving Beautify lands in the Edit room (top bar `btn top home n`, `btn top lib n`, **Report**, `Btn Save N`).
  Edit room bottom categories Quick Actions / Edit / Enhance / **Portrait** / Effects; Portrait tools: AI Edit Agent,
  Beautify, **Body Tuner**, Makeup, Hair, AI Art, AI Try-On, AI Glow Up, Image to Video, People Background,
  **AI Headshot**, AI Relight.
- Build strings: 「Body Reshape」 → 「Body Tuner」 (`[Shortcut]`, `[EditRoom]`, plain). Deep links in the binary:
  `clphd://navigate?name=<name>`; names seen: `faceReshape`, `bodyReshape`, `body_reshape`, `aiheadshot`,
  `anime_video`, `character_motion_swap_complete`.

## Segments (one at a time, one subagent each)

| Seg | Checks |
| --- | --- |
| A | Items 1–4: entry points (Edit room Portrait › Body Tuner, Beautify › Reshape, any Home / launcher / IAP entry), AI Video Try On and AI Group Shot hidden everywhere they used to be (AI Videos, AI Photos, Edit room, search if any); Body Tuner parts list (Resize/bust and Hip absent), every part's slider range and the -100 label (not truncated), effect at -100 / +100 per part, undo / redo; Face Reshape: Face, Eyes, Lips Size / Lift / Thickness at +50, +70, +100 (screenshots of the preview, numeric diff +70 vs +100), the displayed value, compare button, undo / redo; English names on every screen (Body Tuner, never Body Reshape) |
| B | Items 5–6: AI Headshot, AI Face Swap, AI video export 「Save & Share」 (Image to Video / Character Motion Swap / AI Anime Video result, and My Artwork video items) — report button present, place, look, label, Face Swap has no navigation title, tap → Send Feedback with **AI Issues** tab selected; the artwork top bar (My Artwork list, preview, Edit room) placement; Send Feedback from other AI features (Glow Up, AI Background, Expand, Replace, Removal, AI Art) and from a non-AI place (Settings › Send Feedback, Edit room non-AI) to see which tab each opens |
| C | Deep links (relaunch allowed, Pro+ redone after): `clphd://navigate?name=faceReshape` and `bodyReshape` / `body_reshape` — where they land and the default slider values |

Row IDs: `A01…`, `B01…`, `C01…`. Record rows in `$R/results.csv` (header below) and a `result-<Seg>.md` (table first,
then a short section per RD item, then Other observations). End each segment with
`node scripts/run-log.ts $R checkpoint "<seg> done: …; next: …; phone state …"`. Leave the app on its Home tab.

results.csv header: `ID,Segment,RD item,Action,Expected Result,Result,Actual,Evidence,Recorded At`
Result is Pass / Fail / Blocked / Note. **Never tap Submit** on Send Feedback. No typing in it.

What a single build cannot show: the 70 % / 50 % / +70-cap strengths are relative to the previous build, which is
not on this phone. Judge what can be judged (Face +70 vs +100 identical or not; Body effect present and not extreme
at the ends; slider ranges and labels unchanged) and record the rest as Note with that reason.

## This run (R27, 2026-12-10): re-verify on the new build

Same RD note as R26. The R26 run on this phone is the reference for how to reach every screen and what was seen:
`library/phd/tr-verify/ios/runs/2026-12-09_R26_rd-note/` (`summary.md`, `result-A.md`, `result-B.md`, `result-C.md`,
`results.csv`). Repeat its checks on R27 and say for each whether R27 behaves the same as R26 or differently.
Use the same photos as R26 where possible so screenshots compare (A: Pexels stock 「woman full body standing」 first
result for Body Tuner, 「woman face close up portrait」 second result for Face Reshape; C: Sample Photos › student on
yellow). For Face Reshape +70 vs +100 also compare R27's +100 preview with R26's saved screenshot of the same photo and
option, if the photo is identical (a difference there is the first cross-build evidence for the cap).

The user said (2026-12-10): the previous build's issues are **not** to be filed as eBugs. Record what is new on R27
only; no eBug drafts in this run. AI results that already exist in My Artwork may be reused instead of generating new
ones; generate only where a result screen can be reached no other way.

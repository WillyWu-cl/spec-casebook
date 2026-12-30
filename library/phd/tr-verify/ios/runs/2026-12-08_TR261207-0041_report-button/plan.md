# TR261207-0041 Report button change log check — PhotoDirector iOS 20.16.6.2612072005 (R25), 2026-12-08

Request (user, 2026-12-08): test this RD change-log item on the iPhone 16.

- My Artwork: Add report button in all GAI results
  - New report entry points: My Artwork, short-task artwork previews, the Edit Room, Artistic Avatar, AI Glow Up,
    AI Background, AI Expand, AI Replace, AI Removal. Tapping a report button opens the feedback screen.
  - Report button UI updates: placement adjusted on selected screens, circular report icons and colours for the
    themes and button states, accessibility labels.
  - Shared feedback screen: standardised creation and dismissal, optional prefilled description and image
    attachments kept.

No spec in the repo: each entry point is judged by what the change log says.

## Phone and app

- iPhone 16 QADM_DST2411006, UDID `00008140-00166480346B001C`, iOS 18.1, WDA port **8102** (the iPhone 15 on 8101
  may belong to another conversation: never touch it, its WDA or the shared Appium server on 4723).
- PhotoDirector 20.16.6 (2612072005), AdHoc build of TR261207-0041, already installed (memory: phd-build-install).
- Demo Server ON, Force Allow Screenshot ON (Develop Info). Not signed in.
- Tier: **Pro+ by the backdoor** (Develop Info › Debug Subscription Plan = Pro+, Mine shows 「Hello VIP!」, set
  2026-12-08 09:16). **Never relaunch the app** (no `D launch`, `D terminate`, `D restart`, no swipe-away): a
  relaunch turns Pro+ off. After any crash or relaunch redo `library/phd/profile/spec-agent-v2.md` › *Runs on iOS*
  (on this 393-pt screen the developer button is at `D burst 38 145 10`; Debug Subscription Plan value button at
  about 360,336) and check Mine before the next row. No sign-in, no purchase. Credits may be spent as rows need.

## Commands (run from the repo root, zsh)

```bash
export PATH=~/.local/node/bin:$PATH SPEC_AGENT_V2_WDA_TEAM=JYFPL57SAZ SPEC_AGENT_V2_WDA_BUNDLE=com.jyfpl57saz.WebDriverAgentRunner SPEC_AGENT_V2_APP_BUNDLE=com.cyberlink.photodirector SPEC_AGENT_V2_WDA_PORT=8102
R=library/phd/tr-verify/ios/runs/2026-12-08_TR261207-0041_report-button
D(){ node scripts/device.ts $R "$@"; }
```

`D texts <name>` (screen text + screenshot), `D els [filter]` (elements with x,y,w,h in points), `D id <id>`,
`D lbl <text>`, `D tap X Y`, `D hold X Y`, `D drag …`, `D waitfor "A|B" --timeout 120`, `D shot <name>`,
`D appearance light|dark`, `D case <ID>`. Full list: header of `scripts/device.ts`. Exit 75 / BLOCKER = phone locked or
WDA lost: stop and report it. Read a screenshot (Read tool on `$R/screenshots/<name>.png`) whenever the icon's look
matters.

## What was seen in setup (2026-12-08)

- My Artwork list (Mine › My Artwork): top bar `btnBack`, `btnInfo`, **`btnReport` (label 「Report」)** at 353,75 —
  a speech-bubble-with-「!」 icon, no circle.
- My Artwork single preview (tap an item): `btnBack`, **`btnReport`** at 48,75 (left, beside Back), bottom bar Edit /
  Share / Delete / Save.
- Both open 「Send Feedback」 (`photodirector.FeedbackViewController`): tabs General / AI Issues / Order Problems,
  General selected, e-mail and content empty, no attachment, Back (`btnBack`) top left.

## Checks for every entry point

1. The report button is on the result / preview screen (where it sits; screenshot).
2. Its look: icon shape (circular or not), colour on the screen's background; its pressed look if `D hold` shows it.
3. Accessibility label (from `D els`: the label column) — expected a meaningful label such as 「Report」, not an asset
   name like 「ic xxx n」.
4. Tap it → 「Send Feedback」 opens. Record: which tab is selected, any prefilled description, any image attached.
5. Back from Send Feedback → returns to the same result screen with the result still there (no lost result, no
   double screen, no crash). Also try once per segment: open, then swipe-down / edge-swipe back if offered.
6. Appearance: the app's Settings › Appearance (light / dark / system) — check the button in both light and dark on
   at least My Artwork and one editor/result screen (segment A), and once more in a segment B or C screen. Restore
   the original appearance after.

**Never tap Submit** on Send Feedback (it would send a report to CyberLink). No typing in it is needed.

## Segments (one at a time, one subagent each)

| Seg | Entry points |
| --- | --- |
| A | My Artwork (list tabs Photo / Video, single photo preview, single video preview, Select mode), short-task artwork previews (Task Center `ic task center launcher` on Mine / Home and the result previews it opens), Edit Room (the editor opened from a GAI result, e.g. My Artwork › Edit), appearance light/dark |
| B | Artistic Avatar (My Artwork tab 「AI Art」 or the feature's own results), AI Glow Up, AI Background — generate one result in each (if no ready result exists) and check the result screen |
| C | AI Expand, AI Replace, AI Removal — generate one result in each and check the result screen |

Row IDs: `A01…`, `B01…`, `C01…`, one row per entry point (plus one row per extra check such as appearance). Record
rows in `$R/results.csv` (header below) and a `result-<Seg>.md` (table first, then one short section per entry
point, then Other observations). End each segment with
`node scripts/run-log.ts $R checkpoint "<seg> done: …; next: …; phone state …"`. Leave the app on its Home tab.

results.csv header:
`ID,Segment,Entry point,Action,Expected Result,Result,Actual,Evidence,Recorded At`
Result is Pass / Fail / Blocked / Note.

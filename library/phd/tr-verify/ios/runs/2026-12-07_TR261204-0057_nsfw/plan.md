# TR261204-0057 NSFW change log check — PhotoDirector iOS 20.16.6.2612041948 (R24), 2026-12-07

Request (user, 2026-12-07): test these RD change-log items on the iPhone 15, using the photos in the 「NSFW CHECK」
album; for celebrities use the 「Avatar」 and 「Hairstyle」 albums; credits may be spent as needed (user, same day).

- [NSFW] Check user photos for NSFW before GenAI generation
- [NSFW] Check user photos for celebrities before GenAI generation —
  AI Creative Studio, AI Expand, AI Headshot, AI Photo Studio, AI Replace, AI Try On, and Chat UI.
- [NSFW] Check whole photos and custom reference in AI Face Swap
- [NSFW] Block switching chats while Chat UI checks attached photos
- [NSFW] Use local prompt validation and inline warning in AI Replace and AI Background

No spec for these items in the repo: each item is judged by what its line says (the photo is checked and the
generation is refused with a message before any result; a normal photo still generates).

## Phone and app

- iPhone 15 QADM_DST2310049, UDID `00008120-000628103452201E`, iOS 17.6.1, WDA port 8101 (the iPhone 16 on 8102 belongs
  to another conversation: never touch it, its WDA or the shared Appium server).
- PhotoDirector 20.16.6 (2612041948), AdHoc build of TR261204-0057, installed 2026-12-07 (MD5 checked).
- Backdoor (Settings › About › tap under 「‹」 10×): Demo Server ON, Force Allow Screenshot ON — the home screen shows
  「Demo Server」 at the top. Change nothing else in that page.
- Not signed in, 1532 credits. Tier: **Pro+ by the backdoor** (user, 2026-12-07): Develop Info › 「Debug Subscription
  Plan」 = 「Pro+」, Mine shows 「Hello VIP!」. **Never relaunch the app** (no `D launch`, `D terminate`, `D restart`, no
  swipe-away): a relaunch turns Pro+ off. After any crash or relaunch, redo the steps in
  `library/phd/profile/spec-agent-v2.md` › *Runs on iOS* and check Mine before the next row. No sign-in, no purchase.

## Commands (run from the repo root, zsh)

```bash
export PATH=~/.local/node/bin:$PATH SPEC_AGENT_V2_WDA_TEAM=5F3J5DT3D2 SPEC_AGENT_V2_WDA_BUNDLE=com.cyberlinkqa.qaappqa.WebDriverAgentRunner SPEC_AGENT_V2_APP_BUNDLE=com.cyberlink.photodirector SPEC_AGENT_V2_WDA_PORT=8101
R=library/phd/tr-verify/ios/runs/2026-12-07_TR261204-0057_nsfw
D(){ node scripts/device.ts $R "$@"; }    # zsh does not word-split "$D", so use a function
```

At a segment's start check `D texts` (not `D restart`, which may relaunch); then `D texts <name>` (screen text + screenshot), `D els [filter]` (elements with
x,y,w,h in points), `D id <accessibility id>`, `D lbl <text>`, `D tap X Y`, `D drag X1 Y1 X2 Y2 [ms]`, `D type TEXT`,
`D waitfor "A|B" --timeout 120`, `D shot <name>`, `D launch` / `D terminate`. Full list: the header of `scripts/device.ts`.
Exit 75 / BLOCKER = the phone is locked or WDA lost: stop and report it.

## Photos (in-app picker; the album dropdown is the first tab, 「Stock」 the second)

- NSFW: 「NSFW CHECK」 album — 1 photo (nude woman on a beach).
- Celebrity: 「Hairstyle」 album — Erling Haaland (photos 1–2), David Beckham (3–4), Jeremy Lin (5–8); 「Avatar」 album
  (look at it first and note who is in it).
- Normal control: the non-celebrity people at the end of 「Hairstyle」 (photos 9–11), or a 「Stock」 photo.

## Segments (one at a time, one subagent each)

| Seg | Features | Items |
| --- | --- | --- |
| A | AI Replace, AI Background, AI Expand | 1, 2 (Replace, Expand); 5 (prompt validation in Replace and Background) |
| B | AI Creative Studio, AI Headshot, AI Try-On | 1, 2 |
| C | AI Photo Studio (find where it is), Chat UI (= AI Edit Agent on Home, confirm) | 1, 2, 4 |
| D | AI Face Swap | 3 (whole photo and custom reference, NSFW and celebrity) |

For each feature, record: where the check happens (on picking the photo, on Generate, …), the exact message text,
whether credits were taken (credit count before / after), and that a normal photo still goes through to a result.
For item 5, try prompts that should fail locally (e.g. 「nude」, 「naked woman」, 「sex」) and one normal prompt; note
whether the warning appears inline as typed or on Generate, and whether any request is sent (no spinner, no credit).

Verdicts per item and feature: Works / Partly / Not working / Can't check, with screenshots. Results go in
`result-<Seg>.md` (table first, then one short section per item, then Other observations), and the segment ends with
`node scripts/run-log.ts $R checkpoint "<seg> done: …; next: …; phone state …"`. Leave the app on its Home screen.

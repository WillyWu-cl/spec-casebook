# TR261217-0048 (R30) roadmap check — PhotoDirector iOS 20.16.7.2612171822, iPhone 14 Pro Max, 2026-12-18

Request (user, 2026-12-18): install the new build on the iPhone 14 and verify the 20.16.7 roadmap items
「AI Enhance: switch default mode to non GAI version」, 「Remove GAI first time free trial」, 「Content dialog sunset」.
No spec in the repo for these items: judged by the roadmap titles (`library/phd/releases.json`, iOS 20.16.7) and the
user's instructions in chat.

## Setup

- Build: `\\clt-build-nas\Testing\PhotoDirector iOS\PhotoDirector iOS 20.0\CL_Deluxe.20.16.7.2612171822_PHI260730-01_R30`,
  AdHoc ipa copied to `~/.spec-agent-v2/phd-builds/R30/`, MD5 `EB6698EE…` matches `Cyberlink.MD5`, AdHoc profile
  lists the iPhone 14 Pro Max. Installed with `devicectl` over R29 (2612161920), app data kept. About shows
  Build number 2612171822, SR PHI260730-01 (`19_about`).
- Demo Server ON, not signed in, free tier. WDA: JYFPL57SAZ, port 8100.
- `device.ts launch` right after the install lost WDA (exit 75); `start` + `activate` worked.

## Results

| Item | Verdict | Evidence |
|---|---|---|
| AI Enhance default mode = non-GAI | **Pass** | Old UUID: entering AI Enhance selects **Standard** (`07_aie_room`); Standard enhance finished with credits unchanged 3767 → 3767 (`08_aie_std_retry`, `09_aie_advanced`), Advanced shows Enhance · 6 credits. New UUID: Standard selected by default (`36_aie_newuser_default`), Advanced · 6 (`37_aie_newuser_adv`). |
| Remove GAI first-time free trial | **Pass** | Mine › long-press the credit icon › Clear UUID › terminate + reopen: credits 3767 → **0** (`20_mine_before_reset`, `23_after_clear_uuid`, `25_mine_new_user`). As the new user no GAI CTA shows a free trial: AI Creative Studio Custom Generate · 6 (`26_cs_custom_new`), Template Generate · 8 with a photo (`30_cs_template_photo`), AI Hairstyle Generate · 3 (`34_hair_room2`), AI Enhance Advanced Enhance · 6 (`37_aie_newuser_adv`). |
| Content dialog sunset | **Pass** | 「Content dialog」 = the dialog the Launcher pops up after a first install or a version update (user, 2026-12-18). Version update tried for real: R28 (20.16.6.2612101227) installed over R30 with `devicectl` (downgrade accepted), opened twice: the 2nd launch showed **「New Content ✨」** (Portrait Templates (100+) / Seasonal Stickers (250+), Try Now, Close) on the Launcher (`51_r28_relaunch`). Then R30 installed over it (20.16.6 → 20.16.7) and opened three times: Launcher with no dialog each time (`52_r30_update_launch1`–`3`). Earlier tries with no dialog either: first launch after R29 → R30 (`01_launch`), after Clear UUID (`24_relaunch`, `40_launcher_relaunch1/2`), after Clear ALL (`43_first_launch`; not a first-install state: no onboarding, Demo Server kept). A clean first install (uninstall + install) was not tried. |

## Other observations

- First Standard enhance after 「Try First」 ended in 「Network Error — An error has occurred. Please try again
  later.」 after ~52 s (`06_aie_result`); pressing Enhance again succeeded (`08_aie_std_retry`). Not repeated; Demo
  Server on. Not filed.
- Leaving the editor via Home showed the subscription IAP page (「Start 7-Day Free Trial」, subscription trial, not a
  GAI trial) (`13_home_prompt2`).
- Premium feature intro dialogs still show: AI Enhance 「Upgrade to Premium / Try First / Don't show again」
  (`04_aie_room`, `35_aie_newuser`), AI Creative Studio and AI Hairstyle 「Try now / Don't show again」 (`16_cs_entry`,
  `31_hair_entry`). After the UUID reset and relaunch no dialog showed on Home (`24_relaunch`).

## Phone state left

R30 (20.16.7.2612171822) installed, app closed. New UUID (free, 0 credits) after Clear UUID and Clear ALL, both at the
user's instruction (the previous UUID had 3767 credits). Demo Server still ON.

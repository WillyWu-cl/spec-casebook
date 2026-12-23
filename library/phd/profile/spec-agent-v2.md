# PhotoDirector: spec agent v2 (analysis and runs)

Read with `spec-agent-v2` (`node scripts/profile.ts phd/<feature> spec-agent-v2`). The skill and its references name
no product; what follows is PhotoDirector's own, moved out of them on 2026-12-01 word for word. Where it differs
from the skill, this file wins.

## Runs on Android (`run-android.md`)

- **PhotoDirector Free / Premium without a sign-in (user, 2026-11-09 / 11-12, KP-131, phd/swipe-collage REQ-010).**
  A PHD Android run never stops for the user to sign in Premium, and a run plan never lists that as a user step. The
  agent switches the tier itself: Launcher gear (top right, `topToolBarSettingBtn`; `btnSetting` on the SM-A5560,
  KP-131) › About › tap repeatedly just below 「‹」 until the debug dialog opens › 「Set to subscriber」 ON (Premium,
  paid user) or OFF (Free) › OK › relaunch. Check Mine: 「Hello VIP!」 = Premium, 「Upgrade to Premium!」 = Free
  (credits unchanged); screenshot it and record the tier in the checkpoint. Free rows turn it OFF instead of signing
  out. Change no other option in that dialog (KP-106).

## Runs on iOS

- **PhotoDirector subscriber mode on iOS (user, 2026-12-07; TR261204-0057, 20.16.6).** No sign-in or purchase:
  1. Launcher gear (top right, `btnSettings`) › 「About」.
  2. Tap the invisible `developerButton` just below 「‹」 about 10 times in a row (`device.ts burst 31 117 10` on a
     320-pt-wide screen) until 「Develop Info」 opens.
  3. 「Debug Subscription Plan」: tap its value (「Free」) › 「Select an Option」 › 「Pro+」 (or 「Pro」; 「Free」 to undo;
     「As System」 = the real account). Read the value back.
  4. Close Develop Info with 「Back」, then leave About and Settings with 「‹」. **Do not relaunch the app** (no
     `launch`, `terminate` or `restart` in device.ts, no swipe-away): a relaunch turns the debug plan off again, so
     redo steps 1–3 after any relaunch or crash and check the tier before the next row.
  Change nothing else on Develop Info. Demo Server and Force Allow Screenshot on the same page do survive a relaunch.

## Analysis

- **Reference comparison page (`spec-agent-v1-comparison.md`).** The design to copy is the team's first one,
  `library/pdr/ai-mini-drama/ios/comparisons/20261027_spec-agent-v2-vs-spec-agent-v1.html`.
- **Kanban links (reading-the-spec, *Figma-only spec*).** Example: on `phd/i2v-reuse` (REQ-009) SPEC = PM page
  6336:3478, Guideline = Design page 4701:15518.

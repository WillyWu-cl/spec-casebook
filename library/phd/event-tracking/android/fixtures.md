# Event tracking (Android) — what the phone needs before a run

What a run needs on the phone or the account, because none of it can be committed. Check it before the first segment;
a new row that needs a new state adds it here in the same draft.

## Phone, app and account
- Phone: Samsung Galaxy S23 (SM-S9110, adb serial RFCW2198L7B, Android 16, 1080 × 2340), on USB, Stay awake on, no
  PIN. Always pass the serial; run device and adb commands with `MSYS_NO_PATHCONV=1` in Git Bash. The Pixel 8a is
  often on USB too.
- PhotoDirector for Android 20.19.5 (90201950), as installed 2026-12-10. No TR named.
- Server: 「Test server」 ON in the debug dialog (Launcher gear › About › tap below 「‹」 repeatedly), with 「Support
  ScreenShot for free user」 ON; the Launcher shows 「Test Server」. After a `pm clear` the app is back on Production
  and logs no tracking line until the switch is on again (inbox I-016).
- Tier: Free = 「Set to subscriber」 OFF, Premium = ON (KP-131, never a sign-in). Android has only Pro (REQ-002).
- Credits: Test-server balance 202 after R0 (2026-12-14). GenAI rows spend 8–30 credits each.
- Google account on the phone (acda test account) = the Google Play account for purchases. Purchases only in R1-f,
  each final tap after the user's yes with the item and price (REQ-003). The app is signed out of CyberLink.
- Other apps installed: PowerDirector (pdrm_install = true; uninstalling it for pdrm_install = false asks the user
  first), VividAI, Instagram, Facebook, Threads, X, LINE, Snapchat, Pinterest (no TikTok).
- Log: `device-android.ts <run> logcat start` (works on Windows since 2026-12-14) at each segment start,
  `pull-logs <segment>` at its end; the run is scored by `node scripts/log-check.ts check
  library/phd/event-tracking/specs/2026-12-14/extracted/events.json <run>/logs --platform android --product phd --out <run>/log-check`.

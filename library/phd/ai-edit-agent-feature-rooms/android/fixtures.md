# AI Edit Agent Phase 3: Guide users to feature rooms (Android) — what the phone needs before a run

What a run needs on the phone or the account, because none of it can be committed. Check it before the first segment;
a new row that needs a new photo or account state adds it here in the same draft.

## Phone, app and account
- Phone: Samsung Galaxy S23 (SM-S9110, dm1q), adb serial **RFCW2198L7B**, Android 16, 1080 × 2340 px, on USB, Stay
  awake on, no keyguard. Always pass the serial (`.serial` in the run folder); the Pixel 8a (42201JEKB02229) may also be
  attached: never drive it. In Git Bash run device and adb commands with `MSYS_NO_PATHCONV=1`.
- PhotoDirector for Android **20.20.0.v202612161943** (versionCode 90202000, TR261216-0065), installed on the S23
  2026-12-18 18:02. Record `build` at every segment start. The Phase 3 suggestions need 20.20.0 or later (Q-10, REQ-005).
- Server: Test Server (read it at the segment start).
- Tier: Premium by the backdoor (Settings › About debug dialog 「Set to subscriber」 ON, profile; Mine 「Hello VIP!」);
  Free rows turn it OFF. Leave it as found at the end of the run.
- Credits: each I2I request is charged (about 6); R1-b alone sends up to ~25 requests. Keep at least 150 before R1-b;
  buy a test credit pack when rows need it (store sheet must show a test purchase). Never type a password.
- Daily Agent chat limit ("Today's AI Chats Are Used Up", 30 a day, counted on the phone): a UUID reset does not lift it; clear app data (pm clear), redo recipes/after-clear-debug.steps, then
  read the credit balance again (credits follow the UUID); under 150, buy a pack only if the sheet shows a test card (user, 2026-12-22).
- Free chats (TC-039 – TC-041): the Free user's 3 free chats are counted per account; a row that cannot reach a
  fresh Free state or the used-up state on this account is Blocked test-data with what the app shows.
- An older build (before 20.20.0) for TC-023: not on this computer (`~/.spec-agent-v2/android/apks/` holds 20.20.0
  only), so TC-023 is Blocked test-data until one is given.

## Photos (the phone's own gallery; name each one used in the result)
| Photo | Used by |
| --- | --- |
| Portrait of one person (face clear) | TC-001 – TC-016, TC-042 – TC-052 (one photo for the core journey) |
| Two different portraits | TC-019 |
| Slightly dark or yellowish portrait | TC-025, TC-028, TC-029 |
| Street or sky photo with power lines | TC-030 |
| Photo with passers-by or clutter | TC-031 |
| Full-body portrait | TC-033 |
| Photo with a licence plate or a face to hide | TC-038 |
| Landscape, cartoon or drawing | TC-017, TC-018, TC-021 |

When the gallery has no photo of a kind, use the closest one and say so in the result; a chip the AI never offers
in 3 results is Inconclusive per the row (Q-9), recorded once the row's tries are spent.

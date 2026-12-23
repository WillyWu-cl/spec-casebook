# Run state — R1 Round 1: full run of v2 on the S23 (first run of the table)

Table: library/phd/ai-edit-agent-feature-rooms/android/cases.csv
Phases: library/phd/ai-edit-agent-feature-rooms/android/drafts/20261222-094730/phases.json R1
Started: 2026-12-22T02:04:14.454Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-22T02:18:04.455Z · next TC-002 (R1-a)
{"Blocked":2,"Not run":50}

R1-a stopped after TC-001: no credits. Build 20.20.0 (90202000), Test Server, S23 RFCW2198L7B. Tier: found Free at segment start; now Premium (Set to subscriber ON, Mine 「Hello VIP!」) - restore OFF at run end. Credits 0 (10:17): Play test purchase phd_200_credit_paiduser 10:06:48 succeeded and verified OK but never credited (creditSystemUUID 22d87396-…, ANDROID_ID). Agent chat open with one failed request (no credits), dialog closed. Logs pulled R1-a-20261222-101744; logcat capture restarted by pull-logs. Volume 0. Next: TC-001 again once credits are on the account (>=150).

### 2026-12-22T03:01:32.638Z · next TC-019 (R1-b)
{"Fail":12,"Pass":10,"Blocked":3,"Not run":27}

R1-a done (24 rows: 10 Pass, 12 Fail, 2 Blocked). Build 20.20.0 (90202000), Test Server, S23 RFCW2198L7B. Tier Premium (Set to subscriber ON, Hello VIP!) - found Free at run start, restore OFF at run end. Credits 1979 (11:01; 2000 pack arrived, 3 Agent image requests at 7 each). Agent task in use: chat 「Watercolor portrait」 (Result 1 watercolor, Result 2 pastel with room chips 「Soften under-eye shadows」=beautify and 「Try a pastel palette」=filter, Result 3 pencil, 4 GAI chips only); 2 newer empty chats from TC-013/TC-014. Phone now in a new Agent chat (TC-013) with a photo in the composer, nothing sent. Logs pulled R1-a-20261222-110112 (capture restarted). Volume 0. No debug toggles changed. Only 1 of 3 single results carried room chips: R1-b room rows may need several tries.

### 2026-12-22T04:15:58.478Z · next TC-017 (R1-b)
{"Fail":14,"Pass":15,"Blocked":14,"Inconclusive":6,"Not run":3}

R1-b done as far as the daily limit allows (24 rows: 5 Pass, 2 Fail defect, 6 Inconclusive, 11 Blocked test-data). Daily Agent limit reached 12:07 (「Today's AI Chats Are Used Up」, O-9): TC-030-TC-038, TC-044, TC-047 Blocked test-data and the Inconclusive room rows TC-017, TC-025-TC-029 (TC-029 has 2 of 3 tries) need a rerun after the limit refreshes (tomorrow). Build 20.20.0 (90202000), Test Server, S23 RFCW2198L7B. Tier Premium (Set to subscriber ON, Hello VIP!) - restore OFF at run end. Credits 1777 (12:14, Mine/Agent header and getMemberCreditRemain). Chats today: 「Watercolor portrait」 (TC-001, Result 2 has the run's only room chips beautify/filter) plus 9 R1-b chats. Phone on Launcher Home. Logs pulled R1-b-20261222-121532 (capture restarted). Volume 0. No debug toggles changed. Recipe recipes/new-chat-picker.steps added; helper tools/agent-try.sh. Picker album now 「Background」.

### 2026-12-22T07:06:31.791Z · next TC-025 (R1-b)
{"Fail":16,"Pass":18,"Blocked":3,"Inconclusive":12,"Not run":3}

R1-b rerun done (17 rows: 3 Pass, 2 Fail defect, 12 Inconclusive Q-9); R1-b total 8 Pass, 4 Fail, 12 Inconclusive. App data cleared twice today (13:38, 14:31: pm clear lifted the daily Agent limit; UUID / member-token reset did not, O-11), so History holds only chats since 14:31 (TC-035 r3 - TC-047). Debug dialog: Test server ON, Set to subscriber ON (Hello VIP!), Support ScreenShot for free user ON, Get Fake Credit UUID ON; nothing else changed. Tier Premium - R1-c needs Set to subscriber OFF; restore to the state found at R1-a's start at run end. Credits 402 (15:05, Agent header) on the fake UUID after the third 500 test pack (14:33). Agent requests on this install since 14:31: 16 of the 30-a-day limit. TC-044's two failed requests (14:55, 14:58) were charged 7 each, no refund seen by 15:00: re-read Credits Details at the wrap-up. Picker album 00PHDa_Testing_Material. Phone on the Edit Room / Launcher, volume 0. Logs pulled R1-b-20261222-150603 (capture restarted). Helpers tools/room-row.sh, tools/agent-try.sh (stops on the limit dialog); recipe recipes/after-clear-debug.steps (its About step needed a manual retry once).

### 2026-12-22T07:32:56.725Z · next TC-025 (R1-b)
{"Fail":16,"Pass":21,"Blocked":3,"Inconclusive":12}

R1-c done (TC-039, TC-040, TC-041 Pass; TC-023 Blocked test-data as recorded). Tier Free: Set to subscriber OFF (Mine 「Upgrade to Premium!」) = as found at R1-a's start. Debug dialog otherwise: Test server ON, Support ScreenShot for free user ON, Get Fake Credit UUID ON (set after the 14:31 pm clear). Free user's 3 lifetime Agent chats all used (「Free Chat Limit Reached」 on the 4th); each charged 7 (402 -> 395 -> 388 -> 381). Credits 381 (15:31, Agent header, fake UUID). Chat 「Watercolor portrait」 (session 261222_150852_3c2d53e2) holds Results 1-3. Phone in that chat, volume 0. Logs pulled R1-c-20261222-153242 with --end, capture not running. Observations O-14..O-16 (findings) need outcomes at the wrap-up. Recovery queue still lists R1-b's 12 Inconclusive rows (Q-9). Next: phase R1 wrap-up.

### 2026-12-22T09:04:26.179Z · next TC-028 (R1-b)
{"Fail":16,"Pass":25,"Blocked":3,"Inconclusive":8}

R1-b second rerun of the 12 room rows done (15:55-17:04): 4 Pass (TC-025 Adjustment, TC-027 Blur Tool from the TC-035 chat, TC-030 AI Removal One-Tap/Wire Removal, TC-031 AI Removal), 8 Inconclusive (TC-028, TC-029, TC-033 - TC-038: no chip for the row's room in 3 results, Q-9). Daily Agent limit hit at 16:27 (TC-033): logs pulled R1-b2-20261222-162833, pm clear, debug switches back on, 4th test pack 500 (Test card) bought, O-17. Tier now Free again (Set to subscriber OFF, Mine 「Upgrade to Premium!」) = as found. Debug dialog: Test server ON, Support ScreenShot for free user ON, Get Fake Credit UUID ON (new fake UUID since 16:29). Credits 381 (17:03, Mine, new UUID). Agent requests since the 16:29 clear: 18 of 30. History: the pm clear dropped all earlier chats; this segment's chats from TC-033 on remain. Phone on Mine, volume 0. Logs pulled R1-b2-20261222-170359, capture stopped (not running). Tools: room-row.sh gained NOBACK / TARGET, agent-try.sh retries the composer after 3 s. Next: phase R1 wrap-up (8 Inconclusive rows stay in the recovery queue, Q-9).

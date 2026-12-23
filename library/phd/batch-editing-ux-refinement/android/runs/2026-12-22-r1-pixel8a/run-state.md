# Run state — R1 Round 1: full run of v2 on the Pixel 8a (first run of the table)

Table: library/phd/batch-editing-ux-refinement/android/cases.csv
Phases: library/phd/batch-editing-ux-refinement/android/drafts/20261222-104159/phases.json R1
Started: 2026-12-22T03:05:38.223Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-22T03:30:06.429Z · next TC-017 (R1-b)
{"Pass":12,"Fail":3,"Not run":39}

R1-a done (15/15: 12 Pass, 3 Fail defect TC-004, TC-050, TC-043). Phone: Pixel 8a 42201JEKB02229, PhotoDirector 20.20.0 (90202000), Test Server (debug overlay NetworkManager), app relaunched to the Launcher, no batch open. Tier: found Free (「Upgrade to Premium!」) at R1-a start; switched to Premium by About debug dialog 「Set to subscriber」 ON at 11:04 (Mine 「Hello VIP!」); turn it OFF again at the end of the run (R1-c). Credits 772 (Mine, 11:19). No debug toggles changed besides Set to subscriber. 「Don't show again today」 never ticked. Volume 0. Gallery: TC043 fixture folder removed; 6 new batch-save outputs in DCIM/PhotoDirector (11:16, 11:19) now sit at the top of the picker's 「All」, so recipes/batch5.steps now picks those newest tiles (any 5 photos). Logs pulled 11:29 (logs/R1-a-20261222-112925), capture restarted. Google Photos face-grouping prompt answered 「Don't allow」.

### 2026-12-22T03:48:32.012Z · next TC-035 (R1-c)
{"Pass":33,"Fail":8,"Not run":13}

R1-b done (26/26: 21 Pass, 5 Fail defect TC-046, TC-044, TC-048, TC-045, TC-047: missing ⓘ / ⊕ and different chips in the Filter, Text, Sticker and Background Art rooms). Phone: Pixel 8a 42201JEKB02229, PhotoDirector 20.20.0 (90202000), Test Server, app on Mine (Launcher), no batch open. Tier Premium (「Set to subscriber」 ON since R1-a 11:04; turn OFF at the run's end in R1-c). Credits 772 on Mine at 11:48 (batch AI Enhance in TC-030 charged nothing). No debug toggles changed. 「Don't show again today」 never ticked. Volume 0. No new gallery saves in R1-b (every room discarded, nothing saved), so recipes/batch5.steps picks the same 5 tiles (red ladder, man, white image, red ladder, woman). Logs pulled 11:48 (logs/R1-b-20261222-114820), capture restarted. Note: TC-030's log window shifted to 03:47–03:48 because its result was re-set at the end (its run was 03:38–03:41, inside TC-031's window).

### 2026-12-22T04:02:23.396Z · all recorded
{"Pass":46,"Fail":8}

R1-c done (13/13 Pass). Phase R1 rows complete: 46 Pass, 8 Fail (defect). Phone: Pixel 8a 42201JEKB02229, PhotoDirector 20.20.0 (90202000), Test Server, app on Mine (Launcher), no batch open. Tier back to Free (「Set to subscriber」 OFF 12:02, Mine 「Upgrade to Premium!」, screenshots/mine-free.png). Credits 772 on Mine at 12:02 (unchanged). Automatic date and time ON (restored after TC-013 and TC-014, phone clock matches the computer). 「Don't show again today」 ticked on Dec 22 (TC-014 precondition) — hides the Delete Confirm Dialog until tomorrow. No debug toggles changed besides the subscriber switch. Volume 0. Last log pull 12:02 logs/R1-c-20261222-120211 with --end; logcat capture not running. New recipe recipes/batch2.steps.

### 2026-12-22T04:10:42.810Z · all recorded
{"Pass":47,"Fail":7}

Phase R1 rows complete: 47 Pass, 7 Fail (defect). TC-050 re-run at the wrap-up 12:04–12:06 (clock moved +1 day, restored) and re-recorded Pass; TC-004 replayed, still Fail. Phone: Pixel 8a 42201JEKB02229, PhotoDirector 20.20.0 (90202000), Test Server, app on Launcher, no batch open. Tier Free (「Set to subscriber」 OFF 12:02, as found at the run's start). Credits 772 (Mine 12:02). Automatic date and time ON (12:06:09 read back). 「Don't show again today」 ticked 2026-12-22. Volume 0. Last log pull logs/R1-c-recheck-20261222-120619 (--end), capture not running. Wrap-up recorded: logs, ebug-drafts, ebug-dedupe, ebug-review-page, questions done; coverage not-done (O-11). Left for the orchestrator: knowledge (inbox I-088 – I-090 parked), usage, todo, hub, storage, finish.

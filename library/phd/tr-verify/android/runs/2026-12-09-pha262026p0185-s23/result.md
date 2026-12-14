# PHA262026P0185 recheck on the S23 (2026-12-09)

- Device: Samsung Galaxy S23 (SM-S9110, RFCW2198L7B), Android 16, Test Server, app language 中文 (繁體).
- Build: 20.19.5 installed 2026-12-08 17:39 (installed APK MD5 E04B222E170E25A572490899F3E916D7; differs from
  202612081056 checked on 12/08, MD5 9A54…). Most likely 20.19.5.v202612081552 (TR261208-0038, the TR installed at
  that time); the build number was not confirmed against the TR folder's MD5 file.
- Account: not signed in, Free, 0 credits. Debug 「Set to subscriber」 turned **on** (Mine: 「VIP 會員您好！」); **still on**.
- Photo: sample photo, first row right (portrait, 1600 × 1600 per log). Same photo as 12/08.
- Steps per run: Edit › 強化 › 去噪點 › 去噪點 (dialog) › wait for `getImageDenoiseBuffer end` › X.
- Time = `ClairAIDetectHelper: getImageDenoiseBuffer : isSuccess:true … ms`. Heap = Native Heap PSS (`heap.tsv`).
- Run A (pid 14000) is discarded: X was pressed while Denoise was still running (times 7.3 → 11.7 s, same pattern).

| Process | Run | ms | Native Heap after X (MB) |
| --- | --- | --- | --- |
| pid 15350 (fresh, VIP) | 1 | 7545 | 238 |
| | 2 | 9673 | 301 |
| | 3 | 11723 | 280 |
| | 4 | 11664 | 293 |
| | 5 | 11804 | 322 |
| | 6 | 11924 | 322 |
| | 7 | 11815 | 322 |
| | 8 | 11765 | 322 |
| | 9 (after 120 s idle, AP 33.8 °C, thermal status 0) | 11577 | |
| pid 16969 (after app restart) | 1 | 7481 | |
| | 2 | 8961 | |
| | 3 | 9728 | |

Edit Room before Denoise: 179 MB. No 「CImageBuffer Memory Leak Detected」 lines. No purchase in the logs.

## Verdict: Fail

Within one app session Denoise goes 7.5 s → 9.7 s → about 11.7 s and stays there (+56 %), the same as filed
(7.5 → 12 s). It is not thermal (still 11.6 s after 120 s idle, AP 33.8 °C, status 0). An app restart brings it back
to 7.5 s, then it climbs again (9.0, 9.7 s). Compared with 12/08 (202612081056: 7.5 → 14.5 s) the plateau is lower,
but the slowdown is still there.

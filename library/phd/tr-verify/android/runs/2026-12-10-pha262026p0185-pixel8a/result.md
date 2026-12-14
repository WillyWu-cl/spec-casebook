# PHA262026P0185 check on the Pixel 8a (2026-12-10)

- Device: Google Pixel 8a (42201JEKB02229), Android 16, Test Server, app language English.
- Build: 20.19.5 (versionCode 90201950) installed 2026-12-08 17:39; installed APK MD5 E04B222E170E25A572490899F3E916D7,
  the same APK as the S23 run of 12/09.
- Account: not signed in, 1872 credits. Debug 「Set to subscriber」 turned **on** (Mine: 「Hello VIP!」); **still on**.
- Photo: sample photo, first row right (1600 × 1600 per log), the same photo as the S23 run.
- Steps per run: Edit › Enhance › Denoise › Denoise (dialog) › wait for `getImageDenoiseBuffer end` › X.
- Time = `ClairAIDetectHelper: getImageDenoiseBuffer : isSuccess:true … ms`. Heap = Native Heap PSS (`heap.tsv`).
- The second attempt did not start (the dialog button was not found; no `getImageDenoiseBuffer start` line), so it
  is left out; runs below are numbered by the Denoise runs that happened.

| Process | Run | ms | Native Heap after X (MB) |
| --- | --- | --- | --- |
| pid 13773 (fresh, VIP) | 1 | 7646 | 244 |
| | 2 | 7319 | 269 |
| | 3 | 7509 | 249 |
| | 4 | 7550 | 269 |
| | 5 | 7593 | 249 |
| | 6 | 7583 | 269 |
| | 7 | 7638 | 269 |

Edit Room before Denoise: 179 MB. Thermal status 0 (VIRTUAL-SKIN 36.9 °C) after the runs. No 「CImageBuffer Memory
Leak Detected」 lines. No purchase in the logs.

## Verdict on the Pixel 8a: does not reproduce

Seven Denoise runs in one app session stay at 7.3–7.6 s (first 7.6 s, last 7.6 s); none gets slower. Native Heap
alternates 249/269 MB and does not grow. On the S23 the same APK and photo went 7.5 → 9.7 → 11.7 s (12/09 run), so
the slowdown is device-specific (Snapdragon S23) and is not seen on the Pixel 8a (Tensor G3). The bug stays open on
the S23 result; this run only adds that the Pixel 8a is not affected.

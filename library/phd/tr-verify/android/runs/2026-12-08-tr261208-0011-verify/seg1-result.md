# TR261208-0011 segment 1: Edit Room memory and Denoise (S23)

- Device: Samsung Galaxy S23 (SM-S9110, RFCW2198L7B), Android 16, Test Server.
- Build: PhotoDirector 20.19.5.v202612081056.
- Start 13:09 (first command); phone work ended 14:32; logs pulled 14:32:48 (`logs/seg1-20261208-143248/`).
- Account: signed out. At the start, Mine showed 「Upgrade to Premium!」 and My Credits 0 (`mine1`, `s0`): Free tier.
  Denoise was locked for Free (dialog 「Upgrade to Premium」 / 「Use Free Quota 1/1」, `dn-dlg`). So at 13:12 I turned
  on **Set to subscriber** in the debug dialog (Edit Room › Settings › About, hidden button under [<]), tapped OK and
  restarted the app (`dbg`, `dbg-sub-on`). Mine then showed 「Hello VIP!」 (`mine-sub`). **The switch is still on.**
- Photo: the portrait in the picker's third row, middle (1600 × 1600 according to the log). The filed bug used a
  1279 × 1920 photo, and the Deblur numbers came from a 1706 × 2560 one.
- Heap: `dumpsys meminfo` Native Heap PSS. Every reading is in `heap.tsv` (time, pid, label, KB). The per-tool
  isolation runs are in `logs/iso-all.log` and `logs/iso-filter-rerun.log`.

## !! Unintended Google Play purchase during this segment

At **13:55:15** a Google Play purchase completed in the app: product **phd_2000_credit_paiduser**, order
**GPA.3346-4774-2552-03103**. The server credited 2000 credits (`purchase_cp2000`; My Credits went from 0 to 2000).
Log lines (`logs/seg1-20261208-143248/logcat-live.txt`):
- `13:55:10.757 Monetize_Credit_Buy {"from":"vip_benefit_page","sku":"phd_2000_credit_paiduser"}`
- `13:55:10.761 CreditShotPage: [purchase] Purchase credits: phd_2000_credit_paiduser` (ProxyBillingActivity opens)
- `13:55:15.397 BillingClient: onPurchasesUpdated: 0`
- `13:55:16.110 handlePurchaseResponse success: orderId:GPA.3346-4774-2552-03103`
- `13:55:18.370 CreditShotPage: [purchase] success credits`

What happened: an unattended helper loop restarted the app and sent taps by coordinates without first checking the
screen. Touches at 13:55:01.7 (credit view opened from the Mine tab) and three touches at 13:55:10.1–10.7 (the
Buy) match none of my commands in `activity.log`: my commands then were `launch` (05:55:04Z) and `tapif Cancel`,
which ended at 05:55:11.7Z and sends a single tap. But my blind `tap 135 2120` (ended 05:55:14.5Z) came about one
second before `onPurchasesUpdated`, so it **may have confirmed the Google Play purchase sheet**. I can't tell from
here whether this account is a Play licence tester (test purchase, no charge) or whether this was a real charge.
**The user needs to check the order, and refund it if it was charged.** I did nothing else about it: no refund
attempt and no further purchases. No other purchase event is in the logs. After this I changed the helper to match
「Edit」 exactly. The bad run left a photo picker open, and nothing was generated.

## PHA262026P0185: AI Denoise gets slower with each run

`getImageDenoiseBuffer : isSuccess:true … ms`, w = 1600, h = 1600. Each run: Denoise › Denoise in the dialog ›
result › X.

| Process | Run | ms | Native Heap after X (MB) |
| --- | --- | --- | --- |
| pid 12811 (fresh, VIP) | 1 | 7470 | 234 |
| | 2 | 8774 | 294 |
| | 3 | 14488 | 325 |
| | 4 | 14472 | 281 |
| | 5 | 14424 | 293 |
| | 6 | 14592 | 324 |
| | 7 | 14465 | 324 |
| | 8 (after 120 s idle, AP 34.4 °C, thermal status 0) | 14389 | 281 |
| pid 14603 (after app restart) | 1 | 7769 | 259 |
| | 2 | 10337 | 299 |
| | 3 | 10270 | 317 |

Edit Room baseline before Denoise: 187 MB (pid 12811) and 174 MB (pid 14603).

## PHA262026P0186: Native memory in the Edit Room

Long run, pid 15524 (fresh process), MB:

| Point | Native Heap |
| --- | --- |
| Launcher | 154 |
| Edit Room with photo | 172 |
| Deblur 1 / 5 / 10 / 15 / 20 (after X) | 248 / 367 / 356 / 356 / 367 |
| After leaving Deblur (Enhance tab) | 223 |
| Filter 1 / 10 / 20 (after X) | 253 / 283 / 323 |
| Launcher after leaving the Edit Room | 224, then 209 after 20 s |
| After `send-trim-memory RUNNING_CRITICAL` | 208 |

All 20 Deblur runs succeeded (`doApplyImageDeblur() end` ×20). The result looks applied (`db-r1`, `db-r20`).

Three cycles in one process: launcher → Edit Room → 4 uses → leave. Launcher Native Heap 20 s after each leave, MB:

| Tool | Start | After cycle 1 | After cycle 2 | After cycle 3 | Verdict |
| --- | --- | --- | --- | --- | --- |
| Control: Edit Room open and leave only | 155 | 143 | 144 | 144 | flat |
| Deblur (4 per cycle) | 144 | 177 | 180 | 177 | flat |
| Filter (4 per cycle, cancel) | 153 | 204 | 204 | 206 | flat |

`CImageBuffer Memory Leak Detected` lines: **0** in every process that ran only Denoise, Deblur or Filter (13:06–13:28,
pids 11979, 12811, 14603, 15524 up to 13:30, 22453, 32370). The original filing had 89 by 10:40.

## Side effects (RD impact list)

Each tool was checked in its own fresh process for 3 cycles of 4 uses, with the launcher heap measured 20 s after
leaving each cycle (MB). Leak lines are counted in that process.

| Tool | Works? | Start | After cycle 1 | After cycle 2 | After cycle 3 | Leak lines | Reading |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Overlay Effect › Light Leak (apply ×4) | yes (`ov2`, `ov-use4`) | 141 | 167 | 169 | 169 | 0 | flat |
| Live camera room (5 + 4 + 4 captures with a swiped effect, saved to DCIM/PhotoDirector) | yes (`live-cap5`) | 146 | 174 | 178 | 178 | 0 | flat |
| AI Edit Agent (open, back; not on the list) | yes | 141 | 183 | 193 | 191 | 0 | about flat |
| **Cutout** (white background, apply ×4) | yes (`cut0`, `cut1`) | 148 | 305 | 392 | 476 | 24 (2 per use) | **+85 MB kept per cycle** |
| **AI Background** (People Background: opens with the person cut out; Generate needs credits, so open/close ×4) | yes (`pb1`, `pb-open4`) | 152 | 286 | 420 | 553 | 0 | **+133 MB kept per cycle** |
| **Body Reshape** › Shoulder (apply ×4) | yes (`br-use1`, `br-after4`; this photo shows 「Reshape capability restrained…」, Shoulder works) | 144 | 309 | 352 | 385 | 12 (1 per use) | **+165, then about +35–43 MB per cycle** |

No crash, ANR or fatal signal in the logs. Denoise and Deblur results look applied (`dn-r1`, `dn-r7`, `db-r20`).
None of these was compared with the build before the fix, so I can't tell whether the Cutout, AI Background and
Body Reshape growth is new or older.

## Decisive screenshots

`mine1` (Free at the start), `dn-dlg` (Denoise locked for Free), `dbg-sub-on`, `mine-sub`, `dn-r1`, `dn-r7`,
`db-r1`, `db-r20`, `flt1`, `flt20`, `br-use1`, `cut0`, `cut1`, `pb-open4`, `ov2`, `ov-use4`, `live-cap5`,
`iso-filter-ed` (the bad run that ended in the AI Edit Agent), `end-state`.

## Proposed verdicts

- **PHA262026P0185: Fail.** In one fresh process on the same 1600 × 1600 portrait, Denoise took 7.5 s, then 8.8 s,
  then about 14.4–14.6 s for every run after that. That is about twice the first run, worse than the original
  7.5 → 12.1 s. After 120 s idle with the SoC cool (AP 34.4 °C, thermal status 0) it still took 14.4 s, so it is not
  thermal. After an app restart it was back to 7.8 s, then 10.3 s. So "can not reproduce" does not hold on this
  build. Caveat: the photo is not the one in the filing (1600 × 1600, not 1279 × 1920), but the pattern is the same.
- **PHA262026P0186: OK** for what was filed (Deblur and Filter). 20 Deblur runs leveled off at about 356–367 MB in the
  Edit Room instead of climbing 17–20 MB per run (149 → 621 MB originally). 20 Filter uses added about 3.5 MB each,
  not 11. Leaving the Edit Room gave memory back: 209 MB on the Launcher against 154 MB at the start, not 633 MB. In
  three repeated cycles the Launcher heap stayed flat for Deblur (177–180) and Filter (204–206). No
  `CImageBuffer Memory Leak Detected` lines in those processes.
- **Side effects: findings.** Three tools on RD's impact list still keep native memory after leaving the Edit Room:
  Cutout (about 85 MB per session of 4 uses, with `CImageBuffer Memory Leak Detected` 2 times per use), AI Background
  (People Background, about 133 MB per session of 4 opens, no leak line) and Body Reshape (+165 MB, then about 35–43
  MB per session, 1 leak line per use). All of them still work. Overlay and the live camera room are flat. These are
  side-effect findings, not a failure of P0186, and none was compared with an older build.

## Other observations

- **Unintended 2000-credit Google Play purchase at 13:55** (see the section at the top). It needs the user's
  attention.
- The debug switch **Set to subscriber** is still on, so the app shows VIP. The account now also holds 2000 credits,
  so it is no longer "Free, 0 credits". Segment 2 and any QR account line need to take this into account.
- Opening the AI Edit Agent raises the heap by about 300 MB, and it is freed on Back.
- When the app is force-stopped with unsaved edits, the next launch shows a 「Do you want to continue editing?」
  recovery dialog. That is expected behaviour.
- Camera permission (and the location prompt) were allowed when the live room first opened.

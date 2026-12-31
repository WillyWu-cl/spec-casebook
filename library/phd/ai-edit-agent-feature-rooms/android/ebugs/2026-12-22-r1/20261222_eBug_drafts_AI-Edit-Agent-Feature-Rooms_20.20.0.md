# AI Edit Agent Phase 3: feature rooms (Android) — eBug drafts, run R1 (table v2), PhotoDirector 20.20.0 build 90202000

**Source:** spec-agent-v2 run `library/phd/ai-edit-agent-feature-rooms/android/runs/2026-12-22-r1-s23/` — phase R1 of draft `drafts/20261222-094730` (table v2, 52 rows), 2026-12-22 10:04 → 17:04 on Samsung Galaxy S23 (Android 16) through Appium / UiAutomator2, Test Server, Premium through the debug 「Set to subscriber」 switch (KP-131) for R1-a/R1-b and Free for R1-c. Build 20.20.0.v202612161943 (versionCode 90202000) from TR261216-0065. Tally: 25 Pass, 16 Fail, 3 Blocked, 8 Inconclusive.

**Status:** nothing filed, uploaded or commented. TR for this build: TR261216-0065 (the build the run tested). Dedupe: `dedupe.txt` (PhotoDirector Mobile for Android pool only, per OS); ISS-AFR-13 withdrawn as PHA262026-0422, so the ISS-IDs skip 13.

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), a red-boxed image on every entry, the logcat excerpt on every failure-related entry, no video. PhotoDirector tags: Functional untagged, `[AIAgent][UX]` for what other products tag [UI] (any owner); open questions go to PM with a proposal.

**Changed 2026-12-29:** ISS-AFR-01, -04, -06, -07, -08 and -10 are withdrawn from this batch (section at the end); 10 entries remain (6 to RD, 4 to PM), renumbered, so the ISS-ID, not the number, identifies an entry.

**What was drafted on 2026-12-22:** 16 entries (ISS-AFR-01…17 without 13) from 16 Fail rows, the Blocked and Inconclusive rows behind them and 5 observations: 12 to RD, 4 to PM.

Legend — Class: Functional / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-AFR-02 — With a change, ✕ and system Back in the room drop it with no discard dialog  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-007 (steps 1-4), TC-049  ·  **Reproduce:** 2/2 (✕ and system Back, Beautify room, Smooth applied)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-4 answered on the Cases page (REQ-004): 「會詢問 discard change」; PM's #30b8d970b911 answer says the same for ✕. Change = Smooth brushed and applied with the tool's ✓ (the room's Undo enabled). ✕ / Back: no dialog, the Edit Room opens with Undo disabled and the face unsmoothed. Reference: the Edit Room's own Beautify room also drops the change with no dialog (TC-049 reference frame), so the app follows today's room behaviour while the spec asks for the dialog. TC-007 steps 2-4 could not run (no dialog).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Room opened from a suggestion chip: ✕ and Back drop a change without the discard dialog
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a portrait photo
4. Type 「Make it a watercolor painting」
5. Tap the send arrow
6. Tap the room chip 「Soften under-eye shadows」 under a result
7. Tap 「Smooth」
8. Brush over the face
9. Tap the tool's 「✓」
10. Tap 「✕」 in the room
11. Check the result

Result:
No discard dialog: the change is dropped silently and the Edit Room opens without it.
摘要：有修改時按 ✕ 或返回沒有詢問是否捨棄，修改直接被丟掉並進入 Edit Room。
{20.20.0_afr02_change_applied.png} {20.20.0_afr02_no_dialog_edit_room.png}

Expect Result:
With a change, ✕ and Back first ask whether to discard it, then return to the original chat once discarded.
摘要：有修改時先詢問是否捨棄，捨棄後回到原 chat。
Spec string: 「房間內 ‹ / ✕ 與離開提示 → 沿用 Edit Room 規則」; Q-4 answer 「會詢問 discard change」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-4 (answered: 會詢問 discard change)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (其他路徑: ‹ / ✕ and the leave prompt) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-402
Related: PM answer (Meg Chen) to Q-5, knowledge center question #30b8d970b911: ✕ returns to the chat like ‹, discard dialog first with a change
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/01_ISS-AFR-02/`

---

## 2. ISS-AFR-03 — A room opened from the Agent has no ‹, while the flow draws ‹ back to the chat  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-004; TC-005, TC-006 Blocked behind it  ·  **Reproduce:** 2/2 rooms (Beautify, Filter)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** The PM flow draws ‹ top left of the room (red arrow 「‹ Back --> Agent chat I2I result」) and the room-list notes say ‹ / ✕ follow the Edit Room rules; the Edit Room's own rooms have no ‹ either (only ✕ and ✓), so the app follows the Edit Room. PM's #30b8d970b911 answer (✕ acts as back) would make ✕ the way back; this entry asks PM to confirm that no ‹ is added. TC-005 / TC-006 (‹ without / with a change) were Blocked for the missing ‹ and run with ✕ / Back instead (ISS-AFR-01, -02).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] AI_Edit_Agent: Room opened from a suggestion chip has no 「‹」 although the flow draws ‹ back to the chat
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a portrait photo
4. Type 「Make it a watercolor painting」
5. Tap the send arrow
6. Tap a room chip under a result
7. Check the top left of the room

Result:
The room has no 「‹」: only ✕ bottom left and ✓ bottom right, as rooms opened in the Edit Room.
摘要：從建議開啟的房間左上沒有 ‹，只有左下 ✕ 與右下 ✓。
{20.20.0_afr03_room_no_back_arrow.png}

Expect Result:
Proposal: no ‹ is added; ✕ is the way back to the chat as PM answered in #30b8d970b911 (PM to confirm).
摘要：建議：不加 ‹，以 ✕ 作為回 chat 的返回鍵（請 PM 確認）。
Spec string: 「‹ Back --> Agent chat I2I result」 (flow arrow 3422:627)

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-5 (PM answer #30b8d970b911)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (red arrow ‹ Back to the Agent chat) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-627
Related: PM answer (Meg Chen) to Q-5, knowledge center question #30b8d970b911: ✕ returns to the chat like ‹, discard dialog first with a change
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/02_ISS-AFR-03/`

---

## 3. ISS-AFR-05 — A room chip can sit inside the GAI section with no room-section title  ·  Class: UX  ·  Severity: S3  ·  Owner: RD

**Report step:** O-13 (seen in the TC-038 chat; TC-026)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** TC-038 chat Result 2 (14:52): 「Classic black and white」 (value iris-action://open-edit-room?tool=filter, it opens Filter) listed as the 4th chip of the single section 「Explore another style」. The reply's buttons held the room chip and 3 GAI prompts and no section-header item, which other replies with room chips did have; the app titles the room section only when the AI sends that header. The spec says the two kinds of chip look the same and only the section title tells them apart, so a room chip without its section is indistinguishable from a GAI chip.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] AI_Edit_Agent: A room chip shows inside the GAI section with no 「Continue editing in other rooms」 title
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a photo of two children at a library table
4. Type 「Make it look like a vintage film photo」
5. Tap the send arrow
6. Check the chips under the result

Result:
The room chip 「Classic black and white」 (opens Filter) is the 4th chip of 「Explore another style」, with no room title.
摘要：開啟 Filter 的房間建議被放在 GAI 區內，沒有房間區標題。
{20.20.0_afr05_room_chip_in_gai_section.png}

Expect Result:
A chip that opens a room is always shown under 「Continue editing in other rooms」, apart from the GAI chips.
摘要：會開啟房間的建議一律放在「Continue editing in other rooms」區塊，與 GAI 建議分開。
Spec string: 「兩種按鈕長相相同,僅靠區塊標題區分」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - UI board (D2-12: the two kinds of chip differ only by their section title) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3423-510
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/03_ISS-AFR-05/`

---

## 4. ISS-AFR-09 — After another room is opened in the Edit Room, 「AI Edit Agent」 opens a new chat, not the original one  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-15 (R1-c, TC-040)  ·  **Reproduce:** 1/1 (Free user)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Path: chip 「柔化眼下陰影」 under Result 2 opened Beautify; ✕ landed in the Edit Room (ISS-AFR-01); Beautify opened and closed there; the Edit Room's 「AI Edit Agent」 then opened a new empty chat. The original chat was found again under ≡, Chats 「Watercolor portrait」. Seen once; not retried (Free chats used up). With no other room opened in the Edit Room, 「AI Edit Agent」 did reopen the original chat (TC-010, TC-015, TC-052).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Edit Room 「AI Edit Agent」 opens a new chat after another room was opened there
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a portrait photo
4. Type 「Make it a watercolor painting」
5. Tap the send arrow
6. Tap the room chip 「Soften under-eye shadows」 under a result
7. Tap 「✕」 in the room
8. Tap 「Portrait」 in the Edit Room
9. Tap 「Beautify」
10. Tap 「✕」
11. Tap 「AI Edit Agent」
12. Check the result

Result:
A new empty chat opens instead of the chat the chip came from.
摘要：從 Edit Room 點 AI Edit Agent 開了新的空白 chat，不是原本的 chat。
{20.20.0_afr09_new_empty_chat.png}

Expect Result:
「AI Edit Agent」 in the Edit Room reached from the Agent's room returns to the original chat with its history.
摘要：從 Agent 導流進來的 Edit Room 點 AI Edit Agent 應回到原 chat 並保留歷史。
Spec string: 「點 Agent 回到原本的 chat,保留歷史」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - UI board (D1-05: Agent in the Edit Room returns to the original chat) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3423-510
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/04_ISS-AFR-09/`

---

## 5. ISS-AFR-11 — Discard in the Edit Room reached from the Agent's room returns to the chat, not where the flow started  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-050 (Q-14)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-14 is open: Q-8's answer (「回到最初開啟的地方」) settles the chat's ‹ and Back (TC-016, TC-051 pass: the Launcher), not the Edit Room's exit; the table assumed the Launcher. On the device: chip, Smooth, room ✓, Edit Room with the change; system Back shows the Edit Room's 「Discard changes?」 (pass); 「Discard」 opens the chat 「Watercolor portrait」 with its history. Going to the chat is reasonable too, so this asks PM to decide.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] AI_Edit_Agent: Discard in the Edit Room after an Agent room returns to the chat, not the Launcher
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a portrait photo
4. Type 「Make it a watercolor painting」
5. Tap the send arrow
6. Tap the room chip 「Soften under-eye shadows」 under a result
7. Tap 「Smooth」
8. Brush over the face
9. Tap the tool's 「✓」
10. Tap 「✓」 in the room
11. Press system Back in the Edit Room
12. Tap 「Discard」
13. Check the result

Result:
After 「Discard」 the app opens the original chat, not the Launcher where the chat was first opened.
摘要：在 Edit Room 捨棄修改後回到原 chat，而不是最初開啟的 Launcher。
{20.20.0_afr11_discard_dialog.png} {20.20.0_afr11_back_in_chat.png}

Expect Result:
Proposal: after 「Discard」 the app returns to the Launcher, as the chat's ‹ does (PM to confirm).
摘要：建議：捨棄後回到最初開啟的地方（Launcher），與 chat 的 ‹ 一致（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-14 (where leaving the Edit Room reached from the room goes)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (④ and 其他路徑: only Agent, room, Edit Room, Agent returns to the chat) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-402
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/05_ISS-AFR-11/`

---

## 6. ISS-AFR-12 — No tracking tells a room opened from an Agent chip from one opened in the Edit Room  ·  Class: Functional  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-043 (Q-7)  ·  **Reproduce:** 1/1 (logcat of the whole trip)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-7: the spec says only 「加 tracking 觀察轉換」 with no event names. The trip logs only the Edit Room's usual events (Photo_Tab_Appear x5, Photo_Feature_Appear portrait_tool / smooth, Photo_Feature_Apply skin_smoothen), the same as a room opened in the Edit Room; no AIEditAgent_* event for the chip tap or the return, and no source field. PM must name the events before RD can add them.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Tracking: no event for a room chip tap or the room trip; Edit Room events carry no Agent source
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a portrait photo
4. Type 「Make it a watercolor painting」
5. Tap the send arrow
6. Tap the room chip 「Soften under-eye shadows」 under a result
7. Tap 「✓」 in the room
8. Tap 「AI Edit Agent」 in the Edit Room
9. Check the [PHD-A][UMA] lines in logcat

Result:
Only the Edit Room's usual events are sent; nothing names the chip, the room trip or the Agent as source.
摘要：只送出 Edit Room 既有事件，沒有任何事件記錄點擊房間建議或來源為 Agent。
{20.20.0_afr12_room_trip_edit_room.png} {20.20.0_afr12_log.txt}

Expect Result:
Proposal: an event for the room chip tap naming the room, and an Agent source on the room's events (PM to confirm).
摘要：建議：新增點房間建議的事件，房間事件帶 Agent 來源（請 PM 確認）。
Spec string: 「不依用戶方案過濾白名單房間;加 tracking 觀察轉換」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-7 (which events and params)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Credit & 方案 board (D3-02: add tracking to watch the conversion) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3423-730
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/06_ISS-AFR-12/`

---

## 7. ISS-AFR-14 — The 7 credits of a request that failed with 「Network Error」 are not refunded  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-044 (refund check)  ·  **Reproduce:** 2/2 failed requests  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Balance 430 before the first send, 423 after leaving and reopening, 416 after the repeat; Credits Details (read about 15:00) lists 12 「AI Edit Agent -7」 rows since the 500 pack (getCreditHistory totalRecord 13: 12 Consume + 1 Purchase) and no 「credits returned」 row, whereas a failed image of TC-019 was refunded +7 at once. A later re-read is not possible: the 16:29 app-data clear (daily limit, O-17) replaced the fake credit UUID these charges were on, and the phone was not driven again after the run. KP-017: a failed use is refunded in Credit Detail.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Credits charged for a request that failed with 「Network Error」 are not refunded
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Note the credit balance in the header
4. Attach a portrait photo
5. Type 「Make it a watercolor painting」
6. Tap the send arrow
7. Press Home while 「Thinking...」 shows
8. Wait 30 s
9. Return to the app from Recents
10. Tap 「Mine」
11. Tap 「Buy Now」
12. Tap 「Detail」
13. Check the credit entries

Result:
The failed request stays charged: 「AI Edit Agent -7」 and no 「credits returned」 entry (balance 430 to 423).
摘要：請求以 Network Error 失敗，仍被扣 7 點且沒有退回。
{20.20.0_afr14_credit_detail_no_refund.png} {20.20.0_afr14_credit_detail_no_refund2.png} {20.20.0_afr14_log.txt}

Expect Result:
A request that ends with no result is refunded in full (a 「credits returned」 entry in Credit Detail).
摘要：沒有產出結果的請求應全額退點，Credit Detail 有退回紀錄。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: PHA262026-0422 (open: the Network Error after Home while the Agent is thinking; this entry is only the missing refund)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Credit & 方案 board (credits for the Agent and its rooms) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3423-730
Basis: In-product — KP-017: Credit Detail lists each AI use with its refund; a failed generation costs nothing net (as TC-019's failed image, refunded +7).
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/07_ISS-AFR-14/`

---

## 8. ISS-AFR-15 — Room suggestions are rare: most I2I results have 4 GAI chips and many rooms are never offered  ·  Class: Functional  ·  Severity: S3  ·  Owner: PM

**Report step:** Q-9: TC-028, TC-029, TC-033 - TC-038 (Inconclusive); TC-001, TC-012 (no room section)  ·  **Reproduce:** 8/8 rows Inconclusive (3 requests each; room chips on about 1 result in 5)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-9 asked how QA can force each state and room; no debug switch or fixed prompt is known. Over two runs of the room rows (3 requests per room, prompts that put the room's subject in the result: grain, blur, body shape, plain background, clutter, sky, party, licence plate), the AI offered only Beautify, Filter, Adjustment, Blur, AI Removal and Wire Removal; never Denoise, Enhance, Body Tuner, Cutout, Background, Text, Sticker or Mosaic. Eight rows stay Inconclusive. The spec targets 2 + 2 with shortfall only when iris has no non-GAI idea.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Room suggestions are rare; 8 of the 14 rooms are never offered
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a photo of a dog indoors
4. Type 「Make it look like a grainy night photo taken on an old phone in a dark room」
5. Tap the send arrow
6. Type 「Make it darker, like it was shot at midnight with heavy high-ISO noise」
7. Tap the send arrow
8. Check the chips under each result

Result:
Each result shows 4 GAI chips and no 「Continue editing in other rooms」; no Denoise chip in 3 results.
摘要：大部分結果只有 4 個 GAI 建議，Denoise 等 8 個房間從未被推薦。
{20.20.0_afr15_no_denoise_chip.png} {20.20.0_afr15_no_text_chip.png}

Expect Result:
Proposal: a request matching a room-list scenario offers that room; QA gets a way to force each room (PM to confirm).
摘要：建議：需求符合清單情境時推薦該房間，並提供 QA 可指定房間的 debug 開關或固定 prompt（請 PM 確認）。
Spec string: 「目標 GAI 2 + non-GAI 2,non-GAI 不足以 GAI 補滿 4 顆」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-9 (how QA can force each state and room)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (D2-04/D2-05: target 2 GAI + 2 non-GAI) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-402
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Room list board (the rooms the Agent may open and their scenarios) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3433-791
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/08_ISS-AFR-15/`

---

## 9. ISS-AFR-16 — A new photo attached in an ongoing chat is ignored: the Agent edits the previous result  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-8 (TC-025 first run)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Chat already held Results 1-4 (last: moonlit cow). A new photo (woman at a chess board, Background album) was attached in the composer and shown there before Send, with 「Make it a watercolor painting」. Result 5 was the cow in watercolor (「The moonlit meadow is now rendered in cool silver-blue watercolor washes…」), charged 7 (1882 to 1875). Not an Agent Phase 3 rule as such, but it is the Agent's base behaviour for attached photos. The Result 5 frame was overwritten by the TC-025 rerun (same file name); the log excerpt (11:41:22, response_details 「The moonlit meadow is now rendered…」 for 「Make it a watercolor painting」) is the evidence of the result, the attached frame shows the new photo in the composer over Result 4.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: A new photo attached in an ongoing chat is ignored; the Agent edits the previous result
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a photo of a cow on a meadow
4. Type 「Make it look like a fantasy painting」
5. Tap the send arrow
6. Attach a different photo (a woman at a chess board)
7. Type 「Make it a watercolor painting」
8. Tap the send arrow
9. Check the result

Result:
The result is the earlier cow image in watercolor; the newly attached photo is not used.
摘要：新附加的照片被忽略，Agent 改的是上一張結果圖。
{20.20.0_afr16_new_photo_attached.png} {20.20.0_afr16_log.txt}

Expect Result:
A photo attached to a request is the image that request edits.
摘要：請求附加的照片應作為該次編輯的輸入圖。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (Entry: I2I response on the user's photo) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-402
Basis: In-product — The Agent edits the photo the user attaches to the message (base Agent behaviour; no Phase 3 rule changes it).
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/09_ISS-AFR-16/`

---

## 10. ISS-AFR-17 — The chat keeps showing 「Thinking...」 for 10+ minutes after the reply has arrived  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** O-16 (R1-c, TC-041 precondition)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Free user's third chat 「Make it a pastel pencil drawing」 on Result 2, sent 15:20:18. The log has handleTurnComplete finalState complete, outputs 1, with 4 GAI chips at 15:21:28 and the charge 388 to 381, but the chat kept 「Thinking...」 and the composer 「Task in progress...」 with no result until 15:30+, when the chat was left and reopened (the result was then there).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Chat stays on 「Thinking...」 for 10+ minutes after the reply arrived
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Turn 「Set to subscriber」 off in the Settings About debug dialog (Free user)
3. Relaunch the APP
4. Tap 「AI Edit Agent」 on the Launcher
5. Attach a portrait photo
6. Type 「Make it a watercolor painting」
7. Tap the send arrow
8. Tap a GAI chip under the result
9. Tap the send arrow
10. Type 「Make it a pastel pencil drawing」
11. Tap the send arrow
12. Wait 10 minutes
13. Check the result

Result:
The chat still shows 「Thinking...」 and 「Task in progress...」 10 minutes after the reply completed (15:21:28).
摘要：回應已完成，chat 仍顯示 Thinking... 超過 10 分鐘。
{20.20.0_afr17_stuck_thinking.png} {20.20.0_afr17_log.txt}

Expect Result:
The result and its chips show as soon as the reply completes.
摘要：回應完成後應立即顯示結果與建議。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (Entry: I2I response, the result and its suggestions) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-402
Basis: In-product — A completed Agent reply is shown in the chat (base Agent behaviour).
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/10_ISS-AFR-17/`

---

# ⛔ Withdrawn by QA — do not file

Taken out on 2026-12-29 after the change-log check on build 202612221949. Kept with their full text for the record; paste nothing from here.

---

## 11. ⛔ WITHDRAWN — ISS-AFR-01 — ✕ and system Back in a room opened from the Agent go to the Edit Room, not back to the chat  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

> **Withdrawn 2026-12-29:** moved to the batch `library/phd/tr-verify/android/ebugs/2026-12-29-tr261223-0009/` (entry 6) with evidence of build 202612221949 and filed from there on 2026-12-29 (ISS-AFR-01 → PHA262026P0357, ISS-AFR-08 → PHA262026P0358).

**Report step:** TC-052, TC-048, TC-007 (step 1)  ·  **Reproduce:** 3/3 (✕ without a change, Back without a change, ✕ with a change; Beautify and Filter rooms)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-5 answered by PM Meg Chen (knowledge center #30b8d970b911, REQ-005): ✕ acts as back and returns to the original chat; RD still to confirm it can be built, so RD may answer with a plan rather than a fix. System Back (TC-048) and ✕ (TC-052) both open the Edit Room on its Portrait tab with the result image; the chat is reached only through the Edit Room's 「AI Edit Agent」. The same happens from the Filter room (TC-012 step 1). The room has no ‹ at all (ISS-AFR-03).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Room opened from a suggestion chip: ✕ and Back go to the Edit Room, not back to the chat
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a portrait photo
4. Type 「Make it a watercolor painting」
5. Tap the send arrow
6. Send more requests until a result shows a room chip (e.g. 「Soften under-eye shadows」)
7. Tap the room chip
8. Tap 「✕」 in the room without changing anything
9. Check the result

Result:
✕ (and system Back) in the room opened from the chip goes to the Edit Room (Portrait tab), not back to the chat.
摘要：從建議開啟的房間按 ✕ 或系統返回，會進入 Edit Room，而不是回到原 chat。
{20.20.0_afr01_room_from_chip.png} {20.20.0_afr01_x_lands_in_edit_room.png} {20.20.0_afr01_back_lands_in_edit_room.png}

Expect Result:
✕ and system Back act like ‹: with no change they return straight to the original chat with its history.
摘要：✕ 與系統返回同 ‹：未修改時直接回到原 chat，保留歷史。
Spec string: 「房間內 ‹ / ✕ 與離開提示 → 沿用 Edit Room 規則」 with the arrow 「‹ Back --> Agent chat I2I result」; PM answer #30b8d970b911: ✕ returns to the original chat like ‹

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-5 (PM answer #30b8d970b911; RD still to confirm it can be built)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (其他路徑: ‹ / ✕ follow the Edit Room rules; red arrow ‹ Back to the chat) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-627
Related: PM answer (Meg Chen) to Q-5, knowledge center question #30b8d970b911: ✕ returns to the chat like ‹, discard dialog first with a change
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/11_ISS-AFR-01/`

---

## 12. ⛔ WITHDRAWN — ISS-AFR-06 — AI-written chips and section titles come in Chinese (Traditional or Simplified) in the English UI  ·  Class: UX  ·  Severity: S3  ·  Owner: RD

> **Withdrawn 2026-12-29:** same-OS duplicate of an open ticket filed 2026-12-29 (`dedupe.txt`).

**Report step:** O-7 (TC-017, TC-025, TC-027 - TC-029, TC-031, TC-033, TC-035, TC-037, TC-039, TC-047)  ·  **Reproduce:** 11/11 rows listed (Chinese in at least one reply each; about 1 reply in 3)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** English UI and English prompts throughout. Examples: TC-017 Result 3 「探索其他畫風」 with 「復古繪本封面」, 「柔和彩鉛插畫」, 「加上故事書標題」, 「製作橫幅構圖」; TC-028 Result 2 chips in Simplified Chinese under an English title (「Try another direction」: 绘本插画风, 月光剪影, 复古夜拍, 柔和暗部). Room chips are Chinese too (「柔化眼下陰影」, 「淡化黃色色偏」). ISS-AFR-04 covers the section titles; this entry is the chip labels, which the spec leaves to the AI but which must follow the UI language.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] AI_Edit_Agent: Suggestion chips come in Chinese (Traditional or Simplified) in the English UI
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Confirm the phone language is English
3. Tap 「AI Edit Agent」 on the Launcher
4. Attach a photo of two children
5. Type 「Make it a watercolor painting」
6. Tap the send arrow
7. Tap the chip 「Storybook illustration」
8. Tap the send arrow
9. Check the chips under the new result

Result:
The new result's section and its 4 chips are in Chinese (「探索其他畫風」 「復古繪本封面」 …) in the English UI.
摘要：英文介面下，新結果的建議區塊與 4 個建議都是中文。
{20.20.0_afr06_chips_traditional_chinese.png} {20.20.0_afr06_chips_simplified_chinese.png}

Expect Result:
Suggestion chips and their section are in the app's UI language (English here).
摘要：建議與區塊標題應使用 App 的介面語言（此處為英文）。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - UI board (Agent chat I2I result: English chips under English titles) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3423-510
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/12_ISS-AFR-06/`

---

## 13. ⛔ WITHDRAWN — ISS-AFR-08 — Back in the chat from the Edit Room, the edited image is put in the composer as an attachment  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

> **Withdrawn 2026-12-29:** moved to the batch `library/phd/tr-verify/android/ebugs/2026-12-29-tr261223-0009/` (entry 7) with evidence of build 202612221949 and filed from there on 2026-12-29 (ISS-AFR-01 → PHA262026P0357, ISS-AFR-08 → PHA262026P0358).

**Report step:** TC-010 (also TC-015, TC-041, TC-045, TC-047 step 7; O-5)  ·  **Reproduce:** 8/8 returns from the Edit Room  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-6 answered on the Cases page (REQ-004): 「不會」, the edited image is not added to the chat. The history itself is unchanged (pass); the composer gets a thumbnail with ✕ above 「Tell AI Edit Agent your requirements」, and after two returns two attachments (@Image1 @Image2, O-15). The taller composer covers the lowest chips, so a chip tap lands on the composer (O-5).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Returning from the Edit Room puts the edited image into the chat input as an attachment
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a portrait photo
4. Type 「Make it a watercolor painting」
5. Tap the send arrow
6. Tap the room chip 「Soften under-eye shadows」 under a result
7. Tap 「Smooth」
8. Brush over the face
9. Tap the tool's 「✓」
10. Tap 「✓」 in the room
11. Tap 「AI Edit Agent」 in the Edit Room
12. Check the chat input

Result:
The original chat opens, but the edited image sits in the input box as an attachment.
摘要：回到原 chat 時，房間編輯後的圖被放進輸入框成為附件。
{20.20.0_afr08_edited_image_in_composer.png}

Expect Result:
The chat is as it was: the image edited in the room is not added to the chat or its input.
摘要：chat 維持原樣，房間編輯後的圖不加入 chat 或輸入框。
Spec string: 「進房間後的編輯離開 Agent,不歸 Agent 管」; Q-6 answer 「不會」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-6 (answered: 不會)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (D2-16: edits made in the room are not the Agent's) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-402
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/13_ISS-AFR-08/`

---

## 14. ⛔ WITHDRAWN — ISS-AFR-04 — Suggestion section titles are AI-written, not the spec's, and shown in Chinese in the English UI  ·  Class: UX  ·  Severity: S3  ·  Owner: RD

> **Withdrawn 2026-12-29 (user: 「3 張都撤下」):** covered by an open same-OS ticket filed 2026-12-29 (`dedupe.txt`).

**Report step:** TC-001, TC-003, TC-012, TC-018, TC-019  ·  **Reproduce:** 5/5 rows (every reply of the run, about 60 results)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** The section titles come from the server reply (log: buttons group lead text; room header item value iris-action://section-header with label 「用其他工具編輯」), so they change per reply: 「Explore another style」, 「Explore another look」, 「Try another sketch style」, 「Explore another direction」 …, and in Chinese 「探索其他畫風」, 「接著探索畫面」, 「用其他工具編輯」, 「使用其他工具編輯」, 「繼續用其他工具」 in an English UI (O-4). The spec gives two fixed titles. Q-13 (which languages ship the two new strings) is named here: the fix needs app strings in every UI language. TC-001 / TC-012 also have no room section (4 + 0): that part is Q-9, ISS-AFR-15.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] AI_Edit_Agent: Suggestion section titles are AI-written, not the spec titles; Chinese in the English UI
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Confirm the phone language is English
3. Tap 「AI Edit Agent」 on the Launcher
4. Attach a portrait photo
5. Type 「Make it a watercolor painting」
6. Tap the send arrow
7. Tap the chip 「Soft pastel illustration」
8. Tap the send arrow
9. Check the section titles under the new result

Result:
Titles read 「Explore another style」 and 「用其他工具編輯」 (Chinese in the English UI) and change from reply to reply.
摘要：建議區塊標題由 AI 產生且每次不同，英文介面下還出現中文「用其他工具編輯」。
{20.20.0_afr04_titles_ai_written_chinese.png} {20.20.0_afr04_multi_result_title.png}

Expect Result:
Sections read 「Want to try something more creative?」 and 「Continue editing in other rooms」 in the UI language.
摘要：兩區標題應為規格的固定字串，並依介面語言顯示。
Spec string: 「Want to try something more creative?」
Spec string: 「Continue editing in other rooms」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-13 (which languages ship the two new section titles)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - UI board (Agent chat I2I result: the two section titles) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3423-510
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/14_ISS-AFR-04/`

---

## 15. ⛔ WITHDRAWN — ISS-AFR-07 — The Edit Room's 「Quick Actions」 tab has no 「AI Edit Agent」 as its first button  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

> **Withdrawn 2026-12-29 (user: 「3 張都撤下」):** covered by an open same-OS ticket filed 2026-12-29 (`dedupe.txt`).

**Report step:** TC-009 (step 1)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Edit, Enhance, Portrait and Effects all start with 「AI Edit Agent」 (steps 2-5 pass); Quick Actions starts with 「Auto」 (then Subject, Retouch, Background, Presets). A Quick Actions intro dialog opened on the first visit and was closed with ✕ before the check.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Edit Room 「Quick Actions」 tab has no 「AI Edit Agent」 first button
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Select a portrait photo
4. Tap the 「Quick Actions」 tab
5. Check the first button

Result:
The 「Quick Actions」 tab starts with 「Auto」; it has no 「AI Edit Agent」 button.
摘要：Quick Actions 分頁第一顆是 Auto，沒有 AI Edit Agent。
{20.20.0_afr07_quick_actions_no_agent.png} {20.20.0_afr07_edit_tab_has_agent.png}

Expect Result:
Every Edit Room tab, 「Quick Actions」 included, has 「AI Edit Agent」 as its first button.
摘要：Edit Room 所有分頁（含 Quick Actions）的第一顆都是 AI Edit Agent。
Spec string: 「Edit Room 所有 tab 第一顆為 Agent」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - UI board (Feature room to Edit Room: D1-05 every tab starts with Agent) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3423-510
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/15_ISS-AFR-07/`

---

## 16. ⛔ WITHDRAWN — ISS-AFR-10 — When the Agent was opened from the Edit Room, a room chip opens the Edit Room's Edit tab, not its room  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

> **Withdrawn 2026-12-29 (user: 「3 張都撤下」):** covered by an open same-OS ticket filed 2026-12-29 (`dedupe.txt`).

**Report step:** TC-047 (steps 3-6; O-15 second part)  ·  **Reproduce:** 3/3 taps (Beautify twice, Filter once); 1 more in R1-c (O-15)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Entry: Launcher, Edit, a portrait, 「AI Edit Agent」 (a new chat with the photo). Result 2 carried 柔化眼下陰影 (tool=beautify) and 調成復古繪本色 (tool=filter). Each tap closes the chat and shows the Edit Room on its 「Edit」 tab with Result 2's image; the log has 「IllegalStateException: Can not perform this action after onSaveInstanceState」 at each tap. From the Launcher entry the same chips open their rooms (TC-026, TC-032). In R1-c (Launcher entry, after an Edit Room trip) the first chip tap in a reopened chat did the same once (O-15). Steps 4 and 6 Blocked (no room). Credits unchanged by the taps (pass).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI_Edit_Agent: Agent opened from the Edit Room: a room chip shows the 「Edit」 tab, not its room
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Select a portrait photo
4. Tap 「AI Edit Agent」
5. Type 「Make it a watercolor painting」
6. Tap the send arrow
7. Send more requests until a result shows a room chip (e.g. 「Soften under-eye shadows」)
8. Tap the room chip
9. Check the result

Result:
The chat closes and the Edit Room shows its 「Edit」 tab; the Beautify room never opens (IllegalStateException).
摘要：從 Edit Room 進入的 Agent 點房間建議，只回到 Edit Room 的 Edit 分頁，沒有開啟房間。
{20.20.0_afr10_room_chips.png} {20.20.0_afr10_edit_tab_not_room.png} {20.20.0_afr10_log.txt}

Expect Result:
The chip opens its room at once with the result image, as it does from the Launcher entry.
摘要：建議應直接開啟對應房間並帶入結果圖，與從 Launcher 進入時相同。
Spec string: 「② 點 non-GAI 建議 → 開啟對應房間(房間層級 deeplink)」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (② a non-GAI chip opens its room) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-402
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0_images/16_ISS-AFR-10/`

---

## Not raised — determined, environment or knowledge

| Item | Result | Why |
|---|---|---|
| TC-023 | Blocked (test-data) | No PhotoDirector Android build before 20.20.0 on this computer to compare (old app keeps the old suggestions); stays for a run with an old build |
| Q-12 | question | Determined on the device: after the room's ✓ the Edit Room opens on the room's own tab (Beautify: Portrait, TC-008 / TC-039 / TC-041; Filter: Enhance, TC-045); question-status.json |
| O-1 | observation (environment) | Test credit pack verified but credited only later: knowledge KP-194 |
| O-2 | observation (finding) | Premium by the debug 「Set to subscriber」 switch with 0 credits is told 「Upgrade to Premium」: the switch sets only the local flag (log 「setSubscribed Set to Free_Users」 after a purchase verify); not raised without a real subscription to check it |
| O-3 | observation (spec) | The Edit Room's 「continue editing」 dialog on the Launcher after the round trip: no spec states it; knowledge KF-001, a row at the next draft |
| O-6 | observation (environment) | Server moderation rejects one test portrait (refunded): knowledge KP-196 |
| O-9 | observation (knowledge) | Daily Agent limit 30 requests: knowledge KP-192 |
| O-10 | observation (environment) | UUID reset and test pack bought: knowledge KP-148, KP-105, KP-195 |
| O-11 | observation (knowledge) | UUID / member-token reset does not lift the daily limit, pm clear does (contradicted I-091): knowledge KP-193 |
| O-12 | observation (environment) | Second daily-limit reset: knowledge KP-192, KP-193 |
| O-14 | observation (finding) | First Auto in the chip's Beautify room said 「No face detected」 on the watercolor; not reproduced on the same image (Edit Room or retry) |
| O-17 | observation (environment) | Third daily-limit reset and fourth test pack: knowledge KP-192, KP-193 |

## Reconciliation against the report

Run counts: 16 Fail (11 defect, 5 question), 3 Blocked (2 question, 1 test-data), 8 Inconclusive, 17 observations. The run counts failed cases and this file counts defects, so the numbers differ by design: 10 entries (6 more withdrawn on 2026-12-29).

### Delta

| Step | Change | Running total |
|---|---|---|
| 11 Fail (defect) rows | +11 | 11 |
| TC-007 holds two defects (destination, no dialog) | +1 | 12 |
| TC-044 holds two defects (failure, missing refund) | +1 | 13 |
| TC-048 and TC-007's destination merged into TC-052 (ISS-AFR-01) | −2 | 11 |
| TC-003, TC-012, TC-018, TC-019 merged into TC-001 (ISS-AFR-04) | −4 | 7 |
| 5 Fail (question) rows: TC-004, TC-010, TC-043, TC-049, TC-050 | +5 | 12 |
| TC-049 merged into ISS-AFR-02 | −1 | 11 |
| Q-9 filed to PM (8 Inconclusive rows, ISS-AFR-15) | +1 | 12 |
| O-13, O-7, O-15, O-8, O-16 filed to RD | +5 | 17 |
| O-15 second part merged into ISS-AFR-10; O-4 header folded into ISS-AFR-04 | +0 | 17 |
| Other observations not raised (knowledge, environment, not reproduced) | +0 | 17 |
| TC-044's failure (ISS-AFR-13) is PHA262026-0422, open on the same OS: left to dedupe.txt | −1 | 16 |
| ISS-AFR-01 and -08 moved to the 2026-12-29 batch, ISS-AFR-06 a duplicate | −3 | 13 |
| ISS-AFR-04, -07 and -10 withdrawn, each covered by an open ticket | −3 | 10 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-001 | Fail | defect | 14. ISS-AFR-04 (withdrawn 2026-12-29) (title); the missing room section is 8. ISS-AFR-15 (Q-9) |
| TC-003 | Fail | defect | 14. ISS-AFR-04 (withdrawn 2026-12-29) |
| TC-004 | Fail | question | 2. ISS-AFR-03 |
| TC-005 | Blocked | question | behind 2. ISS-AFR-03 |
| TC-006 | Blocked | question | behind 2. ISS-AFR-03 |
| TC-007 | Fail | defect | 11. ISS-AFR-01 (withdrawn 2026-12-29) (destination) and 1. ISS-AFR-02 (no dialog) |
| TC-009 | Fail | defect | 15. ISS-AFR-07 (withdrawn 2026-12-29) |
| TC-010 | Fail | question | 13. ISS-AFR-08 (withdrawn 2026-12-29) (Q-6 answered) |
| TC-012 | Fail | defect | merged into 14. ISS-AFR-04 (withdrawn 2026-12-29) (title); no room section in 8. ISS-AFR-15 |
| TC-018 | Fail | defect | merged into 14. ISS-AFR-04 (withdrawn 2026-12-29) |
| TC-019 | Fail | defect | merged into 14. ISS-AFR-04 (withdrawn 2026-12-29) |
| TC-023 | Blocked | test-data | not raised: no old build |
| TC-028 | Inconclusive |  | 8. ISS-AFR-15 (Q-9) |
| TC-029 | Inconclusive |  | 8. ISS-AFR-15 (Q-9) |
| TC-033 | Inconclusive |  | 8. ISS-AFR-15 (Q-9) |
| TC-034 | Inconclusive |  | 8. ISS-AFR-15 (Q-9) |
| TC-035 | Inconclusive |  | 8. ISS-AFR-15 (Q-9) |
| TC-036 | Inconclusive |  | 8. ISS-AFR-15 (Q-9) |
| TC-037 | Inconclusive |  | 8. ISS-AFR-15 (Q-9) |
| TC-038 | Inconclusive |  | 8. ISS-AFR-15 (Q-9) |
| TC-043 | Fail | question | 6. ISS-AFR-12 (Q-7) |
| TC-044 | Fail | defect | failure: PHA262026-0422 (open, same OS; dedupe.txt); missing refund: ISS-AFR-14 |
| TC-047 | Fail | defect | 16. ISS-AFR-10 (withdrawn 2026-12-29) |
| TC-048 | Fail | defect | merged into 11. ISS-AFR-01 (withdrawn 2026-12-29) |
| TC-049 | Fail | question | merged into 1. ISS-AFR-02 (Q-4 answered) |
| TC-050 | Fail | question | 5. ISS-AFR-11 (Q-14) |
| TC-052 | Fail | defect | 11. ISS-AFR-01 (withdrawn 2026-12-29) |
| O-1 | observation | environment | not raised (knowledge KP-194) |
| O-2 | observation | finding | not raised (debug-switch artefact, needs a real subscription) |
| O-3 | observation | spec | not raised (knowledge KF-001; row at the next draft) |
| O-4 | observation | knowledge | untranslated header folded into 14. ISS-AFR-04 (withdrawn 2026-12-29); chip behaviour knowledge KP-197 |
| O-5 | observation | tooling | symptom of 13. ISS-AFR-08 (withdrawn 2026-12-29) (knowledge KF-006) |
| O-6 | observation | environment | not raised (knowledge KP-196) |
| O-7 | observation | finding | 12. ISS-AFR-06 (withdrawn 2026-12-29) |
| O-8 | observation | finding | 9. ISS-AFR-16 |
| O-9 | observation | knowledge | not raised (knowledge KP-192) |
| O-10 | observation | environment | not raised (knowledge KP-148, KP-195) |
| O-11 | observation | knowledge | not raised (knowledge KP-193) |
| O-12 | observation | environment | not raised (knowledge KP-192) |
| O-13 | observation | finding | 3. ISS-AFR-05 |
| O-14 | observation | finding | not raised (not reproduced) |
| O-15 | observation | finding | 4. ISS-AFR-09 (new chat); chip to Edit tab merged into 16. ISS-AFR-10 (withdrawn 2026-12-29) |
| O-16 | observation | finding | 10. ISS-AFR-17 |
| O-17 | observation | environment | not raised (knowledge KP-193) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 3, 4, 7, 9, 10 |
| PM | 2, 5, 6, 8 |

### Filing order

**1**, **2**, **3**, **4**, **5**, **6**, **7**, **8**, **9**, **10** (run order of the main flow first). Nothing is filed until the review page's decisions come back.

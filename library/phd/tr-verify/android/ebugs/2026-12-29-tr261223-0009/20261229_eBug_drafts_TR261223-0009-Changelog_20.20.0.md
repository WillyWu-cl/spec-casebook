# TR261223-0009 change-log check (Android) — eBug drafts, PhotoDirector 20.20.0

**Source:** change-log check `library/phd/tr-verify/android/runs/2026-12-29-tr261223-0009-changelog-s23/` (result.md; user request REQ-005: verify RD's change log of 2026/12/29 14:23:19 on the S23). Samsung Galaxy S23 (SM-S9110) / Android 16, English, light theme, Test Server. Build 20.20.0.v202612221949 (R3), MD5 equal to the TR's; TR261223-0009

**Status:** filed 2026-12-29 on TR261223-0009: ISS-CL-01 → PHA262026P0352, ISS-CL-02 → PHA262026P0353, ISS-CL-03 → PHA262026P0354, ISS-CL-04 → PHA262026P0355, ISS-CL-05 → PHA262026P0356, ISS-AFR-01 → PHA262026P0357, ISS-AFR-08 → PHA262026P0358 (Filed by: WILLY_WU, API, tag `[AIFound]` on the user's request; `decisions.md`).

Rules: one action per Repro step, a Spec Link and a red-boxed image on every entry, no video, no log (no entry is about a failure). PhotoDirector tags: Functional untagged, `[AIFound][UX]` for appearance and text.

**What is drafted:** 7 entries from the 7 findings: N4 - N6 one each, N7 two (two features), N1 and N2 moved here from the unfiled draft of 2026-12-22. N3 (replies in Chinese) has no entry: an open ticket of today covers it.

Legend — Class: Functional / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-CL-01 — The template chosen on Female is lost after opening My Style  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** result.md N4  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** The spec states the rule for Female and Male only (another style chosen on Female, switch to Male and back: still the last chosen style). My Style was added later (26'7/E page) and no spec says what happens after it, so this is S3, not S2; the reviewer may see the same rule as covering it. Controls on the same build: Female → Male → Female and Female → Pet & Doll → Female both keep the choice. 「Custom」 is empty, so Generate stays disabled until a template is chosen again. Related, closed, other triggers: PHA262026-0285 (category after import), PHA262026-0178 and -0241 (style after import / after a result).

**Short Description:**

```
PHD-A 20.20.0 - [AIFound] AI Try-On: Template chosen on Female is lost after opening My Style; Generate is disabled
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Photos」
3. Tap 「AI Try-On」
4. Tap 「Import a Photo」
5. Tap a portrait photo
6. Tap a template on the 「Female」 tab (e.g. 「Onyx Filigree」)
7. Tap the 「My Style」 tab
8. Tap the 「Female」 tab
9. Check the selected template and the 「Generate」 button

Result:
The chosen template is no longer selected; the empty 「Custom」 is, and 「Generate」 is disabled.
摘要：原本選的模板不見了，變成選到空的「Custom」，「Generate」無法點擊。
{20.20.0_cl01_before_my_style.png} {20.20.0_cl01_after_my_style.png}

Expect Result:
The template chosen on 「Female」 is still selected and 「Generate」 stays enabled.
摘要：「Female」應保留先前選的模板，「Generate」維持可點擊。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Basis: In-product — AI Try-On: going to 「Male」 or 「Pet & Doll」 and back keeps the chosen template (same build)
Related: PHA262026-0285 (closed; selected category after importing a photo)
Spec Link: AI Try-On PM Figma, 【25'11/E】Gemini Outfit page (a style chosen on Female stays selected after switching to Male and back) -
https://www.figma.com/design/prT7HMQMnLCYvSROMFIqIC/?node-id=1426-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_TR261223-0009-Changelog_20.20.0_images/01_ISS-CL-01/`

---

## 2. ISS-CL-02 — Trim page writes lengths under 10 seconds as 「0:3」  ·  Class: UX  ·  Severity: S2  ·  Owner: RD

**Report step:** result.md N5  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** S2 because the PM spec writes the format out: 「Selected Length 0:30. This clip will use [credit icon] [number]」, i.e. minutes and two-digit seconds. The recording also shows 「0:9」, so every length under 10 s is affected; 0:17, 0:26 and 0:30 are right. The feature room shows 00:03 for the same clip. The credits (12 for 3 s) are right. It is a small visual defect; the severity follows the rule for anything the spec states.

**Short Description:**

```
PHD-A 20.20.0 - [AIFound][UX] Character Motion Swap: Trim page shows 「Selected Length: 0:3」 for a 3-second clip, not 0:03
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Videos」
3. Tap 「Character Motion Swap」
4. Tap 「Import a Reference Video」
5. Pick a video longer than 10 seconds
6. Drag the right handle of the trimmer to the shortest length
7. Check 「Selected Length」

Result:
「Selected Length: 0:3」 is shown for 3 seconds; every length under 10 seconds misses the zero.
摘要：選取 3 秒時顯示「Selected Length: 0:3」，10 秒以下都少補一個 0。
{20.20.0_cl02_selected_length_0_3.png} {20.20.0_cl02_feature_room_00_03.png}

Expect Result:
Seconds have two digits: 「Selected Length: 0:03」.
摘要：秒數應為兩位數：「Selected Length: 0:03」。
Spec string: 「Selected Length 0:30. This clip will use [credit icon] [數字]」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: Character Motion Swap PM Figma, 【26'3/E】import video supports to play video page (trim page text, m:ss) -
https://www.figma.com/design/dfon6sVzBplUWt5WGICdu6/?node-id=7381-7154
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_TR261223-0009-Changelog_20.20.0_images/02_ISS-CL-02/`

---

## 3. ISS-CL-03 — The 30-second limit hint cannot be read in light theme  ·  Class: UX  ·  Severity: S3  ·  Owner: RD

**Report step:** result.md N6  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** The spec states the hint and its text, not its colours, so S3. Dark-grey text on a near-black pill at full opacity (about 1.3:1); the hint is on screen for about 1.5 s. One recording, on one drag to the limit; only light theme was looked at. Same page and same kind of defect as PHA252025-0777 (closed, 20.8.7: the colour of 「Selected Length」), which RD fixed from a guideline in the Image-to-video Design file (node 2400-4887); that file could not be opened with the QA Figma account, so what it says about the hint is not checked.

**Short Description:**

```
PHD-A 20.20.0 - [AIFound][UX] Character Motion Swap: 「Reached the maximum limit of 30 seconds」 is unreadable in light theme
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set the APP to light theme
3. Tap 「AI Videos」
4. Tap 「Character Motion Swap」
5. Tap 「Import a Reference Video」
6. Pick a video longer than 30 seconds
7. Drag the right handle of the trimmer past 30 seconds
8. Check the hint above the timeline

Result:
The limit hint is dark-grey text on a near-black background and can hardly be read.
摘要：30 秒上限提示是深灰字配近黑底，幾乎看不見。
{20.20.0_cl03_limit_hint.png}

Expect Result:
The hint is clearly readable in light theme.
摘要：淺色主題下應能清楚看到提示文字。
Spec string: 「Reached the maximum limit of 30 seconds」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: PHA252025-0777 (closed; 「Selected Length」 text colour on the same page)
Spec Link: Character Motion Swap PM Figma, 【25'11/E】Support Move mode page (the hint appears when dragging past 30 s) -
https://www.figma.com/design/dfon6sVzBplUWt5WGICdu6/?node-id=4320-15502
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_TR261223-0009-Changelog_20.20.0_images/03_ISS-CL-03/`

---

## 4. ISS-CL-04 — Playback time cannot be read in light theme  ·  Class: UX  ·  Severity: S3  ·  Owner: RD

**Report step:** result.md N7 (video editor)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** White text on light grey, about 1.2:1. One visit to the editor; the time was the same on every frame of it (Text presets, two text layers, after the panel was closed). The PM file only draws the screen with a time (「00:10/00:30」) and states no colours. The screen has no title in the APP; 「Video_Editing」 is the name the earlier tickets use.

**Short Description:**

```
PHD-A 20.20.0 - [AIFound][UX] Video_Editing: Playback time 「00:00/00:10」 is white on light grey in light theme, hard to read
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set the APP to light theme
3. Tap 「AI Photos」
4. Tap 「My Artwork」
5. Tap 「Video」
6. Tap a finished video
7. Tap 「Add Text」
8. Check the time at the right of the playback bar

Result:
The time 「00:00/00:10」 is white on a light-grey background and can hardly be read.
摘要：播放時間「00:00/00:10」是白字配淺灰底，幾乎看不見。
{20.20.0_cl04_playback_time.png}

Expect Result:
The playback time is clearly readable in light theme.
摘要：淺色主題下應能清楚看到播放時間。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: Video Edit PM Figma, Video template page (the screen with its playback time; no spec describes the colours) -
https://www.figma.com/design/qMnBDT6GlnHvILZIRwiWko/?node-id=1-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_TR261223-0009-Changelog_20.20.0_images/04_ISS-CL-04/`

---

## 5. ISS-CL-05 — 「2x2 inch preview size」 is hard to read in light theme  ·  Class: UX  ·  Severity: S3  ·  Owner: RD

**Report step:** result.md N7 (ID Photo)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Dark-grey text on a brown label, about 1.9:1; the hint at the bottom of the same page is light on dark and easy to read. One visit. The weakest of the batch: the label is still legible with effort, so the reviewer may call it S4 and leave it out. The spec's screen words the label 「2x2 inch size preview」, the APP 「2x2 inch preview size」; not raised, as the spec text is a drawing, not a stated string.

**Short Description:**

```
PHD-A 20.20.0 - [AIFound][UX] ID Photo: 「2x2 inch preview size」 on the cutout page is dark grey on brown, hard to read in light theme
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set the APP to light theme
3. Scroll Home to 「ID Photo」
4. Tap the 「ID Photo」 card
5. Tap the photo button at the bottom left of the camera
6. Tap a portrait photo
7. Tap 「Next」
8. Check the label above the frame

Result:
The label 「2x2 inch preview size」 is dark grey on brown and hard to read.
摘要：「2x2 inch preview size」是深灰字配棕底，不易閱讀。
{20.20.0_cl05_preview_size_label.png}

Expect Result:
The label is clearly readable in light theme.
摘要：淺色主題下應能清楚看到標籤文字。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: ID Photo PM Figma, 24' 3/E & 4/M page (the cutout screen with this label; no spec describes the colours) -
https://www.figma.com/design/MoITxfvheUTfKWQtp4ry6c/?node-id=1035-1306
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_TR261223-0009-Changelog_20.20.0_images/05_ISS-CL-05/`

---

## 6. ISS-AFR-01 — ✕ and system Back in a room opened from the Agent go to the Edit Room, not back to the chat  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** result.md N1; first found in run R1 of ai-edit-agent-feature-rooms (TC-052, TC-048, TC-007)  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Moved here from the unfiled draft of 2026-12-22 with this build's evidence. On this build: ✕ 1/1 (Filter room), system Back 2/2 (Adjustments, Beautify), nothing changed in the room; on 20.20.0.v202612161943 it was 3/3. Q-5 answered by PM Meg Chen (knowledge center #30b8d970b911): ✕ acts as back and returns to the original chat; RD still to confirm it can be built, so RD may answer with a plan rather than a fix. Not the same as PHA262026P0344 (the composer covers the chips; its steps pass through this Edit Room) or P0351 (a suggestion that opens no room when the Agent was entered from the Edit Room).

**Short Description:**

```
PHD-A 20.20.0 - [AIFound] AI_Edit_Agent: Room opened from a suggestion chip: ✕ and Back go to the Edit Room, not back to the chat
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a portrait photo
4. Type 「Brighten the photo and give it a warm film tone」
5. Tap the send arrow
6. Tap a suggestion that opens a room (e.g. 「Soften under-eye shadows」)
7. Tap 「✕」 in the room without changing anything
8. Check the result

Result:
✕ (and system Back) in the room opened from the chip goes to the Edit Room, not back to the chat.
摘要：從建議開啟的房間按 ✕ 或系統返回，會進入 Edit Room，而不是回到原 chat。
{20.20.0_afr01_room_from_chip.png} {20.20.0_afr01_back_lands_in_edit_room.png} {20.20.0_afr01_x_lands_in_edit_room.png}

Expect Result:
With no change, ✕ and system Back return straight to the original chat with its history.
摘要：未修改時，✕ 與系統返回應直接回到原 chat，並保留歷史。
Spec string: 「房間內 ‹ / ✕ 與離開提示 → 沿用 Edit Room 規則」 with the arrow 「‹ Back --> Agent chat I2I result」; PM answer #30b8d970b911: ✕ returns to the original chat like ‹

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-5 (PM answer #30b8d970b911; RD still to confirm it can be built)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (‹ / ✕ follow the Edit Room rules; red arrow ‹ Back to the chat) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-627
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_TR261223-0009-Changelog_20.20.0_images/06_ISS-AFR-01/`

---

## 7. ISS-AFR-08 — Back in the chat from the Edit Room, the image is put in the composer as an attachment  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** result.md N2; first found in run R1 of ai-edit-agent-feature-rooms (TC-010)  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Moved here from the unfiled draft of 2026-12-22 with this build's evidence, and wider: the image is attached even when nothing was changed in the room (2/2 on this build; 8/8 on 20.20.0.v202612161943). New consequence on this build, 2/2: the next request, 「Turn this photo into a 10 second video of him waving」, is not carried out; the Agent asks whether to use Image 2 or Result 1. Q-6 answered on the Cases page (REQ-004): 「不會」, the image is not added to the chat. The knowledge base's current-behaviour page describes the APP as putting the edited image in the input area; that page is written from the code, not a PM spec, so RD may answer that it is as built. PHA262026P0344 (Assigned, S4) reports only that the taller composer covers the last chips; fixing this one would remove that cause too.

**Short Description:**

```
PHD-A 20.20.0 - [AIFound] AI_Edit_Agent: Returning from the Edit Room attaches the image to the chat input, even without any change
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Edit Agent」 on the Launcher
3. Attach a portrait photo
4. Type 「Brighten the photo and give it a warm film tone」
5. Tap the send arrow
6. Tap a suggestion that opens a room (e.g. 「Soften under-eye shadows」)
7. Tap 「✕」 in the room without changing anything
8. Tap 「AI Edit Agent」 in the Edit Room
9. Check the chat input
10. Type 「Turn this photo into a 10 second video of him waving」
11. Tap the send arrow
12. Check the reply

Result:
The unchanged image is attached to the input; the next request then stops to ask which photo to use.
摘要：沒修改的圖被放進輸入框成為附件，下一個要求因此先詢問要用哪張圖。
{20.20.0_afr08_image_in_composer.png} {20.20.0_afr08_agent_asks_which_photo.png}

Expect Result:
The chat is as it was: the image from the room is not added to the chat or its input.
摘要：chat 應維持原樣，房間的圖不加入 chat 或輸入框。
Spec string: 「進房間後的編輯離開 Agent,不歸 Agent 管」; Q-6 answer 「不會」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: Q-6 (answered: 不會); PHA262026P0344 (the composer covers the suggestion chips)
Spec Link: AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」), Spec - Flow board (D2-16: edits made in the room are not the Agent's) -
https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-402
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_TR261223-0009-Changelog_20.20.0_images/07_ISS-AFR-08/`

---

## Not raised (for the record)

| Finding | Why |
|---|---|
| N3: the Agent replies in Traditional Chinese in an English UI (1 of 4 chats) | Same-OS duplicate of an open ticket filed today on the same TR and build (`dedupe.txt`) |
| Q1: the Edit Room saves a transparent PNG as a JPEG, transparent area black | A question for RD on what the change-log line covers; the knowledge base says the Edit Room always saves JPEG |
| SwipeCollage_Content_Appear sent twice for three off-screen templates | Seen once, not reproduced |
| System Back ignored in the video editor | Same-OS duplicate (`dedupe.txt`) |

## Reconciliation against the report

7 findings (N1 - N7), 1 question and 2 further observations in result.md; 7 entries.

### Delta

| Step | Change | Running total |
|---|---|---|
| N1 - N7 | +7 | 7 |
| N7 covers two features (video editor, ID Photo) | +1 | 8 |
| N3 is an open same-OS ticket | −1 | 7 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| N1 | finding | defect | 6. ISS-AFR-01 |
| N2 | finding | defect | 7. ISS-AFR-08 |
| N3 | finding | duplicate | not raised (`dedupe.txt`) |
| N4 | finding | defect | 1. ISS-CL-01 |
| N5 | finding | defect | 2. ISS-CL-02 |
| N6 | finding | defect | 3. ISS-CL-03 |
| N7 | finding | defect | 4. ISS-CL-04 and 5. ISS-CL-05 |
| Q1 | question | — | not raised (question for RD) |
| Content_Appear twice | observation | — | not raised (not reproduced) |
| System Back in the video editor | observation | duplicate | not raised (`dedupe.txt`) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7 |

### Filing order

**6**, **2**, **1**, **7**, **3**, **4**, **5**. Nothing is filed until the review page's decisions come back.

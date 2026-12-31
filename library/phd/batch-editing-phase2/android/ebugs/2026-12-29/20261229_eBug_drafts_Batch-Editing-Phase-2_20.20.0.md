# eBug drafts — Batch Editing Phase 2 — PhotoDirector Android 20.20.0

**Source:** `sessions/test_data_deepdive_android_batch-editing-phase2_20261229_142157/result.json` and report `reports/20261229_Batch_Editing_Phase_2_探索性測試報告_原創版.docx` (Mode 3 deep dive, QA).  
**Build:** PhotoDirector Android 20.20.0 (versionCode 90202000) = build **202612221949** (read from the installed APK) · SR PHA261201-01 · Test server. Target TR **TR261223-0009** (R3, same build); Filed by: WILLY_WU on 2026-12-29.  
**Device:** Google Pixel 8a (serial 42201JEKB02229) / Android 16.  
**Status:** FILED 2026-12-29 on TR261223-0009 by WILLY_WU (API): ISS-BEP-14 = PHA262026P0335, ISS-BEP-15 = PHA262026P0336, ISS-BEP-16 = PHA262026P0337. ECL searched 2026-12-29 for Batch_Editing, Background Art, Background_Art and transparent: no duplicate by title. Full dedupe repeated the same day before the review page: no duplicate (`dedupe.txt`).  
**Spec:** PM Figma https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/?node-id=703-4435 and Design https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/?node-id=318-5887.  
**Images:** `20261229_eBug_drafts_Batch-Editing-Phase-2_20.20.0_images/<NN>_<ID>/`.  
**Legend:** S2 = departs from an explicit spec line · S3 = confirmed defect no spec states · S4 not filed.

---

## 1. ISS-BEP-14 — Background hangs on an endless spinner after Edit Next Batch  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Reproduce:** 7/8  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Steps 115 to 122, 131 to 136, 146 to 148, 172 to 173, 217, 222, 250 to 252; the one good run is step 214. 2, 3, 7 and 20 photos all hang; the tools used in the previous batch make no difference. Waited 60 s in the last run. Backgrounds, All, tick and X are dead, system Back leaves and the second entry works. Entering from the Launcher works 3/3. In some runs the background list is empty. Recording: session folder c9_hang.mp4. Not P0308 (a 14 s wait that ends).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Batch_Editing: Background hangs on an endless spinner after Edit Next Batch
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Batch Editing on Home
3. Select 2 photos
4. Tap Next
5. Tap Filter
6. Tap a filter
7. Tap ✓
8. Tap the Save icon
9. Tap Edit Next Batch
10. Select 2 photos
11. Tap Next
12. Tap Background
13. Wait 60 seconds
14. Tap ✕
15. Check the result

Result:
The spinner never stops and ✕, ✓, All and the backgrounds do not respond.
摘要：轉圈不停，✕、✓、All 與背景都沒有反應，只能按系統返回離開。
{20.20.0_bep14_hang_60s.png}
{20.20.0_bep14_x_no_response.png}
{20.20.0_bep14_empty_list.png}
{20.20.0_bep14_hang_log.txt}

Expect Result:
Background becomes usable after subject detection, as it does from Home.
摘要：主體偵測完成後即可選背景，與從首頁進入時相同。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: Batch Edit PM spec, Phase 2 board (Main 「Background」 opens the Background Art Room) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1932
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Batch-Editing-Phase-2_20.20.0_images/01_ISS-BEP-14/`

---

## 2. ISS-BEP-15 — Semi-transparent areas of a PNG turn to false colours with a background  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Reproduce:** 4/4  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Steps 105, 125, 137 and 201 to 203. 3 transparent PNGs affected, 5 opaque images clean on the same background. Preview and saved file both. Single-photo Background Art shows the same, so the cause is not limited to the batch flow. No spec line covers transparent input.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Batch_Editing: Semi-transparent areas of a PNG turn to false colours with a background
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Batch Editing on Home
3. Select a PNG with semi-transparent areas
4. Select a JPG photo
5. Tap Next
6. Tap Background
7. Wait until subject detection ends
8. Tap the first background
9. Check the result

Result:
Semi-transparent fire and smoke turn green, blue and purple in the preview and the saved file.
摘要：半透明的火焰與煙霧變成綠、藍、紫色雜色，存檔也相同。
{20.20.0_bep15_preview.png}
{20.20.0_bep15_original_vs_saved.jpg}

Expect Result:
Semi-transparent areas keep their own colours over the new background.
摘要：半透明區域維持原色並正確疊在新背景上。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: Batch Edit PM spec, Phase 2 UI board (Background Art keeps the Edit Room behaviour; transparent input not described) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
Basis: In-product — the original image keeps its colours; no spec describes transparent input.
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Batch-Editing-Phase-2_20.20.0_images/02_ISS-BEP-15/`

---

## 3. ISS-BEP-16 — A 2500 x 2248 transparent PNG is saved at 1140 x 1024 after Background  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Reproduce:** 4/4  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** exports1, exports3 and exports5 (batch, 1140 x 1024) and exports6 (single editing, 1139 x 1024). Seen on one file, 3.png of 00PHDa_Testing_Material; an opaque 2500 x 2248 JPG and a 1000 x 899 PNG keep their size, a 2500 x 3751 PNG gets the normal 2560 cap. Without Background 3.png is saved at 2500 x 2248 (exports2). Trigger beyond this file unknown.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Batch_Editing: A 2500 x 2248 transparent PNG is saved at 1140 x 1024 after Background
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Batch Editing on Home
3. Select 3.png (2500 x 2248, transparent) in 00PHDa_Testing_Material
4. Select a JPG photo
5. Tap Next
6. Tap Background
7. Wait until subject detection ends
8. Tap the first background
9. Tap ✓
10. Tap the Save icon
11. Check the size of the saved photo

Result:
The photo is saved at 1140 x 1024 instead of 2500 x 2248.
摘要：照片以 1140 x 1024 存檔，面積約剩原圖的五分之一。
{20.20.0_bep16_saved_size.jpg}

Expect Result:
The photo keeps 2500 x 2248, as it does when saved without a background.
摘要：維持 2500 x 2248，與未換背景時的存檔相同。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: Batch Edit PM spec, Phase 2 UI board (Background Art; no reduced size is described) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
Basis: In-product — the same photo without Background keeps its size; no spec describes a smaller one.
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Batch-Editing-Phase-2_20.20.0_images/03_ISS-BEP-16/`

---

## Not raised

| Cand. | Finding | Reason | Screenshot |
|---|---|---|---|
| ISS-BEP-17 | Photo enlarged and shifted for about 60 ms when layers finish merging | S4, not filed | step248b_flash_frame.png |
| C1 | System Back with the Text menu open opens Discard changes? | Known, PHA262026P0301 | step27_undo_wait4s.png |
| C2 | Undo on the main screen reverts only the current photo | By design (each photo has its own history there) | step32_undo.png |
| C3 | Transparent PNG saved on black | Known, PHA252025-0148; no spec line | step95_text_png_applied.png |
| C7 | Edit Next Batch shows the previous batch's photos | Seen once, not reproduced | step109_stale_tray.png |
| C10 | No-subject photo is blended with the background | Known, PHA262026P0292 (Propose Won't Fix) | step126_nosubject.png |
| C11 | 20-photo edit lost when the app is reclaimed in the background | Spec-silent, for PM to consider | step151_after_kill.png |
| C12 | Main dialog reads Keep | Discard, rooms read Discard | Keep Editing | Wording known, PHA262026P0294 (Propose Won't Fix) | step159_x_dialog.png |
| C13 | Reset in Filter clears only the current photo | Known, PHA262026P0298 | step18_reset.png |
| C14 | Background list empty in single editing | Seen 1 of 3; may share the cause of ISS-BEP-14 | step197_single_bgart.png |

## Batch tables

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3 |

### Row-by-row map

| # | Finding |
|---|---|
| 1 | ISS-BEP-14 |
| 2 | ISS-BEP-15 |
| 3 | ISS-BEP-16 |

### Filing order

**1**, **2**, **3**

Filed 2026-12-29 after sign-off.

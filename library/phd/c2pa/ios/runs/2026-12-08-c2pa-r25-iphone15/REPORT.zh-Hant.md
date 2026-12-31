# C2PA 修正驗證：PhotoDirector iOS R25 20.16.6.2612072005（2026-12-08，iPhone 15）

**驗證對象：** RD 的修正「[CLC2PA] Keep album-save AI labels correct for JPEG, video, pack and share flows」，在 TR261207-0041（R25）上驗證。對應 PHI262612P0001–0009，目前狀態都是 NeedCodeReview。

**RD 的修正內容：**
- JPEG 存相簿改用暫存檔加 `addResource(with:fileURL:)`，保留 APP11（JUMBF）。
- Headshot、Avatar、Fashion 的 pack 選取頁和 pack 預覽頁，以及 Save & Share 的照片與影片頁，存檔前會標成 AI 生成。

**測試環境：**
- iPhone 15（iOS 17.6.1），PhotoDirector 20.16.6 build 2612072005（About 頁確認）。
- 驗證工具：CLC2PA kit 1.0.1127 的 Mac 版 `clc2pa_verify`。
- 檔案用 AFC 從相機膠卷取出原始檔。

逐檔資料見 `results.tsv`，檔案在 `outputs/<功能>/`，截圖在 `screenshots/`；這些都只留在本機。

## 結果：9 張「沒有簽章」的單

| eBug | 功能 | R24（iPhone 16） | R25（iPhone 15） | 判定 |
|---|---|---|---|---|
| PHI262612P0001 | AI Glow Up | 沒有簽章 | IMG_0060.JPG：Valid | **已修好** |
| PHI262612P0002 | AI Face Swap | 沒有簽章 | IMG_0061.JPG：Valid | **已修好** |
| PHI262612P0003 | AI Background | 沒有簽章 | IMG_0062.JPG：Valid | **已修好** |
| PHI262612P0004 | AI Headshot | 沒有簽章 | pack 預覽 IMG_0066.JPG、pack 選取 2 張 IMG_0067/0068.PNG：都是 Valid | **已修好** |
| PHI262612P0005 | Hair Volume | 沒有簽章 | IMG_0063.JPG：Valid | **已修好** |
| PHI262612P0006 | AI Replace | 沒有簽章 | IMG_0064.JPG：Valid | **已修好** |
| PHI262612P0007 | AI Expand | 沒有簽章 | IMG_0065.JPG：Valid | **已修好** |
| PHI262612P0008 | AI Edit Agent | 沒有簽章 | IMG_0069.JPG：Valid | **已修好** |
| PHI262612P0009 | AI Enhance | 沒有簽章 | IMG_0070.JPG（Advanced）、IMG_0071.JPG（第二次）：**都沒有簽章** | **未修好（2/2 重現）** |

- 修好的 8 項：簽發者都是 CyberLink，`generative_ai: true`，動作 `c2pa.created`。
- 這 8 項的來源類型都是 `trainedAlgorithmicMedia`。它們都以使用者照片為素材，應為 `compositeWithTrainedAlgorithmicMedia`。這和下面 7 項是同一個問題。
- **AI Enhance：** 存檔方式和 AI Expand 一樣（編輯器 ✓ › Save），Expand 有簽章，Enhance 沒有。看起來 Enhance 的結果沒有被標成 AI 生成，不是 JPEG 寫入的問題。

## 結果：7 個「來源類型錯誤」的功能

| 功能 | R25 檔案 | 結果 | 判定 |
|---|---|---|---|
| AI Hairstyle | IMG_0072.PNG（新做） | Valid · trainedAlgorithmicMedia | 仍錯誤 |
| AI Art | IMG_0073.PNG（新做） | Valid · trainedAlgorithmicMedia | 仍錯誤 |
| AI Creative Studio | IMG_0077.PNG（新做） | Valid · trainedAlgorithmicMedia | 仍錯誤 |
| AI Try-On | IMG_0078.PNG（既有作品） | Valid · trainedAlgorithmicMedia | 仍錯誤 |
| AI Video Try-On | IMG_0074.MP4（2026/08/17 既有作品） | Valid · trainedAlgorithmicMedia | 仍錯誤 |
| Character Motion Swap | IMG_0075.MP4（Jul 17 既有作品） | Valid · trainedAlgorithmicMedia | 仍錯誤 |
| AI Anime Video | IMG_0076.MP4（Jul 23 既有作品） | Valid · trainedAlgorithmicMedia | 仍錯誤 |

- RD 這次的修正沒有處理來源類型，所以這是預期中的結果。這 7 項上次沒開單。
- 所有檔案的標題仍是 `signed.jpg`、`signed.png` 或 `signed.mp4`，而不是實際檔名。
- **AI Try-On：** 今天新做的一次出現 Error 卡片（素材是半身照），所以改存既有作品。簽章是在存檔時加上的，所以測的是同一條存檔路徑。
- **影片：** 這支手機的帳號沒有新的影片作品，所以存既有作品。這次 Save & Share 的 Save 第一次按就存成功了（上次在 iPhone 16 要按兩次）。

## 過程中的其他觀察
- **AI Face Swap：** 用 Hairstyle 相簿的照片當臉部來源時，兩次都被「Celebrity face detected」擋下，其中一次是一般男性照片。改用 AI 生成的人臉才成功。可能是名人偵測誤判，但素材本身來自名人髮型相簿，原因未確認。
- **AI Headshot：** My AI Artwork 裡 Sep 11 那組打開會出現錯誤「gen-pack_20_img_…」（頁面上方顯示雲端備份已過期），所以改用 Jul 23 那組。
- AI Replace 和 AI Expand 是用 app 隱藏 debug 選單切到 Pro+ 測的，沒有任何購買。重開 app 會回到 Free。
- Credit 從 1470 用到約 1429。

## 結論
- 8 張可以判 OK：PHI262612P0001–0008。
- PHI262612P0009（AI Enhance）仍 Fail。
- 7 個來源類型錯誤的功能在 R25 仍未修正，目前沒有開單。

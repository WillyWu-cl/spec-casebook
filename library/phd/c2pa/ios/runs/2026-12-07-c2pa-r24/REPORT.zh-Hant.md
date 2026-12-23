# C2PA 簽章檢查：PhotoDirector iOS R24 20.16.6（2026-12-07）

**測試環境**
- **裝置：** iPhone 16（iOS 18.1）。
- **驗證工具：** CLC2PA apple kit 1.0.1127，在 Mac 上編譯的 `clc2pa_verify_summary`。
- **檔案取得：** 用 AFC（pymobiledevice3）從相機膠卷取出原始檔，位元完全相同，不經 AirDrop 或分享重新編碼。

**預期結果：** 每個 AI 輸出都應為 `Valid`、簽發者 CyberLink、`generative_ai: true`。以使用者照片為素材的功能，應標示為 `compositeWithTrainedAlgorithmicMedia`（合成）；沒有素材、純生成的才是 `trainedAlgorithmicMedia`。

逐檔資料見 `results.tsv`，檔案在 `outputs/<功能>/`，截圖在 `screenshots/`；這些都只留在本機。

## 結果總表

| 功能 | 儲存位置 | 檔案 | C2PA 結果 | Android（2026-12-03） |
|---|---|---|---|---|
| AI Hairstyle | My AI Artwork › Save | IMG_3920.PNG | 有簽章，但標為 trained ⚠ | 有簽章，trained（ISS-07） |
| AI Art | 結果頁 › Save | IMG_3921.PNG | 有簽章，但標為 trained ⚠ | 有簽章，trained（ISS-07） |
| AI Creative Studio | My AI Artwork › Save | IMG_3929.PNG | 有簽章，但標為 trained ⚠ | 有簽章，trained（ISS-07） |
| AI Try-On | My AI Artwork › Save | IMG_3930.PNG | 有簽章，但標為 trained ⚠ | 有簽章，trained（ISS-07） |
| AI Video Try-On | My AI Artwork › Save（8/26 舊作品；R24 已無建立入口） | IMG_3934.MP4 | 有簽章，但標為 trained ⚠ | 有簽章，composite |
| Image to Video | My AI Artwork › Save & Share | IMG_3933.MP4 | **有簽章，composite ✅** | 有簽章，composite |
| Reel Creator | My AI Artwork › Save & Share | IMG_3935.MP4 | **有簽章，composite ✅** | 有簽章，trained（ISS-07） |
| AI Glow Up | 編輯器 › Save & Share | IMG_3922.JPG | **沒有簽章 ❌** | 沒有簽章（ISS-02） |
| AI Face Swap | 結果頁 › Save & Share | IMG_3923.JPG | **沒有簽章 ❌** | — |
| AI Background | 編輯器 › Save & Share | IMG_3924.JPG | **沒有簽章 ❌** | 沒有簽章（ISS-03） |
| AI Headshot | My AI Artwork › Save（既有的一組） | IMG_3925.JPG | **沒有簽章 ❌** | 有簽章，trained（ISS-07） |
| Hair Volume | 編輯器 › Save & Share | IMG_3926.JPG | **沒有簽章 ❌** | 有簽章，composite |
| AI Replace | 結果頁 › Save & Share（Pro+） | IMG_3927.JPG | **沒有簽章 ❌** | 有簽章，trained（ISS-07） |
| AI Expand | 編輯器 › Save（Pro+） | IMG_3928.JPG | **沒有簽章 ❌** | 有簽章，composite |
| AI Edit Agent | 結果頁 › 下載 | IMG_3931.JPG | **沒有簽章 ❌** | 有簽章，trained（ISS-07） |
| AI Enhance | 編輯器 › Save | IMG_3932.JPG | **沒有簽章 ❌** | 沒有簽章（ISS-05） |
| AI Group Shot | — | — | 未測：R24 找不到入口 | 有簽章，trained（ISS-07） |
| Character Motion Swap | My AI Artwork › Save（10/22 舊作品；今天的工作仍在處理中） | IMG_3937.MP4 | 有簽章，但標為 trained ⚠ | 有簽章，composite |
| AI Anime Video | My AI Artwork › Save（9/30 舊作品；今天的工作失敗） | IMG_3936.MP4 | 有簽章，但標為 trained ⚠ | — |

統計：
- 完全正確 2 項。
- 有簽章但來源類型錯誤 7 項。
- 完全沒有簽章 9 項。
- 未測 1 項（AI Group Shot）。

## 發現

1. **9 個 AI 輸出完全沒有 C2PA 簽章。** 從編輯器、Save & Share 或下載按鈕存出的 JPG 全部沒有簽章：Glow Up、Face Swap、Background、Headshot、Hair Volume、Replace、Expand、Edit Agent、Enhance。
   - Hair Volume、AI Expand、AI Replace、AI Headshot、AI Edit Agent 這 5 項在 Android 上有簽章，iOS 比 Android 落後。
   - 與訂閱方案無關：AI Replace 和 AI Expand 是在 Pro+（debug 方案）下測的，一樣沒有簽章。
2. **7 個輸出的來源類型錯誤。** 這些功能用的是使用者的照片或影片，卻標成 `trainedAlgorithmicMedia`、動作為 `c2pa.created`，與 Android ISS-07 同樣的問題：Hairstyle、Art、Creative Studio、Try-On、Video Try-On、Character Motion Swap、AI Anime Video。
   - Character Motion Swap 和 AI Anime Video 是在今天的 build 上存出之前完成的作品來檢查。您今天新做的兩支沒有完成：Anime 那支出現錯誤卡片，Character Motion Swap 超過 30 分鐘仍在處理中。
   - 所有有簽章的 PNG，標題都是 `signed.png`；Video Try-On 是 `signed.mp4`，而不是實際檔名。
   - Video Try-On 和 Character Motion Swap 在 Android 上是正確的 composite。
3. **只有 Image to Video 和 Reel Creator 完全正確。** Reel Creator 在 iOS 是 composite，在 Android 卻是 trained，兩平台不一致。
4. **疑似另一個 bug（與 C2PA 無關）：自動化選影片時無法匯入。** Character Motion Swap 和 AI Anime Video 對自動化選的每支影片都跳出「Check the aspect ratio of the video… within 2 times」錯誤，連 768×1152（2:3，遠在限制內）也被拒。您手動可以開始工作，所以原因還沒確定。
5. **觀察：第一次按 Save 沒有存檔。** Image to Video 和 Reel Creator 的 Save & Share 頁，第一次按 Save 都沒有存檔，第二次才存成功。尚未確認是 bug，還是頁面還沒準備好就按到了。

## Credit 與購買
- Credit 從 2793 用到約 2672：Image to Video 35、Reel Creator 60，其餘每項 2–6。
- AI Try-On 第一次被內容審核擋下，credit 已退回。
- 沒有任何購買。Pro+ 只是 app 隱藏 debug 選單的方案切換，重開 app 就會回到 Free。
- AI Headshot 新的一組需要付費，所以改存既有的一組。

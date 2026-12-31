# pm-4-gai-alpha

Source: PM Figma https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-24 · board `pm-4-gai-alpha` · node 2879:24 · box x=0 y=6648 w=2470 h=1294 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-29, figma-pm / qa1); no PDF export exists, so no OCR. Columns: y, x (from the board's top-left), text (one line per text line); [phone] = inside a phone mockup.

```
    50     60  4. GAI 與透明圖：12/04 取消 alpha 偵測
   144     90  12/04 取消：不再偵測圖片是否帶 alpha，alpha 提醒 dialog 不做（擔心用戶覺得有資安風險）  [D1-53]
   186     90  • Cutout 圖做 Enhance / Removal 一律用完整原圖（RD 暫存），不會遇到透明度問題  [D1-57]
   208     90  • 沒經過 cutout、原圖本身帶透明度的圖（例如 PNG）：不偵測、不提醒，照常進 Enhance / Removal 房間  [D1-53]
   230     90  • 下方為原設計（已淡化，僅留紀錄）
   330     60  問題
   330   1980  Alpha 提醒 dialog（NEW，按鈕與文案 PM 已確認）
   373     72  • GAI（Removal / Enhance）不支援帶透明度的圖；cutout 後的圖層有 alpha，送進去透明處會變全黑或全白  [D1-53]
   393   1052  image focus
   415   1052  點 Removal / Enhance
   445     60  處理（RD 確認可做）
   488     72  • 進 Removal / Enhance 房間前，偵測選取圖片是否帶 alpha（任何來源的圖都偵測）  [D1-53]
   530     72  • 沒有 alpha → 直接進房間（照舊）  [D1-53]
   564   1112  圖片帶 alpha？
   572     72  • 有 alpha → 跳提醒 dialog：透明部分在結果中會變成黑色或白色  [D1-53]
   595   1330  是
   614     72  • dialog 附「Don't show again today」；勾選後當天不再跳，直接進房間  [D1-53]
   656     72  • Cancel → 留在畫布；Continue → 進 Removal / Enhance 房間（按鈕與文案 PM 已確認）  [D1-53]
   683   1472  Alpha dialog
   705   1472  （今天未勾 Don't show）
   688   2030  [phone] Transparent area detected
   710   1338  Continue
   720   1618  Cancel
   728     72  • 偵測範圍：所有帶 alpha 的圖（含用戶匯入的 PNG），不只 cutout 圖層；這是全 app 全房間的改動，Scrollable Collage 這邊剛好也要支援  [D1-53]
   732   2030  [phone] This image contains transparent areas. Generative AI may fill in or change these areas in the generated result.
   740   1192  否 / 今天已勾
   800     60  Cutout 圖（12/02 補充）
   809   2058  [phone] Don't show again today
   843     72  • Cutout 圖做 Enhance / Removal 時用完整原圖（RD 暫存）去做，偵測也看原圖：cut 以前的原圖沒有 alpha 就不跳 dialog  [D1-57]
   862   2030  [phone] Cancel
   862   2185  [phone] Continue
   964   1052  進 Removal / Enhance 房間
   964   1472  留在畫布
```

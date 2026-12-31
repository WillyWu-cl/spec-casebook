# pm-2b-cutout-rules

Source: PM Figma https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2917-2 · board `pm-2b-cutout-rules` · node 2917:2 · box x=0 y=3734 w=3460 h=2124 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-29, figma-pm / qa1); no PDF export exists, so no OCR. Columns: y, x (from the board's top-left), text (one line per text line); [phone] = inside a phone mockup.

```
    50     60  2b. Cutout 進階規則（12/02 追加）
   130     60  F. Cutout 圖做 Enhance / Removal
   130   1040  G. 單張加圖：toast ＋ image select
   130   1510  I. 點 Cutout → 展開 Stroke / Mask
   130   1980  I. Mask 面板：Remove cutout → 回畫布
   173     72  • 用完整原圖去做（cutout 不壓平，RD 暫存完整原圖），不拿 cut 後帶透明度的圖  [D1-57]
   181   1358  [phone] ≋
   181   1828  [phone] ≋
   181   2298  [phone] ≋
   181   3094  [phone] ≋
   185   1074  [phone] 9:41
   185   1544  [phone] 9:41
   185   2014  [phone] 9:41
   185   2810  [phone] 9:41
   214   1058  [phone] ‹
   214   1528  [phone] ‹
   214   1998  [phone] ‹
   214   2794  [phone] ‹
   215     72  • 所以不需要 alpha 偵測；12/04 起不再偵測 alpha，dialog 不做  [D1-53]
   226   1190  [phone] ↶
   226   1230  [phone] ↷
   226   1660  [phone] ↶
   226   1700  [phone] ↷
   226   2130  [phone] ↶
   226   2170  [phone] ↷
   226   2926  [phone] ↶
   226   2966  [phone] ↷
   231   1330  [phone] Export
   231   1800  [phone] Export
   231   2270  [phone] Export
   231   3066  [phone] Export
   257     72  • cutout 性質的圖（不論來自 template cutout grid，或 Add image 後 apply cutout）：Enhance / Removal 做完 → RD 再 cut 一次 → 放回（RD 兜 pipeline）  [D1-57]
   329     72  • 重新 cut 的範圍可能微幅改變，不 handle；用戶先前手修的 mask 不保留  [D1-57]
   371     72  • 沒被 cut 過的圖（一般性質的 image grid）做完直接放回，不會幫 cut  [D1-57]
   413     60  G. 偵測不到主體
   456     72  • Cutout grid：整張圖先撐滿 grid，跳 toast「No subject detected. Please select the area manually.」  [D1-58]
   477   1130  [phone] +
   520   1076  [phone] a year in pictures
   520   1546  [phone] a year in pictures
   520   2016  [phone] a year in pictures
   520   2812  [phone] a year in pictures
   528     72  • 單張加圖（用戶直接點某個 cutout grid 加那一張）：偵測當下就跳 toast，並把該圖切成 image select 狀態，讓 Cutout entry 出現在畫面上 (下方功能 bar)  [D1-58]
   557   1130  [phone] +
   600     72  • 多張匯入（一次選多張、照順序自動放入）：可能同時有多個 cutout grid 偵測失敗，偵測 / cut 當下不跳；等用戶自己點到該圖進 image select 時才跳  [D1-58]
   630   1130  [phone] +
   630   1600  [phone] +
   630   2070  [phone] +
   630   2866  [phone] +
   672     72  • Cutout grid 一律設計為 1:1  [D1-58]
   710   1510  [phone] Image selected
   714     72  • Add image 的 image grid 自己點 Cutout 卻偵測不到主體：同現有 Cutout room，直接帶去畫 mask（Brush）  [D1-58]
   732   2002  [phone] ✕
   732   2330  [phone] ✓
   732   2798  [phone] ✕
   732   3126  [phone] ✓
   734   1980  [phone] Mask
   734   2776  [phone] stroke
   780   1064  [phone] No subject detected.
   797   1064  [phone] Please select the area manually.
   784   2090  [phone] Brush
   784   2210  [phone] Eraser
   786     60  H. Cutout grid 是獨立的新元件
   829     72  • 與一般圖片 grid 性質不同，獨立且新  [D1-59]
   836   1671  [phone] Stroke
   836   1734  [phone] Mask
   871     72  • undo / redo：一次 apply 算一步  [D1-59]
   889   2433  離開 cutout, 圖片無去背,
   908   2433  到畫布仍在 image focus 狀態,
   927   2433  功能列的 cutout 不再有 highlight
   905   2000  [phone] Remove cutout（叫回背景）
   905   2796  [phone] Remove cutout（叫回背景）
   912   1060  [phone] Replace
   912   1118  [phone] Flip H
   912   1176  [phone] Flip V
   912   1234  [phone] Cutout
   912   1292  [phone] Adjust
   912   1350  [phone] Filter
   912   1530  [phone] Replace
   912   1588  [phone] Flip H
   912   1646  [phone] Flip V
   912   1704  [phone] Cutout
   912   1762  [phone] Adjust
   912   1820  [phone] Filter
   913     60  I. 一般圖 ↔ cutout 圖切換
   956     72  • 一般 → cutout：做 Cutout 即切換  [D1-60]
   998     72  • cutout → 一般（叫回背景）：新機制  [D1-60]
  1040     72  • 已 apply cutout 的圖，工具列 Cutout 呈橘色 highlight（= cutout 性質）；Remove cutout 在 Mask 面板裡，點擊 → 離開面板回畫布，grid 性質改為一般  [D1-60]
  1084   1040  F. Cutout 圖做 Enhance / Removal 的流程
  1112     60  J. 懸浮鈕
  1155     72  • image / grid select 狀態的懸浮區不加 Cutout，維持原本 lock / duplicate / delete  [D1-61]
  1158   1210  完整原圖
  1179   1210  （RD 暫存）
  1164   1040  cutout 性質的圖
  1169   1500  Enhance / Removal
  1169   1790  再 cut 一次
  1169   2080  放回 cutout grid
  1197     60  K. 長按拖曳換圖
  1234   1780  cut 範圍可能微幅改變，不 handle  [D1-57]
  1240     72  • Grid ↔ grid：grid 性質完全依圖片本身有沒有被 cut 決定（cut 過的圖進一般 grid → 變 cutout 性質；沒 cut 的圖進 cutout grid → 變一般性質）  [D1-62]
  1312     72  • Cutout grid → frame：frame 不支援 cutout，一定叫回背景  [D1-62]
  1338   1210  完整原圖
  1359   1210  （RD 暫存）
  1344   1040  沒 cut 過的圖
  1349   1500  Enhance / Removal
  1349   1790  直接放回（不 cut）
  1354     72  • Frame → cutout grid：AP 馬上幫忙做 cutout  [D1-62]
  1396     72  • 互換時兩張圖各自套用目的地規則（推論）  [D1-62]
  1438     72  • Frame → cutout grid 偵測不到主體：toast 當下跳（同單張加圖）  [D1-62]
  1514   1040  K. 長按拖曳換圖：grid 性質怎麼變
  1594   1050  cut 過的圖
  1594   1370  拖進 一般 grid
  1594   1690  grid 變 cutout 性質
  1594   2040  grid ↔ grid 看圖片；grid ↔ frame 看目的地
  1714   1050  沒 cut 的圖
  1714   1370  拖進 cutout grid
  1714   1690  grid 變一般性質
  1834   1050  cutout grid 的圖
  1834   1370  拖進 frame
  1834   1690  叫回背景（frame 不支援 cutout）
  1954   1050  frame 的圖
  1954   1370  拖進 cutout grid
  1954   1690  AP 馬上 cutout
```

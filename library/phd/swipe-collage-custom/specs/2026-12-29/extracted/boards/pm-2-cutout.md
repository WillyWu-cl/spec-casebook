# pm-2-cutout

Source: PM Figma https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2877-2 · board `pm-2-cutout` · node 2877:2 · box x=0 y=1814 w=5193 h=1800 (absolute Figma canvas points)
Figma text layer (inventory read 2026-12-29, figma-pm / qa1); no PDF export exists, so no OCR. Columns: y, x (from the board's top-left), text (one line per text line); [phone] = inside a phone mockup.

```
    50     60  2. Cutout（Add image 的 image grid & Template cutout grid）
   124   3312  SCRL 做法
   130     60  A. Add image 的 image grid（Add Layer → Image）
   130   1040  A. Add image 的 image grid：image select 第四顆 Cutout
   130   1510  B. Frame 照片 image select：沒有 Cutout
   130   1980  C. Template cutout 格（未放圖）
   130   2450  C. 選完照片 → 直接 auto cutout
   173     72  • Add image 時不再詢問，直接新增一般性質的 image grid  [D1-45]
   181   1358  [phone] ≋
   181   1828  [phone] ≋
   181   2298  [phone] ≋
   181   2768  [phone] ≋
   185   1074  [phone] 9:41
   185   1544  [phone] 9:41
   185   2014  [phone] 9:41
   185   2484  [phone] 9:41
   214   1058  [phone] ‹
   214   1528  [phone] ‹
   214   1998  [phone] ‹
   214   2468  [phone] ‹
   215     72  • 選取該 image grid（image select）→ 下方工具列第四顆改為 Cutout（Flip V 之後、Adjust 前面）  [D1-45]
   226   1190  [phone] ↶
   226   1230  [phone] ↷
   226   1660  [phone] ↶
   226   1700  [phone] ↷
   226   2130  [phone] ↶
   226   2170  [phone] ↷
   226   2600  [phone] ↶
   226   2640  [phone] ↷
   231   1330  [phone] Export
   231   1800  [phone] Export
   231   2270  [phone] Export
   231   2740  [phone] Export
   287     72  • 點 Cutout → 自動去背，Cutout 展開成兩顆子 icon（group 在 Cutout 裡）：Stroke（加描邊）、Mask（改 mask）；面板都在本房間內開（見第 3 點）  [D1-63]
   359     72  • 還沒 cut 過的圖第一次點 Cutout：先自動去背，再展開 Stroke / Mask；偵測不到主體時直接進 Mask（D1-58）  [D1-63]
   431     60  B. Frame 內的照片
   474     72  • Frame 內照片即使在 image select 狀態也不支援 Cutout，工具列沒有 Cutout 這顆  [D1-45]
   477   2070  [phone] +
   477   2540  [phone] +
   516     72  • 原「frame 內照片 cutout 後是否壓平」（TBD-11）題目取消  [D1-51]
   520   1076  [phone] a year in pictures
   520   1546  [phone] a year in pictures
   520   2016  [phone] a year in pictures
   520   2486  [phone] a year in pictures
   557   2070  [phone] +
   557   2540  [phone] +
   558     60  C. Template 的 cutout 格
   570   2189  [phone] +
   601     72  • 未放圖：方形、虛線 stroke ＋ [+] 上加人像剪影 icon  [D1-46]
   630   1130  [phone] +
   630   1600  [phone] +
   630   2070  [phone] +
   630   2540  [phone] +
   643     72  • 點格 → Photo Picker → 選完照片直接 auto cutout 放進格子，不帶用戶去畫 mask  [D1-46]
   685     72  • 要調整：用戶自己選取該照片（image select）點 Cutout → 展開 Stroke / Mask  [D1-46]
   710   1040  [phone] Image selected
   710   1510  [phone] Image selected
   727     72  • Archer 協助提供 cutout grid 元件，實作方式待討論  [D1-55]
   756   4547  直接
   769     60  D. 不壓平
   812     72  • cutout 性質的 image grid（不論來自 template 或 Add image）都保留 mask，直到儲存（Export）才壓平  [D1-47]
   865   1852  [phone] PRO
   884     72  • 再點 Cutout → 展開 Stroke / Mask，先前的 mask 與 Stroke 都保留可再改  [D1-47]
   908   2146  [phone] +
   908   2616  [phone] +
   912   1060  [phone] Replace
   912   1118  [phone] Flip H
   912   1176  [phone] Flip V
   912   1234  [phone] Cutout
   912   1292  [phone] Adjust
   912   1350  [phone] Filter
   912   1530  [phone] Replace
   912   1588  [phone] Flip H
   912   1646  [phone] Flip V
   912   1704  [phone] Adjust
   912   1762  [phone] Filter
   912   1820  [phone] Removal
   926     60  E. Cutout 子功能（參考現有 Cutout 房間）
   942   1990  [phone] Background
   942   2064  [phone] Layers
   942   2212  [phone] Ratio
   942   2286  [phone] Pages
   942   2460  [phone] Background
   942   2534  [phone] Layers
   942   2682  [phone] Ratio
   942   2756  [phone] Pages
   969     72  • Mask：Brush / Eraser 修 mask，Remove cutout 也在這裡；Stroke：獨立一顆；不支援 Background  [D1-63]
  1024   1510  工具列維持原樣（Replace 起頭），不支援 Cutout
  1024   2380  tap 格 → Photo Picker → 選照片
  1041     72  • hint bubble（Tap to edit cutout area manually）保留  [D1-54]
  1083     72  • bubble 顏色跟其他地方不一致 → 請 RD / Yvonne 檢查  [D1-54]
  1104   1040  D. 現有 Cutout 房間（PM 截圖）→ 拆成 Mask（Brush / Eraser）與 Stroke 兩顆，拿掉 Background
  1125     72  • 參考：本段右側「SCRL 做法」（PM 截圖）
  1154   1040  Brush / Eraser ✓ 保留
  1154   1330  Stroke ✓ 保留
  1154   1620  Background ✕ 拿掉
  1344   1707  ✕
  1730   1040  hint bubble（Tap to edit cutout area manually）保留；bubble 顏色跟其他地方不一致 → 請 RD / Yvonne 檢查  [D1-54]
```

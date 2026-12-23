# Artwork Refinement (Figma only)

Source: PM Figma UX-Issues (NacadNfWFAGglU880DupER), page 「27 1M UIUX Revamp」 (14763:2196), section 「1/M」 `14932:189`, block heading `14898:162` · board `pm-artwork-recent`
Figma text layer from get_metadata (layer names of visible text nodes); use_figma is not available to qa1 (Dev / View
seats), so no inventory read. Columns: y, x (points from the section's top-left), text. Board image (mockup frame
14898:2675 only): extracted/figma/pm-artwork-recent.png.

```
   100   1808  Artwork Refinement
   253   1808  REQUIREMENT 將 error/ processing tasks 也納入 Recent category; 用戶預期要可以在 recent 裡面看到所有狀態的 task 進度才對 所有 category 都新增一個 check box 給用戶選 error task shown or not 每次進 artwork 都 default 是 check box selected 的狀態 → 會 show error tasks 一次 artwork session, check box 狀態跨 category 共用 只要離開 artwork 再回來, check box 又會是 select 狀態 用戶主動 unselect, 隱藏 error tasks Recent category 要 handle unselect 同時再 call server 把 artwork 數量補上 processing 的 task 一率都顯示; check box 只管 error “select” 狀態 check box 會 disable, 不讓用戶按 Recent fail show or not 的規則跟各 feature 獨立的 tab sync
   282   2917  My AI Artwork
   350   2917  Recent  Image to Video  AI Art  AI Face Swap  AI Outfit
   396   2917  Photo  Video  Show Failed Tasks
   480   2917  Select
   510   2917  2025/01/20  AI Group Photo  Expires on  2026/01/20
   680   2917  2025/01/20  AI Art  Expires on  2026/01/20
```

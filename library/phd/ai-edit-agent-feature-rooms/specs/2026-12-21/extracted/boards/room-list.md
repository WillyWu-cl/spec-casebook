# room-list — Figma text layer (PM page 3419:161, 3433:791/room-list)

Written from the figma-pm inventory read of 2026-12-21 (no OCR); y / x relative to the board top-left.

60	60	導流房間清單(Agent 只能從此清單導流)
60	2380	[FYI] Further edit 類別對應 (PPT p.6–7)
150	72	Room
150	372	Edit Room tab
150	572	平台
150	732	對應的 further edit 情境(例)
150	1612	iOS deeplink
150	1912	Android deeplink
150	2392	類別
150	2692	佔比
150	2792	non-GAI 導流房間
206	72	Adjustment
206	372	Enhance
206	572	iOS / Android
206	732	亮度、對比、曝光、飽和、色溫(例:Brighten it、Soften the yellow wash)
206	2392	People: outfit, pose, hair
206	2692	26%
206	2792	Beautify、Body Reshape(僅限修飾)
262	72	Filter
262	372	Enhance
262	572	iOS / Android
262	732	調色、換整體色調氛圍(例:Give it a warm film tone)
262	2392	Enhance quality
262	2692	14%
262	2792	Enhance(含 Deblur 情境)、Denoise
318	72	Blur / Focus
318	372	Effects
318	572	iOS / Android
318	732	背景虛化、景深、聚焦主體(例:Blur the background)
318	2392	Add / replace objects
318	2692	14%
318	2792	Sticker、Text(僅限加貼紙、加文字)
374	72	Denoise
374	372	Enhance
374	572	iOS / Android
374	732	暗部雜訊、顆粒(例:Reduce the noise)
374	2392	Color & light
374	2692	12%
374	2792	Adjustment、Filter
430	72	Enhance
430	372	Enhance
430	572	iOS / Android
430	732	整體畫質提升、照片模糊對焦不準(例:Make it clearer、Sharpen the blurry photo);Deblur 類情境一律導 Enhance
430	2392	Beautify
430	2692	11%
430	2792	Beautify、Body Reshape
486	72	Wire Removal
486	372	Edit
486	572	iOS / Android
486	732	移除電線(例:Remove the power lines);導去 Wire Removal 所在的 AI Removal 分類
486	2392	Remove objects
486	2692	8%
486	2792	Removal、Wire Removal、Mosaic
542	72	Removal
542	372	Edit
542	572	iOS / Android
542	732	移除路人、雜物、不想要的物件(例:Remove the person in the background)
542	2392	Style / art
542	2692	8%
542	2792	Filter(僅限調色類)
598	72	Beautify (Portrait Tools)
598	372	Portrait
598	572	iOS / Android
598	732	磨皮、淡斑、遮瑕、亮眼(例:Smooth the skin)
598	2392	Background / scene
598	2692	7%
598	2792	Cutout、Background、Blur / Focus
654	72	Body Tuner
654	372	Portrait
654	572	iOS / Android
654	732	瘦身、拉長腿、調整身形(例:Slim the waist)
668	2380	• 清單未涵蓋的需求(例如換裝、換姿勢、換髮型、風格轉換、換場景)留在 chat,由 Agent(GAI)處理  [D2-06]
698	2380	• 兩區的建議 case 不重複  [D2-04]
710	72	Cutout
710	372	Edit
710	572	iOS / Android
710	732	去背、摳出主體(例:Cut out the subject)
766	72	Background
766	372	Edit
766	572	iOS / Android
766	732	換成純色或圖片背景(例:Use a white background)
822	72	Text
822	372	Edit
822	572	iOS / Android
822	732	加標題、文字(例:Add a caption)
878	72	Sticker
878	372	Edit
878	572	iOS / Android
878	732	加貼紙、表情(例:Add some stickers)
934	72	Mosaic
934	372	Edit
934	572	iOS / Android
934	732	遮蔽臉部或隱私資訊(例:Blur out the license plate)
1004	60	• 清單以外的房間不導流;不在清單內的想法一律走 GAI 區  [D2-08]
1034	60	• 兩平台取交集,共用同一份清單  [D2-13]
1064	60	• Removal / Enhance 導去房間預設入口,不另處理 GAI / non-GAI 模式  [D2-11]
1094	60	• 導流粒度僅到房間層級,不預選工具或 tab  [D2-10]
1124	60	• Deblur 類情境導 Enhance;Wire Removal 導去 Quick Actions 分類  [D2-08] [D2-11]
1186	60	不導流的房間
1256	72	房間
1256	1072	原因
1256	1972	ID
1312	72	Crop
1312	1072	基本功能,不主推
1312	1972	D2-07
1368	72	Brush、Add Image、InstaFill
1368	1072	偏手繪或合成創作,沒有對應的 further edit 情境
1368	1972	D2-07
1424	72	Light Hits、Splash、Fisheye、VHS、Glitch、Invert、Live、Overlay Effect、Mirror
1424	1072	偏創意特效;創意類建議走 GAI 區
1424	1972	D2-06
1480	72	Move、Clone
1480	1072	只有 Android 有,兩平台取交集
1480	1972	D2-13
1536	72	AI Color
1536	1072	只有 iOS 有,兩平台取交集
1536	1972	D2-13
1592	72	ID Photo、Collage、Camera
1592	1072	不是單張結果 further edit 的房間
1592	1972	D2-07
1648	72	AI Relight
1648	1072	屬 AI 房間;光線調整改導 Adjustment
1648	1972	D2-06
1704	72	所有 GAI 房間(AI Hairstyle、Hair Volume、AI Glow Up、AI Replace、AI Expand、AI Scene、People Background、AI Face Swap、AI Try-On、AI Art、Style Transfer、AI Headshot、AI Outfit、Image to Video 等)
1704	1072	Agent 與這些房間同屬 GAI,不需離開 chat
1704	1972	D2-06
1772	72	HDR、Vignette、Sky、Dehaze、Makeup、Frame、Quick Actions (Auto)
1772	1072	本次未納入白名單;相關想法改走 GAI 區
1772	1972	D2-08

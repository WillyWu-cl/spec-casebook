# PhotoDirector: new AI content testing (sticker packs)

Read with `new_ai_content_testing` (`node scripts/profile.ts phd new_ai_content_testing`). The skill names no product
or ticket; what follows is PhotoDirector's own, moved out of its §13 on 2026-12-10 word for word. Where it differs
from the skill, this file wins.

## 素材包模式實戰案例（skill §13）

- TR261105-0054：PhotoDirector Static Stickers / Decoration 593 個（單一分類、Light Mode）。
- **TR261112-0041：PhD & VVG Static Sticker 1112，667 個、11 個分類（Dark Mode）← 目前的標準流程**。總耗時約 3h25m（含修工具與重跑）。

## 已知 App 缺陷型態的出處（skill §13.5）

- **殘留縮圖**（TR261112-0041）：在分類之間切換後，位置約 #29–#32 的格子會顯示**其他分類素材的縮圖**（Food 出現郵票、Doodle 出現紙膠帶、Tape／Seasons 出現聖誕郵票／雪人、Text 出現重複的 Free），**點下去套用的卻是正確素材**，捲走再捲回來就恢復。
- **素材對錯 item**（TR261105-0054）：點 A 出現 B，重進房間仍錯。

## Free / paid 驗證（skill §13.6）

- 實測時，舊的 crowned 素材按 ✓ 後應出現「PhotoDirector Premium」付費牆。
- TR261112-0041 實測：197/197 個 purchase 素材沒有 crown，也沒有付費牆 → High（上 prd 前必修）。

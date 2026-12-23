---
name: new_ai_content_testing
description: 逐一測試一個 AI 生成功能底下「所有」新 template / style / preset，每個產一張成品、驗證風格真的套用、失敗就記錄名稱並重試（預設上限 3 次），最後產出 reviewer 可重現的 result.json。透過 ADB 直接驅動實體 Android 手機或模擬器（不依賴 ARTEMIS，但也可搭配）。適用於 AI Headshot、AI Hairstyle、AI Scene、AI Replace、AI Group Shot、濾鏡包、特效包、轉場包等任何「一個功能 + 一堆可選模板」的結構。觸發時機：使用者說「new_ai_content_testing」「把某功能所有 style/template 都 generate 一張」「每個模板都跑一次」「新 template 全量測試」「AI Headshot/AI Hairstyle/AI Scene 所有 style 都測」「逐個測試新 template」「template 全覆蓋測試」，或要求對某個 AI 生成功能做 per-template 全矩陣驗證並輸出報告。也適用於 Sticker／貼圖／框等素材包「每個都點一次、確認有出現在表單對應分類中且 preview 顯示正確，並驗分類順序與 free/paid（crown、付費牆）」（見 §13；多分類素材包 TR 也適用），以及「接續之前的測試進度」「切換帳號後繼續測試」「token 用完要換帳號」「先存進度」「接續 test_data_… 的測試」（見 §0.5 斷點機制，scripts/checkpoint.py，進度存在 test_data_*/RESUME.md、progress.json、journal.jsonl）。只要工作是「把一個 AI 功能的所有模板逐一跑過一遍並驗證產出」就使用本 skill。
---

# new_ai_content_testing — AI 功能 template 全矩陣逐一驗證

把一個 AI 生成功能底下的**所有** template / style / preset 逐一跑過一遍，每個產一張成品，驗證結果真的生效，失敗的記名重試，最後輸出 `result.json`。

適用對象：AI Headshot、AI Hairstyle、AI Scene、AI Replace、AI Group Shot、濾鏡包、特效包、轉場包等任何「一個功能 + 一堆可選模板」的結構。

**不適用**：單一功能的探索性廣度測試（那是 `phd_ai_test`）、把 result.json 做成簡報（那是 `ai_test_ppt_report`）。

---

## 0. 鐵則

1. **全部都要跑完。** 使用者說「所有 style」就是所有。模板數量 × 生成時間常常超過一般測試時間上限——**不要自行縮減取樣**，跑到完，然後在報告裡據實標明實際耗時與超出的幅度。要縮減是使用者的決定，不是你的。
2. **絕不沿用歷史座標。** 每次點擊前重新 dump、重新解析目標。格線會自動捲動、會因選取而位移。
3. **自己工具的 bug 不是產品的 bug。** 腳本選不到、點不中、判斷錯 → 標成 tooling failure，修好重跑，**不准寫進 issue list**。只有 App 真的回報錯誤或產出不對才算缺陷。這是本 skill 最容易出錯的地方。
4. **「流程跑完」不等於「功能正確」。** 一定要實際看成品圖：風格有沒有套用？和模板縮圖像不像？人物特徵有沒有跑掉？
5. **要有一條獨立的帳本。** credits / 點數 / 配額的前後變化，是驗證「到底送出了幾次、成功了幾次」最可靠的交叉證據。
6. **進度一定要落地，而且要假設下一秒 token 就會用完。** 額度用完時 session 是**無預警**中斷的，你沒有機會「最後存一次」。所有狀態都用 `scripts/checkpoint.py` 即時寫進輸出資料夾（`progress.json` + `journal.jsonl` + `RESUME.md`），換帳號的新 session 只靠這些檔案接續。見 §0.5。

---

## 0.1 平台：macOS 與 Windows 通用

本 skill 的腳本在 macOS、Linux、Windows 都能跑；下面的指令一律這樣寫，照自己的平台代入：

| 寫法 | macOS / Linux | Windows |
|---|---|---|
| `$PY` | `python3` | `python` |
| `<skill>` | 本 skill 資料夾（在本 repo 是 `.claude/skills/new_ai_content_testing`；Codex 是 `.codex/skills/…`） | 同左 |
| `<root>`（測試輸出根目錄，`checkpoint.py find` 搜這裡） | `$NEW_AI_CONTENT_ROOT`，未設時 `~/ai_test` | `$NEW_AI_CONTENT_ROOT`，未設時 `D:/ai_test` |
| shell | zsh / bash | Git Bash（`.sh` 腳本要用 bash 跑） |
| 停背景批次 | `$PY CP pause <outdir> --kill`，或 `pkill -f '<腳本名>'` | `$PY CP pause <outdir> --kill`，或 PowerShell `Get-CimInstance Win32_Process … Stop-Process` |

- 任何平台都先 `export PYTHONIOENCODING=utf-8`（Windows 的 cp950 主控台在印 emoji 時會讓 dump 當掉；macOS 本來就是 UTF-8，設了也無害）。
- `.sh` 腳本會自己找 `python3`，找不到才用 `python`；要指定某個直譯器就設 `PYTHON=<路徑>`。
- 需要 `adb`（Android platform-tools）在 PATH 上，以及 Python 套件 Pillow（影像比對用）。
- 路徑一律用 `/`；腳本會把 Windows 的 `\` 轉成 `/`。

---

## 0.5 斷點機制：換帳號接續（必做）

切換帳號／新 session 後，對話記憶是空的，**只有磁碟上的檔案可以接續**。工具：`scripts/checkpoint.py`（以下簡稱 `CP`，完整路徑 `<skill>/scripts/checkpoint.py`，用 `$PY CP …` 執行，見 §0.1）。不碰 adb、不讀圖，一次呼叫不到 1 秒，所以可以、也應該頻繁呼叫。

它管三個檔：

| 檔案 | 內容 | 誰寫 |
|---|---|---|
| `progress.json` | 機器狀態：`status`、`next_steps`、`device`、`sessions`（交接紀錄）、`auto`（從 batch log 推得的進度）；其他自訂欄位保留不動 | `CP`（原子寫入，被殺掉也不會寫壞） |
| `journal.jsonl` | 只增不改的流水帳：每個決定、finding、工具修正、判定 | `CP note` |
| `RESUME.md` | `AUTO:BEGIN`～`AUTO:END` 區塊由 `CP` 重產（交接指令、下一步、各分類／群組進度表、背景程序、最近紀錄）；區塊外是你手寫的規格、FAIL 清單、重現實驗結論 | 兩者 |

### A. 每次被叫起來的第一件事
```bash
$PY CP find            # 列出 <root>/test_data_* 中 status=running/paused 的資料夾（--root 可指定別處）
```
- 找到同 TR／同功能的 → `$PY CP resume <outdir> --session-note "<帳號/原因>"`。它會：重新掃描 batch log 算出真實進度、檢查**背景批次是否還活著**、把 status 改回 running、記一筆交接紀錄，並印出 RESUME.md + 接續檢查表。把「做到哪、下一步」告訴使用者，**得到同意再接續**。
- 使用者給的話是 `接續 <資料夾>`（RESUME 裡印好的交接指令）→ 直接對那個資料夾 `resume`。
- 沒找到 → 照正常流程從 §1 開始。

### B. 接續時的規則
- **以磁碟為準，不以 RESUME 文字為準。** `auto` 區塊的 `剩餘` / `續跑 env`（`START_IDX=…` 或 `ONLY_IDX=…`）是從 `batch_log.jsonl` / `batch_<group>.json` 算出來的；手寫的 next_steps 可能比它舊。兩者矛盾時以 batch log 為準，並更新 next_steps。
- **背景批次可能還在跑。** 上一個 session 斷掉時，PC 上的 `run_all.sh` / `batch_apply.py` / `batch_generate.py` 不一定跟著死。`resume` 會列出 pid：還活著 → **不要在同一台裝置再開一個批次**，改用 monitor 盯它的 log；已死 → 用 `續跑 env` 重開（已完成的項目會跳過）。
- **未肉眼審查欄**列出「已套用／已生成但還沒有 verdict」的項目——這些不能算完成，要先審。
- 不重做已完成的步驟（列舉、對表、已截圖）。但一定重新確認裝置（`adb devices -l`）與前景畫面，**不要假設畫面停在上次的位置**；異步生成要重新數作品列表上的 Processing 卡。
- 接續的 session 若和原本不是同一台裝置，記一筆 `CP note --kind decision`，並在報告中說明。

### C. 開始新測試時
建好輸出資料夾（§2）後立刻：
```bash
$PY CP init <outdir> --feature "AI Headshot" --mode template|async_video|sticker_static --tr <TR> --serial <serial> --goal "<使用者驗證規格原話重點>"
$PY CP next <outdir> "摸清流程" "列舉 template" "批次生成" "肉眼審查" "result.json"
```

### D. 什麼時候寫（寫入節奏 = 你最多會損失的工作量）
| 時機 | 指令 |
|---|---|
| 每做一個決定／發現／改工具（選了哪張素材、為什麼排除名人照、確認某失敗是 tooling、修了哪個腳本） | `CP note <outdir> "<一句話>" --kind decision|finding|tooling` |
| 每完成一個階段、或下一步改變 | `CP next <outdir> "<步驟1>" "<步驟2>" …`（完整替換，依序） |
| 每次啟動／重啟背景批次 **之前** | `CP note … --kind step "啟動 <指令>，log=<路徑>"` |
| 每個 monitor 事件、每批次結束 | `CP scan <outdir>` |
| 肉眼審查：**每審完一段（≤ 25 個）就寫進 `visual_verdicts.json`**，不要累積在對話裡 | 寫檔後 `CP scan` |
| 重現實驗每做一步 | `CP note … --kind finding "<做了什麼 → 看到什麼>"` |
| 自訂狀態（帳本起始值、單價、分類順序結果…） | `CP set <outdir> credits_start=2000 unit_cost='{"5s":30}'` |
| 長時間等待（monitor、異步生成）**之前** | `CP scan` + `CP next` |

自動保險（選用）：若工作目錄的 `.claude/settings.json` 設了 `Stop` 與 `StopFailure`（turn 因 API 錯誤／額度用完而中止）hook，執行 `$PY <skill>/scripts/checkpoint.py scan --active --quiet`，每次 turn 結束都會自動刷新，把 batch log 推得的進度刷新到所有 running/paused 資料夾。它只更新**磁碟上推得出來的進度**；你的判斷、發現、下一步仍要自己用 `note` / `next` 寫。

原則：**任何只存在於對話裡的判斷都會在 token 用完時消失。** 寫一筆 note 的成本遠低於重做一段肉眼審查。

### E. 使用者說「先存進度」「要切帳號」「token 快用完」「先停」
1. 未寫入的判定 → 先寫檔（`visual_verdicts.json`、note）。
2. 問使用者：背景批次要**繼續跑**（不需要 Claude 也會跑完，下一個帳號接手收結果）還是**停掉**？
   - 繼續跑：`$PY CP pause <outdir> --reason "<原因>"`
   - 停掉：`$PY CP pause <outdir> --kill --reason "<原因>"`（依 command line 殺 batch 相關的 python/bash，TaskStop 殺不乾淨）
3. 把 `pause` 印出的**交接指令**原樣給使用者，例如：
   ```
   /new_ai_content_testing 接續 <root>/test_data_20261113_101124 的測試（先讀 RESUME.md 與 progress.json，跑 checkpoint.py resume）
   ```
   換帳號後在新 session 貼上即可。

### F. 結束
result.json 產出後：`$PY CP done <outdir>`。`status` 只會是 `running` / `paused` / `done`。

### 手寫 RESUME.md 區塊外至少要有
測試目標與使用者的驗證規格（原話重點）、已完成／結果、**目前 FAIL 清單**、已做過的重現實驗與結論、可直接複製的續跑指令（含 `TEST_OUTDIR` / `ADB_SERIAL`）。進度表與下一步交給 `CP` 自動產生，不用手抄。

---

## 1. 環境確認

```bash
adb devices -l
```

- **多台裝置時，一定要先問使用者要用哪一台**，不要自己猜。實體手機與模擬器同時接著是常態。
- 全程用 `-s <serial>` 指定，避免截圖截到錯的裝置導致整份證據作廢。
- 裝置 `offline` / `unauthorized` → 請使用者解鎖螢幕並允許 USB 偵錯。
- 若使用者指定要用 ARTEMIS，照辦；若使用者說不要用（或沒提而你要穩定逐步控制），就用本 skill 的 adb 腳本直接驅動。

確認目前前景畫面：

```bash
adb -s <serial> shell "dumpsys window | grep mCurrentFocus"
```

---

## 2. 建立輸出資料夾

工作目錄下建 `test_data_yyyyMMdd_HHmmss`，所有截圖、metadata、batch log、`result.json` 都放這裡。

---

## 3. 摸清流程（必做，不可跳過）

**先手動完整跑通一個 template**，再寫批次。這一步會決定後面所有選擇器。

```bash
$PY <skill>/scripts/capture.py <outdir>/step01_entry.png --serial <serial>
```

用 `uiauto.py` 的 dump 看元素（或任何既有的 dump 腳本），把下列資訊抓出來填進 config：

| 要找的東西 | 用途 |
|---|---|
| feature 頁的根 layout id | 判斷「我在功能頁」 |
| 成品頁的 id（標題、Create More 之類） | 判斷「我在結果頁」 |
| 模板名稱的 resource-id | 列舉 + 定位 |
| 模板 tile 的 resource-id | 驗證選取狀態 |
| Generate 按鈕 | 送出 |
| 結果頁返回鍵 | 回到 feature |
| 點數餘額 id + 單次成本 | 帳本交叉驗證 |
| 處理中文字（Processing…） | 判斷何時完成 |

手動跑一次，確認：送出後跳到哪、處理要多久、完成長怎樣、返回鍵會不會回到 feature 且保留素材。

### ⚠️ 必查：重疊的點擊區

dump 出來的 bounds 要**實際比對有沒有互相覆蓋**。真實案例：AI Headshot 的照片預覽區 y 270–1089，但 Female/Male tab 在 y 670–796，完全落在預覽的可點範圍內——點照片下半部會無聲切換性別、換掉整個模板清單。這種重疊既是自動化陷阱，也是**真實的 UX 缺陷**，兩邊都要記。

---

## 4. 列舉所有 template

```bash
$PY <skill>/scripts/enumerate_items.py <config> --serial <serial> --all --out <outdir>/styles.json
```

腳本會捲到底、收集所有名稱並保持畫面順序。

- 有多個分組（Female/Male、男/女、分類 tab）→ 每組各列一次。
- **優先用「全部 / All」分類**：通常已含所有模板，不必逐一走分類 chip。
- 名稱可能跨組重複（例：Wine Noir 在男女兩邊都有但長相不同）——**用「組 + 名稱」當唯一鍵**，不要只用名稱。

列完**先把總數和預估耗時告訴使用者**，再開始跑。

---

## 5. 準備素材

- 使用者已指定 → 直接用。
- 要你自己挑 → 進相簿挑，並說明**為什麼挑這張**。
- 看一下 App 自己的素材建議（通常在選圖前會跳一個 Recommendation / Avoid 對話框），依它的標準挑：臉要夠大、正面、不要厚外套、不要遮擋。
- **不要拿可辨識的真實名人照片**去生成 AI 人像。相簿裡常混著名人照，挑之前先看過內容。遇到就換一張，並在回報時說明原因。
- 換素材後確認狀態是否正確重置（通常選取會被清空、Generate 變 disabled）——這本身就是一個要驗的行為。

---

## 6. 批次執行

```bash
$PY <skill>/scripts/batch_generate.py <config> <outdir> <Group> <outdir>/styles.json --serial <serial>
# 中途續跑：
START_IDX=19 $PY <skill>/scripts/batch_generate.py ...
```

每個 template 的閉環固定為：

```
回到 feature 頁 → 確認分組 tab → 讀帳本(前)
→ 捲到目標、微調位置、點選、【驗證真的選中了】
→ 送出 → 輪詢直到進入結果頁 → 輪詢直到處理完成
→ 截圖 → 返回鍵回 feature → 讀帳本(後)
```

失敗自動重試至上限（預設 3），每個 attempt 都記錄畫面文字、帳本變化、截圖。進度每跑完一筆就寫檔，可隨時中斷續跑。

### 非同步生成（影片類）：先全部送出，再統一收結果（使用者明確要求）

送出後會跳到「作品列表 / My AI Artwork」並顯示 Processing、可以按 Create More 繼續送的功能（例如 Image to Video，每支 2–5 分鐘），**不要等一支跑完才送下一支**。改成兩階段：

1. **送出階段**：每個 template 只做 `回 feature（Create More）→ 選取並驗證 selected → 讀帳本(前) → Generate → 確認作品列表最上面是這個 template 的 Processing 卡 → 截圖記錄`，馬上送下一個。每筆寫 `submit_log.jsonl`。
2. **收結果階段**：全部送完後，在作品列表等所有 Processing 消失，再逐一開啟 → Save → `adb pull` 成品（DCIM）與 App 快取的伺服器原檔（`Android/data/<pkg>/files/.../Pack/...`）→ ffprobe（長度、解析度、**有沒有 audio stream**）→ 抽幀拼圖肉眼審查。

注意：
- 帳本在送出階段就要逐筆對：每次送出前讀一次餘額，前後差 = 該 template 的單價（不同 template 單價可能不同，要從 Generate 按鈕上讀，不要假設固定）。
- 同時 Processing 的數量本身也是要觀察的行為（有沒有並行上限、會不會排隊或報錯）。送出後沒進作品列表 / 出現錯誤 → 立刻停，截圖記錄，不要繼續送。
- 收結果時用作品卡上的 template 名稱對應成品，不要用順序假設（完成順序可能和送出順序不同）。

### 在背景跑，並且要盯著

用背景執行 + monitor 盯 log，不要前景卡死：

```bash
# 背景執行，輸出導到 log
python ... > <outdir>/run.log 2>&1
# 另外用 monitor tail 這個 log，filter 要同時涵蓋成功與失敗
tail -n 0 -f <outdir>/run.log | grep --line-buffered -E "\[[0-9]+/[0-9]+\]|Traceback|Error"
```

filter **一定要同時抓失敗關鍵字**。只抓成功樣式的話，腳本掛掉會表現成「安靜」，和「還在跑」長得一模一樣。

啟動批次前先 `CP note … "啟動 <指令>，log=<路徑>"`；每個 monitor 事件後 `CP scan <outdir>`（§0.5 D）。背景批次在 session 斷掉後可能還會繼續跑，下一個帳號要靠這兩筆紀錄找到它的 log。

### 連續失敗就停下來查

同一個失敗模式連出現 2 次 → **立刻停、查清楚、修好再續跑**。每個失敗 template 會燒掉「重試上限 × 單次耗時」，放著不管會浪費大量時間。

---

## 7. 已知的三個坑（都是實戰踩過的）

### 坑 1：轉場動畫期間 dump 會壞掉
`uiautomator dump` 在畫面動畫中會回傳無法解析的 XML。若把空結果當成「不在結果頁」，會把**成功誤判成失敗**。
→ `dump()` 內建重試；**永遠不要把空的 dump 當成一種畫面狀態**。

### 坑 2：固定距離捲動會跳過目標
格線一列高約 473px，但固定捲 650px → 目標直接從可點區間上方跳到下方，無論捲幾次都抓不到。
→ 先找到目標（不限位置），再**依實際 y 差做等比微捲**到安全區，然後才點。

### 坑 3：點了不代表選到
點擊可能落空，而且選取後格線會自動把 tile 捲向中央。若不驗證就送出，會**拿上一個模板再生一次**，然後回報「成功」——污染整份報告。
→ 送出前一定要確認目標回報 `selected=true`（label 或其所屬 tile 都算），且驗證要重試幾次以容忍動畫。

---

## 8. 驗證（這是重點，不是跑完就算）

### 8.1 風格真的套用了嗎
抽驗成品截圖，逐項對照：名稱 → 實際背景色／服裝／光線 是否相符？各模板之間是否明顯不同（不是出同一張）？人物特徵（髮色、鬍子、眼鏡、膚色）是否穩定保留？

### 8.2 帳本對帳
```
扣款總額 ÷ 單次成本 = 送出次數
送出次數 應該 = template 數 + 重試次數
```
對不上就要查清楚為什麼。

### 8.3 產出總數核對
到成品相簿數實際張數。許多 App 的多選模式會替項目編號（Select All → 最後一項的號碼就是總數），這是最精確的計數法。

**這一步常常是判斷「失敗到底算不算失敗」的關鍵。** 真實案例：兩次生成顯示「Your artwork could not be loaded」且已扣款，看似失敗；但最後相簿編號停在 80 而只要求了 78 個 style，扣款也正好 80 次 → **證明那兩次其實都成功產圖了**，只是被錯誤頁藏起來。這把一個「偶發生成失敗」重新定性成「顯示失敗 + 重複收費」，嚴重度與修法完全不同。

### 8.4 返回路徑
每次生成後的返回都要確認：素材、分組 tab、帳本是否保留，有沒有卡在 modal。

---

## 9. 失敗的分類（務必分清楚）

| 類型 | 判斷依據 | 處理 |
|---|---|---|
| **Tooling failure** | `item_not_selectable`、座標沒點到、dump 解析失敗 | 修腳本重跑。**不進 issue list。** |
| **產品生成失敗** | App 明確顯示錯誤訊息／產出不正確 | 記 issue，附截圖與重現步驟 |
| **顯示失敗但其實成功** | 有錯誤訊息，但總數／帳本顯示產出存在 | 記 issue，但定性為**顯示 + 計費**問題，不是生成失敗 |
| **環境問題** | 網路、裝置、帳號 | 記錄並排除後重跑 |

修完腳本一定要**真的重跑一次**確認通過，再下結論說那不是產品問題。

---

## 10. 輸出

### 10.1 寫 `run_meta.json`
放需要判斷的內容：strategy、coverage、issues、findings、summary、`groups`、`tested_feature`、`unit_cost`、`ledger_reconciliation`。

### 10.2 產 `result.json`
```bash
$PY <skill>/scripts/build_result.py <outdir>
```
合併 batch log（機械證據）與 run_meta（分析），輸出 phd_ai_test 相容的 `result.json`。

必含欄位同 `phd_ai_test`：`tested_feature`（**只填功能名**，例如 `"AI Headshot"`）、`test_start_point`、`test_time_limit`、`test_strategy_summary`、`functional_vs_ux_balance_summary`、`all_step_records`、`coverage_entry_list`、`covered_entry_list`、`blocked_inconclusive_skipped_list_with_reasons`、`visible_but_uncovered_important_entries`、`issues`、`issue_list`、`issue_classification_and_severity`、`functional_correctness_findings`、`stability_and_performance_findings`、`ui_ux_workflow_findings`、`content_localization_naming_findings`、`places_where_general_users_are_most_likely_to_get_lost`、`least_intuitive_entry_points`、`unclear_names_or_labels`、`obvious_functional_abnormalities`、`save_export_preview_or_output_findings`、`undo_redo_reset_findings`、`gating_subscription_credits_findings`、`final_summary`、`top_3_fix_recommendations`。

本 skill 額外加 `generation_run_statistics`：總數、分組數、成功數、一次過數、重試清單、失敗清單、計費次數、帳本對帳。

`result.json` **必須用檔案編輯方式寫入**，不要經由 shell stdin（PowerShell 管線、heredoc）傳含中文的內容。

### 10.3 issue 粒度
不同症狀不要合併。只有「同一 root cause + 同一入口 + 同一 expected/actual 差異 + 同一修法」全部成立才可合併。每個 issue 要有 `reproduction_path`、`evidence_steps`、`evidence_files`、`reviewer_verification_notes`（明確指出 reviewer 該看截圖的哪個區域／哪個數字）。

---

## 11. 回報給使用者

一張總表（總數 / 一次過 / 重試 / 全敗 / 帳本 / 實際產出數 / 耗時），接著逐一說明 issue（嚴重度 + 實際影響 + 證據），再列功能面通過的項目。

必須明講的三件事：
1. **實際耗時**，以及是否超出預設時間上限
2. **哪些失敗是我的工具造成的**，不是 App 的問題
3. **素材選擇的理由**，特別是你主動排除了什麼（例如名人照）

最後附 `result.json` 路徑，並可接 `ai_test_ppt_report` 產出簡報／Word。

---

## 12. 停止條件

- 所有 template 跑完（正常結束）
- crash / freeze 且無法安全恢復
- High severity blocker 導致無法繼續
- 帳本耗盡且使用者未補充
- **同一失敗模式連續發生且已確認為產品缺陷** → 停下來問使用者要不要繼續燒配額

---

## 13. 素材包模式（Sticker / 貼圖 / 框 等「點了就套用、不需生成」）

實戰案例（哪個產品、哪張 TR、多少素材）寫在產品 profile：`node scripts/profile.ts <product> new_ai_content_testing`。
- 單一分類、Light Mode 的素材包（約 600 個）。
- **多分類（約 11 個、近 700 個）、Dark Mode 的素材包 ← 目前的標準流程**。總耗時約 3.5 小時（含修工具與重跑）。

工具在 `scripts/sticker_static/`。共用環境變數：`TEST_ROOT`（輸出根目錄）、`TEST_OUTDIR=<root>/cat_<分類>`、`CATEGORY`、`ADB_SERIAL`、`PYTHONIOENCODING=utf-8`（見 §0.1）；要指定直譯器時另設 `PYTHON`。

### 13.1 驗證規格（使用者原意 + TR 常見附帶項）
1. 表單裡的每個素材都出現在 App 的**對應分類**（表單 `PHDM Category` 欄）。
2. 點了之後，preview 上出現的就是**點的那一個**。**出現不一樣的素材 = FAIL**（不是 PASS、也不是 tooling 問題）。
3. TR 若附「Free/paid 定義」（`Usage Type` 欄 free / purchase）→ 要驗 crown 標示**和**實際付費牆（§13.6）。
4. TR 若附「Category 順序」表 → 對 App 分類 chip 順序（依裝置語系看對應欄，例如 Global vs CHT/JPN）。
5. 對 TR 內文寫的各分類數量 vs 表單實際數量：不一致本身就是 finding（這次 TR 寫 Decoration 64 / Text 39，表單是 63 / 40，App 跟 TR 一致）。

### 13.2 流程與工具（依序）
| # | 步驟 | 工具 | 產出 |
|---|---|---|---|
| 1 | 讀 TR（eCL MCP 讀不到 IF3 TR → 內建瀏覽器開，請使用者登入；不要代打密碼） | 瀏覽器 `get_page_text` | 表單連結、各分類數量 |
| 2 | 讀表單 + 下載縮圖。表單通常是「知道連結即可檢視」→ **直接 `export?format=csv&gid=` 下載，不需要 Sheets connector** | `prep_sheet.py <root> <sheet_id> <gid>` | `sheet.csv`、`sheet_list_all.json`、`cat_<分類>/sheet_list.json`、`sheet_thumbs/` |
| 3 | 準備畫布：push 一張 **中灰 1200x1200 純色圖**到 `/sdcard/Pictures/` 並 media scan，App 相簿切 Pictures 選它 | adb push（僅 Windows Git Bash：要 `MSYS_NO_PATHCONV=1`，否則 `/sdcard` 會被改成 `C:/Program Files/Git/sdcard`；macOS 不需要） | 灰底畫布 |
| 4 | 進素材房間 + 選分類 | `cat.py <Cat> [enter]`（`enter` = 從 Home 走 Edit → 第一張照片 → Sticker → Static Stickers） | — |
| 5 | 分類 chip 順序：展開面板後橫向翻 chip strip、記下全部名稱，對 TR 的順序表 | `d.py` + 手動翻頁 | 寫進 RESUME |
| 6 | 列舉 + 自動對表 | `run_all.sh`（內含 `enum_tiles.py`） | `app_tiles/NNNN.png`、`app_map.json`（含 d1/d2/dup） |
| 7 | **每個分類都要肉眼核 1:1**：`pairs.py` 看自動對表；有 dup / d1 大 / 對不起來 → `overview.py` 看全貌，用 `manual_map.py` 手寫對表 | `pairs.py`、`overview.py`、`manual_map.py` | 修正後的 `app_map.json`（自動版留在 `app_map_auto.json`） |
| 8 | 逐一套用截 preview | `run_all.sh`／`run_redo.sh "Cat:START:ONLY"` | `previews/`、`preview_crops/`、`batch_log.jsonl`、`live_tile_mismatch/` |
| 9 | 肉眼審查（**表單縮圖 ↔ preview**，tile 只是輔助） | `review_previews.py <png> a-b`（三列：表單縮圖 / 列舉 tile / preview） | `visual_verdicts.json`（每分類） |
| 10 | Free/paid | `free_paid.py <root>` + 裝置上實測付費牆 | `free_paid_check.json` |
| 11 | 產報告 | 手寫 `run_meta.json`（issues、findings…）→ `build_result.py <root>` | `result.json` |

建議節奏：步驟 6 一次把**所有分類**排進 `run_all.sh` 背景跑；每個分類 enum 完（log 出現 `MAP ...`）就立刻做步驟 7 的肉眼核對，batch 跑完就做步驟 9。對表有錯的分類，直接殺掉該分類的 python batch（loop 會自動進下一個分類），修好 map 後放進 `run_redo.sh` 補跑。每個分類的 enum 完／batch 完／肉眼審查完都 `CP scan <root>`：分類進度表（stage、剩餘、續跑 env、未肉眼審查）會自動更新到 RESUME.md。

`visual_verdicts.json` 格式：`{"<app_idx>": {"guid","name","verdict","note"}}`；verdict 用 `PASS` / `FAIL` / `PENDING`；表單有但 App 找不到的列用 key `"row<sheet_order>"`，verdict `NOT_FOUND` 或 `CATEGORY_MISMATCH`。

### 13.3 外觀模式（Dark / Light）
- 工具預設 **Dark**（`APPEARANCE=dark`，`feat.py` 會把黑底與白色素材的 #666 灰卡去背）。表單縮圖也是黑底，Dark 模式比對最準。手機是 System Default=暗色時不用改設定。
- Light 模式 tile 是 #D9D9D9 灰卡；`batch_apply.py` 的 `FAST=1` 像素格線快速路徑**只適用 Light**（白色素材沒有灰卡時也會失效）。
- 若為了驗證改過 App 外觀（Home → 設定 → Appearance），**記下原值並改回去**。
- 順便看兩種模式下白色／黑色素材的 tile 是否可辨識：這次發現 Light 模式下新的白色粉筆塗鴉**沒有對比卡、白底白圖幾乎看不見**（Dark 有 #666 卡）。

### 13.4 踩過的坑
- **tile 沒有文字／id**（content-desc 全是 App 名），只能用影像辨識。比對前 tile 要內縮 10px 去圓角殘邊，再從邊界 flood-fill 去背、裁到內容、40x40 比對。
- **自動對表常常錯，不能信**：細白線圖（white doodle、dot-matrix）、表單縮圖背景不是黑色（黑色馬克筆素材用綠底）、縮圖有雜訊光暈或紅邊、幾乎一樣的膠帶條，都會讓 d1 變大或 dup。這次 11 個分類中有 5 個（Text、Decoration、Doodle、Food、Tape）要手寫對表。實際上 App 新素材幾乎都是**依表單列序連續排在分類最前面**（同一 pack 依列序；不同 pack 之間順序要看圖）。用 `overview.py` 看一眼就能寫出 `manual_map.py 626-655:1 381-393:41 ...`。
- **App 順序 ≠ 表單順序**：上一個 TR 是第 366 列起排在最前面再繞回第 1 列；這次是 pack 之間順序不同。不要假設公式，一律用 overview 核。
- **`enum_tiles.py` 結束時格線停在分類最底部** → batch 一開始要捲回頂端（`batch_apply.py` 已內建 `to_top()`；身分驗證失敗時也會先捲回頂端重找）。沒有這步，大分類會從底部附近找 #1，全部身分驗證失敗。
- **格線縮圖會殘留別的分類的圖（App 缺陷，見 §13.5）** → 列舉時拍到的 tile 可能是錯的、批次時 live tile 也可能是錯的。`batch_apply.py` 在「鄰居 tile 已確認位置、但目標格 live 縮圖對不上」時改用**位置點擊**，並把 live tile／整個畫面存到 `live_tile_mismatch/`、在 log 標 `live thumbnail mismatch`。最終判定一律看 **表單縮圖 ↔ preview**。
- 同一分類裡有兩格長得一樣（例如兩個「Free」）時，自動辨識會投票錯位 → 用位置點擊（同上）或 `probe.py` 單點。
- **`batch_log` 的 PASS 只代表「點了之後有出現一個素材（找到選取框）」，不是最終判定。** 一定要做肉眼審查才能下結論；上一個 TR 第一輪 log 全 PASS，肉眼一看 150 個有 54 個 FAIL。**不要在肉眼審查前回報「全部通過」。**
- preview 疊在照片上做自動比對準確率很差 → 一律用純色畫布（中灰；**不要純白**，白色素材會看不見）。
- 每加一個 sticker 就 Undo，再按 [+] > Add Sticker 重開面板，畫面上永遠只有 0～1 個，不會碰到 10 個上限。面板重開會保留分類與捲動位置；從編輯頁重新進入則分類回到 Trending。
- Undo / [+] / Add Sticker 用固定座標（Galaxy A55 1080x2340：Undo 323,2156、[+] 782,2156、Add Sticker 913,2026），tile 位置用 dump 取。Dark 模式每個素材約 11 秒。
- **背景任務停不乾淨**：對 `run_all.sh` 的背景 task 做 TaskStop 只會殺外層 shell，bash loop 和 python 會繼續跑。要依 command line 殺：任何平台都可用 `$PY CP pause <outdir> --kill`，或 macOS／Linux `pkill -f 'run_all.sh|batch_apply.py|enum_tiles.py'`、Windows 用 PowerShell（兩種指令都寫在 `run_all.sh` 開頭註解）。只殺 `batch_apply.py` 的 python（macOS `pkill -f batch_apply.py`；Windows `python.exe`）= 跳過目前分類、loop 繼續下一個。注意：「等某程序結束」的 watcher 若用 command line 比對，會比對到自己，永遠等不到。
- 監看 log 的 filter 要同時抓 `===|BATCH_CRASH|Traceback|Error|FAIL|mismatch`；同一錯誤連續 2 次 → 立刻停、查清楚（§6）。這次兩個「同 index 連續失敗」最後一個是工具 bug（格線沒捲回頂端），一個是 App 缺陷（殘留縮圖），都是停下來看畫面才分辨出來的。

### 13.5 已知 App 缺陷型態（遇到要記成 issue，不是工具問題）
- **殘留縮圖**：在分類之間切換後，位置約 #29–#32 的格子會顯示**其他分類素材的縮圖**（Food 出現郵票、Doodle 出現紙膠帶、Tape／Seasons 出現聖誕郵票／雪人、Text 出現重複的 Free），**點下去套用的卻是正確素材**，捲走再捲回來就恢復。判斷方法：點那一格看 preview；Undo 重開、捲走捲回各截一張。嚴重度 Medium（使用者看到錯圖）。
- **素材對錯 item**：點 A 出現 B，重進房間仍錯 → 可能 client cache 或 CMS 對錯，照 §13.7 做重現實驗。
- **分類不符**：表單分類 ≠ App 分類（這次 dotmatrix030 LOVE 表單寫 Text，App 在 Decoration，且 App 與 TR 內文數量一致）→ Low，請 PM 確認哪份資料是對的。
- **付費標示錯誤**：見 §13.6。

### 13.6 Free / paid 驗證
1. `free_paid.py <root>`：每個新素材 tile 右上角有沒有 crown，對 `Usage Type`。先用一個舊的 crowned tile 和一個 plain tile 校正門檻。
2. **一定要在裝置上實測**（未訂閱帳號）：點一個 `purchase` 新素材 → 按 ✓；再點一個舊的 crowned 素材 → 按 ✓。舊的應出現 App 的 Premium 付費牆（產品的付費牆標題見產品 profile）；新的若直接出現「Save changes?」= 付費牆失效。**付費牆畫面只能按 X 關閉，不能按 Continue／任何購買按鈕。**
3. 全部 purchase 素材都沒有 crown、也沒有付費牆 → High（上 prd 前必修）。

### 13.7 同一失敗模式反覆出現時
照 §12：**立刻停批次**，先截圖看畫面，分清楚是工具還是 App，再做重現實驗：
1. 點那一格看 preview 套用的是什麼；Undo 重開、捲走再捲回，縮圖會不會恢復（→ 殘留縮圖 vs 真的對錯）。
2. 離開素材房間再進入，先點失敗的那個 → 還錯嗎？（`probe.py <tag> 64,141 enter`）
3. force-stop App 重開 → 還錯嗎？
4. 清 App cache（不要清 data，保留登入）→ 還錯嗎？
5. 都還錯 → 可能是 CMS 上素材檔對錯 item，去 TR 的 Project Diff 查素材 URL。

不同結果代表不同 root cause（client 顯示 / client cache / CMS 資料），嚴重度與指派對象不同，issue 要寫清楚做過哪幾步。

### 13.8 報告
- `run_meta.json` 手寫：`tested_feature`（例如 `"Static Sticker"`）、`tr`、`issues`、各 findings 欄、`final_summary`、`top_3_fix_recommendations`、`tooling_failures_not_product`、`categories`（顯示順序）。`build_result.py` 會自動算 `all_step_records`（每個素材一筆，含證據路徑）、`covered_entry_list`、`generation_run_statistics`。
- 回報時明講：總數 / 每分類結果 / 分類順序 / free-paid / 耗時 / **哪些是工具問題**（自動對表失敗、格線沒捲回頂端等）/ 對裝置做過什麼（push 的畫布檔、改過又改回的外觀設定）。
- 表單縮圖本身的問題（雜訊光暈、底色不一）App 不受影響 → 寫在 findings 給內容團隊，不要當 App issue。

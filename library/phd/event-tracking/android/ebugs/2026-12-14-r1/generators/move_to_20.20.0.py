"""Move the event-tracking R1 eBug batch from 20.19.5 (S23) to 20.20.0.v202612161943 (Pixel 8a), TR261216-0065.

Usage: python move_to_20.20.0.py   (reads _20.19.5/<old drafts>.md, writes the 20.20.0 drafts + images next to it)

The user chose (2026-12-17) to recheck the batch on 20.20.0 and file it on TR261216-0065. The recheck run
runs/2026-12-17-recheck-20.20.0/ found 27 entries still reproduce; ISS-EVT-04 could not be reached (held), ISS-EVT-08
was held by the reviewer. Per entry this script: re-versions the Short Description and file names, changes only the
values the recheck saw differ, swaps the device, replaces the evidence with the recheck screenshots (JPEG, local only)
and the recheck excerpt (log only, scrubbed), adjusts Repro Steps where the 20.20.0 path differs, and keeps the 中文
reading block consistent. Held entries 4 and 8 keep their 20.19.5 text and evidence.
"""
import os, re, shutil, sys
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
BATCH = os.path.dirname(HERE)
OLDDIR = os.path.join(BATCH, '_20.19.5')
OLDNAME = '20261214_eBug_drafts_Event-Tracking-R1_20.19.5'
NEWNAME = '20261214_eBug_drafts_Event-Tracking-R1_20.20.0'
RC = os.path.normpath(os.path.join(BATCH, '..', '..', 'runs', '2026-12-17-recheck-20.20.0'))
OV, NV, NB = '20.19.5', '20.20.0', '202612161943'
IMGROOT = os.path.join(BATCH, NEWNAME + '_images')
HELD = {4, 8}
OLD_DEV = 'Samsung Galaxy S23 (SM-S9110) / Android 16'
NEW_DEV = 'Google Pixel 8a / Android 16'
PREM_EN = 'Premium (Set to subscriber ON)'
PREM_ZH = 'Premium 帳號（Set to subscriber 已開啟）'
SCRUB = [(re.compile(r'(?i)(bearer\s+)[A-Za-z0-9._\-]+'), r'\1<scrubbed>'),
         (re.compile(r'(?i)((?:token|authorization|signature|sig|x-amz-[a-z-]+)=)[^&\s"]+'), r'\1<scrubbed>')]

IMGS = {
    1: ['tc010-launch.png'], 2: ['tc014-viewall.png', 'tc014-generate.png'], 3: ['tc015-trendy.png', 'tc015-collage.png'],
    5: ['tc032-top.png', 'tc032-bottom.png'], 6: ['tc042-redcap.png', 'tc042-gen.png'], 7: ['tc046-detail.png', 'tc046-gen.png'],
    9: ['tc049-mine-vip.png', 'tc049-enhanced.png', 'tc049-saved.png'], 10: ['tc054-ready.png', 'tc054-result.png'],
    11: ['tc060-settings.png', 'tc060-gen.png'], 12: ['tc070-viewer.png', 'tc070-agent.png'], 13: ['tc071-added.png', 'tc071-sent.png'],
    14: ['tc072-sent.png', 'tc072-sent2.png'], 15: ['tc078-dialog.png', 'tc078-premium.png'], 16: ['tc092-box.png', 'tc092-removed.png'],
    17: ['tc093-preset.png', 'tc093-saved.png'], 18: ['tc094-savepage.png', 'tc094-after.png'],
    19: ['tc102-room.png', 'tc102-fliph.png', 'tc102-flipv.png'], 20: ['tc103-all.png'], 21: ['tc110-coral.png', 'tc110-shot.png'],
    22: ['tc111-result.png', 'tc111-sticker.png', 'tc111-export.png'], 23: ['tc130-crown.png', 'tc130-mine-upgrade.png'],
    24: ['tc130-ultrahd.png', 'tc130-settings-paywall.png'], 25: ['tc131-enhanced.png', 'tc131-paywall.png'],
    26: ['tc133-template.png', 'tc133-texture.png', 'tc133-paywall.png'], 27: ['tc143-center.png', 'tc143-youtube.png', 'tc143-back.png'],
    28: ['tc150-mine.png', 'tc150-bottom.png', 'tc150-acs.png', 'tc150-more.png'],
    29: ['tc141-credit.png', 'tc141-playsheet.png', 'tc141-cancelled.png'],
}
PREMIUM = {9, 17, 18, 28}

# (English step, 中文 step) lists after the two standard steps, only where the 20.20.0 path differs
STEPS = {
    11: [('Tap the 「Image to Video」 shortcut on the Launcher', '點 Launcher 上的「Image to Video」捷徑'),
         ('Tap 「Try now」', '點「Try now」'), ('Tap 「Continue」', '點「Continue」'),
         ('Tap the 「Templates」 tab', '點「Templates」分頁'), ('Tap 「See all」', '點「See all」'),
         ('Tap 「Halloween」', '點「Halloween」'), ('Tap the 「Spooky Night」 template', '點「Spooky Night」模板'),
         ('Tap 「Import a Photo」', '點「Import a Photo」'), ('Tap a portrait photo', '點一張人像照片'), ('Tap 「Next」', '點「Next」'),
         ('Tap the settings icon', '點設定圖示'),
         ('Check Duration 10, Video Quality Standard, Generate Background Sound On', '確認 Duration 10、Video Quality Standard、Generate Background Sound On'),
         ('Tap ✓', '點 ✓'), ('Tap Generate', '點 Generate'), ('Check the result', '檢查結果')],
    13: [('Tap the 「AI Edit Agent」 shortcut on the Launcher', '點 Launcher 上的「AI Edit Agent」捷徑'),
         ('Tap the upload button', '點上傳按鈕'), ('Tap one photo', '點一張照片'), ('Tap 「Next」', '點「Next」'),
         ('Tap 「Try Now」 on the 「Now Supports Prompt-Tagged Images!」 intro', '在「Now Supports Prompt-Tagged Images!」介紹點「Try Now」'),
         ('Type 「Make @image1 a watercolor painting」', '輸入「Make @image1 a watercolor painting」'),
         ('Tap Send', '點 Send'), ('Check the result', '檢查結果')],
    14: [('Tap the 「AI Edit Agent」 shortcut on the Launcher', '點 Launcher 上的「AI Edit Agent」捷徑'),
         ('Tap the welcome suggestion 「Fly Through the City」', '點歡迎建議「Fly Through the City」'),
         ('Tap Send', '點 Send'), ('Check the result', '檢查結果')],
    16: [('Tap 「Edit」 on the Launcher', '點 Launcher 上的「Edit」'), ('Import a photo', '匯入一張照片'),
         ('Tap 「AI Removal」', '點「AI Removal」'), ('Tap 「Continue」', '點「Continue」'),
         ('Tap × on the wire-removal dialog', '在電線移除對話框點 ×'), ('Tap 「Smart Select」', '點「Smart Select」'),
         ('Tap 「Box」', '點「Box」'), ('Draw a box around an object', '在物件周圍畫一個框'), ('Tap 「Remove」', '點「Remove」'),
         ('Check the result', '檢查結果')],
    19: [('Swipe the Launcher shortcut grid to page 2', '將 Launcher 捷徑格滑到第 2 頁'),
         ('Tap 「Collage」 on the Launcher', '點 Launcher 上的「Collage」'),
         ('Tap the Christmas 「happy holidays」 template', '點 Christmas「happy holidays」模板'), ('Import 2 photos', '匯入 2 張照片'),
         ('Tap a photo cell', '點一個照片格'), ('Tap 「Flip Horizontally」', '點「Flip Horizontally」'),
         ('Tap 「Flip Vertically」', '點「Flip Vertically」'), ('Check the result', '檢查結果')],
    22: [('Tap 「AI Photos」 tab', '點「AI Photos」分頁'), ('Tap 「My Artwork」', '點「My Artwork」'), ('Tap 「Video」', '點「Video」'),
         ('Tap the 10-second 「Spooky Night」 video result', '點 10 秒的「Spooky Night」影片結果'),
         ('Tap 「Add Sticker」 on Save & Share', '在 Save & Share 點「Add Sticker」'), ('Add a sticker', '加入一個貼圖'),
         ('Tap Export', '點 Export'), ('Check the result', '檢查結果')],
    25: [('Tap 「Edit」 on the Launcher', '點 Launcher 上的「Edit」'), ('Import a portrait photo', '匯入一張人像照片'),
         ('Tap 「Enhance」', '點「Enhance」'), ('Tap 「AI Enhance」', '點「AI Enhance」'), ('Tap 「Got it」', '點「Got it」'),
         ('Tap 「Standard」', '點「Standard」'), ('Tap 「Enhance」', '點「Enhance」'), ('Tap ✓', '點 ✓'), ('Check the result', '檢查結果')],
}

# changed values: (old, new) text replacements in the Short Description / Result / Expect (English) and 中文 結果 / 預期
SHORT = {
    11: [('duration "5s"', 'duration "10s"')],
    22: [('("4767")', '("10042")')],
    23: [('has no iap_layout and no sku from any entry', 'has no iap_layout from any entry, sku only on the sale popup')],
}
RESULT = {
    11: ('ImageToVideo_Result_Generate sends duration "10s", quality "std", used_style, and no model or bgm.',
         '送出 duration 10s、quality std、used_style，缺 model 與 bgm。',
         'ImageToVideo_Result_Generate 送出 duration "10s"、quality "std"、used_style，且沒有 model 與 bgm。'),
    14: ('AIEditAgent_Request_Sent request_text is the suggestion\'s full hidden prompt, not 「Fly Through the City」.', None,
         'AIEditAgent_Request_Sent 的 request_text 是該建議完整的隱藏 prompt，而不是「Fly Through the City」。'),
    22: ('Video_Result_Save sends video_duration "10042" for a 10-second video (milliseconds).',
         '10 秒影片的 video_duration 送成 10042（毫秒）。',
         '10 秒的影片，Video_Result_Save 送出 video_duration "10042"（毫秒）。'),
    23: ('Monetize_Subscription_Appear has no iap_layout from any entry, and no sku from the crown, Mine or feature paywalls.',
         '所有入口都沒有 iap_layout；皇冠、Mine 與功能付費牆也沒有 sku。',
         '所有入口的 Monetize_Subscription_Appear 都沒有 iap_layout；Launcher 皇冠、Mine 與各功能付費牆也沒有 sku（只有新的特賣彈窗帶 sku）。'),
    27: ('Opening the credit center and earning the YouTube task (+2 credited) log no CreditCenter line at all.', None,
         '開啟 credit center 並完成 YouTube 任務（入帳 +2）時，完全沒有任何 CreditCenter 紀錄。'),
    28: ('Only VIPBenefit_View is sent (once per app launch); no Item_Appear, Scroll or Item_Tap at any step.',
         'VIP 頁只送 View（每次啟動一次），沒有 Item_Appear、Scroll、Item_Tap。',
         '只送出 VIPBenefit_View（每次啟動 app 一次）；任何步驟都沒有 Item_Appear、Scroll 或 Item_Tap。'),
}
EXPECT = {
    11: ('duration "10", quality "standard", used_styles = [style id], plus model = model guid and bgm on/off, as the sheet lists.',
         '應送 duration 10、quality standard、used_styles，並帶 model 與 bgm。',
         '應送出 duration "10"、quality "standard"、used_styles = [style id]，並依試算表帶有 model = model guid 與 bgm 開／關。'),
    22: ('video_duration is the whole number of seconds ("10" for ten seconds), as the sheet says.',
         'video_duration 應為整數秒數（10 秒記 10）。',
         'video_duration 應如試算表所述為整數秒數（十秒記 "10"）。'),
}
TITLE = {
    11: ('Image to Video: duration "5s"', 'Image to Video: duration "10s"'),
    23: ('never carries iap_layout (nor sku) from any entry', 'never carries iap_layout, and no sku outside the sale popup'),
}
TITLE_ZH = {
    11: ('duration "5s"', 'duration "10s"'),
    23: ('在任何入口都不帶 iap_layout（也沒有 sku）', '在任何入口都不帶 iap_layout（特賣彈窗以外也沒有 sku）'),
    28: ('（僅第一次開啟）', '（每次啟動一次）'),
}
TITLE_EN_EXTRA = {28: ('(first open only)', '(once per launch)')}

# one 中文 line per entry: what the 20.20.0 recheck saw (from results.csv)
RC_ZH = {
    1: '冷啟動的 Launcher_Shortcut_Appear（15:57:28）仍列出第 1 頁沒有的 AI_Group_Shot、Character_Motion_Swap、Pet_Try-on，並重複送出，仍沒有 Batch_Editing。',
    2: '從 Christmas Collection 的 View all 頁生成，GenAI_Feature_Generate 仍送 from "seasonal_banner_view_more"（15:59:20）；category_view_all 仍只在 Launcher_SeasonalBanner_Tap。',
    3: '點 Trendy 卡片（ID Photo 16:00:10、Christmas Collages 16:00:35）仍沒有 Launcher_Trendy_Tap，也沒有 setCurFrom Launcher_Trendy。',
    5: 'AI Photos 分頁仍從未對 ai_group_shot、ai_try_on、ai_hair_color 送出 AIMagicStudio_Feature_Appear（三者在開頁時就在第 1–2 列）。',
    6: 'Pet & Doll › Red Cap 生成（16:02:34）GenAI_Feature_Generate 仍送 category "pet"。',
    7: 'AI Group Shot 公主模板、2 張照片生成（16:05:29）GenAI_Feature_Generate 仍沒有 style。',
    9: 'Premium（Set to subscriber 開）下 AI Enhance Advanced › General 生成並儲存（16:18:45）只送 Photo_Result_Save，沒有 GenAI_Result_Save。',
    10: 'AI Art › Female › Cine Anime 生成：ArtisticAvatar_Result_Generate（16:06:41）仍沒有 free_quantity（多了 image_number），free_quantity 仍在 Generate_Status。',
    11: '「Ghost Step」已不在模板清單，改用 Halloween 的「Spooky Night」（Duration 10、Standard、Background Sound On，35 點）：ImageToVideo_Result_Generate（16:10:18）送 duration "10s"、quality "std"、used_style，沒有 model 與 bgm。這次沒有走到 Result_Save。',
    12: 'AI Photos › My Artwork › AI Art 結果 › Edit › 編輯室的 AI Edit Agent：AIEditAgent_Entry_Appear（16:11:22）仍送 from "AIPhoto"。',
    13: '20.20.0 上傳照片後多了「Now Supports Prompt-Tagged Images!」介紹（Try Now）；用鍵盤 @ 鍵手打「Make @image1 a watercolor painting」送出（16:13:38），image_tag_used 仍為 "false"（沒有出現標記選單；若標記要用別的控制項插入才算，reviewer 可再判斷）。',
    14: '「Joyful Twirl」不在這次的建議清單，改用「Fly Through the City」。20.20.0 點建議只會把隱藏 prompt 填進輸入框，按 Send 才送出（16:15:48）：request_text 是隱藏 prompt，不是標題；trigger_source welcome_suggestion_pool 正常。',
    15: '第 3 次免費聊天後再送出，出現 Free Chat Limit 對話框（Dialog_Appear 16:22:58）；點「Upgrade to Premium」（16:23:20）只送 Monetize_Subscription_Appear，沒有 AIEditAgent_Dialog_Click。× 有送 cta_type close。',
    16: 'AI Removal › Continue › 關掉電線移除對話框 › Smart Select › Box › Remove（16:28:00）：物件有被移除，但到 16:28:25 都沒有任何 [PHD-A] 紀錄。',
    17: 'Premium 下 Quick Actions › Presets › Outdoor 02 › ✓ › Save：Photo_Result_Save（16:31:04）仍沒有 used_quick_action_presets，仍送 used_quick_action_image_detection。',
    18: 'Premium 下儲存後在 Save & Share 點「Turn Into Video」（16:31:26）：開啟 Image to Video 介紹頁，之後沒有任何紀錄。',
    19: 'Launcher 捷徑第 2 頁 › Collage › happy holidays › 2 張照片 › Flip Horizontally／Flip Vertically（16:48:06–16:48:15，畫面有翻轉）：沒有任何 Collage 事件；之後點 Adjustments 才送 Collage_Feature_Appear adjust。',
    20: 'Batch Editing › 3 張 › Crop & Rotate › Rotate › All › ✓（16:44:40）：BatchEdit_Feature_Apply 仍送 apply_to_all "TRUE"；同版 is_customize 仍送 "FALSE"。',
    21: 'Camera › Vibrant 02 › Lipstick Coral 01 › 拍照（16:45:46）：同一毫秒送出 2 次 Photo_Result_Save，used_features 分別是字串 camera_filter 與 camera_reshape。',
    22: 'My Artwork › Video › 10 秒的「Spooky Night」（RC-a 產生）› Save & Share › Add Sticker › 笑臉 › Export（16:55:25）：Video_Result_Save 送 video_duration "10042"（毫秒），應為 10。',
    23: 'Launcher 皇冠（16:34:03）、Mine「Upgrade Now」（16:36:43）的 Monetize_Subscription_Appear 都沒有 iap_layout，也沒有 sku；20.20.0 新的特賣彈窗（16:22:10，feature sale_promo_popup）帶 sku，但仍沒有 iap_layout。',
    24: '皇冠 › × › Settings › Image Quality Settings › Ultra HD ›「Use Ultra HD」（16:40:07）：仍送 feature "hight_quality"、room "launcher"、from "Launcher_IAPicon"（沿用 16:39:08 點皇冠的 from）。',
    25: 'Edit › 人像 › Enhance › AI Enhance › Standard › Enhance › ✓（16:42:38）：付費牆仍送 iap_trigger_by "PaidStyleApplied"；同一份 log 裡 Edit Agent 付費牆送 "Paid style applied"。',
    26: '從 Launcher 頂部 banner「Swipe Collages」進入（SwipeCollage_Room_Appear from Launcher_TopBanner）› Year-end Recap › 付費模板 › Background › Texture › 皇冠材質（16:49:48）：付費牆仍送 from "collage"。',
    27: 'Mine › credit-center 圖示（16:52:39）沒有 CreditCenter_View_Appear；每日 Claim（+3）只送 Credit_Free_Claim；「Visit our YouTube」Earn › 返回後入帳 +2，沒有 CreditCenter_Task_Claim。整份 log 沒有任何 CreditCenter_*。',
    28: 'Premium 下 VIP Benefit 頁只送 VIPBenefit_View，20.20.0 變成每次啟動送一次（16:29:51、16:32:06）；捲到底、點 AI Creative Studio banner、返回、「View more features」都沒有 Item_Appear／Scroll／Item_Tap。',
    29: 'Image to Video › credit (+)（16:51:20）：Monetize_Credit_Appear 仍沒有 sku；Buy（16:51:40）與 Pay（取消 Play 測試付款，status failed）都帶 phd_50_credit_freeuser。沒有購買。',
}


def jpg(src, dst):
    im = Image.open(src)
    if im.width > 1080:
        im = im.resize((1080, round(im.height * 1080 / im.width)))
    im.convert('RGB').save(dst, quality=82)


def results_actual():
    import csv
    with open(os.path.join(RC, 'results.csv'), encoding='utf-8-sig') as fh:
        rows = list(csv.DictReader(fh))
    out = {}
    for r in rows:
        for iss in r['Phase'].split():
            out[int(iss[-2:])] = (r['ID'], r['Actual'])
    return out


def sub1(text, old, new, n):
    if old not in text:
        sys.exit(f'entry {n}: text not found: {old[:60]!r}')
    return text.replace(old, new)


def renumber(lines_en):
    return [f'{i}. {s}' for i, s in enumerate(lines_en, 1)]


def convert(n, block, actual):
    tc, act = actual[n]
    slug = re.search(rf'\{{{re.escape(OV)}_evt{n:02d}_([a-z0-9_]+?)(?:_\d)?\.jpg\}}', block).group(1)
    # header line
    if n in TITLE:
        block = sub1(block, *TITLE[n], n)
    if n in TITLE_EN_EXTRA:
        block = sub1(block, *TITLE_EN_EXTRA[n], n)
    block = sub1(block, f'**Reproduce:** 3/3' if n == 16 else '**Reproduce:** 1/1', '**Reproduce:** 1/1', n)
    block = sub1(block, f'**Verified on:** {OV}.90201950', f'**Verified on:** {NV}.{NB} (recheck 2026-12-17, Pixel 8a)', n)
    block = sub1(block, '> **QA note — not pasted into eBug.** ',
                 f'> **QA note — not pasted into eBug.** Recheck 2026-12-17 on {NV}.v{NB} (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, {tc}): {act} — R1 on {OV} (S23): ', n)
    # Short Description
    sd = re.search(r'\*\*Short Description:\*\*\s*\n\s*```\n(.+?)\n```', block, re.S)
    short = sd.group(1).replace(f'PHD-A {OV} - ', f'PHD-A {NV} - ')
    for a, b in SHORT.get(n, []):
        short = sub1(short, a, b, n)
    if len(short) > 140:
        sys.exit(f'entry {n}: Short Description {len(short)} chars')
    block = block[:sd.start(1)] + short + block[sd.end(1):]
    # Description
    m = re.search(r'\*\*Description:\*\*\s*\n\s*```\n(.+?)\n```', block, re.S)
    desc = m.group(1)
    head, rest = desc.split('\n\nResult:\n', 1)
    if n in STEPS:
        steps = ['Launch the APP', 'Watch adb logcat filtered on [PHD-A][UMA]'] + [e for e, _ in STEPS[n]]
        head = 'Repro Steps:\n' + '\n'.join(renumber(steps))
    res, rest2 = rest.split('\n\nExpect Result:\n', 1)
    rl = res.split('\n')  # [english, 摘要, cites]
    if n in RESULT:
        rl[0] = RESULT[n][0]
        if RESULT[n][1]:
            rl[1] = '摘要：' + RESULT[n][1]
    # evidence
    d = os.path.join(IMGROOT, f'{n:02d}_ISS-EVT-{n:02d}')
    os.makedirs(d)
    files = []
    imgs = IMGS[n]
    for j, s in enumerate(imgs, 1):
        name = f'{NV}_evt{n:02d}_{slug}' + (f'_{j}' if len(imgs) > 1 else '') + '.jpg'
        jpg(os.path.join(RC, 'screenshots', s), os.path.join(d, name))
        files.append(name)
    logname = f'{NV}_evt{n:02d}_{slug}_log.txt'
    with open(os.path.join(RC, 'excerpts', f'ISS-EVT-{n:02d}.txt'), encoding='utf-8') as fh:
        ex = fh.read()
    for p, r in SCRUB:
        ex = p.sub(r, ex)
    with open(os.path.join(d, logname), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(f'PhotoDirector {NV}.v{NB} (90202000), Google Pixel 8a / Android 16, recheck 2026-12-17 (runs/2026-12-17-recheck-20.20.0), {tc}, ISS-EVT-{n:02d}\n')
        fh.write(ex if ex.endswith('\n') else ex + '\n')
    files.append(logname)
    rl[2] = ' '.join('{' + f + '}' for f in files)
    ex_, note = rest2.split('\n\nNote:\n', 1)
    el = ex_.split('\n')
    if n in EXPECT:
        el[0] = EXPECT[n][0]
        el[1] = '摘要：' + EXPECT[n][1]
    note = sub1(note, OLD_DEV, NEW_DEV, n)
    if n == 18:
        note = sub1(note, 'Free account', PREM_EN, n)
    desc = head + '\n\nResult:\n' + '\n'.join(rl) + '\n\nExpect Result:\n' + '\n'.join(el) + '\n\nNote:\n' + note
    for line in (rl[0], el[0]):
        if len(line) > 120:
            sys.exit(f'entry {n}: line {len(line)} chars: {line}')
    block = block[:m.start(1)] + desc + block[m.end(1):]
    block = sub1(block, f'`{OLDNAME}_images/{n:02d}_ISS-EVT-{n:02d}/`', f'`{NEWNAME}_images/{n:02d}_ISS-EVT-{n:02d}/`', n)
    # 中文 block
    zh_at = block.index('**中文')
    zh = block[zh_at:]
    if n in TITLE_ZH:
        zh = sub1(zh, *TITLE_ZH[n], n)
    if n in STEPS:
        zsteps = ['啟動 APP', '監看 adb logcat，過濾 [PHD-A][UMA]'] + [z for _, z in STEPS[n]]
        zm = re.search(r'> 重現步驟：\n((?:> \d+\. .*\n)+)', zh)
        zh = zh[:zm.start(1)] + ''.join(f'> {i}. {s}\n' for i, s in enumerate(zsteps, 1)) + zh[zm.end(1):]
    if n in RESULT:
        zh = re.sub(r'(?m)^> 結果：.*?。見截圖與 log 摘錄。$', lambda _: f'> 結果：{RESULT[n][2]}見截圖與 log 摘錄。', zh, count=1)
    if n in EXPECT:
        zh = re.sub(r'(?m)^> 預期結果：.*$', lambda _: f'> 預期結果：{EXPECT[n][2]}', zh, count=1)
    zh = sub1(zh, OLD_DEV, NEW_DEV, n)
    if n == 18:
        zh = sub1(zh, 'Free 帳號', PREM_ZH, n)
    zh = sub1(zh, '> 實際情況：\n', f'> 實際情況：\n> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** {RC_ZH[n]}\n> - 以下為 R1（20.19.5，S23）紀錄：\n', n)
    block = block[:zh_at] + zh
    return block, short


def main():
    src = os.path.join(OLDDIR, OLDNAME + '.md')
    txt = open(src, encoding='utf-8').read()
    if os.path.isdir(IMGROOT):
        shutil.rmtree(IMGROOT)
    os.makedirs(IMGROOT)
    actual = results_actual()
    parts = re.split(r'(?m)^(?=## \d+\. )', txt)
    head = parts[0]
    tailsplit = re.split(r'(?m)^(?=# Not raised)', parts[-1])
    entries = parts[1:-1] + [tailsplit[0]]
    tail = tailsplit[1]
    shorts = {}
    out = []
    for blk in entries:
        n = int(re.match(r'## (\d+)', blk).group(1))
        if n in HELD:
            reason = ('HELD 2026-12-17 (user): not filed — could not be reached on 20.20.0 (no New Content dialog on 5 cold launches, '
                      'no Launcher_ContentDialog_* line; CMS-fed), so it is not verified on TR261216-0065\'s build. Text and evidence below are R1 (20.19.5, S23). '
                      if n == 4 else 'HELD by the reviewer (decisions.md, F-8): not filed, not rechecked on 20.20.0. Text and evidence below are R1 (20.19.5, S23). ')
            blk = blk.replace('> **QA note — not pasted into eBug.** ', '> **QA note — not pasted into eBug.** ' + reason, 1)
            blk = blk.replace(f'`{OLDNAME}_images/', f'`{NEWNAME}_images/')
            shutil.copytree(os.path.join(OLDDIR, OLDNAME + '_images', f'{n:02d}_ISS-EVT-{n:02d}'),
                            os.path.join(IMGROOT, f'{n:02d}_ISS-EVT-{n:02d}'))
            out.append(blk)
            continue
        blk, short = convert(n, blk, actual)
        shorts[n] = short
        out.append(blk)
    lines = head.split('\n')
    lines[0] = f'# Event tracking (Android) — eBug drafts, round R1 (table v1), PhotoDirector {NV} build {NB}'
    head = '\n'.join(lines)
    head = head.replace('**Status:** drafts only', (
        f'**Recheck:** moved to {NV}.v{NB} on 2026-12-17 (user): every entry was rechecked on TR261216-0065\'s build '
        f'(R2, PhotoDirector Mobile for Android {NV}.v{NB}, versionCode 90202000) on a Google Pixel 8a / Android 16, Test Server, '
        f'run `library/phd/event-tracking/android/runs/2026-12-17-recheck-20.20.0/` (report.md, results.csv, excerpts/): 27 still reproduce, '
        f'ISS-EVT-04 could not be reached (held), ISS-EVT-08 held by the reviewer and not rechecked. Bodies, evidence (recheck screenshots and UMA excerpts) '
        f'and values are the 20.20.0 ones; the R1 (20.19.5, S23) text stays in each QA note and 中文 block, and the 20.19.5 drafts are in `_20.19.5/`.\n\n'
        f'**Status (R1, 2026-12-15):** drafts only'), 1)
    with open(os.path.join(BATCH, NEWNAME + '.md'), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(head + ''.join(out) + tail)
    # decisions.md: re-version the Short Description column, F-4 held
    dpath = os.path.join(BATCH, 'decisions.md')
    dl = open(dpath, encoding='utf-8').read().split('\n')
    for i, l in enumerate(dl):
        m = re.match(r'^\| F-(\d+) \| (ISS-EVT-\d+) \|', l)
        if not m:
            continue
        n = int(m.group(1))
        c = l.split(' | ')
        if n in shorts:
            c[6] = shorts[n]
        elif n == 4:
            c[5] = 'hold'
            c[6] = c[6]
        dl[i] = ' | '.join(c)
    txtd = '\n'.join(dl).rstrip('\n') + '\n'
    if '2026-12-17 user (move to 20.20.0)' not in txtd:
        txtd += ('2026-12-17 user (move to 20.20.0): file on TR261216-0065 (PhotoDirector Android 20.20.0.v202612161943, R2) after a recheck on that build; '
                 'Account WILLY_WU, Method API, Source tag [AIAgent]. Short Descriptions re-versioned to 「PHD-A 20.20.0 - …」 with only the values the recheck '
                 'saw change (F-11 duration "10s", F-22 "10042", F-23 sku now sent by the sale popup). F-4 = hold: not reachable on 20.20.0 '
                 '(no New Content dialog), not verified on the TR\'s build. F-8 stays hold. Sev / Belong / Type unchanged. The 20.19.5 table is in `_20.19.5/decisions.md`.\n')
    open(dpath, 'w', encoding='utf-8', newline='\n').write(txtd)
    print(f'{len(shorts)} entries re-versioned -> {NEWNAME}.md')


if __name__ == '__main__':
    main()

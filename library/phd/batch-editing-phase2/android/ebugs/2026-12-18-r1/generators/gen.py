# gen.py: writes the R1 eBug drafts of Batch Editing Phase 2 (Android, 20.20.0) and copies each entry's files.
# Usage (repo root): python -I library/phd/batch-editing-phase2/android/ebugs/2026-12-18-r1/generators/gen.py
# Reads the run folder runs/2026-12-18-r1 (screenshots, logs); writes the draft .md and its _images/<NN>_<ISS>/
# folders beside this folder. Re-running rewrites both (boxed frames are re-applied by make_filing_sheets.py
# afterwards, see boxes.json).
import os, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
BATCH = os.path.dirname(HERE)
FEAT = os.path.normpath(os.path.join(BATCH, '..', '..'))
RUN = os.path.join(FEAT, 'runs', '2026-12-18-r1')
V = '20.20.0'
DATE = '20261218'
NAME = f'{DATE}_eBug_drafts_Batch-Editing-Phase-2_{V}'
IMG = os.path.join(BATCH, NAME + '_images')
PM = 'https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id='
DS = 'https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id='
PMSRC = 'Batch Edit 27 1M PM Figma (page 584:2617)'
DEVICE = 'Device: Samsung Galaxy S23 / Android 16'


def link(board, what, node, src=PMSRC, base=PM):
    return f'Spec Link: {src}, {board} board ({what}) -\n{base}{node}'


def log_excerpt(path, src_rel, header, pred):
    src = os.path.join(RUN, src_rel)
    keep = []
    with open(src, encoding='utf-8', errors='replace') as f:
        for line in f:
            if pred(line):
                keep.append(line.rstrip('\n'))
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(header + keep) + '\n')


LOGS = {
    'LOG:tc087': ('logs/R1-d-20261218-194502/logcat-live.txt',
                  ['# logcat excerpt, run 2026-12-18-r1, TC-087 (PhotoDirector 20.20.0, Galaxy S23). One Getty background picked at',
                   '# 19:38:28 and applied to 12 photos with 「All」, ✓ and Batch Save: the only Stock_Usage line in the capture is the pick.'],
                  lambda l: ('19:38:2' in l or '19:38:3' in l) and ('[PHD-A][Analytics]' in l or 'Stock_Usage' in l or 'addTrackingGetty' in l)),
    'LOG:tc088': ('logs/R1-e-20261218-200147/logcat-live.txt',
                  ['# logcat excerpt, run 2026-12-18-r1, TC-088 (PhotoDirector 20.20.0, Galaxy S23, Free tier). Every [PHD-A][Analytics]',
                   '# line from the Getty pick (19:50:56) to 「All」 with a Pexels background (19:52:33): no Monetize line at 「All」.'],
                  lambda l: any(t in l for t in ('19:50:5', '19:51:', '19:52:0', '19:52:1', '19:52:2', '19:52:3')) and '[PHD-A][Analytics]' in l and 'Photo_Tab_Appear' not in l),
}

E = []

E.append(dict(iss='ISS-BEP-01', title='Removing the last-but-one photo asks 「Only 1 photo left」 and shows no switch toast', cls='Functional', sev='S3', owner='RD',
  step='TC-013 (step 5), TC-018', rep='2/2 (main screen and Adjustments room)',
  qa='TC-013: batch of 3 (Set01), photo 1 Square, photo 3 removed, then photo 2: the unspecced dialog 「Only 1 photo left」 / 「Continue editing this photo in Single Photo mode to access more tools? Your current edits will be applied to the photo.」 / 「Continue in Single Edit」 / 「Stay in Batch Edit」 shows; 「Continue in Single Edit」 opens the single Edit Room with the Square crop kept, but no 「Switched to single photo editing」 toast (waitfor 8 s; 0 toast lines in the log). TC-018 the same from the Adjustments room (Exposure kept, applied as ✓). 「Stay in Batch Edit」 (a one-photo batch) is not covered by any row and was not pressed (O-1). Whether the dialog is a late spec change is for RD/PM; the missing toast is a defect either way.',
  sd='Batch_Editing: Removing down to 1 photo asks 「Only 1 photo left」 and shows no switch toast', tag='',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 2 photos', 'Tap 「Next」', 'Long-press a thumbnail', 'Tap × on photo 2', 'Tap 「Remove」', 'Tap 「Continue in Single Edit」', 'Check the result'],
  res='「Remove」 opens an 「Only 1 photo left」 dialog, and single editing opens with no switch toast.',
  res_zh='刪到剩 1 張時先跳「Only 1 photo left」對話框，切到單張編輯後沒有提示 toast。',
  exp='Removing down to 1 photo opens the single-photo Edit Room at once with the toast 「Switched to single photo editing」.',
  exp_zh='刪到剩 1 張直接進單張編輯，並顯示「Switched to single photo editing」。',
  spec='「Switched to single photo editing」',
  links=[link('Spec - UI, delete', 'D1-05, D1-16, D1-17: 2 left → single Edit Room with the toast', '703-9077'),
         link('Spec - Flow, delete', 'flow arrow Remove (2 left) → single Edit Room', '703-9056')],
  files=[('screenshots/TC-013-4.png', 'bep01_only_1_photo_left_dialog.png'), ('screenshots/TC-013-6.png', 'bep01_single_edit_no_toast.png')]))

E.append(dict(iss='ISS-BEP-02', title='Background Art 「All」 does not skip photos with no subject', cls='Functional', sev='S3', owner='RD',
  step='TC-086', rep='1/1',
  qa='Batch of 12 from album SpecAgentP2: 10 people photos and two plain-gradient stand-ins (1537x2049, no subject) at positions 3 and 7. 「Detecting subjects n / 12」 ran on entry with no message about 3 or 7. Fireworks on photo 1, 「All」 → 「Applied to 11 photos」 (not the skip toast); thumbnails 3 and 7 have no red !; photo 3 got dark blurred patches at its corners, photo 7 faint fireworks through a soft whole-frame mask. Log: no skip / no-subject line (only NativeDump SetMaskSource per photo). The board notes RD feasibility of the skip as still to be confirmed (D1-04): the reviewer may hold this until RD answers.',
  sd='Batch_Editing: Background Art 「All」 does not skip photos with no subject', tag='',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 12 photos where photos 3 and 7 have no person or object', 'Tap 「Next」', 'Tap 「Background」', 'Tap a background', 'Tap 「All」', 'Check thumbnails 3 and 7'],
  res='「All」 puts the background on the no-subject photos 3 and 7 too; no skip toast and no red ! on their thumbnails.',
  res_zh='無主體的第 3、7 張也被套上背景，沒有略過提示也沒有紅色 !。',
  exp='Photos with no subject stay unchanged, their thumbnails show a red !, and a skip toast names how many were skipped.',
  exp_zh='無主體的照片保持原樣、縮圖顯示紅色 !，並提示略過張數。',
  spec='「2 photos skipped: no subject detected」',
  links=[link('Spec - UI, Background Art', 'D1-04: no subject → unchanged, red !, skip toast', '596-2356'),
         link('Spec - Flow', 'flow arrow Background Art 「All」 → skipped photos marked !', '606-1938')],
  files=[('screenshots/TC-086-2.png', 'bep02_all_applied_no_skip_toast.png'), ('screenshots/TC-086-p3.png', 'bep02_photo3_changed.png')]))

E.append(dict(iss='ISS-BEP-03', title='Batch Edit Discard Dialog keep button reads 「Keep」, not 「Keep Editing」', cls='UX', sev='S4', owner='RD',
  step='TC-094 (step 1)', rep='1/1',
  qa='Batch of 12, photo 1 Square crop, photo 3 removed; Home → 「Discard changes?」 / 「Your edits to these photos will be lost.」 / 「Keep」 / 「Discard」 (red, right). Title, message and Discard match; 「Keep」 returns to the room as it was and 「Discard」 goes to the Launcher with nothing saved (both pass). The feature-room dialog reads 「Keep Editing」 (O-10), so the two Discard dialogs differ in label and button order.',
  sd='Batch_Editing: Batch Edit Discard Dialog keep button reads 「Keep」, not 「Keep Editing」', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 12 photos', 'Tap 「Next」', 'Tap 「Crop & Rotate」', 'Tap 「Square」', 'Tap ✓', 'Tap Home', 'Check the dialog buttons'],
  res='The Discard Dialog\'s keep button reads 「Keep」.',
  res_zh='Batch Edit 的放棄對話框保留按鈕寫「Keep」。',
  exp='The keep button reads 「Keep Editing」, as in the spec and the feature-room Discard Dialog.',
  exp_zh='保留按鈕應為「Keep Editing」。',
  spec='「Keep Editing」',
  links=[link('Spec - Flow, delete', 'D1-06: Home (edited) → Discard Dialog, 「Keep Editing」', '703-4440')],
  files=[('screenshots/TC-094-2.png', 'bep03_keep_label.png')]))

E.append(dict(iss='ISS-BEP-04', title='Launcher shortcut reads 「Batch Editing」 and sits before 「AI Removal」', cls='UX', sev='S4', owner='RD',
  step='TC-002 (step 1)', rep='1/1',
  qa='Features grid page 1: Camera, AI Edit Agent, Image to Video, AI Creative Studio / Batch Editing (own icon, NEW), AI Removal, Swipe Collage, Reel Creator; 「Beautify」 is on page 2. Step 2 passes: the shortcut opens the picker on 「Batch」. The grid order may come from server config (Test Server), so the reviewer may drop the position part. R-242: the feature keeps the name 「Batch Edit」.',
  sd='Batch_Editing: Launcher shortcut reads 「Batch Editing」, not 「Batch Edit」', tag='[UX]',
  steps=['Launch the APP', 'Look at the Launcher 「Features」 grid', 'Check the Batch shortcut'],
  res='The shortcut reads 「Batch Editing」, first in the second row before 「AI Removal」.',
  res_zh='捷徑名稱為「Batch Editing」，位置在「AI Removal」之前。',
  exp='The shortcut reads 「Batch Edit」, in the second row between 「AI Removal」 and 「Beautify」.',
  exp_zh='捷徑應為「Batch Edit」，位於「AI Removal」與「Beautify」之間。',
  spec='「Batch Edit」',
  links=[link('Launcher', 'the Batch Edit shortcut', '225-3699', src='Batch Edit Design Figma', base=DS),
         link('Spec - Flow, entry', 'D0-01: the feature keeps the name 「Batch Edit」', '594-1047')],
  files=[('screenshots/TC-002-1.png', 'bep04_launcher_grid.png')]))

E.append(dict(iss='ISS-BEP-05', title='Filter room Reset clears only the current photo after 「All」', cls='UX', sev='S3', owner='PM',
  step='TC-041 (step 2)', rep='1/1',
  qa='Q-27 (open since REQ-028: Reset is one history step, its reach 「清除範圍還要再詢問」). Vintage › 「Spotlight Colors 01」 on photo 1, 「All」 (「Applied to 11 photos」); Reset clears photo 1 only (Reset disabled, 「All」 normal again); photos 2–12 keep the filter. Undo brings it back in one step (pass). Proposed: keep the current-photo reach, since each photo keeps its own Undo / Redo on the main screen; the alternative is one Reset for the whole room.',
  sd='Batch_Editing: Filter room Reset clears only the current photo after 「All」', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 12 photos', 'Tap 「Next」', 'Tap 「Filter」', 'Tap 「Vintage」', 'Tap 「Spotlight Colors 01」', 'Tap 「All」', 'Tap Reset', 'Check photos 1 and 5'],
  res='After 「All」, Reset clears the filter from photo 1 only; photos 2–12 keep it.',
  res_zh='套用全部後按 Reset，只清除目前這張，其他照片保留濾鏡。',
  exp='Proposal: Reset clears only the current photo, as 20.20.0 does; the spec states the reach (PM to confirm).',
  exp_zh='建議：Reset 只清除目前照片，並寫入規格（請 PM 確認）。',
  spec='',
  links=[link('Spec - UI, room', 'DR-03: one Undo / Redo / Reset history per room; 清除範圍還要再詢問', '596-2356')],
  files=[('screenshots/TC-041-2.png', 'bep05_reset_photo1_only.png')]))

E.append(dict(iss='ISS-BEP-06', title='System Back with the Text menu open leaves Batch Edit Room', cls='UX', sev='S3', owner='PM',
  step='TC-051', rep='1/1',
  qa='Q-11 (system Back not specified). Main screen, 「Text」 opens the Text / Text Bubble menu; system Back went straight back to the photo picker (12 photos still ticked), no dialog (no edit yet). The app-wide rule (R-170) is that Back does what the screen\'s own close does; the menu\'s own close is tapping outside it.',
  sd='Batch_Editing: System Back with the Text menu open leaves Batch Edit Room', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 12 photos', 'Tap 「Next」', 'Tap 「Text」', 'Press system Back', 'Check the result'],
  res='System Back with the Text / Text Bubble menu open leaves Batch Edit Room for the photo picker.',
  res_zh='開著 Text 選單按系統返回，直接離開 Batch Edit 回到選圖頁。',
  exp='Proposal: system Back closes the Text menu and stays in Batch Edit Room (PM to confirm).',
  exp_zh='建議：系統返回先關閉 Text 選單，停留在 Batch Edit（請 PM 確認）。',
  spec='',
  links=[link('Spec - Flow, text', 'DR-01c: 「Text」 opens the Text / Text bubble menu; Back not drawn', '594-1047')],
  files=[('screenshots/TC-049-menu.png', 'bep06_text_menu_open.png'), ('screenshots/TC-051-after.png', 'bep06_after_back_picker.png')]))

E.append(dict(iss='ISS-BEP-07', title='✕ in an untouched Text Room opens the Discard Dialog', cls='UX', sev='S4', owner='PM',
  step='TC-065', rep='3/3 (4-photo batch, 12-photo batch, Text Bubble room)',
  qa='Opening 「Text」 › 「Text」 adds a default 「Text here」 object by itself (selected, Undo enabled), so ✕ right away shows 「Discard changes?」 / 「Changes made in this tool will be lost.」 / 「Discard」 / 「Keep Editing」 (O-8). The spec rule (D1-07) is that ✕ with no edit returns at once; whether the placeholder counts as an edit is not stated. The Sticker Room adds nothing and returns at once.',
  sd='Batch_Editing: ✕ in an untouched Text Room opens the Discard Dialog', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 4 photos', 'Tap 「Next」', 'Tap 「Text」', 'Tap 「Text」 in the menu', 'Tap ✕', 'Check the result'],
  res='✕ in a Text Room with only its auto-added 「Text here」 opens the Discard Dialog.',
  res_zh='未編輯的 Text Room 按 ✕ 仍跳出放棄對話框（因自動加入 Text here）。',
  exp='Proposal: ✕ returns to Batch Edit Room at once when the only change is the auto-added placeholder (PM to confirm).',
  exp_zh='建議：只有預設文字時按 ✕ 直接返回（請 PM 確認）。',
  spec='',
  links=[link('Spec - UI, delete', 'D1-07: ✕ with no edit returns at once; after an edit the Discard Dialog', '596-2356')],
  files=[('screenshots/TC-065-1.png', 'bep07_discard_on_untouched_room.png')]))

E.append(dict(iss='ISS-BEP-08', title='Sticker 「All」 keeps the other photos\' committed objects', cls='UX', sev='S3', owner='PM',
  step='TC-074 (step 3)', rep='1/1',
  qa='① Sky text committed in the Text Room (✓ › 「Save changes?」 「All the items will merge into one image and cannot be modified again.」 › 「Yes」), ② pink star committed in the Sticker Room; Sticker Room on ①: gold star, deselect, 「All」 (「Applied to 3 photos」): ② shows its own pink star plus the gold star and no Sky text. The ✓ dialog merges objects into the photo, so 「All」 copies only the current visit\'s objects. The spec (DR-04c, DR-04e) says the whole layer replaces the other photo\'s whole set.',
  sd='Batch_Editing: Sticker 「All」 keeps the other photos\' committed objects', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 4 photos', 'Tap 「Next」', 'Tap 「Sticker」', 'Tap thumbnail 2', 'Tap a sticker', 'Tap ✓', 'Tap 「Yes」', 'Tap 「Sticker」', 'Tap a different sticker on photo 1', 'Tap an empty area', 'Tap 「All」', 'Tap thumbnail 2'],
  res='Photo 2 keeps its own committed sticker and gets photo 1\'s new one; the set is not replaced.',
  res_zh='第 2 張保留已確認的貼圖並多了第 1 張的新貼圖，未整組取代。',
  exp='Proposal: the spec says 「All」 copies only this visit\'s objects; objects merged by ✓ stay (PM to confirm).',
  exp_zh='建議：規格註明「All」只複製本次加入的物件，已合併的保留（請 PM 確認）。',
  spec='',
  links=[link('Spec - UI, text', 'DR-04c, DR-04e: the whole layer replaces the other photos\' set', '596-2356')],
  files=[('screenshots/TC-074-3.png', 'bep08_photo2_after_all.png')]))

E.append(dict(iss='ISS-BEP-09', title='Background Art Room has no 「Favorites」 / 「Teens」 and no ⊕', cls='UX', sev='S4', owner='PM',
  step='TC-081', rep='1/1',
  qa='Room opens on photo 1 after 「Detecting subjects n / 12」 (O-12). Tabs Background / Template; categories Trending, Christmas, Holidays, Winter, … (server content, no Favorites or Teens); bottom bar ✕ / Undo / Redo / ✓, no ⊕; the first tile is a photo-add (custom background) icon. The category list is server content, so only the ⊕ part may be a defect: PM decides whether the board or the app is right.',
  sd='Batch_Editing: Background Art Room has no ⊕ and no 「Favorites」 category', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 12 photos of people', 'Tap 「Next」', 'Tap 「Background」', 'Check the categories and the bottom bar'],
  res='No 「Favorites」 or 「Teens」 category, and the bottom bar is ✕ / Undo / Redo / ✓ with no ⊕.',
  res_zh='沒有 Favorites／Teens 分類，底部列沒有 ⊕。',
  exp='Proposal: the board follows the app (server categories, Undo / Redo, the photo-add tile instead of ⊕) (PM to confirm).',
  exp_zh='建議：規格依 App 現況更新（請 PM 確認）。',
  spec='',
  links=[link('Spec - UI, Background Art', 'the room layout: Favorites, Teens, ✕ ⊕ ✓', '596-2356')],
  files=[('screenshots/TC-081-2.png', 'bep09_room_layout.png')]))

E.append(dict(iss='ISS-BEP-10', title='Background Art blocks the screen about 14 s detecting subjects on entry', cls='UX', sev='S3', owner='PM',
  step='TC-083', rep='3/3 (every entry, also after Discard)',
  qa='Q-25 (「⭐ waiting time?」). 「Background」 on a 12-photo batch: blocking overlay 「Detecting subjects n / 12」 + progress bar + 「Please do not leave this page or quit the app.」 from about 1 s to 15 s (recording TC-083-wait.mp4, the counter moves every 1–2 s), then the room; 「All」 is instant. ✓ shows another overlay 「Applying n / 12」 (~15 s). Over the 10 s QA limit for a wait with animation. Neither overlay is drawn (O-12).',
  sd='Batch_Editing: Background Art blocks the screen about 14 s detecting subjects on entry', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 12 photos of people', 'Tap 「Next」', 'Tap 「Background」', 'Wait until the room opens'],
  res='A blocking 「Detecting subjects n / 12」 overlay lasts about 14 s before the room opens.',
  res_zh='進入 Background Art 前先有約 14 秒的偵測主體遮罩。',
  exp='Proposal: the room opens at once and detection runs in the background, or the wait is under 10 s (PM to confirm).',
  exp_zh='建議：直接進入，背景逐張偵測；或等待少於 10 秒（請 PM 確認）。',
  spec='',
  links=[link('Spec - UI, Background Art', 'PM note 「⭐ waiting time?」', '596-2356')],
  files=[('screenshots/TC-081-1.png', 'bep10_detecting_overlay.png')]))

E.append(dict(iss='ISS-BEP-11', title='A stock background applied to 12 photos is logged as one use', cls='UX', sev='S3', owner='PM',
  step='TC-087 (step 3)', rep='1/1',
  qa='Q-30 (「套 N 張算 N 次」: counted against what?). Premium, batch of 12; a Getty background picked at 19:38:28 logs Photo_Feature_Apply {feature: getty} and one Stock_Usage (source GettyImagesFree); 「All」 (「Applied to 11 photos」), ✓ and Batch Save (「Saved 12 photos」, BatchEdit_Result_Save photo_count 12) add none: 1 use for 12 photos. Steps 1–2 pass.',
  sd='Batch_Editing: A stock background applied to 12 photos is logged as one Stock_Usage', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 12 photos of people', 'Tap 「Next」', 'Tap 「Background」', 'Tap the photo-add tile', 'Tap a Getty / iStock photo', 'Tap 「All」', 'Tap ✓', 'Tap Save', 'Check the app log'],
  res='One Stock_Usage is logged at the pick; 「All」, ✓ and the 12-photo save log none.',
  res_zh='套用 12 張 stock 背景，log 只記 1 次 Stock_Usage。',
  exp='Proposal: one Stock_Usage per photo saved with the stock background (12 here), 「套 N 張算 N 次」 (PM to confirm).',
  exp_zh='建議：依「套 N 張算 N 次」每張記一次（請 PM 確認）。',
  spec='「套 N 張算 N 次」',
  links=[link('Spec - UI, Background Art', 'DR-02d: 套 N 張算 N 次', '596-2356')],
  files=[('screenshots/TC-087-2.png', 'bep11_stock_on_all.png'), ('LOG:tc087', 'bep11_log.txt')]))

E.append(dict(iss='ISS-BEP-12', title='Free user is not stopped at 「All」 with a stock background', cls='UX', sev='S3', owner='PM',
  step='TC-088 (step 2)', rep='1/1',
  qa='Q-32 / DR-02c. Free tier (debug 「Set to subscriber」 off). The photo-add tile opens Stock › Getty / iStock (all crowned): the pick itself opens 「PhotoDirector Premium」 (Monetize_Subscription_Appear room media_picker), nothing applied. Pexels (no crowns): the photo applies, 「All」 → 「Applied to 11 photos」, ✓ saves to the main screen, no upgrade at any point. The board says stock images (Getty / iStock, Pexels) are Premium-only in batch and a Free user is blocked at 「All」. Photo 1 afterwards (Q-32): Getty — nothing kept; Pexels — kept on every photo.',
  sd='Batch_Editing: Free user is not stopped at 「All」 with a Pexels stock background', tag='[UX]',
  steps=['Launch the APP as a Free user', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 12 photos of people', 'Tap 「Next」', 'Tap 「Background」', 'Tap the photo-add tile', 'Tap 「Pexels」', 'Tap a photo', 'Tap 「All」', 'Check the result'],
  res='Free user: a Pexels background applies to all 12 with no upgrade; Getty opens the paywall at the pick, not at 「All」.',
  res_zh='免費用戶：Pexels 背景可套用全部不需升級；Getty 在選圖時即擋，不是在「All」。',
  exp='Proposal: every stock source (Getty / iStock and Pexels) opens the upgrade at 「All」 for a Free user (PM to confirm).',
  exp_zh='建議：免費用戶對所有 stock 來源在按「All」時跳升級（請 PM 確認）。',
  spec='',
  links=[link('Notice', 'DR-02c: stock images are Premium-only in batch; Free is blocked at 「All」', '594-1044'),
         link('Spec - UI, IAP', 'DR-02c: Background Art stock is the exception', '596-2356')],
  files=[('screenshots/TC-088-step1.png', 'bep12_getty_paywall_at_pick.png'), ('screenshots/TC-088-step2.png', 'bep12_pexels_applied_to_all.png'), ('LOG:tc088', 'bep12_log.txt')]))

E.append(dict(iss='ISS-BEP-13', title='Home after a removal alone goes to the Launcher with no Discard Dialog', cls='UX', sev='S4', owner='PM',
  step='TC-095', rep='1/1',
  qa='Q-33. Fresh batch of 12, no edit; long-press, × on photo 3, 「Remove」, 「Done」 (Undo / Redo disabled); Home → Launcher at once, no dialog. D1-14 says a removal is not an edit in the feature rooms; the flow 703:4440 starts Home from a batch with a photo removed and other edits. Proposed: keep it (a removal alone is not an edit), the same as the rooms.',
  sd='Batch_Editing: Home after a removal alone goes to the Launcher with no Discard Dialog', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 12 photos', 'Tap 「Next」', 'Long-press a thumbnail', 'Tap × on photo 3', 'Tap 「Remove」', 'Tap 「Done」', 'Tap Home', 'Check the result'],
  res='After removing a photo with no other edit, Home leaves for the Launcher with no Discard Dialog.',
  res_zh='只刪除照片未編輯時按 Home，直接回首頁沒有放棄對話框。',
  exp='Proposal: a removal alone is not an edit, so Home leaves at once, as in the feature rooms (D1-14) (PM to confirm).',
  exp_zh='建議：只刪除不算編輯，Home 直接離開（請 PM 確認）。',
  spec='',
  links=[link('Spec - Flow, delete', 'D1-06: Home (edited) → Discard Dialog', '703-4440')],
  files=[('screenshots/TC-095-2.png', 'bep13_launcher_after_home.png')]))

RELATED = {
  'ISS-BEP-05': 'Q-27', 'ISS-BEP-06': 'Q-11', 'ISS-BEP-10': 'Q-25', 'ISS-BEP-11': 'Q-30', 'ISS-BEP-12': 'Q-32', 'ISS-BEP-13': 'Q-33',
}

NOT_RAISED = [
  ('O-2', 'observation (finding)', 'Which photo a feature room opens on: no row states it; a row is added at the next draft'),
  ('O-3, O-9, O-13, O-18', 'observation (environment)', 'Gallery albums and stand-ins on the S23 (fixtures.md updated at the next draft)'),
  ('O-4, O-6, O-10, O-11', 'observation (tooling)', 'Recipes and dialog-button handling; not the app'),
  ('O-5, O-8, O-14 – O-17', 'observation (knowledge)', 'How the app behaves; parked in the knowledge inbox'),
  ('O-7', 'observation (spec)', 'Text Room ✓ 「Save changes?」 merge dialog: folded into ISS-BEP-08\'s note; a row is added at the next draft'),
]

ROWMAP = [
  ('TC-002', 'Fail', 'defect', '4. ISS-BEP-04'),
  ('TC-013', 'Fail', 'defect', '1. ISS-BEP-01'),
  ('TC-018', 'Fail', 'defect', 'merged into 1. ISS-BEP-01'),
  ('TC-041', 'Fail', 'question', '5. ISS-BEP-05 (Q-27)'),
  ('TC-051', 'Fail', 'question', '6. ISS-BEP-06 (Q-11)'),
  ('TC-065', 'Fail', 'question', '7. ISS-BEP-07'),
  ('TC-074', 'Fail', 'question', '8. ISS-BEP-08'),
  ('TC-081', 'Fail', 'question', '9. ISS-BEP-09'),
  ('TC-083', 'Fail', 'question', '10. ISS-BEP-10 (Q-25)'),
  ('TC-086', 'Fail', 'defect', '2. ISS-BEP-02'),
  ('TC-087', 'Fail', 'question', '11. ISS-BEP-11 (Q-30)'),
  ('TC-088', 'Fail', 'question', '12. ISS-BEP-12 (Q-32)'),
  ('TC-094', 'Fail', 'defect', '3. ISS-BEP-03'),
  ('TC-095', 'Fail', 'question', '13. ISS-BEP-13 (Q-33)'),
  ('O-1', 'observation', 'spec', 'folded into 1. ISS-BEP-01'),
  ('O-2', 'observation', 'finding', 'not raised (row added next draft)'),
  ('O-3', 'observation', 'environment', 'not raised (fixtures)'),
  ('O-4', 'observation', 'tooling', 'not raised (recipes)'),
  ('O-5', 'observation', 'knowledge', 'not raised (knowledge inbox)'),
  ('O-6', 'observation', 'tooling', 'not raised (dialog buttons pressed by id)'),
  ('O-7', 'observation', 'spec', 'folded into 8. ISS-BEP-08'),
  ('O-8', 'observation', 'knowledge', 'folded into 7. ISS-BEP-07; knowledge inbox'),
  ('O-9', 'observation', 'environment', 'not raised (fixtures)'),
  ('O-10', 'observation', 'tooling', 'folded into 3. ISS-BEP-03'),
  ('O-11', 'observation', 'tooling', 'not raised (scrollto over the canvas)'),
  ('O-12', 'observation', 'spec', 'folded into 10. ISS-BEP-10'),
  ('O-13', 'observation', 'environment', 'not raised (fixtures)'),
  ('O-14', 'observation', 'knowledge', 'folded into 11. ISS-BEP-11; knowledge inbox'),
  ('O-15', 'observation', 'knowledge', 'folded into 12. ISS-BEP-12; knowledge inbox'),
  ('O-16', 'observation', 'knowledge', 'not raised (knowledge inbox)'),
  ('O-17', 'observation', 'knowledge', 'not raised (knowledge inbox)'),
  ('O-18', 'observation', 'environment', 'not raised (fixtures)'),
]


def build():
    if os.path.isdir(IMG):
        shutil.rmtree(IMG)
    out = []
    out.append(f'# Batch Editing Phase 2 (Android) — eBug drafts, run R1 (table v2), PhotoDirector {V} build 90202000\n')
    out.append('**Source:** spec-agent-v2 run `library/phd/batch-editing-phase2/android/runs/2026-12-18-r1/` — phase R1 of draft `drafts/20261202-162746` (table v2, 100 rows), 2026-12-18 18:05 → 20:07 on Samsung Galaxy S23 (Android 16) through Appium / UiAutomator2, Test Server, Premium through the debug 「Set to subscriber」 switch (KP-131), Free for the paid-content rows. Build 20.20.0.v202612161943 (versionCode 90202000) from TR261216-0065. Tally: 86 Pass, 14 Fail, 0 Blocked, 0 Not run.\n')
    out.append('**Status:** nothing filed, uploaded or commented. TR for this build: TR261216-0065 (named by the user for the run). Dedupe: `dedupe.txt` (PhotoDirector Mobile for Android pool only, per OS).\n')
    out.append('Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), a red-boxed image on every entry, the logcat excerpt on the tracking entries, no video. PhotoDirector tags: Functional untagged, `[AIAgent][UX]` for what other products tag [UI] (any owner); open questions go to PM with a proposal. The ISS-ID, not the number, identifies an entry.\n')
    rd = sum(1 for e in E if e['owner'] == 'RD')
    out.append(f'**What is drafted:** {len(E)} entries (ISS-BEP-01…{len(E):02d}) from 14 Fail rows and their observations: {rd} to RD, {len(E) - rd} to PM.\n')
    out.append('Legend — Class: Functional / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.\n\n---\n')
    for n, e in enumerate(E, 1):
        nn = f'{n:02d}'
        folder = os.path.join(IMG, f'{nn}_{e["iss"]}')
        os.makedirs(folder, exist_ok=True)
        cites = []
        for src, dst in e['files']:
            name = f'{V}_{dst}'
            d = os.path.join(folder, name)
            if src in LOGS:
                rel, header, pred = LOGS[src]
                log_excerpt(d, rel, header, pred)
            else:
                shutil.copy2(os.path.join(RUN, src), d)
            cites.append('{' + name + '}')
        tag = '[AIAgent]' + e['tag']
        body = ['Repro Steps:'] + [f'{i}. {s}' for i, s in enumerate(e['steps'], 1)]
        body += ['', 'Result:', e['res'], '摘要：' + e['res_zh'], ' '.join(cites), '', 'Expect Result:', e['exp'], '摘要：' + e['exp_zh']]
        if e['spec']:
            body.append('Spec string: ' + e['spec'])
        body += ['', 'Note:', DEVICE]
        if e['iss'] in RELATED:
            body.append('Related: ' + RELATED[e['iss']])
        body += e['links']
        body.append('<Claude Reviewed>')
        out.append(f'## {n}. {e["iss"]} — {e["title"]}  ·  Class: {e["cls"]}  ·  Severity: {e["sev"]}  ·  Owner: {e["owner"]}\n')
        out.append(f'**Report step:** {e["step"]}  ·  **Reproduce:** {e["rep"]}  ·  **Verified on:** {V}.90202000\n')
        out.append(f'> **QA note — not pasted into eBug.** {e["qa"]}\n')
        out.append('**Short Description:**\n\n```\n' + f'PHD-A {V} - {tag} {e["sd"]}' + '\n```\n')
        out.append('**Description:**\n\n```\n' + '\n'.join(body) + '\n```\n')
        out.append(f'**Images:** `{NAME}_images/{nn}_{e["iss"]}/`\n\n---\n')
    out.append('## Not raised\n\n| Item | Result | Why |\n|---|---|---|')
    for a, b, c in NOT_RAISED:
        out.append(f'| {a} | {b} | {c} |')
    out.append('')
    out.append('## Reconciliation against the report\n')
    out.append(f'Run counts: 14 Fail (5 defect, 9 question), 0 Blocked, 18 observations. The run counts failed cases and this file counts defects: {len(E)} entries.\n')
    out.append('### Delta\n\n| Step | Change | Running total |\n|---|---|---|')
    delta = [('5 Fail (defect) rows', '+5', 5), ('TC-018 merged into TC-013', '−1', 4),
             ('9 Fail (question) rows filed to PM, one per question', '+9', 13), ('18 observations folded in or not raised', '+0', 13)]
    for a, b, c in delta:
        out.append(f'| {a} | {b} | {c} |')
    out.append('')
    out.append('### Row-by-row map\n\n| Item | Result | Disposition | Became |\n|---|---|---|---|')
    for a, b, c, d in ROWMAP:
        out.append(f'| {a} | {b} | {c} | {d} |')
    out.append('')
    out.append('### Owner split\n\n| Owner | Entries |\n|---|---|')
    out.append('| RD | ' + ', '.join(str(i) for i, e in enumerate(E, 1) if e['owner'] == 'RD') + ' |')
    out.append('| PM | ' + ', '.join(str(i) for i, e in enumerate(E, 1) if e['owner'] == 'PM') + ' |\n')
    out.append('### Filing order\n')
    out.append(', '.join(f'**{i}**' for i in range(1, len(E) + 1)) + ' (RD first, then PM). Nothing is filed until the review page\'s decisions come back.\n')
    with open(os.path.join(BATCH, NAME + '.md'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))
    return delta


if __name__ == '__main__':
    d = build()
    print('entries', len(E), 'delta lands on', d[-1][2])

# gen.py: writes the R1 eBug drafts of Swipe Collage Custom (Android, 20.20.0) and copies each entry's files.
# Usage (repo root): python -I library/phd/swipe-collage-custom/android/ebugs/2026-12-18-r1/generators/gen.py
# Reads the run folder runs/2026-12-18-r1-pixel8a (screenshots, recordings, logs); writes the draft .md and its
# _images/<NN>_<ISS>/ folders beside this folder. Re-running rewrites both (boxed frames are re-applied by
# make_filing_sheets.py afterwards, see boxes.json).
import os, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
BATCH = os.path.dirname(HERE)
FEAT = os.path.normpath(os.path.join(BATCH, '..', '..'))
RUN = os.path.join(FEAT, 'runs', '2026-12-18-r1-pixel8a')
V = '20.20.0'
DATE = '20261218'
NAME = f'{DATE}_eBug_drafts_Swipe-Collage-Custom_{V}'
IMG = os.path.join(BATCH, NAME + '_images')
FIG = 'https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id='
SRC = 'Swipe Collage Custom PM Figma (page 2864:2)'
DEVICE = 'Device: Google Pixel 8a / Android 16'

def link(board, what, node):
    return f'Spec Link: {SRC}, {board} board ({what}) -\n{FIG}{node}'

TC012_LOG = [
    '# logcat excerpt, run 2026-12-18-r1-pixel8a, TC-012 (PhotoDirector 20.20.0, Pixel 8a). Every [PHD-A][Mixpanel] line',
    '# from opening 「Custom my canvas」 (18:20:38) to its Save (18:20:48), and the Save of a real template (18:22:19).',
    '# The capture since 18:04 holds 0 lines with 「template_guid」.',
]

def tc012_log(path):
    src = os.path.join(RUN, 'logs', 'R1-a-20261218-183817', 'logcat-live.txt')
    keep = []
    with open(src, encoding='utf-8', errors='replace') as f:
        for line in f:
            if '[PHD-A][Mixpanel]' in line and ('18:20:4' in line or '18:22:19' in line):
                keep.append(line.rstrip('\n'))
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(TC012_LOG + keep) + '\n')

E = []  # entries

E.append(dict(iss='ISS-SCC-01', title='Template thumbnails change page every 3.0 s instead of every 1.5 s', cls='Functional', sev='S3', owner='RD',
  step='TC-020', rep='1/1 (12 s watch, 20 s loop recording)',
  qa='Measured on recordings/TC-020-watch.mp4 with tools/thumb-ticks.py (frame difference per thumbnail at 10 fps): page changes start at 0.1, 3.1, 6.1, 9.2 and 12.2 s, each slide ~0.7 s, so 4 changes in 10 s where the spec gives 6-7. The slide to the left and the loop after the last page pass. The attached strip shows one change (frames 2.9-3.9 s).',
  sd='Swipe_Collage: Template thumbnails change page every 3 s instead of every 1.5 s', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap the Year-end Recap tab', 'Watch the 「20 photos · 6 pages」 thumbnail for 10 s without touching the screen', 'Check the result'],
  res='Multi-page thumbnails change page every 3.0 s (ticks at 0.1, 3.1, 6.1 and 9.2 s), not every 1.5 s.',
  res_zh='多頁範本縮圖每 3 秒才換頁，不是每 1.5 秒。',
  exp='Each multi-page thumbnail moves to its next page every 1.5 s.',
  exp_zh='多頁範本縮圖每 1.5 秒換下一頁。',
  spec='「Template page 瀑布流的 thumbnail 自動輪播該 template 的各頁，每 1.5 秒換下一張」',
  links=[link('pm-8-thumbnail-motion', 'D1-56: every 1.5 s', '2895-3')],
  files=[('recordings/TC-020-strip.jpg', 'scc01_thumbnail_tick_strip.jpg')]))

E.append(dict(iss='ISS-SCC-02', title='A thumbnail scrolled into view shows a later page, not page 1', cls='Functional', sev='S3', owner='RD',
  step='TC-023 (step 2)', rep='1/1',
  qa='Trending Styles tab, recordings/TC-023-watch2.mp4: the drag at 5.6-6.4 s falls between the 4.6 s and 7.6 s ticks; the 「9 photos · 4 pages」 card came in on page 3 (third page dot; its page 1 is the 「GOOD DAY」 page). Step 3 passes: it next changes at 7.6 s with the others.',
  sd='Swipe_Collage: A thumbnail scrolled into view shows a later page, not page 1', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap the Trending Styles tab', 'Wait 5 s', 'Swipe the list up until the 「9 photos · 4 pages」 card comes into view', 'Check the card\'s page dots'],
  res='The 「9 photos · 4 pages」 card scrolls into view on page 3 (third page dot), not on page 1.',
  res_zh='捲入畫面的範本縮圖顯示第 3 頁，不是第 1 頁。',
  exp='A thumbnail that scrolls into view starts at page 1 and moves to page 2 at the next shared tick.',
  exp_zh='捲入畫面的縮圖從第 1 頁開始，下一個共同節拍才換到第 2 頁。',
  spec='「捲動列表時新出現的 thumbnail 從第 1 頁開始，但不另起計時：在下一個全域 tick 跟大家一起換到第 2 頁」',
  links=[link('pm-8-thumbnail-motion', 'D1-56: a thumbnail scrolled in starts at page 1', '2895-3')],
  files=[('screenshots/TC-023-3.png', 'scc02_scrolled_in_on_page3.png')]))

E.append(dict(iss='ISS-SCC-03', title='The Trending Styles 「15 photos · 5 pages」 thumbnail never changes page', cls='Functional', sev='S3', owner='RD',
  step='TC-023 (step 2)', rep='3/3 recordings',
  qa='No change in three recordings totalling ~35 s (TC-023-watch, TC-023-still, TC-023-watch2; largest frame difference 0.9 while fully in view at 32,1532), page dot always first, while the 13- and 10-photo cards beside it change page. Other 5-page templates do animate, so this card is the exception.',
  sd='Swipe_Collage: Trending Styles 「15 photos · 5 pages」 thumbnail never changes page', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap the Trending Styles tab', 'Swipe the list up until the 「15 photos · 5 pages」 card is fully in view', 'Watch the card for 10 s without touching the screen', 'Check the result'],
  res='The 「15 photos · 5 pages」 card stays on page 1 for good while the cards beside it change page.',
  res_zh='「15 photos · 5 pages」縮圖一直停在第 1 頁，不會輪播。',
  exp='Every multi-page thumbnail plays its pages, changing page every 1.5 s together with the others.',
  exp_zh='每張多頁縮圖都應輪播，每 1.5 秒與其他縮圖一起換頁。',
  spec='「所有 template 同一個 clock，每 1.5 秒一起換頁」',
  links=[link('pm-8-thumbnail-motion', 'D1-56: all thumbnails share one clock', '2895-3')],
  files=[('screenshots/TC-023-4.png', 'scc03_15photos_stays_page1.png')]))

E.append(dict(iss='ISS-SCC-04', title='Events of a 「Custom my canvas」 canvas carry no template_guid 「custom」', cls='Functional', sev='S3', owner='RD',
  step='TC-012', rep='1/1',
  qa='Logcat capture of the whole segment: opening 「Custom my canvas」 logs no [PHD-A][Mixpanel] event; ✓ then Save logs only SwipeCollage_Result_Save without template_guid; 0 lines with template_guid since 18:04. A real template (Year-end Recap 3 photos) also logs no template event at preview or 「Use Template」 and its Save has no template_guid, so no Swipe Collage event carries the field on 20.20.0. On Android the Mixpanel events are written to logcat (KP-140).',
  sd='Swipe_Collage: Events of a 「Custom my canvas」 canvas carry no template_guid 「custom」', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap 「Custom my canvas」', 'Tap ✓', 'Tap Save', 'Check the [PHD-A][Mixpanel] lines in logcat'],
  res='SwipeCollage_Result_Save has no template_guid and no other event sends one, so the Custom canvas is not tagged.',
  res_zh='自訂畫布的事件沒有 template_guid，無法標記為 custom。',
  exp='The template events of a canvas opened from 「Custom my canvas」 carry template_guid 「custom」.',
  exp_zh='從「Custom my canvas」開的畫布，事件應帶 template_guid「custom」。',
  spec='「template_guid 記為 custom，用來跟一般 template 區分」',
  links=[link('pm-1-custom-entry', 'D1-44: template_guid is custom', '2876-4')],
  files=[('screenshots/TC-012-1.png', 'scc04_save_share.png'), ('LOG:tc012', 'scc04_log.txt')]))

E.append(dict(iss='ISS-SCC-05', title='Long-pressing an empty frame opens Pages instead of frame select', cls='Functional', sev='S3', owner='RD',
  step='TC-032 (TC-033 Blocked behind it)', rep='1/1 (clean attempt; earlier ones discarded, a stuck test pointer)',
  qa='Fresh 「Use Template」 canvas, nothing selected; the middle empty frame held 1.5 s: the canvas switches to the Pages view (page outlined, 「Page 1 / 1」 with − / ＋, the frames\' ⊕ icons gone). The Photo Picker does not open (that part passes). TC-033 (frame select actions) is Blocked behind this.',
  sd='Swipe_Collage: Long-pressing an empty frame opens Pages instead of frame select', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap the Year-end Recap 「3 photos · 1 page」 card', 'Tap Use Template', 'Long-press the middle empty frame for 1.5 s', 'Check the result'],
  res='The canvas switches to the Pages view (「Page 1 / 1」 with − / ＋); the frame is not selected.',
  res_zh='長按空相框會進入 Pages 頁面，沒有選取相框。',
  exp='A long press on an empty frame enters frame select (the frame outlined with its frame toolbar).',
  exp_zh='長按空相框應進入 frame select（相框外框與相框工具列）。',
  spec='「長按無圖 frame → 才進 frame select（可移動、縮放、刪除、換 frame）」',
  links=[link('pm-7-empty-frame', 'D1-50: long press, frame select', '2880-305')],
  files=[('screenshots/TC-032-5.png', 'scc05_before_long_press.png'), ('screenshots/TC-032-6.png', 'scc05_pages_view.png')]))

E.append(dict(iss='ISS-SCC-06', title='Closing the Photo Picker without a photo leaves the empty frame selected', cls='Functional', sev='S3', owner='RD',
  step='TC-035 (same seen in TC-130 with system Back)', rep='2/2 (‹ and system Back)',
  qa='Before the tap nothing was selected and the main toolbar (Background / Layers / ＋ / Ratio / Pages) showed (TC-030-0); after closing the picker with ‹ the frame is empty (pass) but outlined with the frame toolbar (Replace, Duplicate, Opacity, Shadow, Flip…). PM ruling REQ-002 (Q-12, 2026-12-02): 「畫布不變，相框維持空的。」',
  sd='Swipe_Collage: Closing the Photo Picker without a photo leaves the empty frame selected', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap the Year-end Recap 「3 photos · 1 page」 card', 'Tap Use Template', 'Tap the top empty frame', 'Tap ‹ on the Photo Picker', 'Check the result'],
  res='The empty frame is left selected (orange outline and frame toolbar) instead of the canvas being as before.',
  res_zh='未選照片關閉選圖頁後，空相框仍呈選取狀態。',
  exp='The canvas is unchanged: the frame stays empty and is not selected, with the main toolbar shown.',
  exp_zh='畫布不變，相框維持空的且不被選取。',
  spec='「畫布不變，相框維持空的。」 (PM ruling, Q-12)',
  links=[link('pm-7-empty-frame', 'D1-50: tap an empty frame, Photo Picker', '2880-303')],
  files=[('screenshots/TC-030-0.png', 'scc06_before_tap.png'), ('screenshots/TC-035-1.png', 'scc06_frame_left_selected.png')]))

E.append(dict(iss='ISS-SCC-07', title='The image-layer toolbar does not start with Cutout and has no Replace', cls='UX', sev='S3', owner='RD',
  step='TC-041', rep='1/1',
  qa='「Image Selected」 shows (pass). Bottom toolbar start to end: 「Adjustments」 「Filter」 「Removal」 「Cutout」 「AI Enhance」 「Duplicate」 「Opacity」 「Horizontal Flip」 「Vertical Flip」 「Forward」 「Backward」 「Lock」 「Delete」. The mockup draws Cutout then Replace first.',
  sd='Swipe_Collage: Image-layer toolbar does not start with Cutout and has no Replace', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap 「Custom my canvas」', 'Tap ＋', 'Tap Image', 'Tap a photo', 'Tap Next', 'Tap the empty canvas area', 'Tap the image layer', 'Swipe the bottom toolbar left', 'Check the result'],
  res='The toolbar starts Adjustments, Filter, Removal, Cutout; Cutout is 4th and there is no Replace.',
  res_zh='圖層工具列不是以 Cutout 開頭，且沒有 Replace。',
  exp='The first tool is Cutout, followed by Replace, Flip H, Flip V, Adjust and Filter.',
  exp_zh='第一顆應為 Cutout，接著 Replace、Flip H、Flip V、Adjust、Filter。',
  spec='「選取自由圖層（image select）→ 下方工具列第一顆改為 Cutout」',
  links=[link('pm-2-cutout', 'D1-45: first tool Cutout', '2877-2')],
  files=[('screenshots/TC-041-selected.png', 'scc07_toolbar_start.png'), ('screenshots/TC-041-toolbar-end.png', 'scc07_toolbar_end.png')]))

E.append(dict(iss='ISS-SCC-08', title='Cutout opens no in-room Cutout panel; mask edits use a full-screen editor that hides the canvas', cls='Functional', sev='S2', owner='RD',
  step='TC-042, TC-046', rep='2/2',
  qa='The background is removed automatically (pass, ~3 s spinner) and no other room opens (pass), but no panel appears: the cut-out is committed at once and the image toolbar returns. A second tap gives a pop-up 「Change Mask」 / 「Stroke」; 「Change Mask」 opens a full-screen mask editor (Size, Brush, Eraser, smart brush, invert, ✕ / ✓) whose ✓ goes to a checkerboard preview and a second ✓ to the canvas. Brush and Eraser work (TC-046 steps 1-2 pass) but the canvas only shows the change after ✓ ✓. Root cause of ISS-SCC-09 and of the missing hint bubble (ISS-SCC-10).',
  sd='Swipe_Collage: Cutout opens no in-room panel; mask edits need a full-screen editor', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap 「Custom my canvas」', 'Tap ＋', 'Tap Image', 'Tap a portrait photo', 'Tap Next', 'Tap Cutout', 'Wait until the background is removed', 'Tap Cutout again', 'Tap Change Mask', 'Check the result'],
  res='Cutout cuts out at once with no panel; mask edits need a 2nd tap and a full-screen editor hiding the canvas.',
  res_zh='點 Cutout 直接去背、沒有面板；修 mask 要再點一次並進全螢幕編輯器。',
  exp='Cutout opens a Cutout panel at the bottom of this room (Brush / Eraser, Stroke) and the canvas follows each stroke.',
  exp_zh='Cutout 應在本房間底部開面板（Brush / Eraser、Stroke），畫布即時反映。',
  spec='「點 Cutout → 在本房間內開 Cutout 面板（見第 3 點），自動去背，可再用 Brush / Eraser 修 mask、加 Stroke」',
  links=[link('pm-2-cutout', 'D1-52: Cutout panel in this room', '2877-2')],
  files=[('screenshots/TC-042-second.png', 'scc08_second_tap_menu.png'), ('screenshots/TC-046-canvas.png', 'scc08_fullscreen_editor.png')]))

E.append(dict(iss='ISS-SCC-09', title='✕ in Cutout does not return the layer to the uncut photo', cls='Functional', sev='S3', owner='RD',
  step='TC-049', rep='1/1',
  qa='The editor closes and the erase is discarded (pass), but the layer shows the automatic cut-out, not the photo as it was before 「Cutout」 was tapped: the cut-out was already committed by the first tap (ISS-SCC-08). Undo removes it.',
  sd='Swipe_Collage: ✕ in Cutout does not return the layer to the uncut photo', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap 「Custom my canvas」', 'Tap ＋', 'Tap Image', 'Tap a portrait photo', 'Tap Next', 'Tap Cutout', 'Wait until the background is removed', 'Tap Cutout again', 'Tap Change Mask', 'Tap Eraser', 'Drag across the chest', 'Tap ✕', 'Check the result'],
  res='The erase is discarded but the layer stays cut out instead of going back to the photo before Cutout.',
  res_zh='按 ✕ 後圖層仍是去背狀態，沒有回到點 Cutout 前的原圖。',
  exp='✕ closes the panel and the layer is back to the photo as it was before 「Cutout」 was tapped.',
  exp_zh='按 ✕ 關閉面板，圖層回到點 Cutout 前的原圖。',
  spec='「面板 ✓ → 套用並回到 image focus；✕ → 放棄本次修改、回到 image focus」',
  links=[link('pm-3-in-room-tools', 'D1-52: ✕ discards this change', '2879-2')],
  files=[('screenshots/TC-049-erased.png', 'scc09_erased.png'), ('screenshots/TC-049-closed.png', 'scc09_after_x_still_cut.png')]))

E.append(dict(iss='ISS-SCC-10', title='Cutout shows no 「Tap to edit cutout area manually」 hint bubble', cls='UX', sev='S4', owner='RD',
  step='TC-044 (TC-045 Blocked behind it)', rep='2/2',
  qa='Screenshots every ~0.7 s through the spinner and the result, the Change Mask / Stroke menu and the Change Mask editor: no bubble, and the text is not in the page source; whole flow recorded (recordings/TC-044-cutout.mp4). The bubble style check (TC-045, Q-8) could not run.',
  sd='Swipe_Collage: Cutout shows no 「Tap to edit cutout area manually」 hint bubble', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap 「Custom my canvas」', 'Tap ＋', 'Tap Image', 'Tap a portrait photo', 'Tap Next', 'Tap Cutout', 'Wait 5 s', 'Check the result'],
  res='No 「Tap to edit cutout area manually」 bubble shows anywhere in the Cutout flow.',
  res_zh='Cutout 流程中完全沒有出現「Tap to edit cutout area manually」提示泡泡。',
  exp='The hint bubble 「Tap to edit cutout area manually」 shows in the Cutout panel.',
  exp_zh='Cutout 面板應顯示提示泡泡「Tap to edit cutout area manually」。',
  spec='「hint bubble（Tap to edit cutout area manually）保留」',
  links=[link('pm-2-cutout', 'D1-54: hint bubble kept', '2877-2')],
  files=[('screenshots/TC-044-t6.png', 'scc10_no_hint_bubble.png'), ('screenshots/TC-044-editor.png', 'scc10_editor_no_bubble.png')]))

E.append(dict(iss='ISS-SCC-11', title='A photo dragged or scaled inside its frame shows no guide line and does not snap', cls='Functional', sev='S3', owner='RD',
  step='TC-110, TC-111, TC-113 (and TC-112, Q-5; TC-114 Blocked behind it)', rep='4/4',
  qa='Top frame of the Year-end Recap 「3 photos · 1 page」 template. Quick drags across the vertical centre (TC-110) and the horizontal centre (TC-111), drags to all four edges (TC-112) and a pinch out and in (TC-113), all screen-recorded and scanned frame by frame with tools/guide-scan.py for the editor\'s guide colour (about RGB 251,90,45, measured from the sticker guide of TC-114): 0 of 59 + 37, 0 of 150 and 0 of 70 frames hold a guide line; the photo passes each line without stopping and rests ~20 px off centre after release. Element-to-element guides do show (sticker, TC-114 step 1). Edges are part of the spec line; whether they snap is 「示意」 (Q-5), named here.',
  sd='Swipe_Collage: Photo dragged or scaled inside its frame shows no guide and does not snap', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap the Year-end Recap 「3 photos · 1 page」 card', 'Tap Use Template', 'Tap the top empty frame', 'Tap a photo', 'Tap Next', 'Drag the photo left across the frame\'s vertical centre line', 'Check the result'],
  res='No guide line appears and the photo passes the frame\'s centre lines and edges without snapping, also when pinched.',
  res_zh='在相框內拖曳或縮放照片，沒有對齊線，也不會吸附。',
  exp='Dragging or scaling the photo inside its frame shows a guide at the frame\'s centre lines and edges and snaps to it.',
  exp_zh='在相框內拖曳或縮放照片時，應在中線與邊緣出現對齊線並吸附。',
  spec='「新增：在 frame 內拖曳 / 縮放照片時，照片對齊 frame 的中線與邊緣，出現 guide 線並吸附」',
  links=[link('pm-5-frame-align', 'D1-48: align and snap inside the frame', '2880-2')],
  files=[('screenshots/TC-110-2.png', 'scc11_off_centre_no_guide.png'), ('screenshots/TC-113-2.png', 'scc11_pinch_no_guide.png')]))

E.append(dict(iss='ISS-SCC-12', title='Removal / AI Enhance on an image with transparency open with no 「Transparent area detected」 dialog', cls='Functional', sev='S2', owner='RD',
  step='TC-090, TC-093, TC-098, TC-100 (TC-091, 092, 094, 095, 096, 097, 134 Blocked behind it)', rep='5/5 (cut-out layer x2, AI Enhance, PNG in a frame, PNG in the photo editor)',
  qa='Cut-out free layer (auto cut-out, then Stroke ✓): 「Removal」 shows only the Removal room\'s Gen AI intro 「Edit As a Pro with Generative AI!」, then the Removal room; 「AI Enhance」 opens its panel at once. PNG with alpha (00PHDa_Testing_Material/8.png, RGBA, ~1.02 M of 1.33 M pixels with alpha < 255) in a template frame and opened in the photo editor (Edit, 「AI Removal」): the same. The installed APK (20.20.0.v202612161943) has no 「Transparent area detected」 or 「This image contains transparent areas…」 string in resources.arsc (UTF-8 and UTF-16 searched), so the check looks not shipped. Also seen (O-8): the Removal room receives the ORIGINAL uncut photo of a cut-out layer, with its background, while AI Enhance shows the cut-out; the spec does not say which image Removal should receive. A JPG goes straight in as expected (TC-082, TC-083 pass). Q-10 (which rooms get the check) is named here: the photo editor has none either. No 「Don\'t show again today」 had been ticked.',
  sd='Swipe_Collage: Removal / AI Enhance on a transparent image open with no alpha warning dialog', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap 「Custom my canvas」', 'Tap ＋', 'Tap Image', 'Tap a portrait photo', 'Tap Next', 'Tap Cutout', 'Wait until the background is removed', 'Tap Removal', 'Check the result'],
  res='The Removal room opens with no 「Transparent area detected」 dialog; the same for AI Enhance and an imported PNG.',
  res_zh='對有透明區的圖點 Removal / AI Enhance，直接進房間，沒有透明區提醒。',
  exp='Before Removal / Enhance opens, the 「Transparent area detected」 dialog with Cancel / Continue appears.',
  exp_zh='進入 Removal / Enhance 前應跳出「Transparent area detected」對話框。',
  spec='「Transparent area detected」\n「This image contains transparent areas. Transparent parts may turn black or white in the result.」',
  links=[link('pm-4-gai-alpha', 'D1-53: alpha check and dialog', '2879-24'), link('pm-4-gai-alpha', 'flow: alpha and not ticked, alpha dialog', '2879-61')],
  files=[('screenshots/TC-090-c3.png', 'scc12_cutout_layer_selected.png'), ('screenshots/TC-090-3.png', 'scc12_removal_no_alpha_dialog.png'), ('screenshots/TC-093-1.png', 'scc12_enhance_no_alpha_dialog.png'), ('screenshots/TC-098-2.png', 'scc12_png_in_frame_no_dialog.png'), ('FIX:/sdcard/8.png', 'scc12_source_transparent.png')]))

E.append(dict(iss='ISS-SCC-13', title='PM decision: 「Removal」 shows no PRO badge for a Premium user', cls='UX', sev='S4', owner='PM',
  step='TC-060 (Fail, question)', rep='1/1',
  qa='Premium through the debug 「Set to subscriber」 switch (Mine 「Hello VIP!」). The rest of the row passes: the framed photo\'s toolbar is Replace, Horizontal Flip, Vertical Flip, Adjustments, Filter, Removal, AI Enhance, Lock, Delete, with no Cutout. The PM mockup draws 「Removal」 with a PRO badge and does not say whether subscribers see it. Proposal follows the usual app pattern (badges for Free users only).',
  sd='Swipe_Collage: 「Removal」 on a framed photo shows no PRO badge for a Premium user', tag='[UX]',
  steps=['Launch the APP as a Premium user', 'Tap 「Swipe Collages」 on the Launcher', 'Tap the Year-end Recap 「3 photos · 1 page」 card', 'Tap Use Template', 'Tap the top empty frame', 'Tap a photo', 'Tap Next', 'Swipe the bottom toolbar left', 'Check the result'],
  res='For a Premium user 「Removal」 has no PRO badge; the PM mockup draws it with PRO.',
  res_zh='付費用戶的「Removal」沒有 PRO 標示；PM 圖上有。',
  exp='Proposal: Premium users see no PRO badge; Free users see PRO on 「Removal」 (PM to confirm).',
  exp_zh='建議：付費用戶不顯示 PRO，免費用戶在「Removal」顯示 PRO（請 PM 確認）。',
  spec='',
  links=[link('pm-2-cutout', 'D1-45: framed photo toolbar, Removal PRO', '2877-2')],
  files=[('screenshots/TC-060-end.png', 'scc13_removal_no_pro.png')]))

E.append(dict(iss='ISS-SCC-14', title='PM decision (Q-9): no template offers a cutout slot on the Test server', cls='Functional', sev='S3', owner='PM',
  step='TC-065 – TC-069, TC-099 (Blocked, test-data); O-5', rep='1/1 (every tab browsed)',
  qa='Five tabs browsed on 20.20.0 / Test server (Year-end Recap, Minimalist Aesthetic, Travel Memories, Christmas, Trending Styles); HOLIDAYS and the Trending 9-photo template opened: every slot is a plain frame with ⊕, none is a dashed square with the person icon. Q-9: the spec does not name a template with a cutout slot, so six rows could not run.',
  sd='Swipe_Collage: No template offers a cutout slot on the Test server (Q-9)', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap each category tab', 'Swipe through every template card', 'Tap the 「HOLIDAYS」 card', 'Tap Use Template', 'Check the result'],
  res='No template on any tab has a cutout slot; every slot is a plain frame with ⊕.',
  res_zh='所有分頁的範本都沒有 cutout 格，只有一般相框。',
  exp='Proposal: PM names the template(s) with a cutout slot and they are on the Test server for 20.20.0 (PM to confirm).',
  exp_zh='建議：請 PM 指定有 cutout 格的範本，並上到 20.20.0 測試伺服器（請 PM 確認）。',
  spec='「Template cutout 格」',
  links=[link('pm-2-cutout', 'D1-46: template cutout slot', '2877-2')],
  files=[('screenshots/b-holidays.png', 'scc14_plain_frames_only.png')]))

E.append(dict(iss='ISS-SCC-15', title='PM decision: a new text on a 「Custom my canvas」 page is white on white and invisible', cls='UX', sev='S3', owner='PM',
  step='O-1 (TC-010)', rep='1/1',
  qa='The placeholder 「Add text」 is white, so on the Custom canvas\'s default white page only the empty selection frame shows; Layers shows 「Add text」 white on the checkerboard. The spec makes white the Custom default (D1-44) but says nothing about the default text colour.',
  sd='Swipe_Collage: New text on a 「Custom my canvas」 page is white on white and invisible', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap 「Custom my canvas」', 'Tap ＋', 'Tap Text', 'Check the result'],
  res='The placeholder 「Add text」 is white, so on the default white page the text box looks empty.',
  res_zh='預設白色頁面上，新增文字「Add text」也是白色，看不到。',
  exp='Proposal: on a white page a new text layer uses a dark colour so 「Add text」 is readable (PM to confirm).',
  exp_zh='建議：白色頁面上新增的文字改用深色，讓「Add text」看得到（請 PM 確認）。',
  spec='',
  links=[link('pm-1-custom-entry', 'D1-44: Custom canvas 1:1 white', '2876-4')],
  files=[('screenshots/TC-010-t2.png', 'scc15_white_text_on_white.png')]))

E.append(dict(iss='ISS-SCC-16', title='Dragging the tilted film-strip element straightens it', cls='Functional', sev='S3', owner='RD',
  step='O-7 (seen in TC-114)', rep='1/1 (four drags)',
  qa='Year-end Recap 「3 photos · 1 page」: the film strip is tilted in the template (TC-114-4); after four drags it is drawn upright (TC-114-5); four Undo taps restored the tilt. Page guides (x 534, y 1082) showed during the drag. No row of this table covers it; the expectation is the base Scrollable Collage behaviour.',
  sd='Swipe_Collage: Dragging the tilted film-strip element straightens it', tag='',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap the Year-end Recap 「3 photos · 1 page」 card', 'Tap Use Template', 'Tap the top empty frame', 'Tap a photo', 'Tap Next', 'Tap the top-right corner of the canvas area', 'Tap the photo in the top frame', 'Drag the film strip to the right', 'Check the result'],
  res='During and after the drag the film strip is drawn upright instead of at its template tilt.',
  res_zh='拖曳傾斜的底片條元件後，元件被轉正，不再傾斜。',
  exp='Moving an element keeps its rotation; only its position changes.',
  exp_zh='移動元件時應保留原本的旋轉角度，只改變位置。',
  spec='',
  basis='In-product — the base Scrollable Collage room: moving an element changes only its position, not its rotation.',
  links=[link('pm-5-frame-align', 'D1-48: dragging elements, guides as before', '2880-2')],
  files=[('screenshots/TC-114-4.png', 'scc16_tilted_before.png'), ('screenshots/TC-114-5.png', 'scc16_upright_after_drag.png')]))

E.append(dict(iss='ISS-SCC-17', title='The selected film strip\'s outline is drawn as two long lines across the page', cls='UX', sev='S4', owner='RD',
  step='O-3 (seen in TC-034)', rep='2/2',
  qa='Year-end Recap 「3 photos · 1 page」: the selection outline of the tilted strip is two long lines from beyond the left page edge to beyond the right one, not a box around the strip; taps outside the page or below it select layers, so the only empty spot to deselect is the canvas area\'s top-right corner.',
  sd='Swipe_Collage: Selected film strip outline is drawn as two long lines across the page', tag='[UX]',
  steps=['Launch the APP', 'Tap 「Swipe Collages」 on the Launcher', 'Tap the Year-end Recap 「3 photos · 1 page」 card', 'Tap Use Template', 'Tap the top empty frame', 'Tap a photo', 'Tap Next', 'Tap the top-right corner of the canvas area', 'Tap the photo in the top frame', 'Check the result'],
  res='The outline is two long lines crossing the whole page and past its edges, not a box around the strip.',
  res_zh='選取底片條時外框變成兩條橫跨整頁的長線，不是框住元件。',
  exp='The selection outline is a box drawn around the selected element.',
  exp_zh='選取外框應框住被選取的元件。',
  spec='',
  basis='In-product — the base Scrollable Collage room: a selected element is outlined by a box with its handles.',
  links=[link('pm-7-empty-frame', 'D1-50: frame select', '2880-173')],
  files=[('screenshots/TC-114-4.png', 'scc17_outline_lines.png')]))

RELATED = {
  'ISS-SCC-06': 'Q-12 (PM ruling REQ-002: the canvas is unchanged and the frame stays empty)',
  'ISS-SCC-11': 'Q-5 (whether the frame edges snap is illustrative on the board)',
  'ISS-SCC-12': 'Q-10 (the check is app-wide: the photo editor\'s Removal has no dialog either)',
  'ISS-SCC-14': 'Q-9 (which templates hold a cutout slot is not stated)',
}

NOT_RAISED = [
  ('TC-052', 'Fail (question)', 'Q-6 determined on the device: after Export the cut-out layer\'s mask is still editable (only the saved file is flattened), which is the table\'s assumption; question-status.json'),
  ('TC-135', 'Fail (question)', 'Q-14 determined on the device: system Back on a selected empty frame deselects it and stays on the canvas; question-status.json'),
  ('O-2', 'observation (finding)', 'Layers sheet ⌄ ignored twice after deleting two layers (dragging the handle closed it): seen once, the evidence frame does not show the open sheet; a row is added at the next draft to check it'),
  ('O-4', 'observation (tooling)', 'Not the app: a mistyped 1200 s hold kept a test pointer down; fixed, rows redone'),
  ('O-6', 'observation (knowledge)', 'How Cutout works on 20.20.0 (two taps, Change Mask editor): parked in the knowledge inbox; the defect itself is ISS-SCC-08'),
  ('O-9', 'observation (knowledge)', 'Tool labels 「AI Enhance」 / 「AI Removal」 and the Removal Gen AI intro: parked in the knowledge inbox'),
]

ROWMAP = [
  ('TC-020', 'Fail', 'defect', '1. ISS-SCC-01'),
  ('TC-023', 'Fail', 'defect', '2. ISS-SCC-02 and 3. ISS-SCC-03 (split: two defects)'),
  ('TC-012', 'Fail', 'defect', '4. ISS-SCC-04'),
  ('TC-032', 'Fail', 'defect', '5. ISS-SCC-05'),
  ('TC-033', 'Blocked', 'defect', 'behind 5. ISS-SCC-05'),
  ('TC-035', 'Fail', 'defect', '6. ISS-SCC-06'),
  ('TC-135', 'Fail', 'question', 'not raised: Q-14 determined'),
  ('TC-022', 'Blocked', 'test-data', 'not raised: no 2-page template on any tab'),
  ('TC-041', 'Fail', 'defect', '7. ISS-SCC-07'),
  ('TC-042', 'Fail', 'defect', '8. ISS-SCC-08'),
  ('TC-046', 'Fail', 'defect', 'merged into 8. ISS-SCC-08'),
  ('TC-049', 'Fail', 'defect', '9. ISS-SCC-09'),
  ('TC-044', 'Fail', 'defect', '10. ISS-SCC-10'),
  ('TC-045', 'Blocked', 'defect', 'behind 10. ISS-SCC-10'),
  ('TC-052', 'Fail', 'question', 'not raised: Q-6 determined'),
  ('TC-060', 'Fail', 'question', '13. ISS-SCC-13'),
  ('TC-065', 'Blocked', 'test-data', '14. ISS-SCC-14 (Q-9)'),
  ('TC-066', 'Blocked', 'test-data', '14. ISS-SCC-14 (Q-9)'),
  ('TC-067', 'Blocked', 'test-data', '14. ISS-SCC-14 (Q-9)'),
  ('TC-068', 'Blocked', 'test-data', '14. ISS-SCC-14 (Q-9)'),
  ('TC-069', 'Blocked', 'test-data', '14. ISS-SCC-14 (Q-9)'),
  ('TC-110', 'Fail', 'defect', '11. ISS-SCC-11'),
  ('TC-111', 'Fail', 'defect', 'merged into 11. ISS-SCC-11'),
  ('TC-112', 'Fail', 'question', 'merged into 11. ISS-SCC-11 (Q-5 named)'),
  ('TC-113', 'Fail', 'defect', 'merged into 11. ISS-SCC-11'),
  ('TC-114', 'Blocked', 'defect', 'behind 11. ISS-SCC-11'),
  ('TC-090', 'Fail', 'defect', '12. ISS-SCC-12'),
  ('TC-093', 'Fail', 'defect', 'merged into 12. ISS-SCC-12'),
  ('TC-098', 'Fail', 'defect', 'merged into 12. ISS-SCC-12'),
  ('TC-100', 'Fail', 'defect', 'merged into 12. ISS-SCC-12 (Q-10 named)'),
  ('TC-091', 'Blocked', 'defect', 'behind 12. ISS-SCC-12'),
  ('TC-092', 'Blocked', 'defect', 'behind 12. ISS-SCC-12'),
  ('TC-094', 'Blocked', 'defect', 'behind 12. ISS-SCC-12'),
  ('TC-095', 'Blocked', 'defect', 'behind 12. ISS-SCC-12'),
  ('TC-096', 'Blocked', 'defect', 'behind 12. ISS-SCC-12'),
  ('TC-097', 'Blocked', 'defect', 'behind 12. ISS-SCC-12 (Q-2 not reached)'),
  ('TC-134', 'Blocked', 'defect', 'behind 12. ISS-SCC-12'),
  ('TC-099', 'Blocked', 'test-data', '14. ISS-SCC-14 (Q-9)'),
  ('O-1', 'observation', 'spec', '15. ISS-SCC-15'),
  ('O-2', 'observation', 'finding', 'not raised (row added next draft)'),
  ('O-3', 'observation', 'finding', '17. ISS-SCC-17'),
  ('O-4', 'observation', 'tooling', 'not raised (fixed, not the app)'),
  ('O-5', 'observation', 'environment', '14. ISS-SCC-14'),
  ('O-6', 'observation', 'knowledge', 'not raised (knowledge inbox)'),
  ('O-7', 'observation', 'finding', '16. ISS-SCC-16'),
  ('O-8', 'observation', 'spec', 'folded into 12. ISS-SCC-12'),
  ('O-9', 'observation', 'knowledge', 'not raised (knowledge inbox)'),
]

def build():
    if os.path.isdir(IMG):
        shutil.rmtree(IMG)
    out = []
    out.append(f'# Swipe Collage Custom (Android) — eBug drafts, run R1 (table v3), PhotoDirector {V} build 90202000\n')
    out.append('**Source:** spec-agent-v2 run `library/phd/swipe-collage-custom/android/runs/2026-12-18-r1-pixel8a/` — phase R1 of draft `drafts/20261202-160121` (table v3, 79 rows), 2026-12-18 18:04 → 19:27 on Google Pixel 8a (Android 16) through Appium / UiAutomator2, Test Server, Premium through the debug 「Set to subscriber」 switch (KP-131). Build 20.20.0.v202612161943 (versionCode 90202000) from TR261216-0065. Tally: 41 Pass, 21 Fail, 17 Blocked, 0 Not run.\n')
    out.append('**Status:** nothing filed, uploaded or commented. TR for this build: TR261216-0065 (named by the user for the run). Dedupe: `dedupe.txt` (PhotoDirector Mobile for Android pool only, per OS).\n')
    out.append('Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), a red-boxed image on every entry, the logcat excerpt on the tracking entry, no video. PhotoDirector tags: Functional untagged, `[AIAgent][UX]` for what other products tag [UI] (any owner); open questions go to PM with a proposal. Filed entries come first; the ISS-ID, not the number, identifies an entry.\n')
    out.append(f'**What is drafted:** {len(E)} entries (ISS-SCC-01…{len(E):02d}) from 21 Fail rows, the Blocked rows behind them and 4 observations: 14 to RD, 3 to PM.\n')
    out.append('Legend — Class: Functional / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.\n\n---\n')
    for n, e in enumerate(E, 1):
        nn = f'{n:02d}'
        folder = os.path.join(IMG, f'{nn}_{e["iss"]}')
        os.makedirs(folder, exist_ok=True)
        cites = []
        for src, dst in e['files']:
            name = f'{V}_{dst}'
            d = os.path.join(folder, name)
            if src == 'LOG:tc012':
                tc012_log(d)
            elif src.startswith('FIX:'):
                shutil.copy2(os.path.join(BATCH, 'fixtures', '8.png'), d)
            else:
                shutil.copy2(os.path.join(RUN, src), d)
            cites.append('{' + name + '}')
        tag = '[AIAgent]' + e['tag']
        body = ['Repro Steps:'] + [f'{i}. {s}' for i, s in enumerate(e['steps'], 1)]
        body += ['', 'Result:', e['res'], '摘要：' + e['res_zh'], ' '.join(cites), '', 'Expect Result:', e['exp'], '摘要：' + e['exp_zh']]
        if e['spec']:
            for s in e['spec'].split('\n'):
                body.append('Spec string: ' + s)
        body += ['', 'Note:', DEVICE]
        if e['iss'] in RELATED:
            body.append('Related: ' + RELATED[e['iss']])
        body += e['links']
        if e.get('basis'):
            body.append('Basis: ' + e['basis'])
        body.append('<Claude Reviewed>')
        out.append(f'## {n}. {e["iss"]} — {e["title"]}  ·  Class: {e["cls"]}  ·  Severity: {e["sev"]}  ·  Owner: {e["owner"]}\n')
        out.append(f'**Report step:** {e["step"]}  ·  **Reproduce:** {e["rep"]}  ·  **Verified on:** {V}.90202000\n')
        out.append(f'> **QA note — not pasted into eBug.** {e["qa"]}\n')
        out.append('**Short Description:**\n\n```\n' + f'PHD-A {V} - {tag} {e["sd"]}' + '\n```\n')
        out.append('**Description:**\n\n```\n' + '\n'.join(body) + '\n```\n')
        out.append(f'**Images:** `{NAME}_images/{nn}_{e["iss"]}/`\n\n---\n')
    out.append('## Not raised — determined or ruled\n\n| Item | Result | Why |\n|---|---|---|')
    for a, b, c in NOT_RAISED:
        out.append(f'| {a} | {b} | {c} |')
    out.append('')
    out.append('## Reconciliation against the report\n')
    out.append(f'Run counts: 21 Fail (17 defect, 4 question), 17 Blocked (10 defect, 7 test-data), 9 observations. The run counts failed cases and this file counts defects, so the numbers differ by design: {len(E)} entries.\n')
    out.append('### Delta\n\n| Step | Change | Running total |\n|---|---|---|')
    delta = [
      ('17 Fail (defect) rows', '+17', 17), ('TC-023 holds two defects (split)', '+1', 18), ('TC-046 merged into TC-042', '−1', 17),
      ('TC-111, TC-113 merged into TC-110', '−2', 15), ('TC-093, TC-098, TC-100 merged into TC-090', '−3', 12),
      ('TC-060 (question) filed to PM', '+1', 13), ('TC-112 (question, Q-5) merged into TC-110', '+0', 13),
      ('TC-052, TC-135 (questions) determined', '+0', 13), ('Q-9 filed to PM (Blocked test-data rows, O-5)', '+1', 14),
      ('O-1 filed to PM', '+1', 15), ('O-7, O-3 filed to RD', '+2', 17), ('O-8 folded into ISS-SCC-12; O-2, O-4, O-6, O-9 not raised', '+0', 17),
    ]
    # the running total must land on the entry count
    for a, b, c in delta:
        out.append(f'| {a} | {b} | {c} |')
    out.append('')
    out.append('### Row-by-row map\n\n| Item | Result | Disposition | Became |\n|---|---|---|---|')
    for a, b, c, d in ROWMAP:
        out.append(f'| {a} | {b} | {c} | {d} |')
    out.append('')
    rd = [str(i) for i, e in enumerate(E, 1) if e['owner'] == 'RD']
    pm = [str(i) for i, e in enumerate(E, 1) if e['owner'] == 'PM']
    out.append('### Owner split\n\n| Owner | Entries |\n|---|---|')
    out.append('| RD | ' + ', '.join(rd) + ' |')
    out.append('| PM | ' + ', '.join(pm) + ' |\n')
    out.append('### Filing order\n')
    out.append(', '.join(f'**{i}**' for i in range(1, len(E) + 1)) + ' (run order). Nothing is filed until the review page\'s decisions come back.\n')
    with open(os.path.join(BATCH, NAME + '.md'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))
    return delta

if __name__ == '__main__':
    d = build()
    print('entries', len(E), 'delta lands on', d[-1][2])

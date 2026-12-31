# NOTE 2026-12-29: withdraw-20261229.py and withdraw-20261229b.py have since changed the draft file; re-running this script undoes that.
# gen.py: writes the R1 eBug drafts of AI Edit Agent Phase 3 feature rooms (Android, 20.20.0) and copies each entry's files.
# Usage (repo root): python -I library/phd/ai-edit-agent-feature-rooms/android/ebugs/2026-12-22-r1/generators/gen.py
# Reads the run folder runs/2026-12-22-r1-s23 (screenshots, logs); writes the draft .md and its _images/<NN>_<ISS>/
# folders beside this folder. Re-running rewrites both (boxed frames are re-applied by make_filing_sheets.py
# afterwards, see boxes.json).
import os, re, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
BATCH = os.path.dirname(HERE)
FEAT = os.path.normpath(os.path.join(BATCH, '..', '..'))
RUN = os.path.join(FEAT, 'runs', '2026-12-22-r1-s23')
LOGS = os.path.join(RUN, 'logs')
V = '20.20.0'
DATE = '20261222'
NAME = f'{DATE}_eBug_drafts_AI-Edit-Agent-Feature-Rooms_{V}'
IMG = os.path.join(BATCH, NAME + '_images')
FIG = 'https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id='
SRC = 'AI Edit Agent Phase 3 PM Figma (page 3419:161 「27 1M Guide users to feature rooms」)'
KC = 'https://rddf-app-kc.clt.gocyberlink.com/questions/30b8d970b911'
DEVICE = 'Device: Samsung Galaxy S23 (SM-S9110) / Android 16'
SD = 'AI_Edit_Agent: '

def link(board, what, node):
    return f'Spec Link: {SRC}, {board} board ({what}) -\n{FIG}{node}'

KC_LINK = 'Related: PM answer (Meg Chen) to Q-5, knowledge center question #30b8d970b911: ✕ returns to the chat like ‹, discard dialog first with a change'

SECRET = re.compile(r'(Bearer|authorization|token=|AO-J1O|[A-Za-z0-9_\-]{60,})', re.I)

def excerpt(path, header, pull, times, pats, limit=60):
    src = os.path.join(LOGS, pull, 'logcat-live.txt')
    keep, last = [], None
    with open(src, encoding='utf-8', errors='replace') as f:
        for line in f:
            if not any(t in line for t in times):
                continue
            if not any(p in line for p in pats):
                continue
            line = line.rstrip('\n')
            if SECRET.search(line):
                continue
            if len(line) > 420:
                line = line[:420] + ' …'
            if line == last:
                continue
            keep.append(line); last = line
            if len(keep) >= limit:
                break
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(header + keep) + '\n')

LOGS_SPEC = {
  'LOG:o8': (['# logcat excerpt, run 2026-12-22-r1-s23, O-8 (PhotoDirector 20.20.0, Galaxy S23).',
              '# A new photo attached with 「Make it a watercolor painting」 in a chat holding Results 1-4 (moonlit cow); the reply describes the moonlit meadow (the previous result).'],
             'R1-b-20261222-121532', ['11:40:', '11:41:'], ['AIEditAgent_Request_Sent:{"subscription_plan', 'AIEditAgent_Response_Received:{"subscription_plan', 'handleTurnComplete']),
  'LOG:tc043': (['# logcat excerpt, run 2026-12-22-r1-s23, TC-042/TC-043 room trip (PhotoDirector 20.20.0, Galaxy S23).',
                 '# Chip 「Soften under-eye shadows」 tapped 10:55:54, Smooth applied, room ✓ 10:56:04, 「AI Edit Agent」 back to the chat: every [PHD-A][UMA] line.',
                 '# No AIEditAgent_* event and no field naming the Agent as the source of the room.'],
                'R1-a-20261222-110112', ['10:55:5', '10:56:0', '10:56:1'], ['[PHD-A][UMA]']),
  'LOG:tc044': (['# logcat excerpt, run 2026-12-22-r1-s23, TC-044 (PhotoDirector 20.20.0, Galaxy S23).',
                 '# 「Make it a watercolor painting」 sent 14:54:59, Home 14:55:05; repeat sent 14:58:14. Network, turn and response lines.'],
                'R1-b-20261222-150603', ['14:54:5', '14:55:0', '14:55:1', '14:58:1', '14:58:2'],
                ['resolve host', 'NETWORK_ERROR', 'handleTurnComplete', 'AIEditAgent_Response_Received:{"subscription_plan', 'final_state']),
  'LOG:tc044c': (['# logcat excerpt, run 2026-12-22-r1-s23, TC-044 refund check (PhotoDirector 20.20.0, Galaxy S23).',
                  '# Balance lines (getMemberCreditRemain totalRemain) and the credit history reads around the two failed requests (14:54:59, 14:58:14) and after.'],
                 'R1-b-20261222-150603', ['14:54:4', '14:55:', '14:56:', '14:57:', '14:58:', '14:59:', '15:00:'],
                 ['totalRemain=', 'getCreditHistory, gGetMemberUsageResponse: GGetMemberUsageResponse(totalRecord']),
  'LOG:tc047': (['# logcat excerpt, run 2026-12-22-r1-s23, TC-047 (PhotoDirector 20.20.0, Galaxy S23).',
                 '# Agent opened from the Edit Room; the reply carries room chips (open-edit-room); each chip tap logs IllegalStateException and the Edit Room shows its Edit tab.'],
                'R1-b-20261222-150603', ['15:03:5', '15:04:0', '15:04:4', '15:05:3'],
                ['open-edit-room', 'IllegalStateException']),
  'LOG:o16': (['# logcat excerpt, run 2026-12-22-r1-s23, R1-c O-16 (PhotoDirector 20.20.0, Galaxy S23).',
               '# Third Free chat sent 15:20:18; the turn completes at 15:21:28 with 1 output, while the chat kept showing 「Thinking...」 until 15:30+.'],
              'R1-c-20261222-153242', ['15:20:1', '15:21:2'],
              ['handleTurnComplete', 'AIEditAgent_Response_Received:{"subscription_plan', 'totalRemain=']),
}

E = []

E.append(dict(iss='ISS-AFR-01', title='✕ and system Back in a room opened from the Agent go to the Edit Room, not back to the chat', cls='Functional', sev='S2', owner='RD',
  step='TC-052, TC-048, TC-007 (step 1)', rep='3/3 (✕ without a change, Back without a change, ✕ with a change; Beautify and Filter rooms)',
  qa='Q-5 answered by PM Meg Chen (knowledge center #30b8d970b911, REQ-005): ✕ acts as back and returns to the original chat; RD still to confirm it can be built, so RD may answer with a plan rather than a fix. System Back (TC-048) and ✕ (TC-052) both open the Edit Room on its Portrait tab with the result image; the chat is reached only through the Edit Room\'s 「AI Edit Agent」. The same happens from the Filter room (TC-012 step 1). The room has no ‹ at all (ISS-AFR-03).',
  sd='Room opened from a suggestion chip: ✕ and Back go to the Edit Room, not back to the chat',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Send more requests until a result shows a room chip (e.g. 「Soften under-eye shadows」)', 'Tap the room chip', 'Tap 「✕」 in the room without changing anything', 'Check the result'],
  res='✕ (and system Back) in the room opened from the chip goes to the Edit Room (Portrait tab), not back to the chat.',
  res_zh='從建議開啟的房間按 ✕ 或系統返回，會進入 Edit Room，而不是回到原 chat。',
  exp='✕ and system Back act like ‹: with no change they return straight to the original chat with its history.',
  exp_zh='✕ 與系統返回同 ‹：未修改時直接回到原 chat，保留歷史。',
  spec='「房間內 ‹ / ✕ 與離開提示 → 沿用 Edit Room 規則」 with the arrow 「‹ Back --> Agent chat I2I result」; PM answer #30b8d970b911: ✕ returns to the original chat like ‹',
  links=[link('Spec - Flow', '其他路徑: ‹ / ✕ follow the Edit Room rules; red arrow ‹ Back to the chat', '3422-627'), KC_LINK],
  files=[('screenshots/TC-004-room.png', 'afr01_room_from_chip.png'), ('screenshots/TC-052-after.png', 'afr01_x_lands_in_edit_room.png'), ('screenshots/TC-048-after.png', 'afr01_back_lands_in_edit_room.png')]))

E.append(dict(iss='ISS-AFR-02', title='With a change, ✕ and system Back in the room drop it with no discard dialog', cls='Functional', sev='S3', owner='RD',
  step='TC-007 (steps 1-4), TC-049', rep='2/2 (✕ and system Back, Beautify room, Smooth applied)',
  qa='Q-4 answered on the Cases page (REQ-004): 「會詢問 discard change」; PM\'s #30b8d970b911 answer says the same for ✕. Change = Smooth brushed and applied with the tool\'s ✓ (the room\'s Undo enabled). ✕ / Back: no dialog, the Edit Room opens with Undo disabled and the face unsmoothed. Reference: the Edit Room\'s own Beautify room also drops the change with no dialog (TC-049 reference frame), so the app follows today\'s room behaviour while the spec asks for the dialog. TC-007 steps 2-4 could not run (no dialog).',
  sd='Room opened from a suggestion chip: ✕ and Back drop a change without the discard dialog',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Tap the room chip 「Soften under-eye shadows」 under a result', 'Tap 「Smooth」', 'Brush over the face', 'Tap the tool\'s 「✓」', 'Tap 「✕」 in the room', 'Check the result'],
  res='No discard dialog: the change is dropped silently and the Edit Room opens without it.',
  res_zh='有修改時按 ✕ 或返回沒有詢問是否捨棄，修改直接被丟掉並進入 Edit Room。',
  exp='With a change, ✕ and Back first ask whether to discard it, then return to the original chat once discarded.',
  exp_zh='有修改時先詢問是否捨棄，捨棄後回到原 chat。',
  spec='「房間內 ‹ / ✕ 與離開提示 → 沿用 Edit Room 規則」; Q-4 answer 「會詢問 discard change」',
  links=[link('Spec - Flow', '其他路徑: ‹ / ✕ and the leave prompt', '3422-402'), KC_LINK],
  files=[('screenshots/TC-007-changed.png', 'afr02_change_applied.png'), ('screenshots/TC-007-x1.png', 'afr02_no_dialog_edit_room.png')]))

E.append(dict(iss='ISS-AFR-03', title='A room opened from the Agent has no ‹, while the flow draws ‹ back to the chat', cls='UX', sev='S3', owner='PM', tag='[UX]',
  step='TC-004; TC-005, TC-006 Blocked behind it', rep='2/2 rooms (Beautify, Filter)',
  qa='The PM flow draws ‹ top left of the room (red arrow 「‹ Back --> Agent chat I2I result」) and the room-list notes say ‹ / ✕ follow the Edit Room rules; the Edit Room\'s own rooms have no ‹ either (only ✕ and ✓), so the app follows the Edit Room. PM\'s #30b8d970b911 answer (✕ acts as back) would make ✕ the way back; this entry asks PM to confirm that no ‹ is added. TC-005 / TC-006 (‹ without / with a change) were Blocked for the missing ‹ and run with ✕ / Back instead (ISS-AFR-01, -02).',
  sd='Room opened from a suggestion chip has no 「‹」 although the flow draws ‹ back to the chat',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Tap a room chip under a result', 'Check the top left of the room'],
  res='The room has no 「‹」: only ✕ bottom left and ✓ bottom right, as rooms opened in the Edit Room.',
  res_zh='從建議開啟的房間左上沒有 ‹，只有左下 ✕ 與右下 ✓。',
  exp='Proposal: no ‹ is added; ✕ is the way back to the chat as PM answered in #30b8d970b911 (PM to confirm).',
  exp_zh='建議：不加 ‹，以 ✕ 作為回 chat 的返回鍵（請 PM 確認）。',
  spec='「‹ Back --> Agent chat I2I result」 (flow arrow 3422:627)',
  links=[link('Spec - Flow', 'red arrow ‹ Back to the Agent chat', '3422-627'), KC_LINK],
  files=[('screenshots/TC-004-room.png', 'afr03_room_no_back_arrow.png')]))

E.append(dict(iss='ISS-AFR-04', title='Suggestion section titles are AI-written, not the spec\'s, and shown in Chinese in the English UI', cls='UX', sev='S3', owner='RD', tag='[UX]',
  step='TC-001, TC-003, TC-012, TC-018, TC-019', rep='5/5 rows (every reply of the run, about 60 results)',
  qa='The section titles come from the server reply (log: buttons group lead text; room header item value iris-action://section-header with label 「用其他工具編輯」), so they change per reply: 「Explore another style」, 「Explore another look」, 「Try another sketch style」, 「Explore another direction」 …, and in Chinese 「探索其他畫風」, 「接著探索畫面」, 「用其他工具編輯」, 「使用其他工具編輯」, 「繼續用其他工具」 in an English UI (O-4). The spec gives two fixed titles. Q-13 (which languages ship the two new strings) is named here: the fix needs app strings in every UI language. TC-001 / TC-012 also have no room section (4 + 0): that part is Q-9, ISS-AFR-15.',
  sd='Suggestion section titles are AI-written, not the spec titles; Chinese in the English UI',
  steps=['Launch the APP', 'Confirm the phone language is English', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Tap the chip 「Soft pastel illustration」', 'Tap the send arrow', 'Check the section titles under the new result'],
  res='Titles read 「Explore another style」 and 「用其他工具編輯」 (Chinese in the English UI) and change from reply to reply.',
  res_zh='建議區塊標題由 AI 產生且每次不同，英文介面下還出現中文「用其他工具編輯」。',
  exp='Sections read 「Want to try something more creative?」 and 「Continue editing in other rooms」 in the UI language.',
  exp_zh='兩區標題應為規格的固定字串，並依介面語言顯示。',
  spec='「Want to try something more creative?」\n「Continue editing in other rooms」',
  links=[link('Spec - UI', 'Agent chat I2I result: the two section titles', '3423-510')],
  files=[('screenshots/TC-002-reply.png', 'afr04_titles_ai_written_chinese.png'), ('screenshots/TC-019-result.png', 'afr04_multi_result_title.png')]))

E.append(dict(iss='ISS-AFR-05', title='A room chip can sit inside the GAI section with no room-section title', cls='UX', sev='S3', owner='RD', tag='[UX]',
  step='O-13 (seen in the TC-038 chat; TC-026)', rep='1/1',
  qa='TC-038 chat Result 2 (14:52): 「Classic black and white」 (value iris-action://open-edit-room?tool=filter, it opens Filter) listed as the 4th chip of the single section 「Explore another style」. The reply\'s buttons held the room chip and 3 GAI prompts and no section-header item, which other replies with room chips did have; the app titles the room section only when the AI sends that header. The spec says the two kinds of chip look the same and only the section title tells them apart, so a room chip without its section is indistinguishable from a GAI chip.',
  sd='A room chip shows inside the GAI section with no 「Continue editing in other rooms」 title',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a photo of two children at a library table', 'Type 「Make it look like a vintage film photo」', 'Tap the send arrow', 'Check the chips under the result'],
  res='The room chip 「Classic black and white」 (opens Filter) is the 4th chip of 「Explore another style」, with no room title.',
  res_zh='開啟 Filter 的房間建議被放在 GAI 區內，沒有房間區標題。',
  exp='A chip that opens a room is always shown under 「Continue editing in other rooms」, apart from the GAI chips.',
  exp_zh='會開啟房間的建議一律放在「Continue editing in other rooms」區塊，與 GAI 建議分開。',
  spec='「兩種按鈕長相相同,僅靠區塊標題區分」',
  links=[link('Spec - UI', 'D2-12: the two kinds of chip differ only by their section title', '3423-510')],
  files=[('screenshots/TC-038-r2b.png', 'afr05_room_chip_in_gai_section.png')]))

E.append(dict(iss='ISS-AFR-06', title='AI-written chips and section titles come in Chinese (Traditional or Simplified) in the English UI', cls='UX', sev='S3', owner='RD', tag='[UX]',
  step='O-7 (TC-017, TC-025, TC-027 - TC-029, TC-031, TC-033, TC-035, TC-037, TC-039, TC-047)', rep='11/11 rows listed (Chinese in at least one reply each; about 1 reply in 3)',
  qa='English UI and English prompts throughout. Examples: TC-017 Result 3 「探索其他畫風」 with 「復古繪本封面」, 「柔和彩鉛插畫」, 「加上故事書標題」, 「製作橫幅構圖」; TC-028 Result 2 chips in Simplified Chinese under an English title (「Try another direction」: 绘本插画风, 月光剪影, 复古夜拍, 柔和暗部). Room chips are Chinese too (「柔化眼下陰影」, 「淡化黃色色偏」). ISS-AFR-04 covers the section titles; this entry is the chip labels, which the spec leaves to the AI but which must follow the UI language.',
  sd='Suggestion chips come in Chinese (Traditional or Simplified) in the English UI',
  steps=['Launch the APP', 'Confirm the phone language is English', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a photo of two children', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Tap the chip 「Storybook illustration」', 'Tap the send arrow', 'Check the chips under the new result'],
  res='The new result\'s section and its 4 chips are in Chinese (「探索其他畫風」 「復古繪本封面」 …) in the English UI.',
  res_zh='英文介面下，新結果的建議區塊與 4 個建議都是中文。',
  exp='Suggestion chips and their section are in the app\'s UI language (English here).',
  exp_zh='建議與區塊標題應使用 App 的介面語言（此處為英文）。',
  spec='',
  links=[link('Spec - UI', 'Agent chat I2I result: English chips under English titles', '3423-510')],
  files=[('screenshots/TC-017-r3.png', 'afr06_chips_traditional_chinese.png'), ('screenshots/TC-028-r2.png', 'afr06_chips_simplified_chinese.png')]))

E.append(dict(iss='ISS-AFR-07', title='The Edit Room\'s 「Quick Actions」 tab has no 「AI Edit Agent」 as its first button', cls='Functional', sev='S3', owner='RD',
  step='TC-009 (step 1)', rep='1/1',
  qa='Edit, Enhance, Portrait and Effects all start with 「AI Edit Agent」 (steps 2-5 pass); Quick Actions starts with 「Auto」 (then Subject, Retouch, Background, Presets). A Quick Actions intro dialog opened on the first visit and was closed with ✕ before the check.',
  sd='Edit Room 「Quick Actions」 tab has no 「AI Edit Agent」 first button',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Select a portrait photo', 'Tap the 「Quick Actions」 tab', 'Check the first button'],
  res='The 「Quick Actions」 tab starts with 「Auto」; it has no 「AI Edit Agent」 button.',
  res_zh='Quick Actions 分頁第一顆是 Auto，沒有 AI Edit Agent。',
  exp='Every Edit Room tab, 「Quick Actions」 included, has 「AI Edit Agent」 as its first button.',
  exp_zh='Edit Room 所有分頁（含 Quick Actions）的第一顆都是 AI Edit Agent。',
  spec='「Edit Room 所有 tab 第一顆為 Agent」',
  links=[link('Spec - UI', 'Feature room to Edit Room: D1-05 every tab starts with Agent', '3423-510')],
  files=[('screenshots/TC-009-QuickActions.png', 'afr07_quick_actions_no_agent.png'), ('screenshots/TC-009-Edit.png', 'afr07_edit_tab_has_agent.png')]))

E.append(dict(iss='ISS-AFR-08', title='Back in the chat from the Edit Room, the edited image is put in the composer as an attachment', cls='Functional', sev='S3', owner='RD',
  step='TC-010 (also TC-015, TC-041, TC-045, TC-047 step 7; O-5)', rep='8/8 returns from the Edit Room',
  qa='Q-6 answered on the Cases page (REQ-004): 「不會」, the edited image is not added to the chat. The history itself is unchanged (pass); the composer gets a thumbnail with ✕ above 「Tell AI Edit Agent your requirements」, and after two returns two attachments (@Image1 @Image2, O-15). The taller composer covers the lowest chips, so a chip tap lands on the composer (O-5).',
  sd='Returning from the Edit Room puts the edited image into the chat input as an attachment',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Tap the room chip 「Soften under-eye shadows」 under a result', 'Tap 「Smooth」', 'Brush over the face', 'Tap the tool\'s 「✓」', 'Tap 「✓」 in the room', 'Tap 「AI Edit Agent」 in the Edit Room', 'Check the chat input'],
  res='The original chat opens, but the edited image sits in the input box as an attachment.',
  res_zh='回到原 chat 時，房間編輯後的圖被放進輸入框成為附件。',
  exp='The chat is as it was: the image edited in the room is not added to the chat or its input.',
  exp_zh='chat 維持原樣，房間編輯後的圖不加入 chat 或輸入框。',
  spec='「進房間後的編輯離開 Agent,不歸 Agent 管」; Q-6 answer 「不會」',
  links=[link('Spec - Flow', 'D2-16: edits made in the room are not the Agent\'s', '3422-402')],
  files=[('screenshots/TC-010-chat.png', 'afr08_edited_image_in_composer.png')]))

E.append(dict(iss='ISS-AFR-09', title='After another room is opened in the Edit Room, 「AI Edit Agent」 opens a new chat, not the original one', cls='Functional', sev='S3', owner='RD',
  step='O-15 (R1-c, TC-040)', rep='1/1 (Free user)',
  qa='Path: chip 「柔化眼下陰影」 under Result 2 opened Beautify; ✕ landed in the Edit Room (ISS-AFR-01); Beautify opened and closed there; the Edit Room\'s 「AI Edit Agent」 then opened a new empty chat. The original chat was found again under ≡, Chats 「Watercolor portrait」. Seen once; not retried (Free chats used up). With no other room opened in the Edit Room, 「AI Edit Agent」 did reopen the original chat (TC-010, TC-015, TC-052).',
  sd='Edit Room 「AI Edit Agent」 opens a new chat after another room was opened there',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Tap the room chip 「Soften under-eye shadows」 under a result', 'Tap 「✕」 in the room', 'Tap 「Portrait」 in the Edit Room', 'Tap 「Beautify」', 'Tap 「✕」', 'Tap 「AI Edit Agent」', 'Check the result'],
  res='A new empty chat opens instead of the chat the chip came from.',
  res_zh='從 Edit Room 點 AI Edit Agent 開了新的空白 chat，不是原本的 chat。',
  exp='「AI Edit Agent」 in the Edit Room reached from the Agent\'s room returns to the original chat with its history.',
  exp_zh='從 Agent 導流進來的 Edit Room 點 AI Edit Agent 應回到原 chat 並保留歷史。',
  spec='「點 Agent 回到原本的 chat,保留歷史」',
  links=[link('Spec - UI', 'D1-05: Agent in the Edit Room returns to the original chat', '3423-510')],
  files=[('screenshots/TC-040-newchat.png', 'afr09_new_empty_chat.png')]))

E.append(dict(iss='ISS-AFR-10', title='When the Agent was opened from the Edit Room, a room chip opens the Edit Room\'s Edit tab, not its room', cls='Functional', sev='S2', owner='RD',
  step='TC-047 (steps 3-6; O-15 second part)', rep='3/3 taps (Beautify twice, Filter once); 1 more in R1-c (O-15)',
  qa='Entry: Launcher, Edit, a portrait, 「AI Edit Agent」 (a new chat with the photo). Result 2 carried 柔化眼下陰影 (tool=beautify) and 調成復古繪本色 (tool=filter). Each tap closes the chat and shows the Edit Room on its 「Edit」 tab with Result 2\'s image; the log has 「IllegalStateException: Can not perform this action after onSaveInstanceState」 at each tap. From the Launcher entry the same chips open their rooms (TC-026, TC-032). In R1-c (Launcher entry, after an Edit Room trip) the first chip tap in a reopened chat did the same once (O-15). Steps 4 and 6 Blocked (no room). Credits unchanged by the taps (pass).',
  sd='Agent opened from the Edit Room: a room chip shows the 「Edit」 tab, not its room',
  steps=['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Select a portrait photo', 'Tap 「AI Edit Agent」', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Send more requests until a result shows a room chip (e.g. 「Soften under-eye shadows」)', 'Tap the room chip', 'Check the result'],
  res='The chat closes and the Edit Room shows its 「Edit」 tab; the Beautify room never opens (IllegalStateException).',
  res_zh='從 Edit Room 進入的 Agent 點房間建議，只回到 Edit Room 的 Edit 分頁，沒有開啟房間。',
  exp='The chip opens its room at once with the result image, as it does from the Launcher entry.',
  exp_zh='建議應直接開啟對應房間並帶入結果圖，與從 Launcher 進入時相同。',
  spec='「② 點 non-GAI 建議 → 開啟對應房間(房間層級 deeplink)」',
  links=[link('Spec - Flow', '② a non-GAI chip opens its room', '3422-402')],
  files=[('screenshots/TC-047-r2b.png', 'afr10_room_chips.png'), ('screenshots/TC-047-s3.png', 'afr10_edit_tab_not_room.png'), ('LOG:tc047', 'afr10_log.txt')]))

E.append(dict(iss='ISS-AFR-11', title='Discard in the Edit Room reached from the Agent\'s room returns to the chat, not where the flow started', cls='UX', sev='S3', owner='PM', tag='[UX]',
  step='TC-050 (Q-14)', rep='1/1',
  qa='Q-14 is open: Q-8\'s answer (「回到最初開啟的地方」) settles the chat\'s ‹ and Back (TC-016, TC-051 pass: the Launcher), not the Edit Room\'s exit; the table assumed the Launcher. On the device: chip, Smooth, room ✓, Edit Room with the change; system Back shows the Edit Room\'s 「Discard changes?」 (pass); 「Discard」 opens the chat 「Watercolor portrait」 with its history. Going to the chat is reasonable too, so this asks PM to decide.',
  sd='Discard in the Edit Room after an Agent room returns to the chat, not the Launcher',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Tap the room chip 「Soften under-eye shadows」 under a result', 'Tap 「Smooth」', 'Brush over the face', 'Tap the tool\'s 「✓」', 'Tap 「✓」 in the room', 'Press system Back in the Edit Room', 'Tap 「Discard」', 'Check the result'],
  res='After 「Discard」 the app opens the original chat, not the Launcher where the chat was first opened.',
  res_zh='在 Edit Room 捨棄修改後回到原 chat，而不是最初開啟的 Launcher。',
  exp='Proposal: after 「Discard」 the app returns to the Launcher, as the chat\'s ‹ does (PM to confirm).',
  exp_zh='建議：捨棄後回到最初開啟的地方（Launcher），與 chat 的 ‹ 一致（請 PM 確認）。',
  spec='',
  links=[link('Spec - Flow', '④ and 其他路徑: only Agent, room, Edit Room, Agent returns to the chat', '3422-402')],
  files=[('screenshots/TC-050-back.png', 'afr11_discard_dialog.png'), ('screenshots/TC-050-after.png', 'afr11_back_in_chat.png')]))

E.append(dict(iss='ISS-AFR-12', title='No tracking tells a room opened from an Agent chip from one opened in the Edit Room', cls='Functional', sev='S3', owner='PM',
  step='TC-043 (Q-7)', rep='1/1 (logcat of the whole trip)',
  qa='Q-7: the spec says only 「加 tracking 觀察轉換」 with no event names. The trip logs only the Edit Room\'s usual events (Photo_Tab_Appear x5, Photo_Feature_Appear portrait_tool / smooth, Photo_Feature_Apply skin_smoothen), the same as a room opened in the Edit Room; no AIEditAgent_* event for the chip tap or the return, and no source field. PM must name the events before RD can add them.',
  sd='Tracking: no event for a room chip tap or the room trip; Edit Room events carry no Agent source',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Tap the room chip 「Soften under-eye shadows」 under a result', 'Tap 「✓」 in the room', 'Tap 「AI Edit Agent」 in the Edit Room', 'Check the [PHD-A][UMA] lines in logcat'],
  res='Only the Edit Room\'s usual events are sent; nothing names the chip, the room trip or the Agent as source.',
  res_zh='只送出 Edit Room 既有事件，沒有任何事件記錄點擊房間建議或來源為 Agent。',
  exp='Proposal: an event for the room chip tap naming the room, and an Agent source on the room\'s events (PM to confirm).',
  exp_zh='建議：新增點房間建議的事件，房間事件帶 Agent 來源（請 PM 確認）。',
  spec='「不依用戶方案過濾白名單房間;加 tracking 觀察轉換」',
  links=[link('Credit & 方案', 'D3-02: add tracking to watch the conversion', '3423-730')],
  files=[('screenshots/TC-042-editroom.png', 'afr12_room_trip_edit_room.png'), ('LOG:tc043', 'afr12_log.txt')]))

# ISS-AFR-13 (Network Error after Home while 「Thinking...」, TC-044) withdrawn at the dedupe: PHA262026-0422 (open, same OS) covers it; dedupe.txt.

E.append(dict(iss='ISS-AFR-14', title='The 7 credits of a request that failed with 「Network Error」 are not refunded', cls='Functional', sev='S2', owner='RD',
  step='TC-044 (refund check)', rep='2/2 failed requests',
  qa='Balance 430 before the first send, 423 after leaving and reopening, 416 after the repeat; Credits Details (read about 15:00) lists 12 「AI Edit Agent -7」 rows since the 500 pack (getCreditHistory totalRecord 13: 12 Consume + 1 Purchase) and no 「credits returned」 row, whereas a failed image of TC-019 was refunded +7 at once. A later re-read is not possible: the 16:29 app-data clear (daily limit, O-17) replaced the fake credit UUID these charges were on, and the phone was not driven again after the run. KP-017: a failed use is refunded in Credit Detail.',
  sd='Credits charged for a request that failed with 「Network Error」 are not refunded',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Note the credit balance in the header', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Press Home while 「Thinking...」 shows', 'Wait 30 s', 'Return to the app from Recents', 'Tap 「Mine」', 'Tap 「Buy Now」', 'Tap 「Detail」', 'Check the credit entries'],
  res='The failed request stays charged: 「AI Edit Agent -7」 and no 「credits returned」 entry (balance 430 to 423).',
  res_zh='請求以 Network Error 失敗，仍被扣 7 點且沒有退回。',
  exp='A request that ends with no result is refunded in full (a 「credits returned」 entry in Credit Detail).',
  exp_zh='沒有產出結果的請求應全額退點，Credit Detail 有退回紀錄。',
  spec='',
  links=[link('Credit & 方案', 'credits for the Agent and its rooms', '3423-730')],
  basis='In-product — KP-017: Credit Detail lists each AI use with its refund; a failed generation costs nothing net (as TC-019\'s failed image, refunded +7).',
  files=[('screenshots/TC-044-ledger.png', 'afr14_credit_detail_no_refund.png'), ('screenshots/TC-044-ledger2.png', 'afr14_credit_detail_no_refund2.png'), ('LOG:tc044c', 'afr14_log.txt')]))

E.append(dict(iss='ISS-AFR-15', title='Room suggestions are rare: most I2I results have 4 GAI chips and many rooms are never offered', cls='Functional', sev='S3', owner='PM',
  step='Q-9: TC-028, TC-029, TC-033 - TC-038 (Inconclusive); TC-001, TC-012 (no room section)', rep='8/8 rows Inconclusive (3 requests each; room chips on about 1 result in 5)',
  qa='Q-9 asked how QA can force each state and room; no debug switch or fixed prompt is known. Over two runs of the room rows (3 requests per room, prompts that put the room\'s subject in the result: grain, blur, body shape, plain background, clutter, sky, party, licence plate), the AI offered only Beautify, Filter, Adjustment, Blur, AI Removal and Wire Removal; never Denoise, Enhance, Body Tuner, Cutout, Background, Text, Sticker or Mosaic. Eight rows stay Inconclusive. The spec targets 2 + 2 with shortfall only when iris has no non-GAI idea.',
  sd='Room suggestions are rare; 8 of the 14 rooms are never offered',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a photo of a dog indoors', 'Type 「Make it look like a grainy night photo taken on an old phone in a dark room」', 'Tap the send arrow', 'Type 「Make it darker, like it was shot at midnight with heavy high-ISO noise」', 'Tap the send arrow', 'Check the chips under each result'],
  res='Each result shows 4 GAI chips and no 「Continue editing in other rooms」; no Denoise chip in 3 results.',
  res_zh='大部分結果只有 4 個 GAI 建議，Denoise 等 8 個房間從未被推薦。',
  exp='Proposal: a request matching a room-list scenario offers that room; QA gets a way to force each room (PM to confirm).',
  exp_zh='建議：需求符合清單情境時推薦該房間，並提供 QA 可指定房間的 debug 開關或固定 prompt（請 PM 確認）。',
  spec='「目標 GAI 2 + non-GAI 2,non-GAI 不足以 GAI 補滿 4 顆」',
  links=[link('Spec - Flow', 'D2-04/D2-05: target 2 GAI + 2 non-GAI', '3422-402'), link('Spec - Room list', 'the rooms the Agent may open and their scenarios', '3433-791')],
  files=[('screenshots/TC-028-r2.png', 'afr15_no_denoise_chip.png'), ('screenshots/TC-036-r3.png', 'afr15_no_text_chip.png')]))

E.append(dict(iss='ISS-AFR-16', title='A new photo attached in an ongoing chat is ignored: the Agent edits the previous result', cls='Functional', sev='S3', owner='RD',
  step='O-8 (TC-025 first run)', rep='1/1',
  qa='Chat already held Results 1-4 (last: moonlit cow). A new photo (woman at a chess board, Background album) was attached in the composer and shown there before Send, with 「Make it a watercolor painting」. Result 5 was the cow in watercolor (「The moonlit meadow is now rendered in cool silver-blue watercolor washes…」), charged 7 (1882 to 1875). Not an Agent Phase 3 rule as such, but it is the Agent\'s base behaviour for attached photos. The Result 5 frame was overwritten by the TC-025 rerun (same file name); the log excerpt (11:41:22, response_details 「The moonlit meadow is now rendered…」 for 「Make it a watercolor painting」) is the evidence of the result, the attached frame shows the new photo in the composer over Result 4.',
  sd='A new photo attached in an ongoing chat is ignored; the Agent edits the previous result',
  steps=['Launch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a photo of a cow on a meadow', 'Type 「Make it look like a fantasy painting」', 'Tap the send arrow', 'Attach a different photo (a woman at a chess board)', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Check the result'],
  res='The result is the earlier cow image in watercolor; the newly attached photo is not used.',
  res_zh='新附加的照片被忽略，Agent 改的是上一張結果圖。',
  exp='A photo attached to a request is the image that request edits.',
  exp_zh='請求附加的照片應作為該次編輯的輸入圖。',
  spec='',
  links=[link('Spec - Flow', 'Entry: I2I response on the user\'s photo', '3422-402')],
  basis='In-product — The Agent edits the photo the user attaches to the message (base Agent behaviour; no Phase 3 rule changes it).',
  files=[('screenshots/TC-025-c1.png', 'afr16_new_photo_attached.png'), ('LOG:o8', 'afr16_log.txt')]))

E.append(dict(iss='ISS-AFR-17', title='The chat keeps showing 「Thinking...」 for 10+ minutes after the reply has arrived', cls='Functional', sev='S3', owner='RD',
  step='O-16 (R1-c, TC-041 precondition)', rep='1/1',
  qa='Free user\'s third chat 「Make it a pastel pencil drawing」 on Result 2, sent 15:20:18. The log has handleTurnComplete finalState complete, outputs 1, with 4 GAI chips at 15:21:28 and the charge 388 to 381, but the chat kept 「Thinking...」 and the composer 「Task in progress...」 with no result until 15:30+, when the chat was left and reopened (the result was then there).',
  sd='Chat stays on 「Thinking...」 for 10+ minutes after the reply arrived',
  steps=['Launch the APP', 'Turn 「Set to subscriber」 off in the Settings About debug dialog (Free user)', 'Relaunch the APP', 'Tap 「AI Edit Agent」 on the Launcher', 'Attach a portrait photo', 'Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Tap a GAI chip under the result', 'Tap the send arrow', 'Type 「Make it a pastel pencil drawing」', 'Tap the send arrow', 'Wait 10 minutes', 'Check the result'],
  res='The chat still shows 「Thinking...」 and 「Task in progress...」 10 minutes after the reply completed (15:21:28).',
  res_zh='回應已完成，chat 仍顯示 Thinking... 超過 10 分鐘。',
  exp='The result and its chips show as soon as the reply completes.',
  exp_zh='回應完成後應立即顯示結果與建議。',
  spec='',
  links=[link('Spec - Flow', 'Entry: I2I response, the result and its suggestions', '3422-402')],
  basis='In-product — A completed Agent reply is shown in the chat (base Agent behaviour).',
  files=[('screenshots/TC-041-r3b.png', 'afr17_stuck_thinking.png'), ('LOG:o16', 'afr17_log.txt')]))

RELATED = {
  'ISS-AFR-01': 'Q-5 (PM answer #30b8d970b911; RD still to confirm it can be built)',
  'ISS-AFR-02': 'Q-4 (answered: 會詢問 discard change)',
  'ISS-AFR-03': 'Q-5 (PM answer #30b8d970b911)',
  'ISS-AFR-04': 'Q-13 (which languages ship the two new section titles)',
  'ISS-AFR-08': 'Q-6 (answered: 不會)',
  'ISS-AFR-11': 'Q-14 (where leaving the Edit Room reached from the room goes)',
  'ISS-AFR-12': 'Q-7 (which events and params)',
  'ISS-AFR-14': 'PHA262026-0422 (open: the Network Error after Home while the Agent is thinking; this entry is only the missing refund)',
  'ISS-AFR-15': 'Q-9 (how QA can force each state and room)',
}

NOT_RAISED = [
  ('TC-023', 'Blocked (test-data)', 'No PhotoDirector Android build before 20.20.0 on this computer to compare (old app keeps the old suggestions); stays for a run with an old build'),
  ('Q-12', 'question', 'Determined on the device: after the room\'s ✓ the Edit Room opens on the room\'s own tab (Beautify: Portrait, TC-008 / TC-039 / TC-041; Filter: Enhance, TC-045); question-status.json'),
  ('O-1', 'observation (environment)', 'Test credit pack verified but credited only later: knowledge KP-194'),
  ('O-2', 'observation (finding)', 'Premium by the debug 「Set to subscriber」 switch with 0 credits is told 「Upgrade to Premium」: the switch sets only the local flag (log 「setSubscribed Set to Free_Users」 after a purchase verify); not raised without a real subscription to check it'),
  ('O-3', 'observation (spec)', 'The Edit Room\'s 「continue editing」 dialog on the Launcher after the round trip: no spec states it; knowledge KF-001, a row at the next draft'),
  ('O-6', 'observation (environment)', 'Server moderation rejects one test portrait (refunded): knowledge KP-196'),
  ('O-9', 'observation (knowledge)', 'Daily Agent limit 30 requests: knowledge KP-192'),
  ('O-10', 'observation (environment)', 'UUID reset and test pack bought: knowledge KP-148, KP-105, KP-195'),
  ('O-11', 'observation (knowledge)', 'UUID / member-token reset does not lift the daily limit, pm clear does (contradicted I-091): knowledge KP-193'),
  ('O-12', 'observation (environment)', 'Second daily-limit reset: knowledge KP-192, KP-193'),
  ('O-14', 'observation (finding)', 'First Auto in the chip\'s Beautify room said 「No face detected」 on the watercolor; not reproduced on the same image (Edit Room or retry)'),
  ('O-17', 'observation (environment)', 'Third daily-limit reset and fourth test pack: knowledge KP-192, KP-193'),
]

ROWMAP = [
  ('TC-001', 'Fail', 'defect', '4. ISS-AFR-04 (title); the missing room section is 15. ISS-AFR-15 (Q-9)'),
  ('TC-003', 'Fail', 'defect', '4. ISS-AFR-04'),
  ('TC-004', 'Fail', 'question', '3. ISS-AFR-03'),
  ('TC-005', 'Blocked', 'question', 'behind 3. ISS-AFR-03'),
  ('TC-006', 'Blocked', 'question', 'behind 3. ISS-AFR-03'),
  ('TC-007', 'Fail', 'defect', '1. ISS-AFR-01 (destination) and 2. ISS-AFR-02 (no dialog)'),
  ('TC-009', 'Fail', 'defect', '7. ISS-AFR-07'),
  ('TC-010', 'Fail', 'question', '8. ISS-AFR-08 (Q-6 answered)'),
  ('TC-012', 'Fail', 'defect', 'merged into 4. ISS-AFR-04 (title); no room section in 15. ISS-AFR-15'),
  ('TC-018', 'Fail', 'defect', 'merged into 4. ISS-AFR-04'),
  ('TC-019', 'Fail', 'defect', 'merged into 4. ISS-AFR-04'),
  ('TC-023', 'Blocked', 'test-data', 'not raised: no old build'),
  ('TC-028', 'Inconclusive', '', '15. ISS-AFR-15 (Q-9)'),
  ('TC-029', 'Inconclusive', '', '15. ISS-AFR-15 (Q-9)'),
  ('TC-033', 'Inconclusive', '', '15. ISS-AFR-15 (Q-9)'),
  ('TC-034', 'Inconclusive', '', '15. ISS-AFR-15 (Q-9)'),
  ('TC-035', 'Inconclusive', '', '15. ISS-AFR-15 (Q-9)'),
  ('TC-036', 'Inconclusive', '', '15. ISS-AFR-15 (Q-9)'),
  ('TC-037', 'Inconclusive', '', '15. ISS-AFR-15 (Q-9)'),
  ('TC-038', 'Inconclusive', '', '15. ISS-AFR-15 (Q-9)'),
  ('TC-043', 'Fail', 'question', '12. ISS-AFR-12 (Q-7)'),
  ('TC-044', 'Fail', 'defect', 'failure: PHA262026-0422 (open, same OS; dedupe.txt); missing refund: ISS-AFR-14'),
  ('TC-047', 'Fail', 'defect', '10. ISS-AFR-10'),
  ('TC-048', 'Fail', 'defect', 'merged into 1. ISS-AFR-01'),
  ('TC-049', 'Fail', 'question', 'merged into 2. ISS-AFR-02 (Q-4 answered)'),
  ('TC-050', 'Fail', 'question', '11. ISS-AFR-11 (Q-14)'),
  ('TC-052', 'Fail', 'defect', '1. ISS-AFR-01'),
  ('O-1', 'observation', 'environment', 'not raised (knowledge KP-194)'),
  ('O-2', 'observation', 'finding', 'not raised (debug-switch artefact, needs a real subscription)'),
  ('O-3', 'observation', 'spec', 'not raised (knowledge KF-001; row at the next draft)'),
  ('O-4', 'observation', 'knowledge', 'untranslated header folded into 4. ISS-AFR-04; chip behaviour knowledge KP-197'),
  ('O-5', 'observation', 'tooling', 'symptom of 8. ISS-AFR-08 (knowledge KF-006)'),
  ('O-6', 'observation', 'environment', 'not raised (knowledge KP-196)'),
  ('O-7', 'observation', 'finding', '6. ISS-AFR-06'),
  ('O-8', 'observation', 'finding', '16. ISS-AFR-16'),
  ('O-9', 'observation', 'knowledge', 'not raised (knowledge KP-192)'),
  ('O-10', 'observation', 'environment', 'not raised (knowledge KP-148, KP-195)'),
  ('O-11', 'observation', 'knowledge', 'not raised (knowledge KP-193)'),
  ('O-12', 'observation', 'environment', 'not raised (knowledge KP-192)'),
  ('O-13', 'observation', 'finding', '5. ISS-AFR-05'),
  ('O-14', 'observation', 'finding', 'not raised (not reproduced)'),
  ('O-15', 'observation', 'finding', '9. ISS-AFR-09 (new chat); chip to Edit tab merged into 10. ISS-AFR-10'),
  ('O-16', 'observation', 'finding', '17. ISS-AFR-17'),
  ('O-17', 'observation', 'environment', 'not raised (knowledge KP-193)'),
]

def build():
    if os.path.isdir(IMG):
        shutil.rmtree(IMG)
    out = []
    out.append(f'# AI Edit Agent Phase 3: feature rooms (Android) — eBug drafts, run R1 (table v2), PhotoDirector {V} build 90202000\n')
    out.append('**Source:** spec-agent-v2 run `library/phd/ai-edit-agent-feature-rooms/android/runs/2026-12-22-r1-s23/` — phase R1 of draft `drafts/20261222-094730` (table v2, 52 rows), 2026-12-22 10:04 → 17:04 on Samsung Galaxy S23 (Android 16) through Appium / UiAutomator2, Test Server, Premium through the debug 「Set to subscriber」 switch (KP-131) for R1-a/R1-b and Free for R1-c. Build 20.20.0.v202612161943 (versionCode 90202000) from TR261216-0065. Tally: 25 Pass, 16 Fail, 3 Blocked, 8 Inconclusive.\n')
    out.append('**Status:** nothing filed, uploaded or commented. TR for this build: TR261216-0065 (the build the run tested). Dedupe: `dedupe.txt` (PhotoDirector Mobile for Android pool only, per OS); ISS-AFR-13 withdrawn as PHA262026-0422, so the ISS-IDs skip 13.\n')
    out.append('Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), a red-boxed image on every entry, the logcat excerpt on every failure-related entry, no video. PhotoDirector tags: Functional untagged, `[AIAgent][UX]` for what other products tag [UI] (any owner); open questions go to PM with a proposal.\n')
    rd = sum(1 for e in E if e['owner'] == 'RD'); pm = len(E) - rd
    out.append(f'**What is drafted:** {len(E)} entries (ISS-AFR-01…17 without 13) from 16 Fail rows, the Blocked and Inconclusive rows behind them and 5 observations: {rd} to RD, {pm} to PM.\n')
    out.append('Legend — Class: Functional / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.\n\n---\n')
    for n, e in enumerate(E, 1):
        nn = f'{n:02d}'
        folder = os.path.join(IMG, f'{nn}_{e["iss"]}')
        os.makedirs(folder, exist_ok=True)
        imgs, logs = [], []
        for src, dst in e['files']:
            name = f'{V}_{dst}'
            d = os.path.join(folder, name)
            if src.startswith('LOG:'):
                h, pull, times, pats = LOGS_SPEC[src]
                excerpt(d, h, pull, times, pats)
                logs.append('{' + name + '}')
            else:
                shutil.copy2(os.path.join(RUN, src), d)
                imgs.append('{' + name + '}')
        tag = '[AIAgent]' + e.get('tag', '')
        body = ['Repro Steps:'] + [f'{i}. {s}' for i, s in enumerate(e['steps'], 1)]
        body += ['', 'Result:', e['res'], '摘要：' + e['res_zh'], ' '.join(imgs + logs), '', 'Expect Result:', e['exp'], '摘要：' + e['exp_zh']]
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
        out.append('**Short Description:**\n\n```\n' + f'PHD-A {V} - {tag} {SD}{e["sd"]}' + '\n```\n')
        out.append('**Description:**\n\n```\n' + '\n'.join(body) + '\n```\n')
        out.append(f'**Images:** `{NAME}_images/{nn}_{e["iss"]}/`\n\n---\n')
    out.append('## Not raised — determined, environment or knowledge\n\n| Item | Result | Why |\n|---|---|---|')
    for a, b, c in NOT_RAISED:
        out.append(f'| {a} | {b} | {c} |')
    out.append('')
    out.append('## Reconciliation against the report\n')
    out.append(f'Run counts: 16 Fail (11 defect, 5 question), 3 Blocked (2 question, 1 test-data), 8 Inconclusive, 17 observations. The run counts failed cases and this file counts defects, so the numbers differ by design: {len(E)} entries.\n')
    out.append('### Delta\n\n| Step | Change | Running total |\n|---|---|---|')
    delta = [
      ('11 Fail (defect) rows', '+11', 11), ('TC-007 holds two defects (destination, no dialog)', '+1', 12),
      ('TC-044 holds two defects (failure, missing refund)', '+1', 13),
      ('TC-048 and TC-007\'s destination merged into TC-052 (ISS-AFR-01)', '−2', 11),
      ('TC-003, TC-012, TC-018, TC-019 merged into TC-001 (ISS-AFR-04)', '−4', 7),
      ('5 Fail (question) rows: TC-004, TC-010, TC-043, TC-049, TC-050', '+5', 12), ('TC-049 merged into ISS-AFR-02', '−1', 11),
      ('Q-9 filed to PM (8 Inconclusive rows, ISS-AFR-15)', '+1', 12),
      ('O-13, O-7, O-15, O-8, O-16 filed to RD', '+5', 17), ('O-15 second part merged into ISS-AFR-10; O-4 header folded into ISS-AFR-04', '+0', 17),
      ('Other observations not raised (knowledge, environment, not reproduced)', '+0', 17),
      ('TC-044\'s failure (ISS-AFR-13) is PHA262026-0422, open on the same OS: left to dedupe.txt', '−1', 16),
    ]
    for a, b, c in delta:
        out.append(f'| {a} | {b} | {c} |')
    out.append('')
    out.append('### Row-by-row map\n\n| Item | Result | Disposition | Became |\n|---|---|---|---|')
    for a, b, c, d in ROWMAP:
        out.append(f'| {a} | {b} | {c} | {d} |')
    out.append('')
    rdl = [str(i) for i, e in enumerate(E, 1) if e['owner'] == 'RD']
    pml = [str(i) for i, e in enumerate(E, 1) if e['owner'] == 'PM']
    out.append('### Owner split\n\n| Owner | Entries |\n|---|---|')
    out.append('| RD | ' + ', '.join(rdl) + ' |')
    out.append('| PM | ' + ', '.join(pml) + ' |\n')
    out.append('### Filing order\n')
    out.append(', '.join(f'**{i}**' for i in range(1, len(E) + 1)) + ' (run order of the main flow first). Nothing is filed until the review page\'s decisions come back.\n')
    with open(os.path.join(BATCH, NAME + '.md'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))
    return delta

if __name__ == '__main__':
    d = build()
    print('entries', len(E), 'delta lands on', d[-1][2])

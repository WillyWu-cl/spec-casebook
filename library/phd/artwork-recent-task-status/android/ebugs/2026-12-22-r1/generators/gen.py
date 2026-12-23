# gen.py: writes the R1 eBug drafts of Artwork: processing tasks shown in Recent (Android, 20.20.0) and copies each
# entry's files. Usage (repo root): python -I -X utf8 library/phd/artwork-recent-task-status/android/ebugs/2026-12-22-r1/generators/gen.py
# Reads the run folder runs/2026-12-22-r1-pixel8a (screenshots); writes the draft .md and its _images/<NN>_<ISS>/
# folders beside this folder. Re-running rewrites both (boxed frames are re-applied by make_filing_sheets.py
# afterwards, see boxes.json).
import os, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
BATCH = os.path.dirname(HERE)
FEAT = os.path.normpath(os.path.join(BATCH, '..', '..'))
RUN = os.path.join(FEAT, 'runs', '2026-12-22-r1-pixel8a')
V = '20.20.0'
DATE = '20261222'
NAME = f'{DATE}_eBug_drafts_Artwork-Recent-Task-Status-R1_{V}'
IMG = os.path.join(BATCH, NAME + '_images')
PM = 'https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id='
PMSRC = 'UX-Issues PM Figma (page 「27 1M UIUX Revamp」, block 「Artwork Refinement」 14898:162)'
DEVICE = 'Device: Google Pixel 8a / Android 16'


def link(board, what, node, src=PMSRC, base=PM):
    return f'Spec Link: {src}, {board} board ({what}) -\n{base}{node}'


OPEN = ['Launch the APP', 'Tap 「AI Photos」 on the Launcher', 'Tap 「My Artwork」']

E = []

E.append(dict(iss='ISS-ART-01', title='Feature tabs have no 「Show Failed Tasks」 control', cls='Functional', sev='S3', owner='RD',
  step='TC-006, TC-007, TC-009, TC-010, TC-017 (TC-019, TC-022 blocked by it)', rep='21/21 feature tabs',
  qa='Recent has the failed-task control (a 「Failed」 switch, see ISS-ART-03), but none of the 21 feature tabs does (AI Anime Video … Style Transfer, swept with tools/tab-sweep.sh): no failed_filter_* element, no Photo/Video row, only 「Select」. Reached by tapping the tab, from ☰ 「All categories」 and from the Image to Video History button: same. The failed Image to Video task (2026/12/18, Kling 4.5 Preview, 「View Detail」 → 「An Error Has Occurred」) stays listed on its tab even after 「Failed」 was turned off on Recent. The account has no failed photo task, so the failed video task stood in. Log: no error tied to it (Glide thumbnail warnings only).',
  sd='My_AI_Artwork: Feature tabs have no 「Show Failed Tasks」 control', tag='',
  steps=OPEN + ['Tap 「Video」', 'Tap 「Failed」 to turn it off', 'Tap the 「Image to Video」 tab', 'Check the top of the list'],
  res='No feature tab has the 「Show Failed Tasks」 control; the failed task stays listed on 「Image to Video」.',
  res_zh='21 個功能分頁都沒有此選項，Image to Video 分頁仍顯示失敗任務。',
  exp='Every feature tab shows the 「Show Failed Tasks」 check box; unticked, it hides the tab\'s failed tasks.',
  exp_zh='Recent 與每個功能分頁都要有「Show Failed Tasks」勾選框；取消勾選時該分頁的失敗任務也要隱藏。',
  spec='',
  links=[link('Artwork Refinement', '14898:161 note: each category gets the 「Show Failed Tasks」 check box; the state is shared by every category within one Artwork session; Recent follows the same show/hide rule as each feature tab', '14898-161'),
         link('Artwork Refinement', '14898:2675 mockup 「Photo Recent」: the check box at the right of the 「Photo」 / 「Video」 row', '14898-2675')],
  files=[('screenshots/TC-008-pre.png', 'art01_recent_failed_off.png'), ('screenshots/TC-008-s1.png', 'art01_i2v_tab_no_control.png'), ('screenshots/TC-007-12.png', 'art01_headshot_tab_no_control.png'), (os.path.join(BATCH, 'logs', 'art01_log.txt'), 'art01_log.txt')]))

E.append(dict(iss='ISS-ART-02', title='Coming back to Recent from a feature tab turns 「Failed」 back on', cls='Functional', sev='S3', owner='RD',
  step='TC-008 (step 2)', rep='3/3 (TC-008, TC-010 and TC-017 set-ups all found it on again)',
  qa='Recent › 「Video」, 「Failed」 turned off: the failed Image to Video task is hidden. Tap the 「Image to Video」 tab, then 「Recent」 again (tab bar swiped back): the switch is on again and the failed 「View Detail」 tile is listed again. Opening a work and closing it (TC-012), Home and back (TC-013) and switching 「Photo」 / 「Video」 (TC-011) keep it off, so the reset comes from leaving Recent for another tab. Spec: within one Artwork session the state is shared by every category. Log: no error tied to it.',
  sd='My_AI_Artwork: Coming back to Recent from a feature tab turns 「Failed」 back on', tag='',
  steps=OPEN + ['Tap 「Video」', 'Tap 「Failed」 to turn it off', 'Tap the 「Image to Video」 tab', 'Tap 「Recent」', 'Check 「Failed」'],
  res='「Failed」 is on again and the failed task (「View Detail」) is listed again in Recent.',
  res_zh='從功能分頁回到 Recent 後，「Failed」又被打開，失敗任務重新出現。',
  exp='The state is kept within one visit: back on Recent it is still off and the failed task stays hidden.',
  exp_zh='同一次進入 My AI Artwork 期間，狀態在各分類間共用：回到 Recent 仍為關閉，失敗任務維持隱藏。',
  spec='',
  links=[link('Artwork Refinement', '14898:161 note: 「一次 artwork session, check box 狀態跨 category 共用」', '14898-161')],
  files=[('screenshots/TC-008-pre.png', 'art02_recent_failed_off.png'), ('screenshots/TC-008-s2.png', 'art02_back_on_recent_failed_on.png'), (os.path.join(BATCH, 'logs', 'art02_log.txt'), 'art02_log.txt')]))

E.append(dict(iss='ISS-ART-03', title='Recent shows a 「Failed」 switch instead of the 「Show Failed Tasks」 check box', cls='UX', sev='S4', owner='RD',
  step='TC-001', rep='3/3 visits (TC-001, TC-014, TC-016)',
  qa='Recent: under the 「Photo」 / 「Video」 row, on its own row at the left, a toggle switch labelled 「Failed」 (failed_filter_switch, on at entry); the right of the 「Photo」 / 「Video」 row holds 「Select」. The PM note and mockup 14898:2675 draw a check box 「Show Failed Tasks」 at the right of the 「Photo」 / 「Video」 row (Q-1: the mockup draws it unticked, the note says ticked on entry; the app is on at entry, so Q-1 is answered). The behaviour of the switch on Recent matches the spec (TC-003, TC-004, TC-005, TC-011 – TC-016, TC-020, TC-021 pass).',
  sd='My_AI_Artwork: Recent shows a 「Failed」 switch instead of the 「Show Failed Tasks」 check box', tag='[UX]',
  steps=OPEN + ['Check the row under 「Photo」 / 「Video」'],
  res='A switch 「Failed」 sits on its own row under 「Photo」 / 「Video」, not a check box beside them.',
  res_zh='Recent 顯示「Failed」開關在下一列，不是 Photo / Video 右側的勾選框。',
  exp='A check box 「Show Failed Tasks」 at the right of the 「Photo」 / 「Video」 row, ticked on entry.',
  exp_zh='Photo / Video 那一列的右側顯示「Show Failed Tasks」勾選框，進入時為勾選。',
  spec='',
  links=[link('Artwork Refinement', '14898:2675 mockup 「Photo Recent」: 「Show Failed Tasks」 check box at the right of the 「Photo」 / 「Video」 row', '14898-2675'),
         link('Artwork Refinement', '14898:161 note: the check box is selected on every entry', '14898-161')],
  files=[('screenshots/TC-001-recent.png', 'art03_recent_failed_switch.png'), (os.path.join(BATCH, 'logs', 'art03_log.txt'), 'art03_log.txt')]))

E.append(dict(iss='ISS-ART-04', title='Image to Video tile stays 「Processing…」 after 「Image To Video Ready!」', cls='Functional', sev='S3', owner='RD',
  step='TC-005 (O-2)', rep='1/1',
  qa='Image to Video, Kling 3.0, 5 s, Generate 16:00:43 (30 credits). The FCM push 「Image To Video Ready!」 「Tap to see your results.」 arrived 16:02:10 (log: FcmFirebaseMessagingService, Link phd://navigate/page?name=image_to_video_done). Recent › 「Video」 and the Image to Video tab still showed 「Processing…」 「9 minutes remaining…」, counting down, until the tile turned finished at about 16:12 (732 s after Generate); no second notification. Same symptom as the closed PHA262026-0090 (20.11.0, 「The video is not finished when the notification is sent」), whose fix was to sync the long-task pack with the server when the FCM notification arrives: on 20.20.0 the page does not sync on the push. Seen once; the push came to this phone while the task was its only Image to Video job in progress.',
  sd='My_AI_Artwork: Image to Video tile stays 「Processing…」 after 「Image To Video Ready!」', tag='',
  steps=['Launch the APP', 'Tap 「AI Videos」 on the Launcher', 'Tap 「Image to Video」', 'Add a photo', 'Type a prompt', 'Tap 「Generate」', 'Wait for 「Image To Video Ready!」', 'Check the task in Recent'],
  res='The notification came at 16:02, but the task stayed 「Processing…」 until about 16:12.',
  res_zh='收到「Image To Video Ready!」通知後，任務仍顯示 Processing 約 10 分鐘。',
  exp='When the ready notification arrives, the task shows as finished in Recent and its tab.',
  exp_zh='收到完成通知時，Recent 與分頁中的任務即顯示為完成。',
  spec='',
  links=[link('Artwork Refinement', '14898:161 note: Recent shows the progress of every task (「在 recent 裡面看到所有狀態的 task 進度」); related closed ticket PHA262026-0090', '14898-161')],
  files=[('screenshots/TC-005-off.png', 'art04_ready_notification_processing.png'), ('screenshots/TC-005-after.png', 'art04_still_processing.png'), (os.path.join(BATCH, 'logs', 'art04_log.txt'), 'art04_log.txt')]))

NOT_RAISED = [
  ('TC-018', 'Blocked (test-data)', 'needs several failed tasks on the first screen (F-3); one failed video task refilled correctly'),
  ('TC-019', 'Blocked (defect)', 'depends on the control missing from feature tabs: 1. ISS-ART-01'),
  ('TC-022', 'Blocked (defect)', 'depends on the control missing from feature tabs: 1. ISS-ART-01'),
  ('O-1', 'environment', 'the failed Image to Video task found on the account; used as F-2v'),
  ('O-3', 'tooling', 'recipes and helpers fixed'),
]

ROWMAP = [
  ('TC-001', 'Fail', 'defect', '3. ISS-ART-03'),
  ('TC-006', 'Fail', 'defect', '1. ISS-ART-01'),
  ('TC-007', 'Fail', 'defect', '1. ISS-ART-01'),
  ('TC-008', 'Fail', 'defect', '2. ISS-ART-02 (step 2); step 1 is 1. ISS-ART-01'),
  ('TC-009', 'Fail', 'defect', '1. ISS-ART-01'),
  ('TC-010', 'Fail', 'defect', '1. ISS-ART-01'),
  ('TC-017', 'Fail', 'defect', '1. ISS-ART-01'),
  ('TC-018', 'Blocked', 'test-data', 'not raised (F-3 missing)'),
  ('TC-019', 'Blocked', 'defect', 'covered by 1. ISS-ART-01'),
  ('TC-022', 'Blocked', 'defect', 'covered by 1. ISS-ART-01'),
  ('O-1', 'observation', 'environment', 'not raised'),
  ('O-2', 'observation', 'finding', '4. ISS-ART-04 (related closed PHA262026-0090)'),
  ('O-3', 'observation', 'tooling', 'not raised (fixed)'),
]
def build():
    if os.path.isdir(IMG):
        shutil.rmtree(IMG)
    out = []
    out.append(f'# Artwork: processing tasks shown in Recent (Android) — eBug drafts, run R1 (table v1), PhotoDirector {V} build 90202000\n')
    out.append('**Source:** spec-agent-v2 run `library/phd/artwork-recent-task-status/android/runs/2026-12-22-r1-pixel8a/` — phase R1 of draft `drafts/20261221-143625` (table v1, 23 rows), 2026-12-22 15:55 → 16:27 on Google Pixel 8a (Android 16) through Appium / UiAutomator2, Test Server, Premium through the debug 「Set to subscriber」 switch (KP-131), set back to Free at the end. Build 20.20.0.v202612161943 (versionCode 90202000) (the TR261216-0065 build, already on the phone). Tally: 13 Pass, 7 Fail, 3 Blocked, 0 Not run.\n')
    out.append('**Status:** nothing filed, uploaded or commented. TR for this build: TR261216-0065. Dedupe: `dedupe.txt` (PhotoDirector Mobile for Android pool only, per OS).\n')
    out.append('Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), a red-boxed image on every entry, no video. PhotoDirector tags: Functional untagged, `[AIAgent][UX]` for what other products tag [UI] (any owner); open questions go to PM with a proposal. The ISS-ID, not the number, identifies an entry.\n')
    rd = sum(1 for e in E if e['owner'] == 'RD')
    out.append(f'**What is drafted:** {len(E)} entries (ISS-ART-01…{len(E):02d}) from 7 Fail rows (and the 2 rows Blocked by them) and 1 observation: {rd} to RD, {len(E) - rd} to PM.\n')
    out.append('Legend — Class: Functional / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.\n\n---\n')
    for n, e in enumerate(E, 1):
        nn = f'{n:02d}'
        folder = os.path.join(IMG, f'{nn}_{e["iss"]}')
        os.makedirs(folder, exist_ok=True)
        cites = []
        for src, dst in e['files']:
            name = f'{V}_{dst}'
            shutil.copy2(os.path.join(RUN, src), os.path.join(folder, name))
            cites.append('{' + name + '}')
        tag = '[AIAgent]' + e['tag']
        body = ['Repro Steps:'] + [f'{i}. {s}' for i, s in enumerate(e['steps'], 1)]
        body += ['', 'Result:', e['res'], '摘要：' + e['res_zh'], ' '.join(cites), '', 'Expect Result:', e['exp'], '摘要：' + e['exp_zh']]
        if e['spec']:
            body.append('Spec string: ' + e['spec'])
        body += ['', 'Note:', DEVICE]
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
    out.append(f'Run counts: 7 Fail (all defect), 3 Blocked (2 defect, 1 test-data), 3 observations. The run counts failed cases and this file counts defects: {len(E)} entries.\n')
    out.append('### Delta\n\n| Step | Change | Running total |\n|---|---|---|')
    delta = [('7 Fail (defect) rows', '+7', 7),
             ('TC-006, TC-007, TC-009, TC-010, TC-017 merged: feature tabs have no control', '−4', 3),
             ('TC-008 split: step 1 in entry 1, step 2 its own entry', '+0', 3),
             ('O-2 (finding): the ready notification before the tile updates', '+1', 4),
             ('3 Blocked rows and 2 observations folded in or not raised', '+0', 4)]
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
    out.append(', '.join(f'**{i}**' for i in range(1, len(E) + 1)) + '. Nothing is filed until the review page\'s decisions come back.\n')
    with open(os.path.join(BATCH, NAME + '.md'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))
    return delta


if __name__ == '__main__':
    d = build()
    print('entries', len(E), 'delta lands on', d[-1][2])

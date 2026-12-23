# gen.py: writes the R1 eBug drafts of Batch editing UX Refinement (Android, 20.20.0) and copies each entry's files.
# Usage (repo root): python -I -X utf8 library/phd/batch-editing-ux-refinement/android/ebugs/2026-12-22-r1/generators/gen.py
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
NAME = f'{DATE}_eBug_drafts_Batch-Editing-UX-Refinement-R1_{V}'
IMG = os.path.join(BATCH, NAME + '_images')
PM = 'https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id='
DS = 'https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id='
PMSRC = 'Batch Edit PM Figma (page 584:2617, UI/UX Optimization)'
DSSRC = 'Batch Edit Design Figma (page 296:13405 「20261207」, section 318:5887 spec)'
DEVICE = 'Device: Google Pixel 8a / Android 16'


def link(board, what, node, src=DSSRC, base=DS):
    return f'Spec Link: {src}, {board} board ({what}) -\n{base}{node}'


OPEN = ['Launch the APP', 'Tap 「Edit」 on the Launcher', 'Tap 「Batch」', 'Select 5 photos', 'Tap 「Next」']

E = []

E.append(dict(iss='ISS-BUX-01', title='A tap on a dimmed control in delete mode closes delete mode', cls='Functional', sev='S3', owner='RD',
  step='TC-004 (steps 2–5)', rep='2/2 (R1-a and the wrap-up recheck)',
  qa='Batch of 5. Long press a thumbnail: the top-bar icons, Undo / Redo, compare and the tool bar are dimmed (step 1 pass). A tap on 「Adjustments」 does not open the room but the × marks and 「Done」 disappear and the controls turn bright (delete mode left as with 「Done」). Undo, compare and Home, each tapped from a fresh delete mode, do the same: nothing runs, delete mode closes. Q-2 ruling (REQ-003): dimmed means disabled, a tap does nothing. Replayed at the wrap-up 12:05 with the same result (TC-004-r-mode / TC-004-r-after). Log: no error or crash in the window.',
  sd='Batch_Editing: A tap on a dimmed control in delete mode closes delete mode', tag='',
  steps=OPEN + ['Long-press a thumbnail', 'Tap 「Adjustments」', 'Check the result'],
  res='The room does not open, but delete mode closes: × and 「Done」 disappear. Undo, compare and Home do the same.',
  res_zh='刪除模式下點變暗的工具，雖然不會開啟，但會直接離開刪除模式（× 與 Done 消失、工具恢復可用）。',
  exp='Dimmed controls are disabled in delete mode: a tap does nothing and delete mode stays until 「Done」.',
  exp_zh='刪除模式下變暗的按鈕為停用，點了沒有反應，維持刪除模式直到按 Done。',
  spec='',
  links=[link('ux-ds-spec', '352:2555 delete mode: everything but the strip dimmed; Q-2 answer: dimmed means disabled', '352-2555'),
         link('Spec - UI', 'D1-11, D1-19: the strip stays in delete mode until 「Done」', '703-9077', PMSRC, PM)],
  files=[('screenshots/TC-004-r-mode.png', 'bux01_delete_mode_dimmed.png'), ('screenshots/TC-004-r-after.png', 'bux01_after_adjustments_tap.png')]))

E.append(dict(iss='ISS-BUX-02', title='Filter, Text, Sticker and Background Art rooms have no ⓘ', cls='UX', sev='S3', owner='RD',
  step='TC-044, TC-045, TC-046, TC-047, TC-048', rep='4/4 rooms',
  qa='Batch of 5. Filter, Text (「Text」 entry), Sticker and Background Art: the top bar holds only 「All」 at the top right; the top left is empty and the page source has no info / help element. The Adjustments room has it (batchInfoBtn, 「Help」), so the app has the control. Design 302:9605, 297:9224, 297:8787 and 297:3734 draw ⓘ at the top left of each room; Q-5 ruling (REQ-003): ⓘ opens a dialog explaining the room (text not given), so TC-048 could not be run past the missing button. Crop & Rotate (‹ there) and AI Enhance (nothing) are not drawn with ⓘ and are not part of this entry (O-7).',
  sd='Batch_Editing: Filter, Text, Sticker and Background Art rooms have no ⓘ', tag='[UX]',
  steps=OPEN + ['Tap 「Filter」', 'Check the top left of the room'],
  res='The Filter room has no ⓘ at the top left. Text, Sticker and Background Art are the same; only Adjustments has ⓘ.',
  res_zh='Filter、Text、Sticker、Background Art 左上角沒有 ⓘ，只有 Adjustments 有。',
  exp='Filter, Text, Sticker and Background Art show ⓘ at the top left; a tap opens a dialog explaining the room.',
  exp_zh='各功能房間左上角都有 ⓘ，點擊開啟說明該功能的對話框。',
  spec='',
  links=[link('ux-ds-spec', '297:8787 Filter room: ⓘ at the top left', '297-8787'),
         link('ux-ds-spec', '302:9605 Text room: ⓘ at the top left; Q-5 answer: it opens a dialog explaining the room', '302-9605'),
         link('ux-ds-spec', '297:9224 Sticker room', '297-9224'),
         link('ux-ds-spec', '297:3734 Background Art room', '297-3734')],
  files=[('screenshots/TC-046-room.png', 'bux02_filter_no_info.png'), ('screenshots/TC-044-room.png', 'bux02_text_no_info.png'),
         ('screenshots/TC-045-room.png', 'bux02_sticker_no_info.png'), ('screenshots/TC-047-room.png', 'bux02_background_no_info.png')]))

E.append(dict(iss='ISS-BUX-03', title='Filter room has no ⊕ and no 「Lomo」 「Artistic」 「B&W」 filters', cls='UX', sev='S4', owner='PM',
  step='TC-046', rep='1/1',
  qa='Batch of 5 › Filter. Bottom bar ✕ / Reset ⟳ / Undo / Redo / ✓ (no ⊕). The list starts with a 「Custom Filter」 tile, then the categories Trending, Pure, Basic, Warm, Life, Vintage, Urban, Retro, Season, Lights, Nature, Scenery, Food, Festival, Geometric, Travel; no 「Lomo」, 「Artistic」 or 「B&W」. Design 297:8787 draws 「Custom」 「Lomo」 「Artistic」 「B&W」 and ⊕ in the bottom bar. The filter list may be server content and the board drawing a sample, so this goes to PM with a proposal (as PHA262026P0307 did for the Background Art room\'s ⊕). The missing ⓘ is ISS-BUX-02.',
  sd='Batch_Editing: Filter room has no ⊕ and no 「Lomo」 「Artistic」 「B&W」 filters', tag='[UX]',
  steps=OPEN + ['Tap 「Filter」', 'Check the bottom bar and the filter categories'],
  res='The Filter room has no ⊕ in its bottom bar, and its categories have no 「Lomo」 「Artistic」 「B&W」.',
  res_zh='Filter 房間底列沒有 ⊕，分類也沒有 Lomo、Artistic、B&W。',
  exp='Proposal: ⊕ in the bottom bar and 「Lomo」 「Artistic」 「B&W」 as in Design 297:8787 (PM to confirm).',
  exp_zh='建議：依 Design 297:8787 提供 ⊕ 與 Lomo / Artistic / B&W（請 PM 確認）。',
  spec='',
  links=[link('ux-ds-spec', '297:8787 Filter room: intensity slider, 「Custom」 「Lomo」 「Artistic」 「B&W」, bottom bar ✕ / Undo / Redo / ⊕ / ✓', '297-8787')],
  files=[('screenshots/TC-046-room.png', 'bux03_filter_bar_no_plus.png'), ('screenshots/TC-046-categories.png', 'bux03_filter_categories.png')]))

E.append(dict(iss='ISS-BUX-04', title='Text room has no compare button', cls='UX', sev='S4', owner='RD',
  step='TC-044', rep='1/1',
  qa='Batch of 5 › Text › 「Text」 (the Text tool first opens a 「Text」 / 「Text Bubble」 menu); the room adds a 「Text here」 box. The canvas has a pencil at its bottom left and a layers button at its bottom right; there is no compare button (the Filter, Sticker and Background Art rooms show one at the canvas bottom right). Tabs 「Preset」 「Font」 「Style」 and the bottom bar ✕ / Undo / Redo / ⊕ / ✓ match. The category chips (「Favorites」 「Trending」 「Background」 「Colorful」 …, not the board\'s 「Back to school」 「Teens」 「Photos」) are server content and not raised. The missing ⓘ is ISS-BUX-02.',
  sd='Batch_Editing: Text room has no compare button', tag='[UX]',
  steps=OPEN + ['Tap 「Text」', 'Tap 「Text」 in the menu', 'Check the canvas bottom right'],
  res='The Text room shows a layers button at the canvas bottom right and no compare button.',
  res_zh='Text 房間畫面右下角只有圖層按鈕，沒有比較（compare）按鈕。',
  exp='The Text room has the compare button at the canvas bottom right, as in the other feature rooms.',
  exp_zh='Text 房間畫面右下角應有比較按鈕，與其他功能房間一致。',
  spec='',
  links=[link('ux-ds-spec', '302:9605 Text room: compare button at the canvas bottom right', '302-9605')],
  files=[('screenshots/TC-044-room.png', 'bux04_text_no_compare.png')]))

NOT_RAISED = [
  ('TC-043', 'Fail (defect)', 'Same OS ticket PHA262026P0292 (Background Art 「All」 does not skip photos with no subject): RD/PM ruled it expected 2026-12-22 (the mask comes from the server; the ! shows only when the mask is transparent). In dedupe.txt'),
  ('TC-047 (⊕ part)', 'Fail (defect)', 'Same OS ticket PHA262026P0307 (Background Art Room has no ⊕). In dedupe.txt; the ⓘ part is ISS-BUX-02'),
  ('TC-044 (category chips)', 'Fail (defect)', 'Design sample categories against server content; not raised'),
  ('O-1, O-9', 'observation (spec)', 'Table wording (「Adjustments」); ✓ disabled after a removal alone agrees with R-052 (a removal is no edit)'),
  ('O-2', 'observation (finding)', 'Background Art covers no-subject photos on a second apply: same mask behaviour as PHA262026P0292 (ruled expected)'),
  ('O-3', 'observation (environment)', 'No subject-free landscape on the Pixel 8a; generated stand-ins'),
  ('O-4, O-6, O-8', 'observation (knowledge)', 'Parked in the knowledge inbox (I-088, I-089, I-090)'),
  ('O-5, O-10, O-11', 'observation (tooling)', 'Dialog buttons pressed by id; TC-050 re-run at the wrap-up and recorded Pass; coverage-page.ts reads no Android presses'),
]

ROWMAP = [
  ('TC-004', 'Fail', 'defect', '1. ISS-BUX-01'),
  ('TC-043', 'Fail', 'defect', 'dedupe: PHA262026P0292 (ruled expected)'),
  ('TC-044', 'Fail', 'defect', '2. ISS-BUX-02 (ⓘ) and 4. ISS-BUX-04 (compare)'),
  ('TC-045', 'Fail', 'defect', '2. ISS-BUX-02'),
  ('TC-046', 'Fail', 'defect', '2. ISS-BUX-02 (ⓘ) and 3. ISS-BUX-03 (⊕, filters)'),
  ('TC-047', 'Fail', 'defect', '2. ISS-BUX-02 (ⓘ); ⊕ in dedupe: PHA262026P0307'),
  ('TC-048', 'Fail', 'defect', 'merged into 2. ISS-BUX-02'),
  ('TC-050', 'Pass (re-run)', '-', 'R1-a Fail re-run at the wrap-up: Pass (O-10)'),
  ('O-1', 'observation', 'spec', 'not raised'),
  ('O-2', 'observation', 'finding', 'ticket PHA262026P0292'),
  ('O-3', 'observation', 'environment', 'not raised'),
  ('O-4', 'observation', 'knowledge', 'inbox I-088'),
  ('O-5', 'observation', 'tooling', 'not raised'),
  ('O-6', 'observation', 'knowledge', 'inbox I-089'),
  ('O-7', 'observation', 'spec', 'folded into 2. ISS-BUX-02'),
  ('O-8', 'observation', 'knowledge', 'inbox I-090'),
  ('O-9', 'observation', 'spec', 'not raised (agrees with R-052)'),
  ('O-10', 'observation', 'tooling', 'TC-050 re-recorded Pass'),
  ('O-11', 'observation', 'tooling', 'not raised (script gap)'),
]


def build():
    if os.path.isdir(IMG):
        shutil.rmtree(IMG)
    out = []
    out.append(f'# Batch editing UX Refinement (Android) — eBug drafts, run R1 (table v2), PhotoDirector {V} build 90202000\n')
    out.append('**Source:** spec-agent-v2 run `library/phd/batch-editing-ux-refinement/android/runs/2026-12-22-r1-pixel8a/` — phase R1 of draft `drafts/20261222-104159` (table v2, 54 rows), 2026-12-22 11:05 → 12:06 on Google Pixel 8a (Android 16) through Appium / UiAutomator2, Test Server, Premium through the debug 「Set to subscriber」 switch (KP-131), set back to Free at the end. Build 20.20.0.v202612161943 (versionCode 90202000) from TR261216-0065. Tally: 47 Pass, 7 Fail, 0 Blocked, 0 Not run.\n')
    out.append('**Status:** nothing filed, uploaded or commented. TR for this build: TR261216-0065. Dedupe: `dedupe.txt` (PhotoDirector Mobile for Android pool only, per OS).\n')
    out.append('Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), a red-boxed image on every entry, no video. PhotoDirector tags: Functional untagged, `[AIAgent][UX]` for what other products tag [UI] (any owner); open questions go to PM with a proposal. The ISS-ID, not the number, identifies an entry.\n')
    rd = sum(1 for e in E if e['owner'] == 'RD')
    out.append(f'**What is drafted:** {len(E)} entries (ISS-BUX-01…{len(E):02d}) from 7 Fail rows and their observations: {rd} to RD, {len(E) - rd} to PM.\n')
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
    out.append(f'Run counts: 7 Fail (all defect; TC-050 re-run Pass at the wrap-up), 0 Blocked, 11 observations. The run counts failed cases and this file counts defects: {len(E)} entries.\n')
    out.append('### Delta\n\n| Step | Change | Running total |\n|---|---|---|')
    delta = [('7 Fail (defect) rows', '+7', 7), ('TC-043 a same-OS ticket ruled expected (dedupe.txt)', '−1', 6),
             ('TC-045, TC-047, TC-048 merged into TC-044\'s ⓘ entry', '−3', 3),
             ('TC-044 split: ⓘ and the compare button', '+1', 4), ('TC-046 split: ⓘ (merged) and ⊕ / filters', '+0', 4),
             ('11 observations folded in or not raised', '+0', 4)]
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

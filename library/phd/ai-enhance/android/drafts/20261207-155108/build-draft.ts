// Rebuilds draft.csv for phd/ai-enhance android from the rows below (user, 2026-12-07: the 2026-12-01 GPT Image 2.5
// run record turned into a table). Run: node library/phd/ai-enhance/android/drafts/20261207-155108/build-draft.ts
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const ACTION_ID = 'genimage_1_img_openai_gptimage2.5sunburst';
const STYLE_ID = 'Style_003_Custom_AIImageEnhancement_gpt-image-2.5-sunburst';
const PAID = '1. PhotoDirector Android (build under test) on the Test Server with 「Set to subscriber」 ON\n2. Mine shows 「Hello VIP」\n3. At least 6 credits, with the balance noted from Mine before the tap\n4. logcat running for the run';

type Row = { id: string; section: string; pre: string; action: string; expected: string; pri: string; ref: string; notes: string };
const rows: Row[] = [];

const scenarios: [string, string, string, string][] = [
  // name, payload mode, matching photo, extra check
  ['General', 'general', 'an everyday photo with a person and background', ''],
  ['Portrait', 'portrait', 'a close-up portrait (face, hair, jewellery visible)', ''],
  ['Anime', 'anime', 'an anime or illustration image', ''],
  ['Product', 'product', 'a product photo (one object on a plain background)', ''],
  ['Scenery', 'scene', 'a landscape photo with no people', ''],
  ['Pets', 'pets', 'a photo of a cat or dog', ''],
  ['Concert', 'concerts', 'a low-light concert or stage photo', ''],
];
scenarios.forEach(([name, mode, photo], i) => rows.push({
  id: `TC-${String(i + 1).padStart(3, '0')}`, section: 'Advanced scenarios on GPT Image 2.5',
  pre: `${PAID}\n5. AI Enhance opened from the Launcher with ${photo}`,
  action: `1. Tap the 「Advanced」 tab\n2. Tap 「${name}」\n3. Tap the enhance button`,
  expected: [
    'A waiting screen shows while the image is made, and the enhanced result opens in AI Enhance',
    `logcat: the request's actionId is 「${ACTION_ID}」`,
    `logcat: the payload's style_id is 「${STYLE_ID}」 with mode 「${mode}」`,
    'The credit balance drops by 6, charged once',
    `The result keeps the subject (faces, hair, clothes, details) and looks sharper, in the ${name} style`,
  ].join('\n'),
  pri: 'P1', ref: 'R-001, R-002, R-004, R-005, R-006', notes: `REQ-003 (Q-2: 6 credits). Seen on 2026-12-01 (Pixel 8a, 20.19.5): ${name} passed${i ? '' : ', 38 s'}; that run used one portrait for every scenario, so the subject matching this scenario was not judged`,
}));

rows.push({
  id: 'TC-008', section: 'Advanced scenarios on GPT Image 2.5',
  pre: `${PAID}\n5. AI Enhance opened with a portrait, 「Advanced」 › 「General」 selected`,
  action: '1. Tap the enhance button three times quickly',
  expected: 'One generation starts\nThe credit balance drops by 6 only once\nlogcat shows one request with actionId 「' + ACTION_ID + '」',
  pri: 'P2', ref: 'R-007', notes: 'KP-019',
});
rows.push({
  id: 'TC-009', section: 'Advanced scenarios on GPT Image 2.5',
  pre: '1. TC-001 to TC-007 done on this account',
  action: '1. Open Mine\n2. Open the credit balance\n3. Open the credit detail',
  expected: 'Each Advanced enhance from TC-001 to TC-007 is listed as AI Enhance with 6 credits\nThe balance equals the one noted before TC-001 minus 6 for each Advanced enhance',
  pri: 'P2', ref: 'R-004, R-008', notes: 'KP-017. Seen on 2026-12-01: 1545 → 1503 over 7 enhances',
});
rows.push({
  id: 'TC-014', section: 'Advanced scenarios on GPT Image 2.5',
  pre: '1. PhotoDirector Android (build under test) on the Test Server with 「Set to subscriber」 OFF\n2. Mine shows 「Upgrade to Premium!」\n3. The credit balance noted from Mine\n4. logcat running for the run\n5. AI Enhance opened from the Launcher with a portrait',
  action: '1. Tap the 「Advanced」 tab\n2. Tap 「General」\n3. Tap the enhance button',
  expected: 'No Advanced enhance runs\nThe app offers Premium (subscription page or prompt)\nlogcat: no request with actionId 「' + ACTION_ID + '」\nThe credit balance does not change',
  pri: 'P1', ref: 'R-009', notes: 'REQ-003 (Q-1: Advanced is for subscribers only). Turn 「Set to subscriber」 back ON after the row',
});

[['TC-010', 'General'], ['TC-011', 'Portrait']].forEach(([id, name]) => rows.push({
  id, section: 'Standard tab',
  pre: `${PAID}\n5. AI Enhance opened with a portrait`,
  action: `1. Tap the 「Standard」 tab\n2. Tap 「${name}」\n3. Tap the enhance button`,
  expected: [
    '「Creating Your AI Image」 shows, then the enhanced result opens',
    `logcat: no request with actionId 「${ACTION_ID}」 and no applyEffect`,
    'The credit balance does not change',
  ].join('\n'),
  pri: 'P2', ref: 'R-010', notes: `REQ-003 (Q-1: only Advanced uses GPT). Seen on 2026-12-01: Standard ${name} took ${name === 'General' ? 18 : 13} s, 0 credits, not GPT`,
}));

rows.push({
  id: 'TC-012', section: 'After an enhance',
  pre: '1. Right after TC-002: the Advanced 「Portrait」 result open in AI Enhance',
  action: '1. Tap 「General」 in the 「Advanced」 tab\n2. Tap 「Anime」\n3. Tap the 「Standard」 tab',
  expected: 'Every scenario button shows 「Enhanced」 and nothing happens when it is tapped\nNo credits are charged',
  pri: 'P2', ref: 'R-020', notes: 'REQ-003 (Q-3: intended)',
});
rows.push({
  id: 'TC-013', section: 'After an enhance',
  pre: '1. Right after TC-012',
  action: '1. Close AI Enhance\n2. Open AI Enhance again on the same photo\n3. Tap 「Advanced」 › 「General」\n4. Tap the enhance button',
  expected: 'The scenario buttons can be tapped again\nThe General enhance runs on GPT Image 2.5 (actionId 「' + ACTION_ID + '」, mode 「general」)\nThe credit balance drops by 6',
  pri: 'P2', ref: 'R-001, R-020', notes: 'REQ-003 (Q-3: intended)',
});

const q = (s: string) => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
const head = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const body = rows.map(r => [r.id, r.section, r.pre, r.action, r.expected, r.pri, r.ref, r.notes, 'new', ''].map(q).join(','));
writeFileSync(join(here, 'draft.csv'), '﻿' + [head.join(','), ...body].join('\r\n') + '\r\n');
console.log(`draft.csv: ${rows.length} rows`);

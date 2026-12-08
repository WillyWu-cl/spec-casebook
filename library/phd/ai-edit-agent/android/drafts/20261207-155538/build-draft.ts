// Rebuilds draft.csv for phd/ai-edit-agent android (user, 2026-12-07: open a photo, pick an inspiration, check the
// image is made, plus what the flow needs around it). Sources: the [Inspiration] board, the Kanban item, the
// 2026-12-03 and 2026-12-07 walks on the S23. Run: node library/phd/ai-edit-agent/android/drafts/20261207-155538/build-draft.ts
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const PAID = '1. PhotoDirector Android (build under test) on the Test Server with 「Set to subscriber」 ON\n2. Mine shows 「Hello VIP!」 and a credit balance (not 「--」)\n3. At least 6 credits, with the balance noted before the tap\n4. logcat running for the run';
const MADE = [
  'The chat shows 「Thinking...」 and the composer 「Task in progress...」 while the image is made',
  'An edited image appears in the chat as the AI Edit Agent\'s reply, with the change the prompt asked for',
  'The credit balance drops by 6 at once, with no cost dialog (Q-4)',
  'logcat: the turn ends with outputs (not 「final_state: block」) and the image request names GPT Image 2.5 sunburst (record the id: Q-2)',
];
const S1 = 'Inspiration with a photo', S2 = 'Inspiration from the Launcher (no photo)', S3 = 'Result and credits', S4 = 'Free user';

type Row = { id: string; section: string; pre: string; action: string; expected: string; pri: string; ref: string; notes: string };
const rows: Row[] = [
  {
    id: 'TC-001', section: S1,
    pre: `${PAID}\n5. A portrait opened in the Edit room`,
    action: '1. Tap the 「Edit」 tab\n2. Tap 「AI Edit Agent」',
    expected: 'The AI Edit Agent opens with the photo in the composer\nThe first chip is 「Need inspiration? I\'ve got you!」\nThree inspiration chips follow it (they vary, e.g. 「Remove unwanted objects」, 「Overjoyed Pet」)\n「View all inspirations ›」 shows under the chips\nNo chip or card shows a 「Most used」 tag',
    pri: 'P1', ref: 'R-001, R-002, R-003, R-005', notes: 'Board frame 2-2. Seen on 2026-12-03 (S23, 20.19.5)',
  },
  {
    id: 'TC-002', section: S1,
    pre: '1. Right after TC-001',
    action: '1. Tap 「Need inspiration? I\'ve got you!」',
    expected: 'The request is sent at once: the chat shows the photo as 「Image 1」 and the message 「Suggest me what to edit」\nThe AI Edit Agent replies with edit suggestions for this photo\nThe request uses one chat, but no credits are taken for the suggestions',
    pri: 'P1', ref: 'R-005, R-012', notes: 'REQ-003 (Q-1: a chat, no credits). Seen on 2026-12-03: sent at once, then 「Thinking...」',
  },
  {
    id: 'TC-003', section: S1,
    pre: '1. Right after TC-002, the suggestions shown',
    action: '1. Tap one of the suggested edits (or send it as the reply asks)',
    expected: MADE.join('\n'),
    pri: 'P1', ref: 'R-006, R-007, R-008, R-009', notes: 'Q-2, Q-4, KP-150. Seen on 2026-12-07: the suggestion buttons fill the composer and are not sent by themselves',
  },
  {
    id: 'TC-004', section: S1,
    pre: `${PAID}\n5. AI Edit Agent open with a portrait in the composer (as TC-001)`,
    action: '1. Tap the second chip (an inspiration, e.g. 「Remove unwanted objects」)',
    expected: 'The inspiration\'s prompt fills the composer and is not sent yet\nThe photo stays in the composer',
    pri: 'P1', ref: 'R-004', notes: 'Seen on 2026-12-07: an inspiration fills the composer with its prompt',
  },
  {
    id: 'TC-005', section: S1,
    pre: '1. Right after TC-004',
    action: '1. Tap the send arrow',
    expected: MADE.join('\n'),
    pri: 'P1', ref: 'R-006, R-007, R-008, R-009', notes: 'Q-2, Q-4, KP-150. Seen on 2026-12-07 (S23, 20.19.5, 「Try a rich jewel-tone look」): the image was made in about 55 s as 「Result 1」, but 7 credits were taken and logcat named nano-banana-2',
  },
  {
    id: 'TC-006', section: S1,
    pre: `${PAID}\n5. AI Edit Agent open with a portrait in the composer (as TC-001)`,
    action: '1. Tap 「View all inspirations ›」',
    expected: 'The 「Inspirations」 sheet opens on the 「Photo」 tab\nEach card shows a before/after picture and its name (e.g. 「Enhance the photo」, 「Change to vintage film tone」, 「Blur the background」)\nA 「Video」 tab sits beside 「Photo」\nNo card shows a 「Most used」 tag',
    pri: 'P1', ref: 'R-003, R-010', notes: 'Seen on 2026-12-07 (S23, 20.19.5)',
  },
  {
    id: 'TC-007', section: S1,
    pre: '1. Right after TC-006',
    action: '1. Tap 「Change to vintage film tone」\n2. Tap the send arrow',
    expected: 'Step 1: the sheet closes and the composer holds 「Change the photo tones to a soft, moody film look. Give it a vintage and nostalgic vibe.」 with the photo\nStep 2: ' + MADE.join('\nStep 2: '),
    pri: 'P1', ref: 'R-004, R-006, R-007, R-008, R-009, R-010', notes: 'Q-2. Seen on 2026-12-07: step 1 as expected; step 2 ended in 「An Error Has Occurred」 (403 「Fail to verify uuid」: the phone\'s credits read 「--」), so the image was not judged. Again after the account fix: the image was made, 7 credits (1993 → 1986), logcat named nano-banana-2',
  },
  {
    id: 'TC-008', section: S1,
    pre: `${PAID}\n5. AI Edit Agent open with a portrait in the composer (as TC-001)`,
    action: '1. Tap the light-bulb button in the composer',
    expected: 'The same 「Inspirations」 sheet opens as from 「View all inspirations ›」',
    pri: 'P2', ref: 'R-010', notes: '',
  },
  {
    id: 'TC-009', section: S2,
    pre: `${PAID}\n5. PhotoDirector on the Launcher`,
    action: '1. Tap 「AI Edit Agent」 on the Launcher',
    expected: 'The AI Edit Agent opens with an empty composer 「Tell AI Edit Agent your requirements」\nThe first chip is 「Import a photo. I\'ll suggest edits!」\nThree inspiration chips and 「View all inspirations ›」 follow it',
    pri: 'P1', ref: 'R-001, R-002', notes: 'Board frame 2-1. Seen on 2026-12-03 and 2026-12-07',
  },
  {
    id: 'TC-010', section: S2,
    pre: '1. Right after TC-009',
    action: '1. Tap 「Import a photo. I\'ll suggest edits!」\n2. Tap a portrait in the photo picker\n3. Tap 「Next」',
    expected: 'Step 1: the photo picker opens\nStep 3: back in the AI Edit Agent, the photo sits in the composer\nStep 3: the composer already holds 「Suggest me what to edit」 and nothing is sent until the send arrow is tapped',
    pri: 'P1', ref: 'R-002', notes: 'PHA26V202P0008 (prompt not prefilled): still so on 2026-12-07 (S23, 20.19.5). A first-time 「Now Supports Prompt-Tagged Images!」 tip may open after Next: close it with ✕',
  },
  {
    id: 'TC-011', section: S2,
    pre: '1. Right after TC-010',
    action: '1. Read the chips above the composer',
    expected: 'The first chip now reads 「Need inspiration? I\'ve got you!」, as with an imported photo',
    pri: 'P2', ref: 'R-001, R-002', notes: 'PHA26V202P0009 (chip stays 「Import a photo…」): still so on 2026-12-07',
  },
  {
    id: 'TC-012', section: S2,
    pre: '1. Right after TC-011',
    action: '1. Tap the send arrow\n2. Tap one of the suggested edits (or send it as the reply asks)',
    expected: 'Step 1: the chat shows the photo and 「Suggest me what to edit」, and the AI Edit Agent replies with edit suggestions\nStep 1: the request uses one chat, but no credits are taken for the suggestions\nStep 2: ' + MADE.join('\nStep 2: '),
    pri: 'P1', ref: 'R-002, R-006, R-007, R-008, R-009, R-012', notes: 'REQ-003 (Q-1), Q-2, Q-4. Seen on 2026-12-07: 「Suggest me what to edit」 took no credits; its suggestion buttons fill the composer',
  },
  {
    id: 'TC-013', section: S3,
    pre: '1. TC-003, TC-005, TC-007 and TC-012 done on this account',
    action: '1. Tap the credit balance at the top\n2. Open the credit detail',
    expected: 'Each image from those rows is listed under AI Edit Agent with 6 credits (Q-4)\nThe suggestion requests (TC-002, TC-012 step 1) are not listed',
    pri: 'P2', ref: 'R-008, R-011, R-012', notes: 'KP-017, REQ-003 (Q-1: only images and videos are charged). Seen on 2026-12-07: listed as 「AI Edit Agent -7」',
  },
  {
    id: 'TC-014', section: S3,
    pre: `${PAID}\n5. An inspiration's prompt and a photo in the composer (as TC-004)`,
    action: '1. Tap the send arrow three times quickly',
    expected: 'One request is sent (one message in the chat)\nThe credit balance drops by 6 only once',
    pri: 'P2', ref: 'R-013', notes: 'KP-019',
  },
  {
    id: 'TC-015', section: S3,
    pre: `${PAID}\n5. An inspiration's prompt and a photo in the composer (as TC-004)`,
    action: '1. Tap the send arrow\n2. While 「Thinking...」 shows, press Home\n3. Wait 1 minute\n4. Open PhotoDirector again',
    expected: 'The AI Edit Agent shows the finished image in the chat (or keeps working and then shows it)\nNo network error and no second charge',
    pri: 'P2', ref: 'R-014', notes: 'KP-039, KP-118',
  },
  {
    id: 'TC-016', section: S3,
    pre: '1. Right after TC-005 (an image made in the chat)',
    action: '1. Tap the History button at the top',
    expected: 'My AI Artwork opens on its AI Edit Agent tab\nThe image made in TC-005 is in it',
    pri: 'P2', ref: 'R-015', notes: 'KP-026, KP-024',
  },
  {
    id: 'TC-017', section: S4,
    pre: '1. PhotoDirector Android (build under test) on the Test Server with 「Set to subscriber」 OFF\n2. Mine shows 「Upgrade to Premium!」\n3. AI Edit Agent not opened yet on this install',
    action: '1. Tap 「AI Edit Agent」 on the Launcher\n2. Tap 「Try now」',
    expected: 'Step 1: 「Your Free Trial is Ready!」 opens with 「Explore the AI Edit Agent with 3 free chats. For detailed credit rules, tap the info icon ⓘ in the top right corner.」 and 「Try now」\nStep 2: the dialog closes on the AI Edit Agent with 「Import a photo. I\'ll suggest edits!」 first',
    pri: 'P2', ref: 'R-016', notes: 'KP-150. Seen on 2026-12-07 (S23, 20.19.5)',
  },
  {
    id: 'TC-018', section: S4,
    pre: '1. Right after TC-017, a free chat left\n2. At least 6 credits, with the balance noted',
    action: '1. Import a portrait with 「Import a photo. I\'ll suggest edits!」\n2. Tap 「View all inspirations ›」\n3. Tap 「Change to vintage film tone」\n4. Tap the send arrow',
    expected: 'Step 4: the edited image appears in the chat\nStep 4: one of the 3 free chats is used\nStep 4: the credit balance drops by 6',
    pri: 'P2', ref: 'R-016, R-017', notes: 'REQ-003 (Q-3: a Free user\'s image is charged), KP-150. Turn 「Set to subscriber」 back ON after the row',
  },
];

const q = (s: string) => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
const head = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
writeFileSync(join(here, 'draft.csv'), '﻿' + [head.join(','), ...rows.map(r => [r.id, r.section, r.pre, r.action, r.expected, r.pri, r.ref, r.notes, 'new', ''].map(q).join(','))].join('\r\n') + '\r\n');
console.log(`draft.csv: ${rows.length} rows`);

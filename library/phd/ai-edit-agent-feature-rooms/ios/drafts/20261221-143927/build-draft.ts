// Builds draft.csv for phd/ai-edit-agent-feature-rooms (PM Figma 3419:161, spec set 2026-12-21).
// Usage (repo root): node library/phd/ai-edit-agent-feature-rooms/android/drafts/20261221-143927/build-draft.ts <android|ios> <out.csv>
// The same script builds both tables; platform differences are marked with A(...) / I(...) below.
import { writeFileSync } from 'node:fs';

const platform = process.argv[2] as 'android' | 'ios';
const out = process.argv[3];
if (!['android', 'ios'].includes(platform) || !out) throw new Error('usage: build-draft.ts <android|ios> <out.csv>');
const android = platform === 'android';

type Row = { id: string; section: string; pre: string; action: string; expected: string; pri: string; ref: string; notes?: string; only?: 'android' | 'ios' };
const lines = (...xs: string[]) => xs.filter(Boolean).join('\n');
const steps = (...xs: string[]) => xs.filter(Boolean).map((x, i) => `${i + 1}. ${x}`).join('\n');

const BUILD = android
  ? 'PhotoDirector Android (27 1M build under test) on the Test Server'
  : 'PhotoDirector iOS (27 1M build under test) on the Test Server';
const PREMIUM = android
  ? 'Premium: 「Set to subscriber」 ON in Settings › About debug dialog (Mine shows 「Hello VIP!」)'
  : 'Pro: the debug subscription switch set to Pro (Mine shows the Pro state)';
const FREE = android
  ? 'Free: 「Set to subscriber」 OFF (Mine shows 「Upgrade to Premium!」)'
  : 'Free: the debug subscription switch OFF';
const LOG = android ? 'logcat running for the run' : 'the app log captured for the run';
const CREDITS = 'At least 20 credits, balance noted';
const PRE = (...extra: string[]) => steps(BUILD, PREMIUM, CREDITS, LOG, ...extra);
const PRE_FREE = (...extra: string[]) => steps(BUILD, FREE, LOG, ...extra);
const RESULT = 'AI Edit Agent opened from the Launcher 「AI Edit Agent」 shortcut with one portrait, 「Make it a watercolor painting」 sent, and its single result image shown with the suggestions under it';
const BACK = android ? 'system Back' : 'the edge-swipe back gesture';

// Whitelist rooms (Spec - Room list, table A), in the spec's order.
const ROOMS: { room: string; tab: string; scene: string; photo: string; ex: string; extra?: string; ref: string; q?: string }[] = [
  { room: 'Adjustment', tab: 'Enhance', scene: 'brightness, contrast, exposure, saturation or colour temperature', photo: 'a slightly dark, yellowish portrait', ex: '「Brighten it」, 「Soften the yellow wash」', ref: 'R-027' },
  { room: 'Filter', tab: 'Enhance', scene: 'colour grading or an overall tone or mood', photo: 'a flat-coloured street photo', ex: '「Give it a warm film tone」', ref: 'R-028' },
  { room: 'Blur / Focus', tab: 'Effects', scene: 'background blur, depth of field or focus on the subject', photo: 'a portrait with a busy background', ex: '「Blur the background」', ref: 'R-029' },
  { room: 'Denoise', tab: 'Enhance', scene: 'noise or grain in the dark areas', photo: 'a grainy night photo', ex: '「Reduce the noise」', ref: 'R-030' },
  { room: 'Enhance', tab: 'Enhance', scene: 'overall quality, or a blurry, out-of-focus photo (every Deblur idea goes here)', photo: 'a slightly blurry, low-resolution photo', ex: '「Make it clearer」, 「Sharpen the blurry photo」', extra: 'The room opens on its default entry (no GAI or non-GAI mode chosen for the user)', ref: 'R-031, R-043, R-044' },
  { room: 'Wire Removal', tab: 'Edit', scene: 'removing power lines', photo: 'a street or sky photo crossed by power lines', ex: '「Remove the power lines」', extra: 'It opens in the AI Removal category, where Wire Removal sits (Q-1: the note under the list says the Quick Actions category)', ref: 'R-032', q: 'Q-1' },
  { room: 'Removal', tab: 'Edit', scene: 'removing a passer-by, clutter or an unwanted object', photo: 'a portrait with a passer-by behind', ex: '「Remove the person in the background」', extra: 'The room opens on its default entry (no GAI or non-GAI mode chosen for the user)', ref: 'R-033, R-043' },
  { room: 'Beautify (Portrait Tools)', tab: 'Portrait', scene: 'skin smoothing, spot fading, concealing or brightening the eyes', photo: 'a close-up portrait with visible blemishes', ex: '「Smooth the skin」', ref: 'R-034' },
  { room: 'Body Tuner', tab: 'Portrait', scene: 'slimming, longer legs or reshaping the body', photo: 'a full-body portrait', ex: '「Slim the waist」', ref: 'R-035' },
  { room: 'Cutout', tab: 'Edit', scene: 'removing the background or cutting out the subject', photo: 'a portrait on a plain background', ex: '「Cut out the subject」', ref: 'R-036' },
  { room: 'Background', tab: 'Edit', scene: 'a solid-colour or picture background', photo: 'a portrait on a cluttered background', ex: '「Use a white background」', ref: 'R-037' },
  { room: 'Text', tab: 'Edit', scene: 'adding a title or text', photo: 'a travel photo with empty sky', ex: '「Add a caption」', ref: 'R-038' },
  { room: 'Sticker', tab: 'Edit', scene: 'adding stickers or emoji', photo: 'a pet or party photo', ex: '「Add some stickers」', ref: 'R-039' },
  { room: 'Mosaic', tab: 'Edit', scene: 'hiding a face or private information', photo: 'a street photo with a readable licence plate', ex: '「Blur out the license plate」', ref: 'R-040' },
];

const rows: Row[] = [];
let n = 0;
const add = (r: Omit<Row, 'id'>) => { rows.push({ id: `TC-${String(++n).padStart(3, '0')}`, ...r }); };

// ── Suggestions under an I2I result ─────────────────────────────────────────────
let S = 'Suggestions under an I2I result';
add({ section: S, pre: PRE('AI Edit Agent opened from the Launcher 「AI Edit Agent」 shortcut with one portrait in the composer'),
  action: steps('Type 「Make it a watercolor painting」', 'Tap the send arrow', 'Wait for the reply'),
  expected: lines('The reply shows one result image and a line of text about it',
    'Under it, the title 「Want to try something more creative?」 with 2 suggestion chips',
    'Below them, the title 「Continue editing in other rooms」 with 2 suggestion chips',
    '4 chips in all, the GAI section first',
    'The four chips are four different edits: no idea in one section repeats one in the other (record the four labels)',
    'All four chips look the same (shape, colour, font, no icon or badge): only the section titles tell the two kinds apart'),
  pri: 'P1', ref: 'R-002, R-003, R-005, R-006, R-007, R-014', notes: 'PM state 「default (單張結果, 2 + 2)」. The chip wording comes from the AI (sample text in the mockup)' });
add({ section: S, pre: steps(...PRE().split('\n').map(l => l.replace(/^\d+\. /, '')), RESULT),
  action: 'Tap the first chip under 「Want to try something more creative?」',
  expected: lines('The app stays in the chat: the chip\'s request is sent in the chat as today',
    'A new I2I result image appears as the AI Edit Agent\'s reply',
    android ? 'The credit balance drops by the image price as for any image request (KB KP-162: 6 seen on Android 20.19.5)' : 'The credit balance drops by the image price as for any image request',
    'No feature room opens'),
  pri: 'P1', ref: 'R-003, R-004', notes: 'Current behaviour kept for GAI chips (D1-02)' });
add({ section: S, pre: steps(...PRE().split('\n').map(l => l.replace(/^\d+\. /, '')), 'Right after TC-002: its new result shows its own suggestions'),
  action: 'Look at the suggestions under the newest result',
  expected: lines('The newest single result again shows 「Want to try something more creative?」 with 2 chips and 「Continue editing in other rooms」 with 2 chips',
    'The suggestions under the earlier result are still shown and unchanged'),
  pri: 'P2', ref: 'R-002, R-014', notes: 'Every single I2I result gets its own 2 + 2' });

// ── Opening a feature room ──────────────────────────────────────────────────────
S = 'Opening a feature room';
add({ section: S, pre: steps(BUILD, PREMIUM, CREDITS, LOG, RESULT, 'The credit balance and the chat count noted'),
  action: steps('Note which room the first 「Continue editing in other rooms」 chip asks for (e.g. 「Soften the yellow wash」 → Adjustment)', 'Tap that chip'),
  expected: lines('The matching feature room opens at once (e.g. 「Adjustment」 for 「Soften the yellow wash」), with its ‹ top left, ✕ bottom left and ✓ bottom right as in the Edit Room',
    'The image in the room is the result image of that reply (the watercolor), not the original portrait',
    'The room opens on its default state: no tool, slider, preset or tab is preselected for the user',
    'The credit balance and the chat count are unchanged'),
  pri: 'P1', ref: 'R-005, R-016, R-017, R-018, R-019, R-023, R-046', notes: 'Flow arrow 3422:615. Q-2 (no deeplink given): record the room\'s title' });
add({ section: S, pre: 'Right after TC-004, nothing changed in the room',
  action: 'Tap 「‹」 top left',
  expected: lines('The app goes straight back to the same chat (no dialog)',
    'The chat keeps its history: the request, the result image, its text and the 4 chips, at the same place',
    'No new chat is started and nothing is added to the chat',
    'The credit balance and the chat count are unchanged'),
  pri: 'P1', ref: 'R-019, R-023, R-025, R-047', notes: 'Flow arrow 3422:627 (red = return with ‹)' });
add({ section: S, pre: steps(BUILD, PREMIUM, LOG, RESULT, 'The first 「Continue editing in other rooms」 chip tapped: its room is open', 'One change made in the room (e.g. Brightness moved to +30)'),
  action: steps('Tap 「‹」 top left', 'In the dialog that opens, tap the button that stays (record its label)', 'Tap 「‹」 again', 'In the dialog, tap the button that leaves (record its label)'),
  expected: lines('Step 1: the room asks before leaving with the same dialog the Edit Room shows when leaving a room with a change',
    'Step 2: the dialog closes and the room keeps the change',
    'Step 4: the change is dropped and the app returns to the same chat with its history'),
  pri: 'P2', ref: 'R-019, R-025', notes: 'Q-4: the flow arrow takes ‹ straight to the chat, the note says the leave prompt follows the Edit Room rules' });
add({ section: S, pre: steps(BUILD, PREMIUM, LOG, RESULT, 'The first 「Continue editing in other rooms」 chip tapped: its room is open', 'One change made in the room'),
  action: 'Tap 「✕」 bottom left',
  expected: lines('The change is discarded as in the Edit Room',
    'Record the screen the app lands on (the Edit Room with the result image, or the chat): Q-5',
    'No credits or chats are used'),
  pri: 'P2', ref: 'R-019, R-023', notes: 'Q-5: ✕ is drawn but the spec only says it follows the Edit Room rules. Any outcome is recorded as Fail (question) for PM, not a pass' });
add({ section: S, pre: steps(BUILD, PREMIUM, CREDITS, LOG, RESULT, 'The non-GAI chip for Adjustment (or the first non-GAI chip) tapped: its room is open'),
  action: steps('Make one change (e.g. Brightness +30)', 'Tap 「✓」 bottom right'),
  expected: lines('The Edit Room opens with the result image and the change applied',
    'Its bottom tabs read 「Quick Action」, 「Edit」, 「Enhance」, 「Portrait」, 「Effects」 (record the tab it opens on: Q-12)',
    'The credit balance and the chat count are unchanged'),
  pri: 'P1', ref: 'R-020, R-023, R-048', notes: 'Flow arrow 3432:916' });
add({ section: S, pre: 'Right after TC-008, in the Edit Room',
  action: steps('Tap 「Quick Action」', 'Tap 「Edit」', 'Tap 「Enhance」', 'Tap 「Portrait」', 'Tap 「Effects」'),
  expected: 'Steps 1–5: on every tab the first button is 「AI Edit Agent」',
  pri: 'P1', ref: 'R-024' });

// ── Back to the chat ────────────────────────────────────────────────────────────
S = 'Back to the chat';
add({ section: S, pre: 'Right after TC-009, in the Edit Room with the change applied (the credit balance and the chat count noted)',
  action: 'Tap 「AI Edit Agent」 (the first button of the tab shown)',
  expected: lines('The original chat opens, not a new one',
    'Its history is kept: the request, the result image, its text and the 4 chips',
    'The image edited in the room is not added to the chat (Q-6)',
    'The credit balance and the chat count are unchanged'),
  pri: 'P1', ref: 'R-023, R-025, R-049', notes: 'Flow arrow 3432:920. Q-6' });
add({ section: S, pre: 'Right after TC-010, in the original chat',
  action: 'Tap the other chip under 「Continue editing in other rooms」',
  expected: lines('Its room opens with the result image of that reply (the watercolor), not the image edited in the Edit Room',
    'Nothing is preselected in the room'),
  pri: 'P2', ref: 'R-016, R-017, R-018', notes: 'Second trip from the same chat' });
add({ section: S, pre: 'Right after TC-011',
  action: steps('Tap 「‹」 to return to the chat', 'Type 「Now make it look like a pencil sketch」', 'Tap the send arrow'),
  expected: lines('The request is answered in the same chat, below the earlier history',
    'The new single result shows its own 2 + 2 suggestions'),
  pri: 'P2', ref: 'R-025, R-002' });
add({ section: S, pre: steps(BUILD, PREMIUM, LOG, 'A chat already made through TC-001 (so an older Agent chat exists)'),
  action: steps('Go to the Launcher', 'Tap 「Edit」 and open a photo in the Edit Room', 'Tap 「AI Edit Agent」'),
  expected: lines('The AI Edit Agent opens as before this change: with this photo in the composer, as a new chat',
    'The earlier chat is not opened'),
  pri: 'P1', ref: 'R-026', notes: 'Only the path Agent → room → Edit Room → Agent returns to the original chat' });
add({ section: S, pre: steps(BUILD, PREMIUM, LOG, 'Through TC-004, TC-008 and TC-010 once: the original chat reached again from the Edit Room'),
  action: steps('Leave the chat with 「‹」 until the Launcher shows', 'Tap 「Edit」, open a photo', 'Tap 「AI Edit Agent」'),
  expected: lines('A new chat opens with this photo (behaviour of today)',
    'The chat used for the room trip is not reopened'),
  pri: 'P2', ref: 'R-026' });
add({ section: S, pre: steps(BUILD, PREMIUM, LOG, RESULT, 'A non-GAI chip tapped and ✓ tapped in its room: the Edit Room shows'),
  action: steps('In the Edit Room open another tool (e.g. 「Crop」) and apply a change with ✓', 'Tap 「AI Edit Agent」'),
  expected: 'The original chat opens with its history (the path is still Agent → room → Edit Room → Agent)',
  pri: 'P3', ref: 'R-026, R-025' });
add({ section: S, pre: 'Right after TC-010, in the original chat reached from the Edit Room',
  action: 'Tap 「‹」 top left of the chat',
  expected: 'Record where the app lands (the Edit Room with the applied change, or the Launcher): Q-8',
  pri: 'P2', ref: 'R-025', notes: 'Q-8: the spec does not say where the chat\'s ‹ leads after the round trip. Any outcome is recorded as Fail (question) for PM, not a pass' });

// ── Suggestion counts by result ─────────────────────────────────────────────────
S = 'Suggestion counts by result';
add({ section: S, pre: PRE(RESULT),
  action: steps('Send up to 5 more I2I requests on different photos (e.g. a landscape 「Make it look like autumn」, a cartoon drawing 「Add snow」)', 'For each single result, record how many chips each section holds'),
  expected: lines('Every single result shows exactly 4 chips',
    'When 「Continue editing in other rooms」 has only 1 chip, 「Want to try something more creative?」 has 3 (PM state shortfall_1)',
    'Record each split seen (2 + 2, 3 + 1, 4 + 0)'),
  pri: 'P2', ref: 'R-008, R-014', notes: 'Q-9: the split comes from the AI; Inconclusive when shortfall_1 is not seen in 5 results' });
add({ section: S, pre: 'Within TC-017: a single result with no non-GAI idea (e.g. a result that is already a cartoon or an abstract artwork)',
  action: 'Look at the suggestions under that result',
  expected: lines('4 chips, all under 「Want to try something more creative?」',
    'The title 「Continue editing in other rooms」 is not shown at all'),
  pri: 'P2', ref: 'R-010, R-014', notes: 'PM state shortfall_0. Q-9: Inconclusive when not seen' });
add({ section: S, pre: PRE('AI Edit Agent opened from the Launcher shortcut with two portraits in the composer'),
  action: steps('Type 「Give both a soft watercolor feel」', 'Tap the send arrow', 'Wait for the reply with two result images'),
  expected: lines('The reply shows both result images',
    '4 chips under them, all GAI, in one section (Q-3: record its title; the mockup shows 「Want to try something more creative?」)',
    'The title 「Continue editing in other rooms」 is not shown and no chip opens a room'),
  pri: 'P1', ref: 'R-011', notes: 'PM state multi_result. Q-3' });
add({ section: S, pre: PRE(RESULT),
  action: steps('Over every result of this run, tap each 「Continue editing in other rooms」 chip once', 'Record the room each one opens'),
  expected: lines('Every non-GAI chip opens one of the 14 rooms of the list: Adjustment, Filter, Blur / Focus, Denoise, Enhance, Wire Removal, Removal, Beautify (Portrait Tools), Body Tuner, Cutout, Background, Text, Sticker, Mosaic',
    'No non-GAI chip opens a room off the list (Crop, Brush, Add Image, InstaFill, Light Hits, Splash, Fisheye, VHS, Glitch, Invert, Live, Overlay Effect, Mirror, ID Photo, Collage, Camera, AI Relight, HDR, Vignette, Sky, Dehaze, Makeup, Frame, Quick Actions (Auto), or any GAI room such as AI Hairstyle, AI Replace, AI Scene, Image to Video)',
    android ? 'No non-GAI chip opens Move or Clone (Android-only rooms, left out of the shared list)' : 'No non-GAI chip opens AI Color (an iOS-only room, left out of the shared list)'),
  pri: 'P2', ref: 'R-009, R-041, R-042', notes: 'Collected across the run' });
add({ section: S, pre: PRE('AI Edit Agent opened with a landscape photo with a dull sky'),
  action: steps('Send 「Make it look like a fantasy painting」', 'Look at the chips under the result', 'If a chip proposes an off-list edit (HDR, sky, dehaze, makeup, frame, vignette, crop, relight), tap it'),
  expected: lines('An off-list idea is shown only under 「Want to try something more creative?」',
    'Tapping it sends a generation in the chat', 'No room opens'),
  pri: 'P2', ref: 'R-041, R-004', notes: 'Q-9: Inconclusive when no off-list idea is offered' });
add({ section: S, pre: PRE('AI Edit Agent opened with one portrait'),
  action: steps('Ask for a video of the photo (e.g. 「Turn this photo into a short video」) and accept the cost dialog', 'Wait for the video reply'),
  expected: lines('The video reply shows its suggestions and cross-promotion as before this change',
    'No 「Continue editing in other rooms」 section and no chip that opens a room'),
  pri: 'P2', ref: 'R-012', notes: android ? 'Video and V2V cross-promotion are unchanged (D2-01). Costs credits (KB KP-162: 4 per second)' : 'Video and V2V cross-promotion are unchanged (D2-01). Costs credits' });
add({ section: S, pre: steps(android ? 'The PhotoDirector Android build before 27 1M (20.19.x) installed' : 'The PhotoDirector iOS build before 27 1M installed', PREMIUM, RESULT),
  action: 'Look at the suggestions under the result',
  expected: lines('The old app keeps the old suggestions: 4 GAI ideas, no 「Continue editing in other rooms」 section'),
  pri: 'P3', ref: 'R-013', notes: 'Q-10. Needs the previous build: parked when it is not available' });
add({ section: S, pre: 'Right after TC-010',
  action: steps('Open My AI Artwork from the chat\'s History button', 'Look at the AI Edit Agent tab'),
  expected: lines('The I2I result image of TC-001 is there, as today',
    'The image edited in the room and the Edit Room is not added there by the Agent'),
  pri: 'P2', ref: 'R-015' });

// ── Rooms the Agent may open ────────────────────────────────────────────────────
S = 'Rooms the Agent may open';
for (const r of ROOMS) add({ section: S, pre: PRE(`AI Edit Agent opened from the Launcher shortcut with ${r.photo}`),
  action: steps(`Send an I2I request on the photo (e.g. 「Make it a watercolor painting」)`, `If a 「Continue editing in other rooms」 chip asks for ${r.scene} (e.g. ${r.ex}), tap it`, 'Else send another I2I request and look again (3 results at most)'),
  expected: lines(`The chip opens the 「${r.room}」 room (Edit Room tab 「${r.tab}」)`,
    'The room shows the result image of that reply',
    'Nothing is preselected in the room', r.extra ?? ''),
  pri: r.room === 'Adjustment' ? 'P1' : 'P2', ref: r.ref, notes: lines(`Q-9: the chips come from the AI; Inconclusive when no chip for ${r.room} shows in 3 results. Q-2: no deeplink given`, r.q ?? '') });

// ── Plans, chats and credits ────────────────────────────────────────────────────
S = 'Plans, chats and credits';
add({ section: S, pre: PRE_FREE('A fresh Free user\'s first AI Edit Agent chat: 「Make it a watercolor painting」 sent on a portrait and its single result shown', android ? 'The free chats left (3 in all, KB KP-162) and the credit balance noted' : 'The free chats left and the credit balance noted'),
  action: steps('Look at the suggestions under the result', 'Tap a 「Continue editing in other rooms」 chip', 'Tap 「✓」 in the room', 'Tap 「AI Edit Agent」 in the Edit Room'),
  expected: lines('Step 1: a Free user also gets 「Continue editing in other rooms」 with its chips: the list is not filtered by plan',
    'Step 2: the room opens with the result image',
    'Step 4: the original chat opens with its history',
    'The free chats left and the credit balance are unchanged after the round trip'),
  pri: 'P1', ref: 'R-022, R-023, R-025' });
add({ section: S, pre: PRE_FREE('A Free user\'s single result shows a non-GAI chip for a room with Premium tools or a daily limit (e.g. Enhance, Body Tuner or Removal)'),
  action: steps('Tap that chip', 'In the room, use a Premium (crown) tool or the limited action and tap 「✓」'),
  expected: lines('The room shows the same crowns, locks and daily count a Free user sees when the room is opened from the Edit Room',
    '「✓」 on a Premium tool behaves as in the Edit Room (e.g. the Premium page opens)'),
  pri: 'P2', ref: 'R-021, R-022', notes: 'Compare with the same room opened from Launcher › Edit' });
add({ section: S, pre: PRE_FREE('All 3 free chats used, the last one ending with a single result and its 2 + 2 chips'),
  action: steps('Tap a 「Continue editing in other rooms」 chip of that result', 'Tap 「✓」 in the room', 'Tap 「AI Edit Agent」 in the Edit Room'),
  expected: lines('The room opens with no chat-limit dialog',
    'The original chat opens again with its history, with no chat-limit dialog until a new request is sent'),
  pri: 'P2', ref: 'R-023, R-025', notes: 'Entering a room and returning use no chat (D3-01)' });
add({ section: S, pre: PRE(RESULT, 'The credit detail page opened and its last entry noted'),
  action: steps('Tap a 「Continue editing in other rooms」 chip', 'Tap 「✓」 in the room', 'Tap 「AI Edit Agent」', 'Open the credit detail page again'),
  expected: 'No new credit entry since the one noted',
  pri: 'P2', ref: 'R-023', notes: android ? 'Hidden clause: no credit used (KB KP-017: the detail lists every AI use)' : 'Hidden clause: no credit used' });
add({ section: S, pre: PRE(RESULT),
  action: steps('Tap a 「Continue editing in other rooms」 chip', 'Tap 「✓」 in the room', 'Tap 「AI Edit Agent」', android ? 'Pull logcat (tags 「[PHD-A]」 and UMAAgentHelper)' : 'Pull the app log'),
  expected: 'Record every tracking event sent for the chip tap, the room and the return (Q-7: the event names are not given)',
  pri: 'P3', ref: 'R-045', notes: 'Q-7. Any outcome is recorded as Fail (question) for PM, not a pass' });

// ── Leave and return ────────────────────────────────────────────────────────────
S = 'Leave and return';
add({ section: S, pre: PRE('AI Edit Agent opened with one portrait'),
  action: steps('Send 「Make it a watercolor painting」', 'While 「Thinking...」 shows, send the app to the background for 30 s', 'Return to the app'),
  expected: lines('The result shows when it is done, with its 2 + 2 chips',
    'The chips work: a non-GAI chip opens its room'),
  pri: 'P2', ref: 'R-002, R-016', notes: android ? 'KB KP-039, KP-118 (an open Network error when the app is in the background while thinking)' : '' });
add({ section: S, pre: steps(BUILD, PREMIUM, LOG, RESULT, 'A non-GAI chip tapped: its room is open with one change'),
  action: steps('Send the app to the background for 30 s', 'Return to the app'),
  expected: lines('The room is still open with the result image and the change',
    '「✓」 still leads to the Edit Room and its 「AI Edit Agent」 to the original chat'),
  pri: 'P2', ref: 'R-019, R-025' });
add({ section: S, pre: steps(BUILD, PREMIUM, LOG, 'A chat made through TC-001 (single result with 2 + 2 chips)', 'The app closed afterwards'),
  action: steps('Open the AI Edit Agent', 'Open that chat again from its History', 'Tap a 「Continue editing in other rooms」 chip of the old result'),
  expected: lines('The reopened chat shows the result with its 2 + 2 chips',
    'The chip opens its room with that result image'),
  pri: 'P2', ref: 'R-002, R-016, R-017', notes: 'Entry: a chat reopened from History (asserts the primary entry\'s behaviour)' });

// ── Entry › Edit Room › AI Edit Agent ───────────────────────────────────────────
S = 'Entry › Edit Room › AI Edit Agent';
add({ section: S, pre: steps(BUILD, PREMIUM, CREDITS, LOG, 'Launcher › 「Edit」 › a portrait open in the Edit Room'),
  action: steps('Tap 「AI Edit Agent」', 'Send 「Make it a watercolor painting」', 'Tap a 「Continue editing in other rooms」 chip', 'Tap 「‹」 in the room', 'Tap the chip again', 'Tap 「✓」 in the room', 'Tap 「AI Edit Agent」 in the Edit Room'),
  expected: lines('Step 2: the single result shows 「Want to try something more creative?」 (2 chips) and 「Continue editing in other rooms」 (2 chips)',
    'Step 3: the room opens with the result image, nothing preselected',
    'Step 4: back in the same chat',
    'Step 6: the Edit Room opens with the result image and the change',
    'Step 7: the original chat opens with its history',
    'No credits or chats used by steps 3–7'),
  pri: 'P2', ref: 'R-002, R-016, R-017, R-020, R-025', notes: 'UI pass of the Edit Room entry (pass 12): controls from the primary rows' });

// ── Android system Back ─────────────────────────────────────────────────────────
S = 'System Back';
if (android) {
  add({ section: S, pre: steps(BUILD, PREMIUM, LOG, RESULT, 'A non-GAI chip tapped: its room is open with no change'),
    action: 'Press system Back',
    expected: 'As 「‹」: the app returns straight to the same chat with its history',
    pri: 'P2', ref: 'R-019, R-050' });
  add({ section: S, pre: steps(BUILD, PREMIUM, LOG, RESULT, 'A non-GAI chip tapped: its room is open with one change'),
    action: 'Press system Back',
    expected: 'As 「‹」 with a change: the same leave dialog as TC-006 (Q-4)',
    pri: 'P2', ref: 'R-019, R-050', notes: 'Q-4' });
  add({ section: S, pre: 'Right after TC-008, in the Edit Room with the change applied',
    action: 'Press system Back',
    expected: lines('The Edit Room behaves as it does when left with system Back after an edit (its own dialog)', 'Record where the app goes after leaving (the chat or the Launcher): Q-8'),
    pri: 'P2', ref: 'R-019, R-050', notes: 'Q-8. Any landing other than the Edit Room\'s own rule is recorded as Fail (question)' });
  add({ section: S, pre: 'Right after TC-010, in the original chat reached from the Edit Room',
    action: 'Press system Back',
    expected: lines('As the chat\'s 「‹」 (TC-016): record where the app lands (Q-8)', 'No warning dialog (KB KP-055)'),
    pri: 'P2', ref: 'R-025, R-050', notes: 'Q-8' });
}

if (!android) {
  add({ section: 'Pro and Pro+', pre: steps(BUILD, 'Pro+: the debug subscription switch set to Pro+ (Mine shows the Pro+ state)', CREDITS, LOG, RESULT),
    action: steps('Look at the suggestions under the result', 'Tap a 「Continue editing in other rooms」 chip', 'Tap 「✓」 in the room', 'Tap 「AI Edit Agent」 in the Edit Room'),
    expected: lines('Step 1: the same two sections as for Pro: 2 GAI chips and 2 non-GAI chips (the list is not filtered by plan)',
      'Step 2: the room opens with the result image, nothing preselected',
      'Step 4: the original chat opens with its history',
      'The credit balance and the chat count are unchanged'),
    pri: 'P2', ref: 'R-022, R-023, R-025', notes: 'KB KP-013: iOS has Pro and Pro+' });
}

const q = (s: string) => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
const head = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const csv = [head.join(','), ...rows.map(r => [r.id, r.section, r.pre, r.action, r.expected, r.pri, r.ref, r.notes ?? '', 'new', 'New table (REQ-001)'].map(q).join(','))].join('\n') + '\n';
writeFileSync(out, '\ufeff' + csv);
console.log(`${rows.length} rows → ${out}`);

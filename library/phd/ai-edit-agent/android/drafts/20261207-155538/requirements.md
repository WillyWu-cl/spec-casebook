# AI Edit Agent — requirements (android)
Spec: AI Edit Agent - Inspiration board and Kanban item.md, inspiration-board.png

## Inspiration chips
- R-001 [PM:inspiration-board] (frames 2-1, 2-2) The first chip depends on the photo: with no photo (Launcher entry) it is 「Import a photo. I'll suggest edits!」; with a photo (Edit room entry, or after importing one) it is 「Need inspiration? I've got you!」.
- R-002 [PM:inspiration-board] 「Import a photo. I'll suggest edits!」 opens the photo picker; after a photo is chosen the AI Edit Agent shows it with 「Suggest me what to edit」 already in the composer, and the user sends it (filed PHA26V202P0008, PHA26V202P0009).
- R-003 [PM:inspiration-board] The 「Most used」 tag is removed from the inspirations.
- R-004 [Req: REQ-002] Tapping an inspiration (chip or card) puts its prompt in the composer with the photo; nothing is sent until the send arrow (observed 2026-12-07).
- R-005 [PM:inspiration-board] 「Need inspiration? I've got you!」 sends the request at once: the user's photo with 「Suggest me what to edit」.
- R-010 [Req: REQ-002] 「View all inspirations ›」 and the composer's light-bulb button open the 「Inspirations」 sheet with 「Photo」 and 「Video」 tabs; each card shows a before/after picture and its name (observed 2026-12-07).
- R-012 [Req: REQ-002, REQ-003] **Ruling REQ-003 (2026-12-07), Q-1 「不扣點 只扣次數 只有真正產圖跟影片才會扣點」:** the agent replies to 「Suggest me what to edit」 with edit suggestions for the photo; the request uses one chat but takes no credits; only a made image or video is charged.

## Making the image
- R-006 [PM:kanban 20.19.5] An image request made from an inspiration ends with an edited image in the chat as the agent's reply.
- R-007 [KB: KP-086] While the image is made the chat shows 「Thinking...」 and the composer 「Task in progress...」; the turn ends with outputs, not 「final_state: block」.
- R-008 [KB: KP-150] An image request charges 6 credits at once, with no cost dialog (Q-4: 7 were charged per image on 2026-12-07).
- R-009 [PM:kanban 20.19.5] Image-to-image requests use GPT Image 2.5 sunburst at medium quality; the model id is read in logcat (Q-2); medium quality is not readable on the client — the model id is the check (Q-2: logcat named nano-banana-2 on 2026-12-07).
- R-011 [KB: KP-017] The credit detail lists each image under AI Edit Agent with its credits.
- R-013 [KB: KP-019] A burst of send taps sends one request and charges once.
- R-014 [KB: KP-039] A request still running when the app goes to the background shows its result after returning.
- R-015 [KB: KP-026] The History button opens My AI Artwork on its AI Edit Agent tab, holding the images made.

## Free user
- R-016 [KB: KP-150] A Free user opening the AI Edit Agent the first time sees 「Your Free Trial is Ready!」 with 「Explore the AI Edit Agent with 3 free chats. For detailed credit rules, tap the info icon ⓘ in the top right corner.」 and 「Try now」 (observed 2026-12-07).
- R-017 [KB: KP-150; Req: REQ-003] **Ruling REQ-003 (2026-12-07), Q-3 「會」:** a Free user's inspiration request uses one of the 3 free chats, and a made image is charged 6 credits as for a subscriber.

## Open questions
- Answered on 2026-12-07 (REQ-003): Q-1 (suggestions use a chat, no credits) and Q-3 (a Free user's image is charged): R-012, R-017.
- Q-2 The Kanban item moves image-to-image to 「GPT Image 2.5 sunburst medium」, but both images made on 2026-12-07 (S23, 20.19.5, 「Try a rich jewel-tone look」 and 「Change to vintage film tone」) logged the tool `nano-banana-2` (skill edit-image), not a GPT Image 2.5 id. Is the switch not live on the Test Server yet, or does the Edit Agent pick the model itself? Assumption: the build should send GPT Image 2.5 sunburst; the rows expect it, and nano-banana-2 is a failure to file to RD. R-009; TC-003, TC-005, TC-007, TC-012.
- Q-4 KP-150 says an Edit Agent image costs 6 credits, but each of the two images on 2026-12-07 took 7 (2000 → 1993 → 1986; Credit Detail 「AI Edit Agent -7」). Did the price change with the model switch? Assumption: 6, as KP-150; 7 is filed with Q-2 for PM to confirm. R-008; TC-003, TC-005, TC-007, TC-012, TC-013, TC-014, TC-018.

## Added 2026-12-07 — coverage passes and standing inputs
### Job states
Every cell names the rows that check it, or n/a when the sources define nothing for that state.

| Job | Start / loading | Success | Failure | Retry | Second failure | Partial | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Suggestion request | TC-002 | TC-002 | n/a (sources silent) | n/a (sources silent) | n/a (sources silent) | n/a (one reply) | n/a (sources silent) | n/a (sources silent) | n/a (sources silent) | n/a (the reply shows in the chat, TC-002) |
| Image request | TC-005 | TC-005 | n/a (sources silent: the error path is not specified) | n/a (sources silent) | n/a (sources silent) | n/a (one image) | n/a (sources silent) | TC-015 | n/a (sources silent) | n/a (the image shows in the chat, TC-005) |

### Error classes
| Job | Error classes |
|---|---|
| Suggestion request | n/a (the sources name no error classes) |
| Image request | n/a (the sources name no error classes) |

### Exit × stage
| Stage | Back | App to background |
|---|---|---|
| Making the image | n/a (KP-055: leaving needs no warning; not changed here) | TC-015 |
| Image shown | n/a (sources silent) | n/a (sources silent) |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-001 | No photo (Launcher) | TC-009 |
| R-001 | Photo from the Edit room | TC-001 |
| R-001 | Photo imported from the chip | TC-011 |
| R-004 | Inspiration chip | TC-004 |
| R-004 | Inspirations sheet card | TC-007 |
| R-010 | View all inspirations | TC-006 |
| R-010 | Light-bulb button | TC-008 |
| R-006 | From a suggestion (photo from the Edit room) | TC-003 |
| R-006 | From an inspiration chip | TC-005 |
| R-006 | From an Inspirations card | TC-007 |
| R-006 | From a suggestion (photo imported) | TC-012 |
| R-017 | Free user | TC-018 |
| R-017 | Subscriber | TC-005 |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-002 | The prefilled prompt is not sent by itself | Nothing in the chat until the send arrow | TC-010 |
| R-004 | The inspiration is not sent by itself | Nothing new in the chat until the send arrow | TC-004 |
| R-008 | Charged once per image, not per tap | Balance after a burst of taps | TC-014 |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-012 Android has one paid mode: VIP = Pro = paid user | R-008 (the rows use a paid user: 「Set to subscriber」 ON) |
| KP-014 AI Exposure is paid-only | n/a (other feature or flow: not part of the inspiration flow) |
| KP-015 Mine refreshes entitlement after buying Premium | n/a (other feature or flow: not part of the inspiration flow) |
| KP-016 A one-time free trial is consumed at once (authority spec, unverified) | n/a (the Edit Agent free trial is 3 chats, R-016 / R-017; not a one-time trial) |
| KP-017 Credit Detail lists every AI use with feature name and amounts | R-011 (TC-013) |
| KP-018 Credit Auto Pass keeps its own name in the Detail | n/a (other feature or flow: not part of the inspiration flow) |
| KP-019 A burst of Generate taps charges once | R-013 (TC-014) |
| KP-020 Blue credit button opens Buy Credit | n/a (other feature or flow: not part of the inspiration flow) |
| KP-021 Premium chat quota is higher, not unlimited | n/a (the rows assert no chat quota for Premium) |
| KP-024 Finished AI images save to their feature tab | R-015 (TC-016) |
| KP-025 AI Exposure results go to Recent and the AI Exposure tab | n/a (other feature or flow: not part of the inspiration flow) |
| KP-026 History button opens the feature's Artwork tab | R-015 (TC-016) |
| KP-027 New features' works reach Recent | n/a (other feature or flow: not part of the inspiration flow) |
| KP-028 Empty Artwork filter shows Nothing yet | n/a (other feature or flow: not part of the inspiration flow) |
| KP-029 Long-task tiles and completion notifications | n/a (other feature or flow: not part of the inspiration flow) |
| KP-030 Saved output matches the last preview | n/a (other feature or flow: not part of the inspiration flow) |
| KP-032 Features opened from Edit Room get the edited image | R-001 (TC-001 opens the agent from the Edit room with the photo) |
| KP-033 Banners and deep links preselect the linked style | n/a (other feature or flow: not part of the inspiration flow) |
| KP-034 Discover tip bubble lifecycle | n/a (other feature or flow: not part of the inspiration flow) |
| KP-035 AI Replace: reference image or prompt enables Next | n/a (other feature or flow: not part of the inspiration flow) |
| KP-036 A custom prompt reaches the generator | n/a (other feature or flow: not part of the inspiration flow) |
| KP-037 AI Try-On: no face check on clothing or pets | n/a (other feature or flow: not part of the inspiration flow) |
| KP-038 AI Group Shot photo picking | n/a (other feature or flow: not part of the inspiration flow) |
| KP-039 Agent job finished in background shows on return | R-014 (TC-015) |
| KP-040 Crop tabs keep one consistent state | n/a (other feature or flow: not part of the inspiration flow) |
| KP-041 Undo, Redo and Reset | n/a (other feature or flow: not part of the inspiration flow) |
| KP-042 Restored state restores highlight and transform together | n/a (other feature or flow: not part of the inspiration flow) |
| KP-043 Video Editing template titles keep their look | n/a (other feature or flow: not part of the inspiration flow) |
| KP-044 Video Editing panels: X discards, V commits | n/a (other feature or flow: not part of the inspiration flow) |
| KP-045 Audio Range Select close target | n/a (other feature or flow: not part of the inspiration flow) |
| KP-046 Try-On / Hairstyle Back keeps the style | n/a (other feature or flow: not part of the inspiration flow) |
| KP-047 Masks survive returning from Artwork or Store | n/a (other feature or flow: not part of the inspiration flow) |
| KP-048 Arabic may keep Western digits | n/a (other feature or flow: not part of the inspiration flow) |
| KP-049 Localised strings keep their placeholders | n/a (other feature or flow: not part of the inspiration flow) |
| KP-050 RTL mirrors layout, not only text | n/a (other feature or flow: not part of the inspiration flow) |
| KP-134 Android Adjustment Undo switches the tab | n/a (other feature or flow: not part of the inspiration flow) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001, R-002, R-005 |
| REQ-003 | R-012, R-017 |
| REQ-002 | R-001, R-002, R-003, R-004, R-005, R-006, R-007, R-008, R-009, R-010, R-011, R-012, R-013, R-014, R-015, R-016, R-017 |

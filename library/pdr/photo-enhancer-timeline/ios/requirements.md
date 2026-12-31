# Photo Enhancer in Timeline — requirements (ios)
Spec: PDRIOS-103 + PDRIOS-760 Jira description.md; PM Figma page 65:3761 「✅SPEC」; Design Figma section 89:21160 「Photo Enhance」 (read 2026-12-29). Release: roadmap iOS 16.9.5 (Jira PDRIOS-804 lists the item under 17.1.0). The Design wins where it differs from the PM page.

## Entry and toolbar
- R-001 [DS:d-timeline; PM:pm-flow] With a main-track photo selected, 「Enhance」 opens a second layer with 「Photo Enhance」 and 「AI Color」.
- R-002 [PM:pm-flow] An overlay (PiP) photo has the same entry and the same flow.
- R-003 [DS:d-timeline] 「Photo Enhance」 carries a 「Pro+」 badge.
- R-004 [KB: KP-107] Photo Enhance sits only on the Photo and PIP Photo toolbars, not on the video ones.

## Confirm dialog
- R-005 [DS:d-timeline] Tapping 「Photo Enhance」 on a photo that is not enhanced opens 「Ready to Enhance?」 with 「Your image will look even better in just a few seconds.」, the checkbox 「Don’t show again」, 「Cancel」 and 「Continue」.
- R-006 [DS:d-timeline; PM:pm-flow] 「Cancel」 closes the dialog and changes nothing.
- R-007 [DS:d-timeline; PDRIOS-103 comment 2025-02-13 「dialog confirm on/off」] With 「Don’t show again」 ticked and 「Continue」 tapped, later applies start without the dialog.
- R-008 [DS:d-timeline] The flow shows no credit price and charges no credits.

## Processing
- R-009 [DS:d-timeline] A processing box shows a ring with a percentage, 「Processing...」 and 「Cancel」. (PM draws 「Enhancing...」.)
- R-010 [DS:d-timeline; PM:pm-flow] 「Cancel」 stops the processing and the photo stays as it was.
- R-011 [KB: KP-007] An apply that cannot finish (no connection) leaves the photo as it was and the editor usable. The message is not specified (Q-4).

## Applied state
- R-012 [DS:d-timeline; PM:pm-flow] When it finishes, the editor shows the enhanced photo and the toast 「Applied Photo Enhance」.
- R-013 [DS:d-timeline; PM:pm-flow] A white dot above the 「Photo Enhance」 icon marks an enhanced photo.
- R-014 [DS:d-timeline 「clip 加上 icon」 「master 順序放置最後一顆」] The enhanced main-track clip has an enhance icon, last among the clip's icons.
- R-015 [DS:d-timeline 「0617_update position」 「pip 更新在前面」] On an overlay clip the enhance icon is at the front.
- R-016 [DS:d-timeline] Without Pro+ (Free and Pro) the preview shows the badge 「Pro+ Only Upgrade Now」; with Pro+ it does not.
- R-017 [KB: KP-040] The badge opens the paywall on the Pro+ tab; closing it keeps the edit.
- R-018 [DS:d-timeline] Only the selected photo is enhanced.
- R-019 [KB: KP-051] The enhancement is kept when the project is closed and opened again.
- R-020 [KB: KP-052] A Pro+ export contains the enhanced photo.
- R-021 [DS:d-timeline (Undo, Redo, Split drawn on every frame)] Undo, Redo, Split and Duplicate treat Photo Enhance as part of the clip (assumed: Q-7, Q-8).

## Photo enhance page
- R-022 [DS:d-timeline] Tapping 「Photo Enhance」 on an enhanced photo opens the photo enhance page (‹, 「Reset」, the photo, the compare button) with no dialog and no processing. (PM draws ✕ and an Original / Result switch.)
- R-023 [DS:d-timeline 「hint bubble: 第一次顯示」] The bubble 「Tap to view before and after」 shows the first time only.
- R-024 [DS:d-timeline] The compare button switches between the original and the enhanced photo.
- R-025 [PM:pm-flow] Closing the page returns to the editor with the enhancement kept.

## Reset and apply again
- R-026 [DS:d-timeline; PM:pm-flow] 「Reset」 returns to the editor with the original photo and the toast 「Removed Photo Enhance」.
- R-027 [PM:pm-flow 「小白點消失」; DS:d-timeline] After a Reset the white dot and the clip icon are gone.
- R-028 [PM:pm-flow; PDRIOS-103 comment 「remember the result to save cost」] The last result is remembered: applying again after a Reset shows no processing and sends nothing to the server.

## Screenshot protection
- R-029 [PM:pm-fullscreen 「Timeline Mode, Full Screen一律做擋截圖」; DS:d-timeline 「Block screenshots」] A screenshot in timeline mode opens 「Looks Perfect!」 with 「Join PowerDirector Pro+ to view your perfect result.」, 「Start 7 Days Free Trial」 and 「Not now」.
- R-030 [PM:pm-fullscreen] The full-screen preview blocks screenshots the same way.
- R-031 [PDRIOS-103 comment 2025-02-13 「full screen 截圖一律擋 (不只針對photo enhancer)」] Full screen blocks screenshots in every project, with or without Photo Enhance.
- R-032 [DS:d-timeline] 「Not now」 closes the dialog; 「Start 7 Days Free Trial」 opens the Pro+ purchase.

## Speed
- R-033 [KB: KP-141, KP-143, KP-144] A photo uploads in under 30 s and is processed in under 30 s, averaged over five runs.

## Launcher shortcut (the page the Timeline shares)
- R-034 [DS:d-shortcut] Launcher 「Photo Enhance」 › 「Add Media」 › 「Enhancing...」 with a percentage and 「Cancel」 › the photo enhance page.
- R-035 [DS:d-shortcut] From the shortcut the page has ‹, 「Export」, the compare button, the first-time bubble and, without Pro+, the badge.
- R-036 [DS:d-shortcut 「Free / Pro : IAP」 「Pro+ : Produce page」] 「Export」 opens the paywall on Free and Pro, and the produce page on Pro+.
- R-037 [DS:d-shortcut 「Block screenshots」; PM:pm-fullscreen 「跟原shortcut image enhancer一樣」] The shortcut's page blocks screenshots with the same dialog.
- R-038 [DS:d-ratio] The page shows a 9:16, 21:9, 16:9, 1:1 or 4:5 photo whole, centred on black, with the badge and the compare button in place.

## MUI
- R-039 [Req: REQ-002] Every string of the feature is translated in each of the 26 languages.
- R-040 [Req: REQ-002] No string is truncated, clipped or overlapping in any of them.

## Open questions
- Q-1 [PM] In the Timeline, what should 「Export」 do for a Free or Pro user when the project holds a photo with Photo Enhance applied: open the paywall (as the Launcher tool's Design note says, 「Free / Pro : IAP」), or export without the enhancement?
- Q-2 [PM] Should screenshots also be blocked for Pro+ users? The spec says the Timeline and full screen always block them, but the dialog only offers an upgrade to Pro+, which these users already have.
- Q-3 [PM] When the user removes Photo Enhance with 「Reset」 and applies it again without having ticked 「Don’t show again」, should 「Ready to Enhance?」 show again, or is the remembered result applied at once?
- Q-4 [PM] What should the app show when Photo Enhance in the Timeline fails, for example with no connection or a server error? Neither the PM page nor the Design draws a message.
- Q-5 [PM] When the user ticks 「Don’t show again」 and then taps 「Cancel」 in 「Ready to Enhance?」, should the choice be remembered?
- Q-6 [PM] After 「Reset」, should the badge 「Pro+ Only Upgrade Now」 leave the preview? The Design's 「Removed Photo Enhance」 screen still draws it although the photo is no longer enhanced.
- Q-7 Undo and Redo after an apply are not described; the row assumes one step each way. R-021, TC-017.
- Q-8 Split and Duplicate of an enhanced photo are not described; the row assumes both parts keep the enhancement. R-021, TC-018.
- Q-9 The bubble says 「Tap」, but the older Launcher tool shows the original only while the button is held; the row assumes a tap switches. R-024, TC-023.

## Added 2026-12-29 — coverage passes and standing inputs

### Job states

| Job | Start / loading | Success | Failure (copy and refund) | Retry | Second failure | Partial success | Stop (notice and credits) | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Photo Enhance in the Timeline | TC-007 | TC-010 | TC-033, TC-034 | TC-033 | n/a (spec draws no failure, Q-4) | n/a (one photo) | TC-008 | n/a (spec silent; the box blocks the editor) | TC-035 | TC-010 |
| Photo Enhance from the shortcut | TC-039 | TC-039 | n/a (existing tool; its failure is not in this spec) | n/a (same) | n/a (same) | n/a (one photo) | TC-040 | n/a (spec silent) | TC-035 | n/a (opens the page) |

### Error classes

| Job | Unclassified failure (the spec names no error classes) |
|---|---|
| Photo Enhance in the Timeline | TC-033, TC-034 |
| Photo Enhance from the shortcut | n/a (existing tool; its failure is not in this spec) |

### Exit × stage

| Stage | Cancel | ‹ / ⌂ | 「Reset」 | 「Not now」 |
|---|---|---|---|---|
| Confirm dialog | TC-004 | n/a (the dialog covers the editor) | n/a (not shown) | n/a (not shown) |
| Processing | TC-008 | n/a (the box covers the editor) | n/a (not shown) | n/a (not shown) |
| Applied, in the editor | n/a (not shown) | TC-019 | n/a (on the page only) | TC-031 |
| Photo enhance page | n/a (not shown) | TC-024 | TC-025 | n/a (same dialog, TC-031) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-007 | the choice is kept on the device | the app closed and reopened | TC-006 |
| R-008 | nothing is charged | the credit balance in Mine | TC-005 |
| R-023 | the first time is kept on the device | opening the page a second time | TC-022 |
| R-028 | nothing is sent to the server the second time | it works with Wi-Fi off | TC-026 |
| R-033 | the photo is uploaded, then processed | the times in the app log | TC-035 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-016 | Free | TC-013 |
| R-016 | Pro | TC-014 |
| R-016 | Pro+ | TC-015 |
| R-020 | Pro+ | TC-020 |
| R-029 | Free | TC-027 |
| R-029 | Pro | TC-028 |
| R-032 | Free | TC-031, TC-032 |
| R-032 | Pro | n/a (the same dialog as on Free, opened by TC-028) |
| R-032 | Pro+ | n/a (Q-2: whether Pro+ is blocked is open) |
| R-036 | Free | TC-041 |
| R-036 | Pro | TC-042 |
| R-036 | Pro+ | TC-043 |
| R-038 | 9:16 | TC-045 |
| R-038 | 21:9 | TC-046 |
| R-038 | 16:9 | TC-047 |
| R-038 | 1:1 | TC-048 |
| R-038 | 4:5 | TC-049 |
| R-039 | Traditional Chinese | TC-050 |
| R-040 | Traditional Chinese | TC-050 |
| R-039 | Simplified Chinese | TC-051 |
| R-040 | Simplified Chinese | TC-051 |
| R-039 | Japanese | TC-052 |
| R-040 | Japanese | TC-052 |
| R-039 | Spanish | TC-053 |
| R-040 | Spanish | TC-053 |
| R-039 | Korean | TC-054 |
| R-040 | Korean | TC-054 |
| R-039 | German | TC-055 |
| R-040 | German | TC-055 |
| R-039 | French | TC-056 |
| R-040 | French | TC-056 |
| R-039 | Italian | TC-057 |
| R-040 | Italian | TC-057 |
| R-039 | Russian | TC-058 |
| R-040 | Russian | TC-058 |
| R-039 | Portuguese (Brazil) | TC-059 |
| R-040 | Portuguese (Brazil) | TC-059 |
| R-039 | Dutch | TC-060 |
| R-040 | Dutch | TC-060 |
| R-039 | Indonesian | TC-061 |
| R-040 | Indonesian | TC-061 |
| R-039 | Thai | TC-062 |
| R-040 | Thai | TC-062 |
| R-039 | Malay | TC-063 |
| R-040 | Malay | TC-063 |
| R-039 | Hindi | TC-064 |
| R-040 | Hindi | TC-064 |
| R-039 | Spanish (Mexico) | TC-065 |
| R-040 | Spanish (Mexico) | TC-065 |
| R-039 | Arabic | TC-066 |
| R-040 | Arabic | TC-066 |
| R-039 | Vietnamese | TC-067 |
| R-040 | Vietnamese | TC-067 |
| R-039 | Polish | TC-068 |
| R-040 | Polish | TC-068 |
| R-039 | Turkish | TC-069 |
| R-040 | Turkish | TC-069 |
| R-039 | Persian | TC-070 |
| R-040 | Persian | TC-070 |
| R-039 | Hebrew | TC-071 |
| R-040 | Hebrew | TC-071 |
| R-039 | Swedish | TC-072 |
| R-040 | Swedish | TC-072 |
| R-039 | Danish | TC-073 |
| R-040 | Danish | TC-073 |
| R-039 | Norwegian Bokmål | TC-074 |
| R-040 | Norwegian Bokmål | TC-074 |
| R-039 | Ukrainian | TC-075 |
| R-040 | Ukrainian | TC-075 |

### Repeated screens

| Board | Screen | What differs | Rows |
|---|---|---|---|
| d-timeline | * | the same editor at each step of the flow; the fifth frame is the overlay (PiP) copy, checked by TC-036 and TC-037 | same: flow steps |
| d-shortcut | * | Add Media before and during 「Enhancing...」; the page without and with the screenshot dialog | same: flow steps |
| d-ratio | * | one page per photo shape; the two 411-pt frames are Android | same: shapes, TC-045 to TC-049 |
| pm-flow | * | the same editor at each step of the flow; the second row is the PiP entry | same: flow steps |
| pm-fullscreen | * | the editor, then its full-screen preview | same: flow steps |

### Entry points
- Editor › main-track photo › Photo Toolbar › 「Enhance」 › 「Photo Enhance」 — **primary**: Design d-timeline, PM pm-flow, toolbar sheet · ios · the full table · R-001
- Editor › overlay photo › PIP Photo Toolbar › 「Enhance」 › 「Photo Enhance」 — PM pm-flow, Design d-timeline, toolbar sheet · ios · UI pass, Section 「Entry › PiP photo › Enhance › Photo Enhance」 · TC-036, TC-037, TC-038 · R-002
- Launcher › 「Photo Enhance」 shortcut and AI Magic › 「Photo Enhance」 — Design d-shortcut · ios · the existing single-photo tool, not an entry to the Timeline flow; the page it shares is checked in Section 「Launcher shortcut」 · TC-039 to TC-044 · R-034

### Flow arrows walked by existing rows
- R-041 [DS: flow arrow 101-7791 https://www.figma.com/design/wCClEctqeejSEDpy0Jpa8Q/Photo-Enhance?node-id=101-7791] 「Photo Enhance」 → confirm dialog: the dialog opens. Walked by: TC-003.
- R-042 [DS: flow arrow 101-7796 https://www.figma.com/design/wCClEctqeejSEDpy0Jpa8Q/Photo-Enhance?node-id=101-7796] 「Continue」 → processing: the processing box shows. Walked by: TC-007.
- R-043 [DS: flow arrow 101-8006 https://www.figma.com/design/wCClEctqeejSEDpy0Jpa8Q/Photo-Enhance?node-id=101-8006] processing → applied: the toast and the enhanced photo show. Walked by: TC-010.
- R-044 [DS: flow arrow 408-13976 https://www.figma.com/design/wCClEctqeejSEDpy0Jpa8Q/Photo-Enhance?node-id=408-13976] 「Photo Enhance」 on an enhanced photo → photo enhance page: the page opens. Walked by: TC-021.
- R-045 [DS: flow arrow 203-7958 https://www.figma.com/design/wCClEctqeejSEDpy0Jpa8Q/Photo-Enhance?node-id=203-7958] 「Reset」 → editor: the toast 「Removed Photo Enhance」 shows. Walked by: TC-025.
- R-046 [DS: flow arrow 89-17238 https://www.figma.com/design/wCClEctqeejSEDpy0Jpa8Q/Photo-Enhance?node-id=89-17238] Launcher 「Photo Enhance」 → Add Media: Add Media opens. Walked by: TC-039.
- R-047 [DS: flow arrow 89-17239 https://www.figma.com/design/wCClEctqeejSEDpy0Jpa8Q/Photo-Enhance?node-id=89-17239] a photo picked → 「Enhancing...」: the progress shows. Walked by: TC-039.
- R-048 [DS: flow arrow 89-17242 https://www.figma.com/design/wCClEctqeejSEDpy0Jpa8Q/Photo-Enhance?node-id=89-17242] 「Enhancing...」 → photo enhance page: the page opens. Walked by: TC-039.
- R-049 [DS: flow arrow 89-17241 https://www.figma.com/design/wCClEctqeejSEDpy0Jpa8Q/Photo-Enhance?node-id=89-17241] 「Export」 → produce page: Pro+ only. Walked by: TC-043.
- R-050 [PM: flow arrow 65-6779 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=65-6779] main-track photo 「Enhance」 → second layer: the second layer opens. Walked by: TC-001.
- R-051 [PM: flow arrow 65-6780 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=65-6780] PiP photo 「Enhance」 → second layer: the second layer opens. Walked by: TC-036.
- R-052 [PM: flow arrow 65-9989 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=65-9989] 「Photo Enhance」 → confirm dialog: the dialog opens. Walked by: TC-003.
- R-053 [PM: flow arrow 65-6781 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=65-6781] 「Continue」 → processing: the processing box shows. Walked by: TC-007.
- R-054 [PM: flow arrow 65-6782 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=65-6782] processing → applied: the toast shows. Walked by: TC-010.
- R-055 [PM: flow arrow 65-6783 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=65-6783] 「Enhance」 on an enhanced photo → second layer: the white dot shows. Walked by: TC-010.
- R-056 [PM: flow arrow 91-8364 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=91-8364] 「Photo Enhance」 on an enhanced photo → its page: the page opens. Walked by: TC-021.
- R-057 [PM: flow arrow 91-8366 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=91-8366] ✕ → editor: the enhancement is kept (‹ in the Design). Walked by: TC-024.
- R-058 [PM: flow arrow 91-8359 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=91-8359] 「Reset」 → editor: the toast 「Removed Photo Enhance」 shows. Walked by: TC-025.
- R-059 [PM: flow arrow 65-6786 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=65-6786] full-screen button → full-screen preview: the preview fills the screen. Walked by: TC-029.
- R-060 [PM: flow arrow 65-6787 https://www.figma.com/design/mzJYPdS0vyHdprWGYdzDAp/Support-Photo-Enhancer?node-id=65-6787] screenshot in full screen → dialog: the upgrade dialog opens. Walked by: TC-029.

### Domain rules

| Entry | Requirements |
|---|---|
| KP-007 A failed generation refunds its credits | R-011 (the tool costs no credits, R-008) |
| KP-139 GAI performance: upload time limit | n/a (Photo Enhance processes the user's own photo: not a GAI task, KP-142) |
| KP-140 GAI performance: processing time limit | n/a (not a GAI task, KP-142) |
| KP-143 Non-generative AI performance: upload time limit | R-033 |
| KP-144 Non-generative AI performance: processing time limit | R-033 |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 (analysis, ios: the ticket's PM and Design links are the spec) | R-001 – R-060 (the whole table) |
| REQ-002 (table, ios: MUI in the product's 26 languages) | R-039, R-040 |

# Cinematic Reel Creator Seedance 2.0 — requirements (ios)
Spec: PDRIOS-776 + PDRA-682 Jira.md; Cinestory CMS - Horror Movie.md; CineStory - PM Figma 0-1 (base flow).md (read 2026-12-29). Release: roadmap iOS 16.9.5 (Jira PDRIOS-804 lists the item under 17.1.0).
A short check: neither ticket states rules, so the CMS entry of the one Seedance 2.0 template, Horror Movie, is the source. The base flow is the existing tool and only what Horror Movie goes through is checked.

## Template card
- R-001 [CMS: Cinestory_Template, order sheet; Jira PDRIOS-776] The template page offers 「Horror Movie」, as the first card, with its name, description, video and sample photo from the CMS.
- R-002 [CMS: Cinestory_Template] The five older templates stay.
- R-003 [CMS: recommendSamples] Its photo tips recommend 「People in Frame」 and 「Layered Depth」 and advise against 「Flat Composition」, 「Visible Text or Logos」 and 「Extreme Close-up」.
- R-004 [CMS: includeLangList all, localized name and description] The card's name and description show in the app's language.

## Generate
- R-005 [PM: base flow; CMS: usageType free] A photo picked with 「Import a Photo」 opens the preview page with 「Generate」 and its price; the template has no Pro lock (Q-1).
- R-006 [PM: base flow; CMS: Action_ID] The price on 「Generate」 is charged once.
- R-007 [PM: base flow 0709] After 「Generate」 the three steps run, then the task list goes from 「Processing...」 to 「View」.

## Result
- R-008 [CMS: resolution, video_duration, aspect_ratio_toServer, audio_setting_toServer] The reel is 720p, 9:16, 10 s, with sound.
- R-009 [CMS: start_frame_setting user_input, template_description] The reel starts from the user's photo and turns it into a horror scene.
- R-010 [CMS: Vendor, Model, Styleid, Action_ID; Jira PDRIOS-776] The reel is made with Seedance 2.0 (BytePlus).

## Errors
- R-011 [PM: 0709 Error status 「Retry (網路不穩, 可讓user重送)」] A network failure takes no credits and can be sent again.
- R-012 [PM: 0709 Error status 「View Details (NSFW 等 moderation error, 退 user 點數)」; KB: KP-007] A refused photo shows 「View Details」 and the credits come back.

## Speed
- R-013 [KB: KP-139, KP-140, KP-141] The photo uploads in under 30 s and processing takes less than 5 minutes, averaged over five reels.

## Open questions
- Q-1 [PM] Should Free users be able to generate with the 「Horror Movie」 template? It runs on Seedance 2.0, and the roadmap makes Seedance 2.5 and 2.0 exclusive to subscribers, but the template's CMS entry says free.
- Q-2 How a landscape photo is fitted into the upright reel is not described; the row assumes a 9:16 result with the person kept. R-008, TC-010.
- Q-3 [PM] Is 「Horror Movie」 the only Seedance 2.0 template for this version? The ticket title says 「templates」, but the CMS lists only this one.

## Added 2026-12-29 — coverage passes and standing inputs

### Job states

| Job | Start / loading | Success | Failure (copy and refund) | Retry | Second failure | Partial success | Stop (notice and credits) | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Horror Movie reel | TC-005 | TC-005, TC-006 | TC-011, TC-012 | TC-011 | n/a (base tool) | n/a (one video) | n/a (no cancel drawn) | TC-005 (the task list) | TC-013 | n/a (base tool) |

### Error classes

| Job | Network 「Retry」 | Moderation 「View Details」 |
|---|---|---|
| Horror Movie reel | TC-011 | TC-012 |

### Exit × stage

| Stage | 「Got it」 | 「View later」 |
|---|---|---|
| Photo tips | TC-002 | n/a (not shown) |
| Generating | n/a (not shown) | n/a (base tool; drawn, read by TC-005) |

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-006 | charged once | the credit history in Mine | TC-008 |
| R-010 | the model and vendor | the app log | TC-009 |
| R-011 | no credits taken | the credit history | TC-011 |
| R-012 | the credits come back | the credit history | TC-012 |
| R-013 | upload and processing times | the app log | TC-013 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Traditional Chinese | TC-003 |
| R-004 | Japanese | TC-003 |
| R-004 | Arabic | TC-003 |
| R-004 | the other languages | n/a (short check: three sampled) |
| R-005 | Free | TC-004 |
| R-005 | Pro, Pro+ | n/a (no lock on Free; Q-1) |
| R-008 | upright photo | TC-006, TC-007 |
| R-008 | landscape photo | TC-010 |

### Repeated screens

| Board | Screen | What differs | Rows |
|---|---|---|---|
| CineStory base flow | * | the existing tool's screens, one pass with Horror Movie | same: flow steps |

### Entry points
- Launcher › 「Cinematic Reel Creator」 — **primary**: PM base flow · ios · the full table · R-001
- AI Magic tab, editor Global toolbar, Photo toolbar and PIP Photo toolbar › 「Cinematic Reel Creator」 — n/a: they open the same template page, and the pdr/cinematic-reel-recommendation table checks each of them (its TC-053 to TC-068) · ios

### Domain rules

| Entry | Requirements |
|---|---|
| KP-007 A failed generation refunds its credits | R-012 |
| KP-139 GAI performance: upload time limit | R-013 (a photo source: under 30 s) |
| KP-140 GAI performance: processing time limit | R-013 |
| KP-143 Non-generative AI performance: upload time limit | n/a (a generative task) |
| KP-144 Non-generative AI performance: processing time limit | n/a (a generative task) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 (table, ios: a short check of the Seedance 2.0 template) | R-001 – R-013 (the whole table) |

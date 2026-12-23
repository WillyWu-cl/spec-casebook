# Entries and AI inputs

## KP-032 Features opened from Edit Room get the edited image
- kind: rule · platform: android · tags: entry, edit-room, source-image · authority: spec
- source: PHD domain confirmed-rules.md K02 (PHA262026-0382, -0400); seen on creative-reel run 2026-11-17-r1 TC-012 · aka: K02 · verified: 20.19.0 (90201901) (2026-11-18)

Opening a feature from Edit Room carries the current edited image, not the original file (Cinematic Reel Creator,
AI Headshot).

## KP-033 Banners and deep links preselect the linked style
- kind: rule · platform: android · tags: entry, banner, deep-link · authority: spec
- source: PHD domain confirmed-rules.md K04 (PHA262026-0306, -0344, -0308) · aka: K04

A banner or deep link opens the feature with the linked style, type and category selected and the style scrolled
into view.

## KP-034 Discover tip bubble lifecycle
- kind: rule · platform: android · tags: discover, onboarding · authority: spec
- source: PHD domain confirmed-rules.md K05 (PHA262026-0255) · aka: K05

The bubble disappears for the session once Discover is opened, shows again on later launches until 「Use this
template」 is tapped once, then never again. Seen-tutorial, entered-feature and completed-key-action are three
different onboarding states.

## KP-035 AI Replace: reference image or prompt enables Next
- kind: rule · platform: android · tags: ai-replace, ai-input · authority: spec
- source: PHD domain confirmed-rules.md K08 (PHA262026-0260) · aka: K08

With source and mask done, a reference image or a prompt enables the next step; with a reference image the prompt is
optional.

## KP-036 A custom prompt reaches the generator
- kind: rule · platform: android · tags: prompt, ai-input · authority: spec
- source: PHD domain confirmed-rules.md K11 (PHA262026-0270) · aka: K11

Input, request and result agree (AI Hairstyle field `user_prompt`), not just that the box takes text.

## KP-037 AI Try-On: no face check on clothing or pets
- kind: rule · platform: android · tags: ai-try-on, face-check · authority: spec
- source: PHD domain confirmed-rules.md K12 (PHA262026-0392, -0232) · aka: K12

A clothing reference without a face is accepted. Pet types never run the person check: a dog photo must not report
「No face」.

## KP-038 AI Group Shot photo picking
- kind: rule · platform: android · tags: ai-group-shot, picker · authority: spec
- source: PHD domain confirmed-rules.md K14 (PHA262026-0377 … -0379, -0367) · aka: K14

The first pick is multi-select and Next enables once the template's photo count is picked; changing photos later from
the Photo Picker replaces one at a time. Check slot order and removal. (2026-08-24 update replaces 「always re-pick two」.)

## KP-039 Agent job finished in background shows on return
- kind: rule · platform: android · tags: agent, lifecycle · authority: spec
- source: PHD domain confirmed-rules.md K42 (PHA262026-0321) · aka: K42

An Agent job running when the app goes to background shows its result after returning to foreground. The
「thinking」 timing is still open (see the open question on Agent thinking in background).

## KP-176 Android 20.20.0 has no app-side NSFW check on the source photo
- kind: fact · platform: android · use: analysis, run, ebug · tags: nsfw, source, ai-art, creative-studio, glow-up, ai-background, moderation
- source: TR261216-0065 verify 2026-12-22 (Pixel 8a; inbox I-084) · verified: 20.20.0 build 202612161943 (2026-12-22)

AI Art, AI Creative Studio, AI Glow Up and AI Background accept an explicit source photo. AI Art logs
`ArtisticAvatar_Generate_Status` succeed then `nsfw_failed` and shows 「Please Try Different Content」; AI Background
gets provider moderation error 4002 and shows 「Unsuccessful, please try again. Credits refunded.」; Creative Studio
and Glow Up generate (the Glow Up result stays nude). Whether this is a bug: KP-178.

## KP-177 AI Glow Up warns on a small or blurry face but lets you go on
- kind: fact · platform: android · use: analysis, run · tags: glow-up, face-check, photo
- source: TR261216-0065 verify 2026-12-22 (Pixel 8a; inbox I-085) · verified: 20.20.0 build 202612161943 (2026-12-22)

On a photo whose face is too small or blurry, AI Glow Up shows 「Please choose another photo — face too small or
blurry」 with 「Continue Anyway」, which goes on with the same photo.

## KP-197 AI Edit Agent suggestion chips on Android 20.20.0
- kind: fact · platform: android · use: analysis, run, ebug · tags: agent, chips, suggestions, rooms, composer
- source: ai-edit-agent-feature-rooms run 2026-12-22-r1-s23 O-4, O-13, TC-002, TC-030 (S23, Test server) · verified: 20.20.0 (90202000) (2026-12-22)

A GAI chip does not send: its tap puts the chip's full prompt in the composer and the user sends it with the arrow. A
room chip (server value 「iris-action://open-edit-room?tool=<room>」: beautify, filter, wire_removal…) opens that room
at once. The room section's title comes from the reply as a button item 「iris-action://section-header」 (its label
may be untranslated, 「用其他工具編輯」); a reply without it shows the room chip under the GAI section's title. At most
4 chips are shown.

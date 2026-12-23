# Segment C — deep links (RD items 1–3)

PhotoDirector iOS 20.16.6 (2612081936, R26), iPhone 14 Pro Max, 2026-12-10 09:05–09:10. Links sent with
`xcrun devicectl device process launch --payload-url clphd://navigate?name=<name> com.cyberlink.photodirector`; the app
was not relaunched by it (Mine still 「Hello VIP!」 afterwards). Link names come from the deep-link table in the R26
binary. Photo: Sample Photos › the student on yellow.

Pass 2 · Note 4 · Fail 0

| ID | RD item | Check | Result |
| --- | --- | --- | --- |
| C01 | 1, 3 | `faceReshape`, `bodyReshape` | Note: not link targets, land on Home |
| C02 | 1, 2, 4 | `body_reshape` → picker → Body Tuner, slider 0, no Resize/Hip | Pass |
| C03 | 1, 3 | `face_reshape_preset` → picker → Reshape › Shape › Original | Note |
| C04 | 1, 3 | `eye_reshape`, `skintools.facesshaper` | Note |
| C05 | 1 | `ai_group_shot`, `ai_video_try_on` stay unreachable (Home) | Pass |
| C06 | – | `camera-reshape` (outside the note) | Note |

## Item 3 — deep-link defaults

RD says the related deep-link defaults were adjusted but names neither the link parameters nor the values. A link
without parameters opens Reshape on Shape › Original with no value, so the new default cannot be seen this way.
RD to say which link and parameter carry the default (e.g. a preset or intensity value) if QA should check it.

## Other observations

- `skintools.facesshaper` opened Beautify without moving into Reshape; `eye_reshape` sent while Reshape was open did
  not move to Eyes (not re-run from Home).
- `ai_group_shot_complete` / `ai_video_try_on_complete` open My AI Artwork, which still has AI Group Shot and AI Video
  Try-On history tabs (also seen in segment B).
- `camera-reshape`: after allowing the camera alert, the next call still said the app had no camera access.

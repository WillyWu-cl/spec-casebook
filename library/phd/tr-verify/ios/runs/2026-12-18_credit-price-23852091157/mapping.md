# SKU → where it shows in the app (from the CMS sheets, read 2026-12-18)

Sources: eCL Credit System form 23852091157 (PhDI AI Creative Studio & Image to Video: new models, pricing
adjustment; Stage Released, requester MEG_CHEN, 2026-12-14) → `skus.tsv` (62 PHDM_IOS SKUs);
CMS【AI Creative Studio】 (sheet 18dQWf…) and CMS - Image to Video (sheet 13B3SU…).

## AI Creative Studio templates (Attr2 = template, all 8 credits)

- Default for `_Gemini` styles: `gemini3pro` (style lists, Action ID columns); `_ChatGPT`: `gptimage2`.
- Tab 「Action id 修正」 overrides:
  - gpt-image-2: Style_40100 Creative-Silly-Scribble
  - gpt-image-2.5-flare: Style_40252 Birthday-In-Bloom, 40258 Celestial-Zodiac, 40259 Inner-World-MBTI, 40260 Luminous-Guardian
  - gpt-image-2.5-sunburst: Style_40257 Creative-Hello-Little-One
  - gemini-3.1-flash-image: Halloween (40182, 40223–40225), 40247–40256, 40277–40280, Xmas 40300 Christmas-Pajama-Card,
    40301 Vintage-Xmas-Card, 40302 Santa-Whispered, 5115–5127, 5164, 5165, 5181
- No template in the sheets uses gptimage2.6sunburst, gemininanobanana2.1 or gptimage2.6flare (SKU 4, 5, 7).

## Image to Video templates

- Style config: Pixverse rows with support_modes Standard → `gen-pixverseeffect-std_8_sec_tmpl` (40), Pro →
  `gen-pixverseeffect-pro_8_sec_tmpl` (60). E.g. Standard: Example_424 Duck-Crossing, Example_425 Cloud-Canyon
  (「Cloud Surfer」); Pro: Example_423 Kung-Fu-Blade, Example_428 Cant-Jump-Far (「Short Hop」).
- Kling (kling-v3) templates are not on the form.

## Custom (both features)

Model picker in the app; one generation per SKU (audio none/enable, single/start-end frame, resolution).
I2V SKUs are per second (`1_sec`): expected charge = credit × duration.

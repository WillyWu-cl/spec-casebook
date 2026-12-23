# Credit form 24000407829 on production, recheck — iPhone 15, 2026-12-21 (after release)

Form stage: **Production Released**. iPhone 15, PhotoDirector 20.16.7 (2612181114), Demo Server off (production),
Free plan, balance 1377. Prices read on Generate with a photo and a prompt set; nothing generated. Sample check (user:
抽測就好). Demo Server switched back on at the end. Before-release readings: `../2026-12-21_credit-price-24000407829/results.md`.

| Form row | Where | Form new | Before release | Now | Verdict |
|---|---|---|---|---|---|
| 6–9 added | CS Custom model list | added | absent | GPT-Image-2.6 Sunburst 6, 2.6 Flare 6, Kling Image 4.0 5, Seedream 5.5 4 | Pass |
| 4 gemini3.1flashlite_enable_1k | CS Custom › Nano Banana 2 Lite | 3 | 2 | 3 | Pass |
| 3 gemini3.1flash_enable_2k | CS Custom › Nano Banana 2 (Gemini 3.1) | 6 | 5 | 6 | Pass |
| 1/2/5 *_template | CS Templates › Christmas first template, 1 photo | 8 | 6 | 8 | Pass |
| 10 pixverseeffect-std 8s tmpl | I2V Template default (Santa Peek) | 40 | 35 | 40 | Pass (template→SKU assumed) |
| 12 seedance2.0fast none | Seedance 2.0 › Standard, Off, 5s | 8/s = 40 | 30 | 40 | Pass |
| 14 seedance2.0std none | Seedance 2.0 › Pro, Off, 5s | 20/s = 100 | 90 | 100 | Pass |
| 20 seedance2.5std none 1080p | Seedance 2.5 › Pro, Off, 5s | 30/s = 150 | 120 | 150 | Pass |
| 17 wan3.0 enable 720p | Wan 3.0 › Standard, On, 5s | 5/s = 25 | 20 | 25 | Pass |
| 56 kling 4.0flash enable 720p | Kling 4.0 › I2V_3rd_party_flash, On, 5s | 6/s = 30 | absent | 30 | Pass |
| 45 geminiomni1.2flash enable 720p | Gemini Omni Flash 1.2 › Standard, On, 5s | 5/s = 25 | absent | 25 | Pass |
| 67 happywan enable 720p | HappyWan › Standard, On, 5s (Off not selectable) | 6/s = 30 | absent | 30 | Pass |
| 59 kling4.5preview enable 480p | Kling 4.5 Preview › Standard, On, 5s | 3/s = 15 | absent | 15 | Pass |

I2V Custom list now: Kling 4.5 Preview, Kling 4.0, Kling 3.0, HappyWan, HappyWan Prime, Seedance 2.0, Seedance 2.5,
Gemini Omni Flash 1.2, Vidu Q4, Pixverse V6, Wan 3.0, Kling 2.5 Turbo, Kling O3, Kling O1, Kling 2.6, Happy Horse 1.1.
Not sampled: HappyWan Prime, Kling 4.0 Pro/1080p, Seedance 2.5 flash, start-end frame and 10/15 s variants.
Result: every sampled change is live on production and matches the form.

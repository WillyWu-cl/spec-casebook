# C2PA check — PhotoDirector iOS R24 20.16.6 (2026-12-07)

**Setup**
- **Device:** iPhone 16 (iOS 18.1).
- **Verifier:** CLC2PA apple kit 1.0.1127, Mac build of `clc2pa_verify_summary`.
- **File pull:** camera-roll originals pulled over AFC (pymobiledevice3), byte for byte.

**Expected for every AI output:** `Valid`, issuer CyberLink, `generative_ai: true`. A feature that starts from the user's photo should declare `compositeWithTrainedAlgorithmicMedia`.

Per-file data: `results.tsv`. Files: `outputs/<Feature>/`. Screenshots: `screenshots/`. All of these stay local.

## Results

| Feature | Saved from | File | C2PA | Android 2026-12-03 |
|---|---|---|---|---|
| AI Hairstyle | My AI Artwork › Save | IMG_3920.PNG | Valid · trainedAlgorithmicMedia ⚠ | Valid · trained (ISS-07) |
| AI Art | result › Save | IMG_3921.PNG | Valid · trainedAlgorithmicMedia ⚠ | Valid · trained (ISS-07) |
| AI Creative Studio | My AI Artwork › Save | IMG_3929.PNG | Valid · trainedAlgorithmicMedia ⚠ | Valid · trained (ISS-07) |
| AI Try-On | My AI Artwork › Save | IMG_3930.PNG | Valid · trainedAlgorithmicMedia ⚠ | Valid · trained (ISS-07) |
| AI Video Try-On | My AI Artwork › Save (08/26 item, no create entry on R24) | IMG_3934.MP4 | Valid · trainedAlgorithmicMedia ⚠ | Valid · composite |
| Image to Video | My AI Artwork › Save & Share | IMG_3933.MP4 | **Valid · composite ✅** | Valid · composite |
| Reel Creator | My AI Artwork › Save & Share | IMG_3935.MP4 | **Valid · composite ✅** | Valid · trained (ISS-07) |
| AI Glow Up | editor › Save & Share | IMG_3922.JPG | **No manifest ❌** | No manifest (ISS-02) |
| AI Face Swap | result › Save & Share | IMG_3923.JPG | **No manifest ❌** | — |
| AI Background | editor › Save & Share | IMG_3924.JPG | **No manifest ❌** | No manifest (ISS-03) |
| AI Headshot | My AI Artwork › Save (existing set) | IMG_3925.JPG | **No manifest ❌** | Valid · trained (ISS-07) |
| Hair Volume | editor › Save & Share | IMG_3926.JPG | **No manifest ❌** | Valid · composite |
| AI Replace | result › Save & Share (Pro+) | IMG_3927.JPG | **No manifest ❌** | Valid · trained (ISS-07) |
| AI Expand | editor › Save (Pro+) | IMG_3928.JPG | **No manifest ❌** | Valid · composite |
| AI Edit Agent | result › download | IMG_3931.JPG | **No manifest ❌** | Valid · trained (ISS-07) |
| AI Enhance | editor › Save | IMG_3932.JPG | **No manifest ❌** | No manifest (ISS-05) |
| AI Group Shot | — | — | Not tested: no entry point on R24 | Valid · trained (ISS-07) |
| Character Motion Swap | My AI Artwork › Save (10/22 item; today's job still processing) | IMG_3937.MP4 | Valid · trainedAlgorithmicMedia ⚠ | Valid · composite |
| AI Anime Video | My AI Artwork › Save (09/30 item; today's job failed) | IMG_3936.MP4 | Valid · trainedAlgorithmicMedia ⚠ | — |

Totals:
- 2 signed correctly.
- 7 signed with the wrong source type.
- 9 with no manifest.
- 1 not tested (AI Group Shot).

## Findings

1. **No C2PA manifest on 9 AI outputs.** Every JPG saved from an editor, Save & Share or a download button lacks the manifest: Glow Up, Face Swap, Background, Headshot, Hair Volume, Replace, Expand, Edit Agent and Enhance.
   - Hair Volume, AI Expand, AI Replace, AI Headshot and AI Edit Agent are signed on Android, so iOS lags Android on these five.
   - The plan is not the cause: AI Replace and AI Expand ran as Pro+ (debug plan) and still had no manifest.
2. **Wrong source type on 7 outputs.** These outputs start from the user's photo or video but declare `trainedAlgorithmicMedia` and `c2pa.created`, the same problem as Android ISS-07: Hairstyle, Art, Creative Studio, Try-On, Video Try-On, Character Motion Swap and AI Anime Video.
   - Character Motion Swap and AI Anime Video were checked by saving an earlier finished result on today's build. The user's own new jobs did not finish: the Anime one failed with an error card, and Character Motion Swap was still processing after 30 minutes.
   - Every signed PNG also carries the title `signed.png`, and Video Try-On carries `signed.mp4`, instead of the output's file name.
   - On Android, Video Try-On and Character Motion Swap are correctly composite.
3. **Only Image to Video and Reel Creator are fully correct.** Reel Creator is composite on iOS but trained on Android: the two platforms disagree.
4. **Possible bug, not C2PA: video import is blocked for the agent.** Character Motion Swap and AI Anime Video rejected every library video the agent picked with "Check the aspect ratio of the video… within 2 times the length of the short side", even a 768×1152 video, well inside the limit. The user could start jobs in both features by hand, so the cause is not settled.
5. **Observation: the first Save tap did nothing.** On Save & Share for Image to Video and Reel Creator, the first Save tap saved nothing and the second one did. It is not confirmed whether this is a bug or a tap that landed before the page was ready.

## Credits
2793 → about 2672 for this run. Spent on the features above (Image to Video 35, Reel Creator 60, the rest 2–6 each). The Try-On attempt rejected by moderation was refunded. Nothing was purchased. Pro+ came only from the app's debug plan switch.

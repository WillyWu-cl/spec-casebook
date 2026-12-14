# TR261208-0011 verify plan (S23)

- TR: TR261208-0011, PHD-A 20.19.5.v202612081056 (R17), testers WILLY_WU, BIAGGI_LI.
- Scope: the 8 attached bugs, all created by WILLY_WU (none excluded).
- Device: Samsung Galaxy S23 (SM-S9110, RFCW2198L7B), Android 16. Build from the TR's NAS folder, MD5
  9A542BC3B53F2218212DFDA5DE365433 matches `Cyberlink.MD5`; `adb install -r` over 20.19.1 at 13:05.
- Server: Test Server (launcher banner). Account at start: signed out, Free, 0 credits (data was cleared by a fresh
  20.19.1 install at 09:32 today).

## Bugs and RD notes

| Bug | Symptom | RD note (Solution / impact) |
| --- | --- | --- |
| PHA262026P0185 | AI Denoise slower each run (7.5 → 12 s) until restart | "can not reproduce in newest build, it might fix by memory leak"; impact low; PR 2312 |
| PHA262026P0186 | Native heap grows per Deblur / Filter use, not freed on leaving Edit Room | Detach+destroy CImageBuffer in Deblur/Denoise panels, free temp buffers in DenoisePanel and ClairAIDetectHelper, unInitEventForEffectDegree first in Effect; impact: Overlays, PeopleBackground, CutoutEditPanel, BodyReshape, live room; PR 2312 |
| PHA26V202P0001–0006 | AI Removal (PRO), Glow Up, AI Background, AI Scene, AI Enhance (Advanced), AI Exposure results saved without C2PA manifest | Added the missing needAigcWatermark flag; impact: save after applying a feature |

## Order

**Segment 1 — Edit Room memory and Denoise (no credits).** One process:
1. Baseline `dumpsys meminfo` Native Heap on the Launcher and in Edit Room with a photo.
2. Denoise ×5 on one portrait (time each from log `getImageDenoiseBuffer … ms`) → P0185; heap after each.
3. Deblur ×20, heap after each → P0186 Deblur; Filter ×20 → P0186 Filter; leave Edit Room, heap; log
   `CImageBuffer Memory Leak Detected` count.
4. Side effects (RD impact list): Overlays, People Background, Cutout, Body Reshape, live (camera) room — each used
   a few times, heap before/after, results still apply and save.
5. Restart: one Denoise to compare first-run time.

**Segment 2 — C2PA (needs the QA account signed in with ~40 credits, arranged by the user).** One generate + apply
+ top-right Download per feature: Removal PRO (box) → Glow Up → AI Background → AI Scene → AI Enhance Advanced →
AI Exposure. Pull each saved JPG, `c2patool` and `clc2pa-cli verify --summary`. Side effects: a non-AI save (normal
Removal, PRO off) stays unsigned; a feature that already signed (AI Hair Color or AI Expand) still signs Valid;
saved image looks right.

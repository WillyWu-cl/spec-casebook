# Open questions (Swipe Collage Custom)

## KF-007 Which image Removal receives from a cut-out layer
- kind: question · platform: android · use: analysis, ebug · tags: removal, cutout, layer, enhance
- source: run 2026-12-18-r1-pixel8a O-8 (Pixel 8a, TC-090 / TC-093; inbox I-072), eBug draft ISS-SCC-12 · verified: 20.20.0 (90202000) (2026-12-18)

「Removal」 on a cut-out free image layer opens the Removal room with the original uncut photo (background back),
while 「AI Enhance」 on the same layer gets the cut-out with its stroke. The spec does not say which image Removal
gets nor whether the cutout survives Removal; not an expectation until PM answers.

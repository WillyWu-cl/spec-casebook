# Batch Editing log lines

## KF-004 Batch AI Enhance runner lines
- kind: fact · platform: android · use: run, ebug · tags: logs, ai-enhance, network
- source: run 2026-11-09-r1 O-13, TC-094; run 2026-11-13-r3 O-3 · verified: 20.19.0 (90201900) (2026-11-13)
- status: superseded by KP-182

The runner enhances one photo at a time: `batch of 20 (maxInFlight=1) took 150637 ms`. A failed photo logs
`BatchEditRunner: image N failed: NETWORK_ERROR`, shown as 「Connection lost. Check your connection and retry.」;
an upload timeout to the S3 accelerate host (`executeWithAuthRetry: … SocketTimeoutException`, 30 s) causes it
now and then on working Wi-Fi, and 「Retry Failed (n)」 then succeeds.

## KF-010 Batch Background Art stock picks log once, at the pick
- kind: fact · platform: android · use: run, ebug · tags: logs, background, getty, stock, uma
- source: batch-editing-phase2 run 2026-12-18-r1 O-14, TC-087 (S23; inbox I-075; eBug draft ISS-BEP-11) · verified: 20.20.0 (90202000) (2026-12-18)

A Getty / iStock background picked in the Background Art room logs one `Photo_Feature_Apply {feature: getty}` and
one UMA `Stock_Usage` (source GettyImagesFree) at the pick (KP-140); 「All」, ✓ and the batch save add none.
`BatchEdit_Result_Save` carries `used_features [background]` and `photo_count`; the save logs `BatchEditRunner` lines
per image.

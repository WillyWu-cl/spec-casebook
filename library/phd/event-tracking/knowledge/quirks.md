# Quirks

## KF-002 Generate_Status lines are late and may name the wrong job
- kind: quirk · platform: android · use: run, ebug · tags: generate-status, timing, ai-creative-studio, ai-enhance, ai-exposure
- source: run 2026-12-14-r1 R1-a O-2, O-3, R1-e O-16 (S23; inbox I-018) · verified: 20.19.5 (2026-12-14)

<Feature>_Generate_Status arrives when the Artwork page or the next job polls, minutes after the job; once
(AICreativeStudio) it carried the previous job's prompt. AIEnhanceAdvanced_Generate_Status succeed came in the same
millisecond as GenAI_Feature_Generate, before the result; AI Exposure sent none. Run one job at a time and read the
status after the result shows.

## KF-015 general_failed cannot be forced from the phone
- kind: quirk · platform: android · use: analysis, run · tags: generate-status, network, failure
- source: run 2026-12-14-r1 R1-b TC-052 O-6 (S23, AI Creative Studio; inbox I-023) · verified: 20.19.5 (2026-12-14)

Airplane mode before Generate gives 「Network Error」 and sends no GenAI_Feature_Generate or Generate_Status; after the
request the job still succeeds (KP-163). A general_failed status needs a server-side fault, not the phone's network.

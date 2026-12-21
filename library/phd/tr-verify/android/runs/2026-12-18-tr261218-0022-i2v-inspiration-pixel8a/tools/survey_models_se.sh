#!/usr/bin/env bash
# survey_models_se.sh - same as survey_models.sh with "Specify Video Start / End" switched on (models without the switch are marked NO_SWITCH).
# Usage: bash survey_models.sh <run dir>   (writes <run dir>/model_inspiration_se_raw.txt)
R="$1"; D="node scripts/device-android.ts $R"; OUT="$R/model_inspiration_se_raw.txt"; : > "$OUT"
MODELS=("Pixverse V6" "HappyWan" "HappyWan Prime" "Kling 4.5 Preview" "Kling 4.0" "Kling O3" "Seedance 2.5" "Seedance 2.0" "Gemini Omni Flash 1.2" "Vidu Q4" "Wan 3.0" "Happy Horse 1.1" "Veo 3.1" "Kling 3.0" "Kling 2.6" "Kling 2.5 Turbo" "Kling O1" "Vidu Q3" "Vidu Q2" "Wan 2.7")
for m in "${MODELS[@]}"; do
  $D id image_to_video_custom_model_btn >/dev/null; sleep 1.5
  $D scrollto "$m" 540 160 2230 >/dev/null 2>&1; $D lbl "$m" >/dev/null 2>&1; sleep 2
  SW=$($D els image_to_video_start_end_frame_switch); if [ -z "$SW" ]; then echo "### MODEL $m | NO_SWITCH" >> "$OUT"; continue; fi; echo "$SW" | grep -q " checked" || { $D id image_to_video_start_end_frame_switch >/dev/null; sleep 1.5; }
  echo "### MODEL $m | $($D els image_to_video_custom_model_name | cut -d'|' -f3)" >> "$OUT"
  $D els credit_cost >> "$OUT"
  # back to row start
  for i in 1 2 3; do $D drag 250 2038 950 2038 300 >/dev/null; done; sleep 1
  for i in $(seq 1 12); do $D els inspiration_thumbnail >> "$OUT"; $D drag 900 2038 300 2038 600 >/dev/null; sleep 1; done
  $D els inspiration >> "$OUT"
done
echo done

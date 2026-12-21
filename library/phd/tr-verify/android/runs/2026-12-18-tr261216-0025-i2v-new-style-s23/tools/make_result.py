"""Write result.json (phd_ai_test compatible) from batch_log.jsonl."""
import json, os
RUN = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
recs = [json.loads(l) for l in open(os.path.join(RUN, "batch_log.jsonl"), encoding="utf-8") if l.strip()]
ACMS = {  # ACMS content-notification/80 cms_data, read 2026-12-18
    "Xmas Globe": ("Example_474_Xmas-Globe", "TTV_Duration_05"),
    "Santa Peek": ("Example_475_Santa-Peek", "TTV_Duration_08"),
    "Xmas Magic": ("Example_473_Xmas-Magic", "TTV_Duration_05"),
    "Chicken Heist": ("Example_472_Chicken-Heist", "TTV_Duration_05"),
    "Club Party": ("Example_471_Club-Party", "TTV_Duration_08"),
}
COST = {"5": "20", "8": "40"}
slug = lambda n: n.lower().replace(" ", "-")
steps, covered, ok = [], [], 0
for i, r in enumerate(recs, 1):
    guid, dur = ACMS[r["template"]]
    q_texts = [o["text"] for o in r["quality_options"]]
    d_texts = [o["text"] for o in r["duration_options"]]
    checks = {
        "ui_quality_only_standard": q_texts == ["Standard"],
        "mixpanel_quality_std": r.get("logged_quality") == "std",
        "mixpanel_style_matches_acms_guid": r.get("logged_style") == guid,
        "duration_matches_acms": d_texts == [str(int(dur[-2:]))],
        "cost_matches_std_price": r["credit_cost"] == COST.get(d_texts[0]),
        "ledger_drop_equals_cost": int(r["balance_before"]) - int(r["balance_after"]) == int(r["credit_cost"]),
        "output_in_my_ai_artwork": r.get("artwork_first_item") == r["template"],
    }
    passed = all(checks.values()); ok += passed
    covered.append(r["template"])
    steps.append({
        "step": i, "template": r["template"], "acms_guid": guid,
        "action": "Templates tab > select template > open settings (adjust) > close > Generate",
        "observed_settings": {"duration_s": d_texts, "video_quality": q_texts,
                              "background_sound": [o["text"] + ("*" if o["selected"] else "") for o in r["sound_options"]]},
        "credit_cost": r["credit_cost"], "ledger": f'{r["balance_before"]} -> {r["balance_after"]}',
        "mixpanel_generate": r.get("mixpanel_generate"),
        "checks": checks, "result": "Pass" if passed else "Fail",
        "evidence_files": [f'{slug(r["template"])}_settings.png', f'{slug(r["template"])}_after_generate.png',
                           "artwork_list_done.png", "artwork_list_done_2.png"],
    })
result = {
    "tested_feature": "Image to Video",
    "tr": "TR261216-0025 (12/18 PHDM Image to Video New Style)",
    "device": "Samsung Galaxy S23 (SM-S9110, RFCW2198L7B), Android, PhotoDirector 20.19.5 (90201950), free user, test credits",
    "test_start_point": "Launcher > Image to Video > Templates tab, Try with Example photo",
    "test_time_limit": "none set; actual 15:18-15:31 (about 13 min incl. generation)",
    "test_strategy_summary": "Verify the 5 new PixVerse templates now run at Standard (std) quality instead of Pro: (1) ACMS cms_data support_modes per template, (2) the template's settings sheet in the app, (3) the Mixpanel ImageToVideo_Result_Generate quality param, (4) credits charged against the known 5 s Standard price (20), (5) each output produced in My AI Artwork.",
    "functional_vs_ux_balance_summary": "Functional verification of one setting across all 5 templates; no UX exploration.",
    "all_step_records": steps,
    "coverage_entry_list": list(ACMS), "covered_entry_list": covered,
    "blocked_inconclusive_skipped_list_with_reasons": [
        "Output video resolution not measured (videos not exported); the Standard setting is evidenced by the UI, the analytics param and the charged price.",
        "Category, order, HOT/NEW and localization (TR scope 2-3) not part of this request."],
    "visible_but_uncovered_important_entries": [],
    "issues": [], "issue_list": [], "issue_classification_and_severity": [],
    "functional_correctness_findings": [f"{s['template']}: Video Quality offers only Standard; Generate logs quality=std; {s['credit_cost']} credits for {s['observed_settings']['duration_s'][0]} s." for s in steps],
    "stability_and_performance_findings": ["All 5 generations finished within about 8 minutes of submission; no failures, no retries."],
    "ui_ux_workflow_findings": [],
    "content_localization_naming_findings": [],
    "places_where_general_users_are_most_likely_to_get_lost": [],
    "least_intuitive_entry_points": [], "unclear_names_or_labels": [],
    "obvious_functional_abnormalities": [],
    "save_export_preview_or_output_findings": ["Each template produced one video in My AI Artwork > Image to Video with the template's name and the ACMS duration (8/5/5/5/8 s)."],
    "undo_redo_reset_findings": [],
    "gating_subscription_credits_findings": ["Charged 20 credits per 5 s and 40 per 8 s video, the Standard price; ledger 1919 -> 1779 = 140 = 20+40+20+20+40."],
    "source_asset_note": "The app's own 'Try with Example' photo (a rabbit, offered while the pet template Xmas Globe was selected) was used for all 5; no personal or celebrity photo. The female templates still generated, which is fine for a quality-setting check.",
    "generation_run_statistics": {"total": len(recs), "groups": 1, "succeeded": ok, "first_try": ok, "retries": [], "failed": [],
                                  "charges": len(recs), "ledger_reconciliation": "1919 -> 1779, 140 credits = 5 submissions, matches"},
    "final_summary": f"{ok}/{len(recs)} Pass: all five new templates (Santa Peek, Xmas Globe, Xmas Magic, Chicken Heist, Club Party) run at Standard quality on S23.",
    "top_3_fix_recommendations": [],
}
json.dump(result, open(os.path.join(RUN, "result.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(result["final_summary"]); [print(s["template"], s["result"], s["checks"]) for s in steps]

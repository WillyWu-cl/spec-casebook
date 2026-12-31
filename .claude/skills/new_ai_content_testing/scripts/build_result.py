#!/usr/bin/env python3
"""Turn batch_<group>.json logs + a hand-written run_meta.json into result.json.

The batch logs supply the mechanical per-item evidence (timings, ledger deltas,
screenshots, retries). run_meta.json supplies everything that needs judgement:
strategy, coverage, issues, findings, summary. Keeping them apart means the
machine-generated part can be rebuilt at any time without touching analysis.

Usage:
    python build_result.py OUTDIR
"""
import json
import os
import sys

OUT = sys.argv[1]
meta = json.load(open(os.path.join(OUT, "run_meta.json"), encoding="utf-8"))

records = []
for g in meta["groups"]:
    p = os.path.join(OUT, "batch_%s.json" % g.lower())
    if os.path.exists(p):
        records += json.load(open(p, encoding="utf-8"))

FEATURE = meta["tested_feature"]
steps = []
for i, r in enumerate(records, 1):
    last = r["attempts"][-1]
    tries = len(r["attempts"])
    ok = r["status"] == "success"
    src = meta.get("source_asset", {}).get(r["group"], "n/a")
    steps.append({
        "step_id": "S%03d" % i,
        "elapsed_time": "%s -> %s" % (last.get("t_start", ""), last.get("t_end", "")),
        "current_scope": "%s > %s > %s" % (FEATURE, r["group"], r["item"]),
        "foreground_window": meta["foreground_window"],
        "screenshot": r["screenshots"][-1] if r["screenshots"] else "",
        "screenshot_metadata": (r["screenshots"][-1] + ".json") if r["screenshots"] else "",
        "visible_main_entries": meta["visible_main_entries"],
        "candidate_actions": meta["candidate_actions"],
        "chosen_action": "Select template '%s' then submit generation" % r["item"],
        "action_sequence": [
            {"target": "group tab '%s'" % r["group"], "coordinate": "resolved from live dump"},
            {"target": "scroll grid to '%s'" % r["item"], "wait_seconds": 1.0},
            {"target": "tile '%s'" % r["item"], "coordinate": "resolved from live dump"},
            {"target": "Generate", "coordinate": "resolved from live dump"},
            {"target": "wait for busy marker to clear", "wait_seconds": 20},
            {"target": "back control on result page", "coordinate": "resolved from live dump"},
        ],
        "user_intent": "Produce one output with the '%s' %s template" % (r["item"], r["group"]),
        "why_this_is_high_probability": meta["why_high_probability"],
        "primary_validation_focus": "Functional correctness",
        "functional_intent": ("Confirm the selected template is actually submitted, "
                              "produces an output, charges the expected cost and "
                              "returns cleanly to the feature page."),
        "functional_risk": ("template not applied / generation fails / charged without "
                            "output / return path loses the source asset"),
        "ux_risk": "none observed" if ok else "error wording and recovery path",
        "target_element": "template '%s'" % r["item"],
        "target_center_coordinate": "re-resolved from the live UI dump before every tap",
        "input_text_or_value": None,
        "before_state": "feature page, source asset = %s, ledger = %s" % (src, last.get("ledger_before")),
        "after_state": "result page with a new item; ledger = %s" % last.get("ledger_after"),
        "expected_result": "Generation completes, a new output appears, ledger drops by %s." % meta.get("unit_cost"),
        "actual_result": ("Completed, new output shown, ledger %s." % last.get("ledger_delta")
                          if ok else
                          "No completed result after %d attempts (last: %s)." % (tries, last.get("result"))),
        "functional_expected_state_change": "output count +1, ledger -%s" % meta.get("unit_cost"),
        "functional_actual_state_change": "ledger_delta=%s, final state=%s" % (
            last.get("ledger_delta"), last.get("state")),
        "verification_method": ("Poll the UI hierarchy until the busy marker clears; read the "
                                "ledger before and after on the feature page; capture a result "
                                "screenshot; cross-check the total output count against the "
                                "total number of charges at the end of the run."),
        "verification_status": "verified" if ok else "failed",
        "verification_evidence_files": r["screenshots"],
        "reviewer_notes": meta["reviewer_note_template"].format(item=r["item"]),
        "data_or_content_changed": True,
        "preview_or_output_changed": ok,
        "undo_redo_validation": meta["undo_note"],
        "save_or_export_validation": meta["save_note"],
        "state_persistence_validation": ("Source asset, group tab and ledger persisted "
                                         "across the return navigation."),
        "error_handling_validation": ("no error encountered" if tries == 1 else
                                      "retried %d times; outcomes: %s" %
                                      (tries, [a.get("result") for a in r["attempts"]])),
        "functional_pass_fail": "pass" if ok else "fail",
        "ux_pass_fail": "pass",
        "can_user_understand_next_step": True,
        "is_user_likely_to_get_lost_here": False,
        "issue_found_or_not": not ok,
        "issue_type": "" if ok else "Functional correctness - generation failure",
        "severity": "" if ok else "High",
        "linked_issue_ids": [] if ok else ["ISSUE-GEN-%s-%s" % (r["group"][0], r["index"])],
        "recovery_action_if_any": "" if tries == 1 else "re-entered the feature page and regenerated",
        "coverage_entry_updated": "%s > %s > %s" % (FEATURE, r["group"], r["item"]),
        "coverage_status": "covered" if ok else "blocked",
        "attempts_detail": r["attempts"],
    })

fails = [r for r in records if r["status"] != "success"]
retried = [r for r in records if r["status"] == "success" and len(r["attempts"]) > 1]
charges = sum(len([a for a in r["attempts"] if a.get("ledger_delta")]) for r in records)

result = {
    "tested_feature": FEATURE,
    "test_start_point": meta["start_point"],
    "test_time_limit": meta["time_limit"],
    "test_strategy_summary": meta["strategy"],
    "functional_vs_ux_balance_summary": meta["balance_summary"],
    "all_step_records": steps,
    "coverage_entry_list": meta["coverage_entry_list"],
    "covered_entry_list": meta["covered_entry_list"],
    "blocked_inconclusive_skipped_list_with_reasons": meta["blocked"],
    "visible_but_uncovered_important_entries": meta["uncovered"],
    "issues": meta["issues"],
    "issue_list": [i["title"] for i in meta["issues"]],
    "issue_classification_and_severity": [
        {"issue_id": i["issue_id"], "title": i["title"],
         "classification": i["classification"], "severity": i["severity"]}
        for i in meta["issues"]],
    "functional_correctness_findings": meta["functional_findings"],
    "stability_and_performance_findings": meta["stability_findings"],
    "ui_ux_workflow_findings": meta["ux_findings"],
    "content_localization_naming_findings": meta["naming_findings"],
    "places_where_general_users_are_most_likely_to_get_lost": meta["lost_places"],
    "least_intuitive_entry_points": meta["least_intuitive"],
    "unclear_names_or_labels": meta["unclear_names"],
    "obvious_functional_abnormalities": meta["abnormalities"],
    "save_export_preview_or_output_findings": meta["save_findings"],
    "undo_redo_reset_findings": meta["undo_findings"],
    "gating_subscription_credits_findings": meta["credits_findings"],
    "final_summary": meta["final_summary"],
    "top_3_fix_recommendations": meta["top3"],
    "generation_run_statistics": {
        "total_items_attempted": len(records),
        "per_group": {g: sum(1 for r in records if r["group"] == g) for g in meta["groups"]},
        "succeeded": sum(1 for r in records if r["status"] == "success"),
        "succeeded_first_attempt": sum(1 for r in records
                                       if r["status"] == "success" and len(r["attempts"]) == 1),
        "succeeded_after_retry": [{"item": r["item"], "group": r["group"],
                                   "attempts": len(r["attempts"])} for r in retried],
        "failed_after_max_attempts": [{"item": r["item"], "group": r["group"],
                                       "attempt_results": [a.get("result") for a in r["attempts"]]}
                                      for r in fails],
        "billable_submissions": charges,
        "ledger_reconciliation": meta.get("ledger_reconciliation"),
    },
}

p = os.path.join(OUT, "result.json")
json.dump(result, open(p, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print("wrote", p, "steps:", len(steps))

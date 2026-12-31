"""Final result.json: round 1 (r1_before_fix/result.json) plus the recheck after the AppCMS content update."""
import json
J = lambda p: json.load(open(p, encoding="utf-8"))
R = J("r1_before_fix/result.json"); log = [s for s in J("submit_log.json") if s["tag"].startswith("r2_")]
MEAS = {"r2_Saber_Swing": (10.04, 8, "woman fights with a blue light saber"), "r2_Hero_Morph": (15.10, 8, "man does transformation poses, hero belt appears"), "r2_Ukiyo-e_Surf": (5.06, 5, "woman surfs ukiyo-e waves")}
C = "en cht chs ja ko es de fr it ru pt nl id th ms hi ESM ARA VIT PLK TRK Fpo FAR HEB SVE DAN NOR UKR".split()
l10n = {c: J(f"l10n/{c}.json") for c in C}; assert all(v["pass"] for v in l10n.values())
NEW = {"Disco DJ", "Ukiyo-e Surf", "NYC Night Run", "Saber Swing", "Hero Morph"}; order = {}
for t, n in [("G", "Global (en)"), ("J", "JPN"), ("CHT", "CHT"), ("CHS", "CHS"), ("KOR", "KOR")]:
    order[n] = J(f"order/{t}_grid_cmp.json")
    for s, v in order[n].items():
        assert not v["new_flag_mismatch"], (n, s)
        assert not [d for d in v["diff"] if any(x.split(" ", 1)[1] in NEW for x in d[1] + d[2])], (n, s)
for i in R["issues"]:
    if i["issue_id"] == "ISS-01": i["verification_status"] = "FIXED: rechecked 2026-12-30 11:32-12:16 after the content update, 28/28 languages, 3/3 regenerated"; i["evidence_files"] = [("r1_before_fix/" + f if f.startswith("l10n/") else f) for f in i["evidence_files"]] + ["l10n/_en_recheck.png", "outputs/_review_r2.png"]
    if i["issue_id"] == "ISS-02": i["verification_status"] += "; same on the recheck (Saber Swing 10.04 s, Hero Morph 15.10 s vs 8 s)"
R["round_1_order_check"], R["round_1_localization_check"] = R.pop("order_check"), R.pop("localization_check")
R["order_check"], R["localization_check"] = order, {c: {"pass": True, "items": v["items"]} for c, v in l10n.items()}
R["recheck"] = {"when": "2026-12-30 11:32-12:16", "reason": "AppCMS content updated", "generations": [{"template": s["template"], "output_seen": MEAS[s["tag"]][2], "name_check": "PASS", "duration_s": MEAS[s["tag"]][0], "advertised_duration_s": MEAS[s["tag"]][1],
    "cost": s["cost"], "ledger_before": s["ledger_before"], "ledger_after": s["ledger_after"], "input": s["input"], "evidence_files": [f"outputs/{s['tag']}.mp4", f"outputs/{s['tag']}_frames.png"]} for s in log],
    "credits": "23 + 200 bought (Google Play test card, 'you will not be charged') = 223; 3 generations 150; 73 left",
    "observation_not_confirmed": "Two cards still showed Processing about 35 min after submission while the page was open; both were done after leaving and re-entering the page. Not known whether the server or the page was late."}
o = R["older_content_observations_not_this_tr"]; o[-1] = "Withdrawn: older items read at another rank than the sheet changed from run to run, so they come from the listing tool, not the app."
g = R["generation_run_statistics"]; g.update(total_items=8, succeeded=8, succeeded_first_attempt=8, billable_submissions=8); g["ledger_reconciliation"] = {"start": 293, "bought": 200, "charged": 420, "expected": sum(s["cost"] for s in J("submit_log.json")), "end": 73, "result": "matches"}; assert g["ledger_reconciliation"]["expected"] == 420
R["functional_correctness_findings"] = ["8 of 8 generations succeeded on the first submission (5 in round 1, 3 on the recheck).", "All five names now match thumbnail and generated video."]
R["content_localization_naming_findings"] = ["Names match the sheet and the content in 28 of 28 languages after the update."]
R["obvious_functional_abnormalities"] = ["ISS-02"]; R["unclear_names_or_labels"] = []; R["places_where_general_users_are_most_likely_to_get_lost"] = []
R["gating_subscription_credits_findings"] = ["Credits 293 + 200 bought with the test card - 420 = 73, equal to the eight prices shown."]
R["final_summary"] = "PASS after the content update: use flow, category, order, NEW and names are right. Open: 4 of 5 outputs are longer than the Duration shown (recurring), Pioneer brand in Disco DJ."
R["top_3_fix_recommendations"] = R["top_3_fix_recommendations"][1:]
json.dump(R, open("result.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1); print(R["final_summary"], g["ledger_reconciliation"])

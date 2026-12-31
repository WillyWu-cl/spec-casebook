"""Build result.json for TR261230-0022 (5 new Image to Video templates, S23). Order verdicts come from order/*_cmp.json."""
import json
J = lambda p: json.load(open(p, encoding="utf-8"))
sub, probe, panel = J("submit_log.json"), {p["file"][:-4]: p for p in J("outputs/probe.json")}, J("panel_probe.json")
saves = {s["tag"]: s for s in J("save_log.json")}
COLS = "en cht chs ja ko es de fr it ru pt nl id th ms hi ESM ARA VIT PLK TRK Fpo FAR HEB SVE DAN NOR UKR".split()
l10n = {c: J(f"l10n/{c}.json") for c in COLS}
REAL = {"Saber Swing": "Ukiyo-e Surf", "Hero Morph": "Saber Swing", "Ukiyo-e Surf": "Hero Morph"}   # name shown -> content behind it
NEW = ["Disco DJ", "NYC Night Run", "Saber Swing", "Hero Morph", "Ukiyo-e Surf"]
SEEN = {"Disco DJ": "man at a DJ desk under a disco ball, crowd behind (matches the name)",
        "NYC Night Run": "woman driving a convertible through Times Square at night (matches the name)",
        "Saber Swing": "woman surfing Hokusai-style ukiyo-e waves, no light saber",
        "Hero Morph": "woman fighting with a blue light saber, no hero transformation",
        "Ukiyo-e Surf": "man doing transformation poses with a hero belt, no wave or surfboard"}
steps = []
for i, s in enumerate(sub, 1):
    t, p = s["template"], probe[s["tag"]]
    dur = int(next(o["label"] for o in panel[t]["panel"]["duration"] if o["sel"]))
    steps.append({"step_id": f"S{i:03d}", "template_name_shown": t, "content_behind_the_name": REAL.get(t, t), "name_check": "FAIL" if t in REAL else "PASS",
        "generation": "success (first attempt)", "output_seen": SEEN[t], "input": s["input"], "advertised_duration_s": dur, "measured": p,
        "duration_check": "PASS" if abs(p["duration_s"] - dur) <= .5 else f"FAIL ({p['duration_s']:.2f} s vs {dur} s)",
        "cost": s["cost"], "ledger_before": s["ledger_before"], "ledger_after": s["ledger_after"], "submitted_at": s["submitted_at"],
        "device_file": saves[s["tag"]]["device_file"],
        "evidence_files": [f"{s['tag']}_ready.png", f"{s['tag']}_submitted.png", f"panel_{t.replace(' ', '_')}.png", f"outputs/{s['tag']}.mp4", f"outputs/{s['tag']}_frames.png"]})
# order: replace each shown name by the content behind it, then every new template must sit at its sheet rank in every list
order = {}
for tag, name in [("G", "Global (en)"), ("J", "JPN"), ("CHT", "CHT"), ("CHS", "CHS"), ("KOR", "KOR")]:
    cmp_, r = J(f"order/{tag}_grid_cmp.json"), {}
    for spec, v in cmp_.items():
        r[spec] = {"new_shown": [n for n, f in v["new_in_list"] if f], "new_flag_mismatch": v["new_flag_mismatch"], "diff": v["diff"]}
    order[name] = r
led0, led1, total = sub[0]["ledger_before"], sub[-1]["ledger_after"], sum(s["cost"] for s in sub)
dfail = [f"{x['content_behind_the_name']} {x['measured']['duration_s']:.2f} s vs {x['advertised_duration_s']} s" for x in steps if x["duration_check"] != "PASS"]
nfail = sum(not v["pass"] for v in l10n.values())
issues = [
 {"issue_id": "ISS-01", "title": "Names of 3 new Image to Video templates are swapped: 'Saber Swing' is the ukiyo-e surf template, 'Hero Morph' is the light saber template, 'Ukiyo-e Surf' is the hero transformation template",
  "severity": "High (blocks the 12/31 release)", "classification": "content - CMS data (name mapped to the wrong GUID)", "functional_type": "Wrong name on content", "ux_type": "User pays credits for a different effect than the name says",
  "expected": "Example_486 = Ukiyo-e Surf, Example_487 = Hero Morph, Example_488 = Saber Swing, as in the l10n sheet, the order sheets and the ACMS notification page.",
  "actual": f"Same three-way swap in {nfail} of {len(l10n)} languages checked, in the template strip, in See all and on the My AI Artwork card. Thumbnail, generated video, category, target type and order all follow the right GUID; only the name is wrong. Every translated string itself matches the sheet.",
  "reproduction_path": "Image to Video > Templates > select 'Saber Swing' (thumbnail: cat surfing ukiyo-e waves) > import a photo > Generate > the video is ukiyo-e surfing",
  "evidence_steps": ["S003", "S004", "S005"], "evidence_files": ["l10n/_en_cht.png", "l10n/_all_langs.png", "acms_source_names.jpg", "outputs/_review.png", "s03_seeall.png"],
  "reviewer_verification_notes": "l10n/_en_cht.png: compare each tile's picture with its label. acms_source_names.jpg shows the right pairs at the source, so the swap happens after ACMS (push to AppCMS or its name table). outputs/_review.png rows 3-5 are the videos generated from 'Saber Swing', 'Ukiyo-e Surf', 'Hero Morph'.",
  "verification_status": "confirmed (3 generations, all languages)"},
 {"issue_id": "ISS-02", "title": "Output is longer than the Duration shown for " + str(len(dfail)) + " of 5 new templates", "severity": "Medium (recurring; needs PM/RD confirmation)",
  "classification": "functional - output vs setting (vendor)", "functional_type": "Output duration mismatch", "ux_type": "Misleading duration label",
  "expected": "Video length equals the Duration in the panel and on the artwork card.", "actual": "; ".join(dfail) + ". Same symptom on TR261125-0014, TR261202-0029 and TR261209-0030.",
  "reproduction_path": "Generate Disco DJ (Duration 8) > Save > file is 14 s", "evidence_steps": ["S001", "S002", "S004", "S005"], "evidence_files": ["panel_Disco_DJ.png", "outputs/probe.json"],
  "reviewer_verification_notes": "Panel shows 8; play outputs/g01_Disco_DJ.mp4 (0:14).", "verification_status": "confirmed (1 run each)"},
 {"issue_id": "ISS-03", "title": "Disco DJ output shows a real brand (Pioneer DJ mixer)", "severity": "Low (content/legal review)", "classification": "content - generated output", "functional_type": "n/a", "ux_type": "n/a",
  "expected": "No identifiable third-party trademark.", "actual": "'Pioneer' is readable on the mixer in every sampled frame.", "reproduction_path": "Generate Disco DJ with any man photo", "evidence_steps": ["S001"],
  "evidence_files": ["outputs/g01_Disco_DJ_frames.png"], "reviewer_verification_notes": "Front of the DJ mixer, centre of each frame.", "verification_status": "observed in 1 run"},
]
R = {"tested_feature": "Image to Video", "tr": "TR261230-0022 (12/31 PHDM Image to Video New Style, 5 new Pixverse templates)",
 "device": "Samsung Galaxy S23 SM-S9110 (RFCW2198L7B), Android 16, PhotoDirector 20.20.0 (90202000)", "test_start_point": "Launcher > Image to Video > Templates / See all",
 "test_time_limit": "none set", "test_strategy_summary": "One generation per new template with a Pexels stock photo fitting its target type; every output saved, measured and viewed. Category, order, NEW and target tab checked against the Global sheet (en) and the JPN sheet (ja, zh-TW, zh-CN, ko). Names checked by rank and picture, not by presence, in 28 languages.",
 "functional_vs_ux_balance_summary": "About 90% functional/content, 10% UX.",
 "all_step_records": steps, "coverage_entry_list": ["Use flow x5", "Category / order / NEW / target tab: en, ja, zh-TW, zh-CN, ko", "Names in 28 languages"], "covered_entry_list": ["all of the above"],
 "blocked_inconclusive_skipped_list_with_reasons": [
  {"item": "Thumbnails", "reason": "Excluded by the TR (only used to show ISS-01)."},
  {"item": "Items after the first 30 (en) / 18 (ja, zh-TW, zh-CN, ko) of each long list", "reason": "Older content, not in this TR; every new template is above that depth. All:Life (en) was listed in full."},
  {"item": "Hot, Her Vibe, Pet and seasonal chips", "reason": "No new template belongs there; not opened."}],
 "visible_but_uncovered_important_entries": ["Custom tab"], "issues": issues, "issue_list": [i["title"] for i in issues],
 "issue_classification_and_severity": [{k: i[k] for k in ("issue_id", "classification", "severity")} for i in issues],
 "functional_correctness_findings": ["5 of 5 generated on the first submission; subject's face, hair and clothes kept.", "Three names point to another template's content (ISS-01)."],
 "stability_and_performance_findings": ["No crash or error; 5 queued jobs all done within about 12 min of the first submission."],
 "ui_ux_workflow_findings": ["Background Sound 'Off' cannot be selected on any of the 5 (vendor sound), with no reason shown."],
 "content_localization_naming_findings": ["All translated strings match the l10n sheet, but 3 are on the wrong template in every language (ISS-01)."],
 "places_where_general_users_are_most_likely_to_get_lost": ["Choosing by name gives another effect (ISS-01)."], "least_intuitive_entry_points": ["Settings panel opens only by tapping the selected tile again."],
 "unclear_names_or_labels": ["Saber Swing", "Hero Morph", "Ukiyo-e Surf"], "obvious_functional_abnormalities": ["ISS-01", "ISS-02"],
 "save_export_preview_or_output_findings": ["5 of 5 saved and pulled; all have an audio track."], "undo_redo_reset_findings": ["n/a"],
 "gating_subscription_credits_findings": [f"Credits {led0} -> {led1} = {led0-led1}, equal to the five prices shown ({total}). No credits bought."],
 "older_content_observations_not_this_tr": ["Concert (target All/ Male in both sheets) is listed under Female > Fun and missing from Male > Fun (en; Female side also in ja, zh-TW, zh-CN, ko); already reported on TR261209-0030.",
  "Cyber Breach is missing from Male > Transform (all 5 languages) and Devil Me from All > Transform (all 5).", "Some older items sit at another rank than the sheet (see order_check diff); not rechecked."],
 "order_check": order, "localization_check": {c: {"pass": v["pass"], "translations_match_sheet": v["names_present"], "items": v["items"]} for c, v in l10n.items()},
 "generation_run_statistics": {"total_items": 5, "succeeded": 5, "succeeded_first_attempt": 5, "retries": [], "failed": [], "billable_submissions": 5,
  "ledger_reconciliation": {"start": led0, "end": led1, "charged": led0 - led1, "expected": total, "result": "matches" if led0 - led1 == total else "MISMATCH"}},
 "tooling_notes_not_product": ["The full-depth listing was stopped and re-run with a depth limit (idle waits on animated tiles made it slow).", "The first Japanese order run hit its time limit before the Female / Male chips and was re-run."],
 "final_summary": "FAIL: 5/5 generate and sit in the right category and order with NEW, but three names are swapped in all languages.",
 "top_3_fix_recommendations": ["Correct the names of Example_486 / 487 / 488 in AppCMS (all languages) before release, then recheck.", "Align the Duration label with the real output length.", "Review the Pioneer brand in Disco DJ."]}
json.dump(R, open("result.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(led0, led1, total, dfail, nfail, len(l10n), all(v["names_present"] for v in l10n.values()))
for k, v in order.items():
    for s, x in v.items(): print(k, s, x["new_shown"], x["new_flag_mismatch"], [d for d in x["diff"]])

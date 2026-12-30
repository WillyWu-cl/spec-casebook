"""Sticker-pack result.json: mechanical evidence from every cat_<Cat>/ folder
(app_map.json, batch_log.jsonl, visual_verdicts.json, live_tile_mismatch/) + free_paid_check.json,
merged with the judgement fields you write in <root>/run_meta.json.

usage: python build_result.py <TEST_ROOT>

run_meta.json: any result.json field written by hand overrides / is added as is, e.g.
  tested_feature, tr, test_start_point, test_time_limit, test_strategy_summary,
  functional_vs_ux_balance_summary, issues (list of dicts with id, title, severity, category,
  expected, actual, reproduction_path, evidence_steps, evidence_files, reviewer_verification_notes),
  functional_correctness_findings, ui_ux_workflow_findings, ... final_summary, top_3_fix_recommendations,
  plus "tooling_failures_not_product" (list) and optional "categories" (display order).
Computed here: all_step_records, covered_entry_list, coverage_entry_list (if absent),
generation_run_statistics, issue_list, issue_classification_and_severity."""
import json, os, glob, sys
from collections import Counter

root = sys.argv[1].replace("\\", "/")
meta = json.load(open(f"{root}/run_meta.json", encoding="utf-8"))
SHEET = json.load(open(f"{root}/sheet_list_all.json", encoding="utf-8"))
cats = meta.get("categories") or sorted(os.path.basename(d)[4:] for d in glob.glob(f"{root}/cat_*")
                                        if os.path.exists(f"{d}/app_map.json"))
FP = json.load(open(f"{root}/free_paid_check.json")) if os.path.exists(f"{root}/free_paid_check.json") else []

steps, covered, per_cat = [], [], {}
for C in cats:
    d = f"{root}/cat_{C}"
    M = json.load(open(f"{d}/app_map.json", encoding="utf-8"))
    V = json.load(open(f"{d}/visual_verdicts.json", encoding="utf-8"))
    last, att = {}, Counter()
    for l in open(f"{d}/batch_log.jsonl", encoding="utf-8"):
        r = json.loads(l); last[r["app_idx"]] = r; att[r["app_idx"]] += len(r["attempts"])
    per_cat[C] = {"sheet_count": sum(1 for o in SHEET if o["category"] == C), "mapped_in_app": len(M),
                  "verdicts": dict(Counter(v["verdict"] for v in V.values()))}
    for m in M:
        i = m["app_idx"]; v = V.get(str(i), {}); a = (last.get(i, {}).get("attempts") or [{}])[-1]
        live = os.path.exists(f"{d}/live_tile_mismatch/{i:04d}_live.png")
        steps.append({
            "step": len(steps) + 1, "category": C, "app_idx": i, "sheet_row": m["order"], "guid": m["guid"],
            "name": m["name"], "usage_type": m.get("usage"), "action": f"Static Stickers > {C} > tap tile #{i}",
            "batch_status": last.get(i, {}).get("status"), "attempts_total": att[i],
            "live_thumb_mismatch": a.get("live_thumb_mismatch"),
            "visual_verdict": v.get("verdict"), "note": v.get("note", ""),
            "evidence": [f"cat_{C}/app_tiles/{i:04d}.png", f"cat_{C}/previews/{i:04d}.jpg", f"cat_{C}/preview_crops/{i:04d}.png"]
                        + ([f"cat_{C}/live_tile_mismatch/{i:04d}_live.png", f"cat_{C}/live_tile_mismatch/{i:04d}_screen.jpg"] if live else []),
        })
        if v.get("verdict") == "PASS":
            covered.append(f"{C}/{m['name']}")
    for k, v in V.items():  # row-keyed verdicts (NOT_FOUND / CATEGORY_MISMATCH) that have no app slot here
        if k.startswith("row"):
            steps.append({"step": len(steps) + 1, "category": C, "app_idx": None, "sheet_row": int(k[3:]),
                          "guid": v["guid"], "name": v["name"], "visual_verdict": v["verdict"], "note": v.get("note", "")})

paid = [r for r in FP if r["usage"] == "purchase"]
issues = meta.get("issues", [])
result = dict(meta)
result.pop("categories", None); tf = result.pop("tooling_failures_not_product", [])
result.update({
    "all_step_records": steps,
    "covered_entry_list": covered,
    "issue_list": [f"{x['id']} [{x['severity']}] {x['title']}" for x in issues],
    "issue_classification_and_severity": {x["id"]: {"severity": x["severity"], "category": x.get("category")} for x in issues},
    "generation_run_statistics": {
        "total_sheet_items": len(SHEET), "steps": len(steps), "categories": per_cat,
        "visual_verdicts": dict(Counter(s["visual_verdict"] for s in steps)),
        "items_present_and_applied_correctly": len(covered),
        "live_thumbnail_mismatches": sum(1 for s in steps if s.get("live_thumb_mismatch")),
        "free_items_ok": sum(1 for r in FP if r["usage"] == "free" and not r["crown"]),
        "purchase_items_with_crown": sum(1 for r in paid if r["crown"]), "purchase_items_total": len(paid),
        "tooling_failures_not_product": tf,
    },
})
result.setdefault("coverage_entry_list", [f"Static Stickers > {c}" for c in cats])
json.dump(result, open(f"{root}/result.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print("steps", len(steps), result["generation_run_statistics"]["visual_verdicts"], "covered", len(covered))

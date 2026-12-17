# Writes upload/bodies.json for this batch (three My AI Artwork select-mode bugs, S23, 2026-12-15).
import json, pathlib
here = pathlib.Path(__file__).parent
SPEC = ("Spec Link: PM Figma UX-Issues, 26 11E UIUX Revamp board (My AI Artwork multi-select: "
        "「多選的行為比照現行」) -\nhttps://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14452-6990")
DEV = "Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server"
PRE = ["Launch the APP", "Tap My Artwork on the Launcher", "Tap the [AI Art] tab (2 artworks)", "Tap the [Select] button"]
def steps(xs): return "\n".join(f"{i}. {s}" for i, s in enumerate(xs, 1))
def body(st, res, res_zh, imgs, exp, exp_zh, notes):
    return ("Repro Steps:\n" + steps(st) + "\n\nResult:\n" + res + "\n摘要：" + res_zh + "\n"
            + "\n".join("{" + i + "}" for i in imgs) + "\n\nExpect Result:\n" + exp + "\n摘要：" + exp_zh
            + "\n\nNote:\n" + DEV + "\n" + "\n".join(notes) + "\n" + SPEC + "\n<Claude Reviewed>")
def entry(n, key, title, short, st, res, res_zh, imgs, exp, exp_zh, notes, out, times, qa):
    return key, {"entry": n, "iss": f"ISS-MAS-0{n}", "title": title, "feature": "My_AI_Artwork", "type": "Functional",
        "sev": 3, "belong": "RD", "out": out, "times": times, "short": short,
        "desc": body(st, res, res_zh, imgs, exp, exp_zh, notes), "files": imgs, "images_dir": "",
        "qa_note": qa, "ux": False, "basis": "", "ux_check": ""}
REL = "Related: PHA252025-0563 (closed, 20.5.0: the selection was refreshed after closing the Share panel; RD's root cause then was onResume reloading the page)."
E = dict([
 entry(1, "MAS-01", "Selection cleared after back from Edit or Collage",
  "PHD-A 20.19.5 - [AIAgent] My_AI_Artwork: The selection is cleared after going back from Edit or Collage in select mode",
  PRE + ["Tap the first artwork", "Tap the [Edit] button on the bottom bar", "Press the system Back key", "Check the selection",
         "Tap the first artwork", "Tap the [Collage] button on the bottom bar", "Tap the [<] button at the top left", "Check the selection"],
  "After going back from Edit or Collage, still in select mode but nothing is selected and the bottom bar is gone.",
  "從 Edit 或 Collage 返回後，仍在選取模式，但已選的作品被取消、底部工具列也消失。",
  ["20.19.5_mas01_edit_back.jpg", "20.19.5_mas01_collage_back.jpg"],
  "After going back, the first artwork stays selected (「1」) and the bottom bar is shown, as before.",
  "返回後應保持原本狀態：第一張仍為選取（1），底部工具列仍顯示。",
  [REL],
  3, 3, "Edit room's top-left button is Home (goes to the Launcher), so Edit was checked with system Back only. Three routes, each once: Edit + system Back, Collage + top-left <, Collage + system Back. Same APK as TR261208-0038 (MD5 E04B222E…)."),
 entry(2, "MAS-02", "Select All stays checked after manual unselect",
  "PHD-A 20.19.5 - [AIAgent] My_AI_Artwork: [Select All] stays checked after unselecting artworks one by one",
  PRE + ["Tap [Select All]", "Tap the second artwork", "Check the [Select All] check box", "Tap the first artwork", "Check the [Select All] check box"],
  "[Select All] stays checked after one artwork is unselected, and still after no artwork is selected.",
  "手動取消任一張後 [Select All] 仍為勾選，全部取消後也仍為勾選。",
  ["20.19.5_mas02_select_all.jpg"],
  "[Select All] is unchecked as soon as any artwork is unselected.",
  "只要取消任一張作品，[Select All] 就應取消勾選。",
  [], 1, 1, "Checked after unselecting 1 of 2 and 2 of 2 (select_all_checkbox stays checked in the page source)."),
 entry(3, "MAS-03", "Back from Edit or Collage selects all again",
  "PHD-A 20.19.5 - [AIAgent] My_AI_Artwork: After [Select All] and one unselect, back from Edit or Collage reselects all",
  PRE + ["Tap [Select All]", "Tap the second artwork", "Tap the [Edit] button on the bottom bar", "Press the system Back key", "Check the selection",
         "Tap the second artwork", "Tap the [Collage] button on the bottom bar", "Tap the [<] button at the top left", "Check the selection"],
  "After going back from Edit or Collage, both artworks are selected again and [Select All] is checked.",
  "從 Edit 或 Collage 返回後，兩張作品又全被選取、[Select All] 為勾選，但離開前只選了第一張。",
  ["20.19.5_mas03_edit_back.jpg", "20.19.5_mas03_collage_back.jpg"],
  "After going back, only the first artwork is selected, as before entering Edit or Collage.",
  "返回後應保持原本狀態：只選取第一張。",
  [REL],
  3, 3, "Three routes, each once. Likely the same reload as MAS-01, restoring the Select All flag instead of the manual selection."),
])
(here / "upload" / "bodies.json").write_text(json.dumps(E, ensure_ascii=False, indent=1), encoding="utf-8")
print("ok", len(E))

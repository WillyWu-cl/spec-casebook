// Draft 20261222-094730 (android): applies the review-page answers of 2026-12-22 (REQ-004) to approved v1.
// Rebuild: node library/phd/ai-edit-agent-feature-rooms/android/drafts/20261222-094730/apply-answers.ts
import fs from "node:fs";
import path from "node:path";
import { readRecords, writeRecords } from "../../../../../../scripts/lib/csv.ts";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const table = path.resolve(here, "../..");
const read = (f: string) => fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "");

// ---------- rows ----------
const rows = readRecords(read(path.join(table, "cases.csv")));
const cols = ["ID", "Section", "Precondition", "Action", "Expected Result", "Priority", "Spec Ref", "Notes", "Change", "Change Reason"];
type Edit = { exp?: [string, string][]; notes?: string; ref?: string; reason: string };
const Q2 = "Room opened as from its Edit Room tab (Q-2, REQ-004)";
const edits: Record<string, Edit> = {
  "TC-004": { notes: "Flow arrow 3422:615. The room opens as from its Edit Room tab (Q-2, REQ-004): record the room's title", reason: "Q-2 answered (REQ-004): deeplink as assumed; note only" },
  "TC-006": {
    exp: [["Step 1: the room asks before leaving with the same dialog the Edit Room shows when leaving a room with a change", "Step 1: the room asks whether to discard the change, with the same dialog the Edit Room shows when leaving a room with a change"]],
    notes: "Q-4 answered (REQ-004): with a change, ‹ asks to discard the change first",
    reason: "Q-4 answered (REQ-004): ‹ with a change asks to discard the change",
  },
  "TC-010": {
    exp: [["The image edited in the room is not added to the chat (Q-6)", "The image edited in the room is not added to the chat"]],
    notes: "Flow arrow 3432:920. Q-6 answered (REQ-004): room edits are not added to the chat",
    reason: "Q-6 answered (REQ-004): the edited image is not added, as assumed",
  },
  "TC-016": {
    exp: [["Record where the app lands (the Edit Room with the applied change, or the Launcher): Q-8", "The app goes back to where the chat was first opened: the Launcher (this chat was opened from the Launcher 「AI Edit Agent」 shortcut)\nIt does not go to the Edit Room"]],
    notes: "Q-8 answered (REQ-004): 「回到最初開啟的地方」",
    ref: "R-025, R-051",
    reason: "Q-8 answered (REQ-004): the chat's ‹ goes back to where the chat was first opened (R-051)",
  },
  "TC-019": {
    exp: [["4 chips under them, all GAI, in one section (Q-3: record its title; the mockup shows 「Want to try something more creative?」)", "4 chips under them, all GAI, in one section titled 「Want to try something more creative?」"]],
    notes: "PM state multi_result. Q-3 answered (REQ-004)",
    reason: "Q-3 answered (REQ-004): the section title is asserted",
  },
  "TC-030": {
    exp: [["It opens in the AI Removal category, where Wire Removal sits (Q-1: the note under the list says the Quick Actions category)", "It opens in the AI Removal category, where Wire Removal sits"]],
    notes: `Q-9: the chips come from the AI; Inconclusive when no chip for Wire Removal shows in 3 results. ${Q2}\nQ-1 answered (REQ-004): AI Removal category`,
    reason: "Q-1 and Q-2 answered (REQ-004): AI Removal category asserted; note updated",
  },
  "TC-033": {
    notes: `Q-9: the chips come from the AI; Inconclusive when no chip for Body Tuner shows in 3 results. ${Q2}\nBody Reshape has been renamed Body Tuner (Q-11, REQ-004)`,
    reason: "Q-2 and Q-11 answered (REQ-004): notes only",
  },
  "TC-049": {
    exp: [["As 「‹」 with a change: the same leave dialog as TC-006 (Q-4)", "As 「‹」 with a change: the same discard-change dialog as TC-006"]],
    notes: "Q-4 answered (REQ-004)",
    reason: "Q-4 answered (REQ-004): the dialog asks to discard the change",
  },
  "TC-050": {
    exp: [["Record where the app goes after leaving (the chat or the Launcher): Q-8", "After leaving, the app goes back to where the flow was first opened: the Launcher (Q-14)"]],
    notes: "Q-14: assumption taken from the Q-8 answer 「回到最初開啟的地方」 (REQ-004). Any other landing is recorded as Fail (question)",
    ref: "R-019, R-050, R-051",
    reason: "Q-8 answered (REQ-004) for the chat; the Edit Room's exit follows it as an assumption (new Q-14)",
  },
  "TC-051": {
    exp: [["As the chat's 「‹」 (TC-016): record where the app lands (Q-8)", "As the chat's 「‹」 (TC-016): back to where the chat was first opened, the Launcher"]],
    notes: "Q-8 answered (REQ-004)",
    ref: "R-025, R-050, R-051",
    reason: "Q-8 answered (REQ-004): system Back goes back to where the chat was first opened (R-051)",
  },
};
for (let n = 25; n <= 38; n++) {
  const id = `TC-0${n}`;
  if (edits[id]) continue;
  edits[id] = { reason: "Q-2 answered (REQ-004): deeplink as assumed; note only" };
}

// Round 2 (REQ-005): Q-5 answered by PM Meg Chen (knowledge center #30b8d970b911), Q-10 on the Cases page.
const Q5 = "Q-5 answered by PM Meg Chen (REQ-005, knowledge center #30b8d970b911): ✕ acts as back. RD still to confirm it can be built";
const round2: Record<string, Edit & { pre?: [string, string][]; act?: string }> = {
  "TC-007": {
    act: "1. Tap 「✕」 bottom left\n2. In the dialog that opens, tap the button that stays (record its label)\n3. Tap 「✕」 again\n4. In the dialog, tap the button that leaves (record its label)",
    exp: [["The change is discarded as in the Edit Room\nRecord the screen the app lands on (the Edit Room with the result image, or the chat): Q-5\nNo credits or chats are used",
      "Step 1: the room asks whether to discard the change, with the same dialog as 「‹」 (TC-006)\nStep 2: the dialog closes and the room keeps the change\nStep 4: the change is dropped and the app returns to the same chat with its history, as with 「‹」\nThe app does not go to the Edit Room\nNo credits or chats are used"]],
    notes: Q5,
    ref: "R-019, R-023, R-052",
    reason: "Q-5 answered (REQ-005): ✕ with a change asks to discard, then returns to the chat (R-052)",
  },
  "TC-023": {
    pre: [["1. The PhotoDirector Android build before 27 1M (20.19.x) installed", "1. A PhotoDirector Android build before 20.20.0 (e.g. 20.19.x) installed"]],
    notes: "Q-10 answered (REQ-005): the new suggestions start in 20.20.0. Needs the previous build: parked when it is not available",
    reason: "Q-10 answered (REQ-005): the new version is 20.20.0",
  },
};
for (const [id, e] of Object.entries(round2)) {
  const prev = edits[id];
  edits[id] = { ...e, reason: prev ? `${prev.reason}; ${e.reason}` : e.reason };
}
const newRows: Record<string, string>[] = [{
  ID: "TC-052",
  Section: "Opening a feature room",
  Precondition: "1. PhotoDirector Android (27 1M build under test) on the Test Server\n2. Premium: 「Set to subscriber」 ON in Settings › About debug dialog (Mine shows 「Hello VIP!」)\n3. logcat running for the run\n4. AI Edit Agent opened from the Launcher 「AI Edit Agent」 shortcut with one portrait, 「Make it a watercolor painting」 sent, and its single result image shown with the suggestions under it\n5. The first 「Continue editing in other rooms」 chip tapped: its room is open, nothing changed in it\n6. The credit balance and the chat count noted",
  Action: "Tap 「✕」 bottom left",
  "Expected Result": "The app goes straight back to the same chat (no dialog), as with 「‹」\nThe chat keeps its history: the request, the result image, its text and the 4 chips\nThe app does not go to the Edit Room\nThe credit balance and the chat count are unchanged",
  Priority: "P2",
  "Spec Ref": "R-019, R-023, R-052",
  Notes: Q5,
  Change: "new",
  "Change Reason": "Q-5 answered (REQ-005): ✕ with no change returns straight to the chat (R-052)",
}];

const out = rows.map((r) => {
  const e = edits[r.ID];
  const row: Record<string, string> = { ...r, Change: "unchanged", "Change Reason": "" };
  if (!e) return row;
  let exp = r["Expected Result"];
  for (const [a, b] of e.exp ?? []) {
    if (!exp.includes(a)) throw new Error(`${r.ID}: expected text not found: ${a}`);
    exp = exp.replace(a, b);
  }
  row["Expected Result"] = exp;
  const e2 = e as Edit & { pre?: [string, string][]; act?: string };
  for (const [a, b] of e2.pre ?? []) {
    if (!row.Precondition.includes(a)) throw new Error(`${r.ID}: precondition text not found: ${a}`);
    row.Precondition = row.Precondition.replace(a, b);
  }
  if (e2.act) row.Action = e2.act;
  row.Notes = e.notes ?? r.Notes.replace("Q-2: no deeplink given", Q2);
  if (e.ref) row["Spec Ref"] = e.ref;
  if (row.Notes === r.Notes && exp === r["Expected Result"] && row["Spec Ref"] === r["Spec Ref"]) throw new Error(`${r.ID}: no change`);
  row.Change = "modified";
  row["Change Reason"] = e.reason;
  return row;
});
out.splice(out.findIndex((r) => r.ID === "TC-007") + 1, 0, ...newRows);
fs.writeFileSync(path.join(here, "draft.csv"), "\uFEFF" + writeRecords(cols, out));

// ---------- requirements ----------
let req = read(path.join(table, "requirements.md"));
const sub = (a: string, b: string) => {
  if (!req.includes(a)) throw new Error(`requirements: not found: ${a.slice(0, 60)}`);
  req = req.replace(a, b);
};
sub("- R-011 [PM:ui multi_result, flow alt paths; D2-02] When one reply holds several images, no non-GAI suggestion is offered: all 4 are GAI, in one section.",
  "- R-011 [PM:ui multi_result, flow alt paths; D2-02; Req: REQ-004] When one reply holds several images, no non-GAI suggestion is offered: all 4 are GAI, in one section titled 「Want to try something more creative?」 (Q-3).");
sub("- R-016 [PM:flow ②, ui room; D1-03, D2-10] Tapping a non-GAI suggestion opens the matching feature room through a room-level deeplink.",
  "- R-016 [PM:flow ②, ui room; D1-03, D2-10; Req: REQ-004] Tapping a non-GAI suggestion opens the matching feature room through a room-level deeplink; each room opens as it does from its Edit Room tab (Q-2).");
sub("- R-019 [PM:ui room, flow alt paths; D1-04, D1-06] Inside the room the screen and controls follow the Edit Room rules; 「‹」, 「✕」 and the leave prompt follow the Edit Room rules.",
  "- R-019 [PM:ui room, flow alt paths; D1-04, D1-06; Req: REQ-004] Inside the room the screen and controls follow the Edit Room rules; 「‹」, 「✕」 and the leave prompt follow the Edit Room rules. With a change, 「‹」 first asks whether to discard the change (Q-4).");
sub("- R-025 [PM:flow ④, ui edit; D1-05, D3-01] Tapping it there returns to the original chat with its history kept.",
  "- R-025 [PM:flow ④, ui edit; D1-05, D3-01; Req: REQ-004] Tapping it there returns to the original chat with its history kept; the image edited in the room is not added to the chat (Q-6).");
sub("opened in the AI Removal category where Wire Removal sits (Q-1).",
  "opened in the AI Removal category where Wire Removal sits (Q-1, REQ-004: the note naming the Quick Actions category does not apply).");
sub("- R-035 [PM:room-list] Body Tuner (tab 「Portrait」): slimming, longer legs, reshaping (e.g. 「Slim the waist」).",
  "- R-035 [PM:room-list; Req: REQ-004] Body Tuner (tab 「Portrait」): slimming, longer legs, reshaping (e.g. 「Slim the waist」). Body Reshape, the name in the [FYI] table, has been renamed Body Tuner (Q-11).");
sub("- R-013 [PM:flow overview; D2-14] Only the new app version gets the new suggestions; an older app keeps the old ones.",
  "- R-013 [PM:flow overview; D2-14; Req: REQ-005] Only the new app version gets the new suggestions; an older app keeps the old ones. The new version is 20.20.0 (Q-10).");
sub("- R-020 [PM:flow ③", "- R-052 [Req: REQ-005; PM:flow alt paths; D1-06] In a room opened from the Agent, 「✕」 acts as the back button, like 「‹」: with no change it returns straight to the original chat with its history; with a change it first shows the Edit Room's discard dialog and returns to the chat once the change is discarded. It never goes to the Edit Room (Q-5; PM Meg Chen, knowledge center #30b8d970b911; RD still to confirm it can be built).\n- R-020 [PM:flow ③");
sub("## Tracking", "- R-051 [Req: REQ-004] After the round trip (Agent → room → Edit Room → Agent), the chat's 「‹」 goes back to where the chat was first opened (e.g. the Launcher), not to the Edit Room (Q-8). Leaving the Edit Room reached from the room is assumed to do the same (Q-14).\n\n## Tracking");

// Open questions: settled ones move to Answered questions
const answers: Record<string, string> = {
  "Q-1": "「去AI Removal」: the AI Removal category. R-032 (TC-030).",
  "Q-2": "「同假設」: each room opens as it does from its Edit Room tab. R-016 (TC-004, TC-025 – TC-038).",
  "Q-3": "「同假設」: the section is titled 「Want to try something more creative?」. R-011 (TC-019).",
  "Q-4": "「會詢問 discard change」: with a change, 「‹」 asks whether to discard the change. R-019 (TC-006, TC-049).",
  "Q-6": "「不會」: the edited image is not added to the chat. R-025 (TC-010).",
  "Q-8": "「回到最初開啟的地方」: the chat's 「‹」 and system Back go back to where the chat was first opened (the Launcher in these rows). Where the Edit Room itself leads is not stated: Q-14. R-051 (TC-016, TC-051).",
  "Q-11": "「Body Reshape已經改名成Body Tuner了」: the same room, now named Body Tuner. R-035 (TC-033).",
};
const lines = req.split("\n");
const start = lines.indexOf("## Open questions");
let end = start + 1;
while (end < lines.length && !lines[end].startsWith("## ")) end++;
const open: string[] = [];
const answered: string[] = [];
for (const l of lines.slice(start + 1, end)) {
  const m = l.match(/^- (Q-\d+) /);
  if (m && answers[m[1]]) answered.push(`${l} Answer (2026-12-22, REQ-004, review page): ${answers[m[1]]}`);
  else if (m && m[1] === "Q-5") answered.push(`${l} Sent to PM (Meg Chen) on 2026-12-22, knowledge center question #30b8d970b911 (REQ-003). Answer (2026-12-22, REQ-005, Meg Chen): ✕ returns to the original chat with its history, like 「‹」 (the back button); with a change it first shows the discard dialog, without one it returns at once. RD still to confirm it can be built. R-052 (TC-007, TC-052).`);
  else if (m && m[1] === "Q-10") answered.push(`${l} Answer (2026-12-22, REQ-005, review page): 「新版就是20.20.0」: the new suggestions start in 20.20.0; builds before it keep the old ones. R-013 (TC-023).`);
  else if (l.trim()) open.push(l);
}
const q12 = open.findIndex((l) => l.startsWith("- Q-13"));
open.splice(q12 + 1, 0, "- Q-14 Q-8's answer (「回到最初開啟的地方」) settles the chat's 「‹」. Where does leaving the Edit Room reached from the room (system Back after Apply) go: the Launcher where the flow started, the chat, or the Edit Room's own previous screen? Assumption: the Launcher, as for the chat. R-051; TC-050.");
const block = ["## Open questions", ...open, "", "## Answered questions", ...answered, ""];
lines.splice(start, end - start, ...block);
req = lines.join("\n");
sub("| Feature room, unchanged | TC-005 | n/a (✕ checked with a change) |", "| Feature room, unchanged | TC-005 | TC-052 |");
sub("| REQ-001 | R-001 – R-050 (new table from the PM Figma page 3419:161) |",
  "| REQ-001 | R-001 – R-050 (new table from the PM Figma page 3419:161) |\n| REQ-005 | R-013, R-052 (PM answer to Q-5, Cases page answer to Q-10) |");
sub("- Edit Room after Apply → the Edit Room's own rule (Q-8): TC-050", "- Edit Room after Apply → the Edit Room's own rule, then where the flow was first opened (Q-14): TC-050");
sub("- Original chat reached again → as the chat's ‹ (Q-8): TC-051", "- Original chat reached again → as the chat's ‹: where the chat was first opened (R-051): TC-051");
sub("| REQ-001 | R-001 – R-050 (new table from the PM Figma page 3419:161) |",
  "| REQ-001 | R-001 – R-050 (new table from the PM Figma page 3419:161) |\n| REQ-004 | R-011, R-016, R-019, R-025, R-032, R-035, R-051 (review-page answers to Q-1, Q-2, Q-3, Q-4, Q-6, Q-8, Q-11) |");
fs.writeFileSync(path.join(here, "requirements.md"), req);
console.log(`rows: ${out.length}, modified: ${out.filter((r) => r.Change === "modified").length}`);

# Artwork: processing tasks shown in Recent — request ledger

Every request that changes what this feature’s tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-21 | user | Generate the test cases for 「Artwork: processing tasks should be shown in Recent category」 from the PM Figma (「請參考spec來產生Artwork: processing tasks should be shown in Recent category的test case」, https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14763-2196): the block 「Artwork Refinement」 on page 「27 1M UIUX Revamp」 (requirement 14898:161, mockup 14898:2675). No platform named, so both tables (iOS and Android). | table | both | open |
| REQ-002 | 2026-12-21 | user | Put this feature in 20.20 (「請把這項直接加進20.20」): Android 20.20.0, roadmap item 「Artwork: proccessing tasks should be shown in Recent category」 (`release.json`). The iOS 20.20.0 roadmap does not list the item, so no iOS entry yet. | other | android | done (2026-12-21) |
| REQ-003 | 2026-12-22 | user | Run the approved Android table v1 on the Pixel 8a (「用pixel 8a對Artwork: processing tasks shown in Recent進行測試」), round R1, build 20.20.0 (90202000) already on the phone. The account had no failed task: the user chose to have the agent make failed tasks itself (no-face photo, network cut), rows it cannot make one for Blocked test-data. Owner on To do: Willy Wu. | run | android | done 2026-12-22: R1 13 Pass / 7 Fail / 3 Blocked, 4 eBug drafts (ISS-ART-01…04) await review |

# Filter UI/UX Optimization — request ledger

Every request that changes what this feature’s tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-21 | user | Generate the test cases for 「Artwork: processing tasks should be shown in Recent category」 from the PM Figma (「請參考spec來產生Artwork: processing tasks should be shown in Recent category的test case」, https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14763-2196): the block 「Artwork Refinement」 on page 「27 1M UIUX Revamp」 (requirement 14898:161, mockup 14898:2675). No platform named, so both tables (iOS and Android). | table | both | open (iOS part withdrawn by REQ-002: Android only) |
| REQ-001 | 2026-12-22 | user | Generate the test cases for 「Filter UI/UX Optimization」 (「請幫我產生test case」) from the PM Figma SPEC (https://www.figma.com/design/NacadNfWFAGglU880DupER/?node-id=14763-2198: block 「Filter: favorite hint & apply users’ image (optional)」 on page 「27 1M UIUX Revamp」, requirement 14763:2197, mockups 14765:3128) and the Design (https://www.figma.com/design/RYFgjrN1EiiJJzC8gcjoTi/?node-id=48-2242, not readable by the Design account on 2026-12-22). Changelog given with the links: 「Add a “Use your image in thumbnails” switch, a long-press favorite hint, and an always-visible Favorites category.」 No platform named, so both tables (iOS and Android). | table | both | open |
| REQ-002 | 2026-12-22 | user | Remove the iOS table, Android only (「我選錯了 請把IOS的移除 我只要Android」): the saved iOS v1 (26 cases) and its draft were moved to the Recycle Bin; the feature keeps only the Android table, roadmap Android 20.20.0 「Filter: UI/UX optimzation」. | other | ios | done (2026-12-22) |
| REQ-003 | 2026-12-22 | user | Put this feature in 20.20 (「然後請併去20.20.0」): Android 20.20.0, roadmap item 「Filter: UI/UX optimzation」 (`release.json`). | other | android | done (2026-12-22) |

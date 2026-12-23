# Board notes — Artwork Refinement (Figma only)

Read from the Figma text layer (boards/pm-artwork-recent.md) and the mockup image (figma/pm-artwork-recent.png). No
inventory read (figma-pending.json).

## pm-artwork-recent
One requirement note (Chinese) and one iPhone mockup of My AI Artwork on 「Recent」 with the 「Photo」 filter: a new
check box 「Show Failed Tasks」 at the right of the 「Photo」 / 「Video」 row, 「Select」 under it, two finished items. The
mockup draws the box unticked, while the note says it is ticked by default (Q-1). The note: error and processing
tasks are added to Recent; every category gets the check box; ticked by default on each entry; shared across
categories within one visit; reset to ticked after leaving and coming back; unticking hides error tasks; Recent
refills its list from the server when error tasks are hidden; processing tasks always show; in 「Select」 the box is
disabled; Recent's show/hide follows the same rule as each feature tab.

### Controls (read by eye)
- 「Show Failed Tasks」 check box — every row of the table
- 「Select」 — disabled-box rows
- Tabs 「Recent」 and feature tabs — sharing rows
- ‹ (back) — leave-and-return rows
- 「Photo」 / 「Video」 — filter rows

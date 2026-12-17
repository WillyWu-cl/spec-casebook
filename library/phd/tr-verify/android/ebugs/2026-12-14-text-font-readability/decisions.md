# Decisions (user, 2026-12-14)

Account WILLY_WU · TR261208-0038 · API · PhotoDirector Mobile for Android (template PHD_Android_Generic 20.19).
The user said 「請直接幫我發一支bug出去」 with the TR link: filed without a review page, one bug.

| # | Sev | Belong | Type | Action | Short Description |
|---|---|---|---|---|---|
| 1 | 3 | RD | UI | file | PHD-A 20.19.5 - [AIAgent][UI] Text: Some font names in the Font list are hard to read in light and dark mode |

Severity, BugBelong and type chosen by the agent (no spec basis; mirrors iOS PHI252511-0058, BugBelong RD).
Spec Link waived (no spec for font preview readability): format check with `--no-link-ok TextFont-01`, 0 errors.
Evidence: Pixel 8a, 20.19.5.v202612081552, full English / All Styles font list scanned in light and dark mode.

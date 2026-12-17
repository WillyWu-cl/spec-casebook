# PhotoDirector: filing eBugs

Read with `ebug-tr-filer` and `ebug-draft-generator` (`node scripts/profile.ts phd ebug-tr-filer`).

## Type tags (user, 2026-12-17)

- **[UX] replaces [UI].** PhotoDirector eBugs never carry `[UI]`: a visible string, layout or appearance defect
  that another product would tag `[UI]` is tagged `[UX]` (Class UX). `[UI]` on a PhotoDirector eBug is an error.
- **[AIAgent][UX] is spec-driven, any owner.** Overlay rule 5's "`[AIAgent][UX]` only for a PM decision, BugBelong
  PM" applies to PowerDirector only. On PhotoDirector `[AIAgent][UX]` plays the role `[UI]` plays elsewhere: owner
  RD usually (PM when the spec's own text must change), no `Basis:` line and no `Proposal:` required.
- **Where it is enforced.** `library/phd/product.json` › `ebug` (`"ui_tag": "UX"`, `"agent_ux_any_owner": true`),
  read by `check_ebug_format.py` (product folder from `--product-dir`, the bodies path, or the `PHD-A` / `PHD-I`
  prefix) and `verify_ebug_drafts.py`. Functional findings stay untagged as everywhere else.

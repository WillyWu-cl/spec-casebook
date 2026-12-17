# PhotoDirector: QA Reports

Read with `qa-report` (`node scripts/profile.ts phd qa-report`). These rules are for **PhotoDirector Android (PHD-A)
TRs only** (user, 2026-11-13); a PhotoDirector iOS TR follows the skill as written.

## PHD-A QR: the team template QR261102-0081

- **Scope:** verify every bug on the TR's verify list, whoever created it (Creator ALBERT_CHANG, WILLY_WU, …); the
  bug rows keep their own Creator.
- **Draft:** `"style": "phd-a"`, `"textOnly": true`, `"shortDescription"` = the TR's Short Description copied
  verbatim (e.g. `20.19.0.v202611111946 (Deluxe) for CyberLink 9 Languages + RUS + PTB (Enu, Cht, …) (R3)`).
  `qa-report.ts check` enforces these.
- **Form fields:** Short Description (the TR's), Test Result `PHD-A - Bug verification [OK=n, Fail=n]`, Testing
  Date. Test Result Details is that same Test Result line only (no lettered list). Product Version, Build Day,
  Build No., Operation System and OS Language stay empty. No attachments, no uploads to the eBugs.
- **OK Reason** (the row's `summary` is the middle sentence, ending with a full stop):
  ```
  Verified OK with 202611111946 build.
  AI Hair Color template names now stay on one line and are no longer truncated.
  Risk test: n/a
  ```
- **Fail Reason** (`observed` / `expected` in English, `observedZh` / `expectedZh` the 摘要 in Traditional Chinese):
  ```
  Verified Fail with 202611111946 build.

  Result:
  Small triangles still show at the bottom corners of the First and Last Frame sample photos.
  摘要：首尾影格範例圖下方兩角仍出現小三角形。

  Expected Result:
  The sample photos should show no triangles at their bottom corners.
  摘要：範例圖下方兩角不應出現三角形。

  Risk test: n/a
  ```
- The build in a Reason is the build number alone (`202611111946`, no version, no device). The skill's *Wording*
  (Short Description, lettered Details, Account line) and `references/evidence.md` do not apply to PHD-A.

## RD's resolve note drives the check (user, 2026-11-25)

PHD-A RD writes the four resolve fields on every bug: follow `qa-report/references/verify.md` › *RD's notes: root cause first*
on every PHD-A verify. What it has meant so far:

- **P0074:** the limit is the total of empty slots on all pages, and photos fill the tapped slot, then the same
  page, then the other pages in order. The Solution ("ux modify") replaced the bug's Expect Result: no 20 cap.
- **P0138:** no answer, a 5xx, a 401 or an unreadable answer each ends in the network error (dialog offline, toast
  online); AI Transition and CineStory show the same dialog, so the path is run there too.
- **P0162:** "only affect" the room: Adjust and Filter are cleared after Removal, so they are not applied twice.
- **P0080 / P0160:** new text, stickers, photos and frames go to the screen centre.
- A Changeset that is a Git or Trac link can be read with `gh`.

## Form notes (QR261113-0020, 2026-11-13)

- Standard Report is `QRTemplateID=14830` on the PHD-A TRs (`product.json` › `android.qr_template_id`).
- Operation System lists Android 11–15 only: an Android 16 phone leaves it unticked.
- The TR's verify list and the tickets moved to Close about two minutes after Create, not at once.
- `PHA25…` / `PHA262026-…` bugs are old ASP: no API uploads.

## Final Report (By lead)

Filed with `qa-report/references/final-report.md` as written (team template QR261030-0025, user 2026-11-26).

- Template `QRTemplateID=1655` on the PHD-A TRs (`product.json` › `android.final_template_id`).
- Filed by WILLY_WU: QR261126-0069 … 0078 (20.18.1 R10, 20.19.0 R1–R9). Known Bugs on the 20.19 TRs read 48
  (S2:13, S3:33, S4:2) on 2026-11-26.
- Filed by WILLY_WU 2026-12-14: R11–R17 (QR261214-0004 … 0009, 0011). Scope per the user: R11–R14 Fully Test,
  R15+ Basic Functional Test, R17 also Localization Test; Bug Verification added where the verify list was done
  (R11, R12, R17). Known Bugs read 67 (S2:21, S3:44, S4:2) on R12/R16 and 64 (S2:19, S3:43, S4:2) on R17.
- **Closing a TR after its Final Report (user, 2026-12-14).** TR page › Done › Result **Fail**, fail reasons ticked:
  「S1/S2 bug found」 when the TR's QA Generated Bugs include S1 or S2; 「Bug verify fail」 when its verify list has a
  Fail row; neither → 「Failed by known serious bug(s)」. Checkbox values `S1S2BugFound`, `BugVerifyFail`,
  `FailedByKnownSeriousBugS`; read back, then Save once. R11–R17 closed this way 2026-12-14 (R11/R13/R14/R15 S1/S2,
  R17 Bug verify fail, R12/R16 known serious).

## CMS content TRs (project "PhotoDirector for Android content from CMS", user 2026-12-17)

A content TR (new AI models, styles, templates from CMS) has no eBug rows. Its QR is a text-only Standard Report
(template 14830) following QR261214-0001 / QR261217-0007: Short Description = the TR's + ` - Test Report`; Test Result
`PHD-A Summary: <what is new> - OK`; Details a numbered list, one line per item checked
(`1. New AI Model *3 (A, B, C) - OK`, `2. Localization *28 - OK`); no OS, language, version or attachments.
After Create the page may stay on the form with no redirect: reload the TR and look for the new QR in its list.
- New styles example (2026-12-17, TR261216-0041 → QR261217-0021): Test Result `PHD-A Summary: New Style *14 (Portrait *11, Creative *3) - OK`;
  Details `1. New Style *14 (…) - OK`, `2. Category & Display Order - OK`, `3. Fill-in Template *1 (New Year Frame) - OK`.
  Content-text slips the user waives (e.g. a year typo in a thumbnail) stay off the QR.

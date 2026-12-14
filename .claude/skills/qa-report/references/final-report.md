# Final Report (By lead)

The round's closing report on a TR: one per TR, no bug rows, three filled fields. It is a different QR template from
the Standard Report (bug verification) and needs no verify run, draft or review page: the user asking for it is the
go-ahead, and each one is read back after Create (user, 2026-11-26/27, QR261126-0069 … 0078).

Team template: **QR261030-0025**. A product's own template id and any difference from this page are in its profile
(`node scripts/profile.ts <product> qa-report` › *Final Report*).

## What goes in it

| Field | Value |
| --- | --- |
| Short Description | The TR's Short Description copied verbatim + ` - Final Report` |
| Test Scope | **Basic Functional Test** unless the user names another scope for this TR (Fully Test, Localization Test, …); plus **Bug Verification** when the TR's verify list has bugs and none is 「Not yet verified」 |
| QA Lead Note | `Failed with new issue (<counts>)` when the TR found bugs, else `Failed with known issue (<counts>)` |
| Everything else | Empty: Certificate Test, OEM fields, Completion Rate, Reason, Testing Platform, Risk Areas, attachments (leave 「Attachments of other QA Reports」 unticked) |

**Counts** (user, 2026-11-26): `S1:n, S2:n, S3:n, S4:n` in that order, writing only the severities with at least one
bug and leaving out the ones at 0: `(S2:13, S3:33, S4:2)`, `(S1:2, S2:2, S3:7)`, `(S3:4)`.

- **New issue:** the TR page's 「QA Generated Bugs: n ( S1:… S4:…)」 line, the bugs the TR found. Cancelled bugs are not
  counted; it matches `ecl_query.py bugs --tr <TR> --csv` without the Cancelled rows, and the count of
  `ecl_query.py tr <TR>` 「eBug(s) found」. Check the two agree before filing.
- **Known issue** (the TR found none): the TR page's **Known Bug(s)** toggle; switching it on shows
  「Known Bugs: n ( S1:… S4:…)」 (a display toggle only, it saves nothing).
- **Bug verification done:** `ecl_query.py tr <TR>` lists the verify rows; the TR page's 「Fail Rate: …
  (Pass: n, Fail: n, Not yet verified: 0)」 confirms it. A verify list with Fail rows still counts as verified.

When the user asks for a range (「開到 R9」), the TR page's 「The SR related to following TR(s)」 table lists every round's
TR code with its (Rn) suffix; file them in round order, each with its own scope, and look at each TR's 「QA Report」
list first: a TR that already has a Final Report is skipped and named to the user, never filed twice.

## Filing

1. Read the TR (`ecl_query.py tr <TR>`, `bugs --tr <TR> --csv`) and open its page in the browser pane
   (`https://ecl.cyberlink.com/IF3/tr/BPM/FormView/<TR>`, about 4 s to load): the QA Report list, the QA Generated
   Bugs line or the Known Bugs counts, the Fail Rate line.
2. Open the Create form directly (the TR page's Create opens a new tab the pane blocks):
   `https://ecl.cyberlink.com/IF3/qr/BPM/Start/Request/NewCreated?QRTemplateID=<id>&TRCode=<TR>`, `<id>` from
   `product.json` › `<platform>.final_template_id` (else read it from the TR page: pick 「Final Report (By lead)」 under
   Create QA Report and press Create with `window.open` stubbed, then save it there). TesterName is
   prefilled with the signed-in account; it must be the user's (e.g. WILLY_WU).
3. Fill with the native value setter plus `input` / `change` / `blur` (Vue form):
   - `#QR_Edit_ShortDescription`, `#QALeadNote` (textarea);
   - Test Scope checkboxes under `[data-if3-path="FormData.TestScope"]`, by value: 1 BVT, 2 Basic Functional Test,
     3 Advanced Functional Test, 4 Fully Test, 5 Localization Test, 6 H/W Compatibility, 7 S/W Compatibility,
     8 Certificate Test, 9 Bug Verification, 10 None. Click a box only when it is not already checked.
4. Read the form back in one script (TR code on the page, TesterName, Short Description, QA Lead Note, the checked
   scopes, no Certificate Test or other-QR attachment ticked), then press **Create** once (bottom-left of the
   Actions bar). Saving takes 10–20 s while the button spins: wait and read again, never press twice. If unsure,
   reload the TR and look for the new QR in its list.
5. Read the new `https://ecl.cyberlink.com/IF3/qr/BPM/FormView/<QR>` back: Short Description, Test Scope and QA Lead
   Note exactly as sent. Report each QR with its link, scope and note, and how the counts were reached.

Ask the user only when something is not covered here: a TR with no Short Description round suffix to match, a TR that
already has a Final Report, counts that disagree between the page and the query, or a scope instruction that does
not say which rounds it covers.

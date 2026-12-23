---
name: push-notification
description: Test an app push notification campaign from its eCL MSR (App Push Notification request) on a real Android phone or iPhone — read the MSR's localized title, message, Action Name, image and deep link, get the phone's push token (Android Registration ID, iOS device token), send each language as a real test push from the MSR page's 「QA Test Push」 panel, check on the phone that the notification shows exactly the MSR's text and opens the deep link's page, and hand the result to the QA Report for the TR. Use when the user gives an MSR-PUSH link or a TR whose description names one and asks to test the push / notification, 「測推播」「測 notification」「QA Test Push」, or to check a push campaign's languages before it goes out. Not for in-app completion notifications a feature sends by itself (those are rows of that feature's table).
---

# Push notification test from an MSR

**Before starting.** Team preferences: `preferences/runs.md` (any work on a phone) and `preferences/qa-reports.md`
when the QR is filed. The product's own rules for this skill:
`node scripts/profile.ts <product> push-notification --platform <platform>` (where the phone keeps its push token,
the languages to test, anything the product does differently). Read the platform's token reference only:
`references/token-<platform>.md`. Knowledge brief: `node scripts/knowledge.ts <product> <platform> --tags
notification,deep-link --for run`.

A push campaign is requested on an **MSR** (eCL 「App Push Notification」, `…/IF3/msr/BPM/FormView/MSR-PUSH-…`): its
reason, target products, publish date, deep link per platform, audience, one **sub-MSR and one TR per platform**
(「subMSR」, 「TR Status」), and the **localized content** (per language: title, message, Action Name). At the bottom
of the page, 「QA Test Push」 sends **one language's saved content as a real push to one device**, without touching
the request's approval flow. This skill sends each language to the QA phone and checks what arrives.

**Every campaign has its own MSR.** Never reuse an MSR id from an earlier run, a profile or a note: before each test
the user gives the MSR link, or the TR link, and the MSR is read from the TR (step 1).

Results go in `library/<product>/push-notification/<platform>/runs/<date>_<MSR id>/` (create the feature folder and its
`requests.md` the first time; record the request with the next REQ ID). Screenshots stay local, as for every run.

## Steps

1. **Find the MSR and the TR.** From the link the user gave:
   - a **TR** (`…/IF3/tr/BPM/FormView/TR…`): its platform is the TR's Product; the MSR is the link under 「Issues」
     (「MSR request: …」). Open that link yourself.
   - an **MSR**: the platform is the one the user names (both, when the MSR targets both and none is named); each
     platform's TR is in 「TR Status」.
   Note the MSR id, the TR per platform, the reason, the publish date and the deep link per platform in the run's
   `msr.json`. A TR or MSR whose status is not open for QA (cancelled, done) is told to the user before going on.
2. **Read the content.** From the MSR page (eCL in the browser; the user is signed in there), copy every language of
   「Localized Content」 into `msr.json` exactly as written (title, message, Action Name; emoji and punctuation kept),
   and the image when there is one. Only the languages the product's profile names are tested (else ask); a
   language the profile names but the MSR has no content for is reported, not sent.
3. **Phone ready.** The build under test (the TR's build, else the newest the user names) installed and launched once,
   notifications allowed for the app, the app in the background (Home) before each send. Get the push token as
   `references/token-<platform>.md` says and keep it in the run's `token.txt` (git-ignored with the run media; it is
   the phone's address, not a secret, but it changes on reinstall: read it again after any reinstall or data clear).
4. **Send, one language at a time.** On the MSR page, expand 「QA Test Push」 and set:
   - **Platform**: the platform under test; **Product**: the one entry of this request for that platform;
   - **Language**: the language (shown as `[ENG] English`, `[CHT] Traditional Chinese`, `[JPN] Japanese` …);
   - **nid**: leave blank (the page numbers sends 001, 002 … per page load). Do not reload the page between sends;
     after a reload, type a nid above the last one used, so no send replaces an earlier one on the phone;
   - **Device Token**: the token from step 3.
   Press 「Send Test Push」 and read 「Result」 (`OK — nid=… —` and the payload sent). Write one line per send in
   `sends.csv`: language, platform, nid, time, the Result text. A Result that is an error is a blocker for that send
   (retry once; then report the text), not an app bug. The payload the page echoes may show non-ASCII text (curly
   quotes, CJK, emoji) as 「?」: that is the page's echo only; the phone's record decides. Note what the payload
   carries: an empty `buttonlist` or `image` means the push has no action button or image to check.
   **No notification within a minute (user, 2026-12-23):** the nid may have been used before on this phone (an
   earlier session's 001, 002 …). Send the same language again with a larger nid typed in the nid field (e.g. the
   last one used + 100), and note both sends. Sending to the QA phone's own token is the test the user asked for; never send to any other token.
5. **Check on the phone** within two minutes of each send, before the next one:
   - the notification **arrives** (open the notification shade; note the time);
   - its **title**, **message** and **Action Name** button (when the payload carries one; else the check is Not
     reached, and a question to the requester, not a failure) match `msr.json` for that language character for character
     (emoji included), with no truncation in the expanded notification beyond what the system itself cuts;
   - the **image**, when the MSR has one, shows in the expanded notification;
   - the app icon and name are the app's;
   - **tapping** the notification (and, separately on another send, the Action Name button when the payload carries
     one) opens the app on the **deep link's page** (step 1), from the background; it does not open a blank screen,
     the home page alone, or another feature.
   One screenshot of the shade, one of the expanded notification, one of the page after the tap per send
   (`<lang>_shade`, `<lang>_expanded`, `<lang>_opened`). Read the text from the platform's own record where the
   reference gives one, not from the screenshot alone.
6. **Results.** `results.csv`, one row per language and check: Pass / Fail / Not reached, with the evidence file and
   the observed text when it differs. A difference in text is quoted both ways (MSR vs phone). Then report per
   platform: languages sent, each one's verdict, and what was not reached and why.
7. **QA Report.** The TR of that platform gets its QR through the `qa-report` skill: the Test Result Details list
   each language with its verdict and the deep link result; a failure is drafted as an eBug first
   (`ebug-draft-generator`, `ebug-tr-filer`) and named in the QR. Nothing is filed before the user approves the text,
   as those skills say.
8. **Wrap up.** Park what the run taught (where a token lives, how a platform shows a push, a quirk) in the knowledge
   inbox the same turn (`node scripts/knowledge.ts <product> inbox add "<text>" --from "<who, where>"`), then the
   `whats-next` refresh of that product and platform, as after every test on a device.

## Rules

- **The MSR is the expectation; the phone is the evidence.** The text is compared with the MSR's saved content, never
  with a translation's meaning: a wording the reviewer thinks is wrong is a question to the requester, not a failure.
- **Only the QA Test Push panel sends.** Never press the MSR's approval buttons, edit its content or comment on it;
  the panel touches neither the approval flow nor the saved record.
- **Each send is checked before the next**, so a late or missing notification is tied to its language and nid.
- **Platforms are separate.** Each platform has its own sub-MSR, TR, token, results and QR.

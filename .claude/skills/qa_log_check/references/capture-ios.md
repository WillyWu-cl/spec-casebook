# Capturing tracking events on iOS

How an iOS app's tracking events reach a readable log is set per product, in `qa_log_check.json` under
`platforms.ios.sinks`. While that list is empty, `log-check.ts check --platform ios` refuses to score, on purpose:
there is no evidence yet.

## Finding the way the first time

Ask the app's RD, or try, in this order, and keep the first that shows one known event (open the launcher, look for
the launcher's page-view event):

1. The app's own debug menu: an event log or export option.
2. The phone's system log from the Mac (Console, filtered on the app's process), the run started from the Mac.
3. The analytics vendor's live event view for the test device, read in the browser. It is evidence for "fired" and
   for the params, but it has no line in a run folder: save a screenshot or export per journey.

Write what worked into the product's `qa_log_check.json` (`tag` or `re`, as on Android) and its
`profile/qa_log_check.ios.md`, and park it in the knowledge inbox. Until then, iOS rows needing the log are
**Blocked (no log of tracking events on iOS yet)**, not Fail.

## States

Paid tiers come from the app's debug subscription switch. Whether a real purchase may be made on iOS, and which
kind, is the product's rule: read its profile before any purchase sheet.

# PhotoDirector: standing rules

The PhotoDirector team's own preferences, moved out of `AGENTS.md` on 2026-12-01 so the shared rules stay
product-neutral. Read before any work on a PhotoDirector feature (`node scripts/profile.ts phd`). Add new
PhotoDirector-only preferences here, dated, in one or two lines; a rule for one skill goes in `<skill>.md` beside
this file.

- **PHD-A QRs (user, 2026-11-13).** On PhotoDirector Android TRs only: verify every bug on the verify list whoever
  created it, and write the QR exactly like the team template QR261102-0081 (TR's Short Description, Details = the
  Test Result line, `Verified OK with <build> build.` + one sentence + `Risk test: n/a`, text only); `library/phd/profile/qa-report.md`, draft `"style": "phd-a"`. Every other TR keeps *Evidence on each eBug* (REQ-099): the 2026-11-13
  text-only QR rule was not adopted outside PHD-A (user, 2026-11-26). **PHD-i (user, 2026-12-11):** iOS TRs use the
  same template with Test Result `PHD-i - Bug verification [OK=n, Fail=n]` (model QR261125-0009).
- **RD's resolve note on PHD-A bugs (user, 2026-11-25).** Before verifying a PhotoDirector Android bug, read RD's
  newest resolve note (RootCause, Solution / Workaround, might-impact area, Changeset; `ecl_query.py resolve`), test
  what its Solution says and check its impact area for side effects; a Solution that changes the expectation is what
  the build is held to (P0074) (`qa-report/references/verify.md` › *RD's notes: root cause first*, `library/phd/profile/qa-report.md`).
- **PHD Premium by the backdoor (user, 2026-11-12).** A PhotoDirector Android run never waits for a Premium sign-in:
  the agent turns 「Set to subscriber」 on (Premium) or off (Free) in Settings › About's debug dialog itself
  (`run-android.md`, KP-131).
- **Real subscriptions on Android only (user, 2026-12-14).** When a PhotoDirector test needs a real subscription
  (e.g. `Monetize_Subscription_Pay` / `Monetize_Trial_Pay` events), subscribe only on Android, with the Google Play
  test account, and confirm the SKU and price shown before the final tap; on iOS never complete a subscription: stop at
  the App Store sheet and cancel (premium states come from the debug subscription switch). The rule covers
  subscriptions only: credit purchases (`Monetize_Credit_*`) and one-time IAP packs (`Monetize_IAP_*`, user
  2026-12-14) may be bought on both platforms, the item and price
  confirmed before the final tap.
- **[UX], never [UI]; [AIAgent][UX] any owner (user, 2026-12-17).** On PhotoDirector eBugs the [UI] tag is never
  used: what would be [UI] is tagged [UX], so [AIAgent][UX] is an ordinary spec-driven tag (any owner, RD usually),
  not the PowerDirector PM-decision tag; [UI] is an error (`product.json` › `ebug`, `library/phd/profile/ebug-tr-filer.md`).
- **Test-card credit packs without asking (user, 2026-12-24).** When a PhotoDirector Android run or TR test needs
  credits and the Google Play sheet shows 「Test card, always approves」, the agent buys the pack itself without
  asking first (any real payment method: stop and report); record pack, payment line and balance after (KP-195).
- **PHD iOS subscriber by the backdoor (user, 2026-12-07).** A PhotoDirector iOS run sets the tier itself in Develop
  Info › 「Debug Subscription Plan」 (Free / Pro / Pro+), then closes the page with Back and **never relaunches the
  app**: a relaunch turns the plan back off. Steps: `library/phd/profile/spec-agent-v2.md` › *Runs on iOS*.

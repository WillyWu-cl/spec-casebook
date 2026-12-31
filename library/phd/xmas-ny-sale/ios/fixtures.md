# Xmas & NY Sale — iOS fixtures

What a run needs on the iPhone and accounts. Rows name these in their Precondition. Not yet run on iOS: fill in the
phone, build and what each probe found at the first run.

- **iPhone clock (Q-1).** Settings › General › Date & Time › Set Automatically off, then the row's date and time;
  time zone Asia/Taipei. Turn Set Automatically back on at the end of the run.
- **Server.** The server the build is set to on Develop Info (ask before changing it; Demo Server survives a
  relaunch, product profile).
- **Free / paid user.** Develop Info › 「Debug Subscription Plan」: Free, Pro or Pro+ (「As System」 = the real
  account). A relaunch turns it off (product profile › *Runs on iOS*): set it in the row and do not relaunch.
- **Subscribed account (TC-054, TC-071).** An Apple account with an active PhotoDirector Pro+ subscription, for the
  paid-user launch rows. Not supplied yet: those rows are Blocked (test data) until it is. The run never buys a
  subscription on iOS.
- **Trial user / non-trial user.** App Store sandbox accounts: one that has never used the PhotoDirector free trial,
  one that has. Not supplied yet.
- **Paid-user credit offers (Q-8).** Accounts for: eligible for Credit Auto Pass; able to make the first credit
  purchase (not Auto Pass eligible); eligible for neither. Ask RD how to set each state.
- **App language.** English, and Japanese for TC-049 / TC-050 (iPhone Settings › PhotoDirector › Language).
- **Purchases.** Credit packs only (TC-066, TC-067), with the App Store sandbox account, the item and price confirmed
  with the user before the final tap. Subscriptions are never completed on iOS: Apple's sheet is cancelled.
- **Log.** Write Log on; `app-setup.ts <run dir> pull-logs <segment>` after TC-018, TC-060, TC-063 for the product id.
- **Screen recording** for TC-032 (icon animation) and the splash rows TC-070 / TC-071.

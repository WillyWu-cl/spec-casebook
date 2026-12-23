# Xmas & NY Sale test setup

## KF-001 iOS: set the sale date with the clphd://uiTest deeplink
- kind: howto · platform: ios · use: run · tags: setup, date, deeplink, sale
- source: user, from RD, chat 2026-12-18 (inbox I-121); user, chat 2026-12-18 (inbox I-122)

The app takes the campaign date from `clphd://uiTest?date=<ISO 8601, + written %2B>`, any date and time, e.g. Xmas
countdown `clphd://uiTest?date=2026-12-25T10:00:00%2B08:00`, New Year `clphd://uiTest?date=2027-01-03T10:00:00%2B08:00`,
or the row's own time (`…2026-12-16T09:00:00%2B08:00`). If the Launcher has not switched campaign, send the app to the
background and back so it rechecks. Use it instead of moving the iPhone clock (KP-204, KP-205, KP-206).

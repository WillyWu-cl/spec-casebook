# Observations — RC2 (R30 recheck of the R1 eBug drafts)

- **O-1 (closest case TC-046): the sale interstitial fired, unseen, when the Launcher reappeared after Settings.**
  R30's first app process (installed by the orchestrator, already on the Launcher when RC2-a started) logged at
  17:25:44, right after the build check returned to the Launcher (Settings › About › Back › ‹):
  `[Mixpanel] Log: Monetize_Subscription_Appear { feature = "sale_promo_popup"; from = "sale_promo_popup"; iap_layout = "campaign_sale"; room = launcher; … }`.
  TC-070 terminated the app 1.3 s later (17:25:45.8), so nobody saw it; no later cold launch or IAP close brought it
  back today (TC-046). Fits R1/RC1: on iOS the sale interstitial comes when the Launcher appears again (after a
  page such as the IAP page or Settings is closed), not at the cold launch, and then once a day. The Mixpanel
  `sale_promo_popup` Appear line tells whether it fired even when the screen was not captured. Evidence:
  logs/RC2-a-syslog/syslog.txt (local), activity.log.

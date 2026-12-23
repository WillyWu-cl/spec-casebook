# Push token and notifications on iOS

The push token on iOS is the app's **APNs device token**. Where the app shows it is in the product's profile
(`push-notification.ios.md`), usually the app's debug dialog, with a switch for the APNs environment.

## Getting the device token

1. Open the app's debug dialog as the profile says; the device token is at the top.
2. Read it from the screen's elements (`node scripts/device.ts <run dir> els`), not from a screenshot, so no
   character is misread; check it is one unbroken hex string and save it as the run's `token.txt`.
3. Set the APNs environment the profile names (e.g. 「APNs production environment」 ticked), read the switch back,
   and leave the dialog the way the profile says (OK / relaunch). A test push sent while the app is on the other
   environment does not arrive: check this switch first when nothing arrives.
4. Rebuild, reinstall or a new TestFlight build can change the token: read it again after any of them.

## Checking a push

- Before each send: the app in the background (Home), notifications allowed for the app in Settings › Notifications.
- After the send: pull down Notification Center from the top-left edge and take `<lang>_shade`
  (`node scripts/device.ts <run dir> shot <lang>_shade`); read title and message from the elements (`els`), which
  hold the exact text.
- Long-press the notification for `<lang>_expanded`: the image and the Action Name button (iOS shows the action
  only in the expanded view). Read its text from the elements too.
- Tap the notification (or, on another send, the action) and take `<lang>_opened` once the page settles.
- A notification on a locked phone is checked the same way after unlocking; leave the phone unlocked during the run.

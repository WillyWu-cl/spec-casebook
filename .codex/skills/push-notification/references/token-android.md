# Push token and notifications on Android

The push token on Android is the app's **Registration ID** (FCM). Where the app writes it on the phone is in the
product's profile (`push-notification.android.md`), usually a text file under the app's external files folder.

## Getting the Registration ID

1. Launch the app once after install (the file is written when the app registers for push).
2. Read the file over adb, with no copy left on the computer but the run's `token.txt`:
   `adb -s <serial> shell cat "/sdcard/Android/data/<package>/files/<path from the profile>"`
3. Take the token the profile names (e.g. the first of the strings in the file), check it is one unbroken string
   with no spaces or line ends, and save it as the run's `token.txt`.
4. The file missing or empty: relaunch the app, wait a few seconds, read again; still missing is a blocker to tell
   the user (notifications may be off, or the build does not write it).

## Checking a push

- Before each send: `adb -s <serial> shell input keyevent KEYCODE_HOME` (app in the background). Notifications allowed:
  `node scripts/phone-settings.ts notifications <serial> <package> status` (turn on with `on` if off).
- After the send: `adb -s <serial> shell cmd statusbar expand-notifications`, then a screenshot
  (`node scripts/device-android.ts <run dir> shot <lang>_shade`, or `adb exec-out screencap -p`).
- The exact text the system holds: `adb -s <serial> shell dumpsys notification --noredact`, the record of the app's
  package with the newest post time: `android.title`, `android.text` (and `android.bigText`), the actions' titles
  (the Action Name button) and `android.picture` when an image is attached. Save the record as `<lang>_notification.txt`
  and compare its text with `msr.json`.
- Expand the notification (drag it down, or two-finger swipe) for `<lang>_expanded`, then tap it and take
  `<lang>_opened` once the page settles. `adb shell dumpsys activity activities | grep -i resumed` names the screen
  that opened when the screenshot leaves it unclear.
- Collapse the shade after each send: `adb -s <serial> shell cmd statusbar collapse`.

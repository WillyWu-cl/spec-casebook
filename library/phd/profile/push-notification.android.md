# PhotoDirector Android: push-notification

- **Registration ID (user, 2026-12-23):** the file `Internal storage\Android\data\com.cyberlink.photodirector\files\test\regid.txt`
  (`/sdcard/Android/data/com.cyberlink.photodirector/files/test/regid.txt`). It holds two strings; the **first** is
  the Registration ID to paste into 「Device Token」 (2026-12-23, Pixel 8a 20.19.7: the FCM token `…:APA91b…`, 142
  characters, then a blank line (CRLF) and a UUID, which is not the token).
- **Seen on 20.19.7 (2026-12-23, MSR-PUSH-261221-001):** the test push arrives within seconds in the `default`
  channel as a BigText notification with no action button (the panel sends `buttonlist []`, so the MSR's Action
  Name is not shown); a tap opens `ImageToVideoActivity` for `phd://navigate/page?name=image_to_video`, its intro
  page first; tapped notifications are removed (auto-cancel).

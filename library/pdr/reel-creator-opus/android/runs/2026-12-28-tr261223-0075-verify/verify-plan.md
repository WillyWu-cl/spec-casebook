# Verify plan: TR261223-0075 (PDR-A 17.1.0.2612232, R2), 2026-12-28

Asked by the user 2026-12-28 (`/qa-report` on the TR). Scope: the tester's bugs on the TR (Creator ETHAN_HSU), 11 of the
29 attached; the other 18 belong to ANGOL_HUANG, ALLENCW_CHEN and SAM_CHANG and are left alone.
Phone: Samsung Galaxy A55 (SM-A5560) / Android 17, serial R5CXA1FBTFJ, build 2612232 already installed (APK MD5 F9C13817… =
`Cyberlink.MD5`). Stage. Account PDRA, Free, 564 credits on 2026-12-24 (read again at the start).

APK pre-check (strings only, the screen decides): ar badge 「خصم\n%s」, tr `summer_discount` 「%%%d」 (= %59), nb 「%d %%」 (= 59 %).

| Bug | RD root cause → solution | What must be seen | Segment |
|---|---|---|---|
| DRA262612P0081 | no resolve note; CMS name (comments: CMS data updated) | Launcher shortcut AND AI Magic › AI Creation card read 「Reel Creator」, new icon, NEW badge on the shortcut | V-A |
| DRA262612P0188 | cached template pages not refreshed on swipe → icon set from the shared mute state each time a page returns | icon = real sound after every swipe (both directions, muted and unmuted), each tap acts at once | V-A |
| DRA262612P0144 | name limited to one line → wraps to two lines, buttons do not move | PLK: 「Przesunięcie podczas chodzenia」 whole | V-A |
| DRA262612P0173 | string → 「خصم\n%s」 | ARA: badge word before the number (「خصم 59%」) | V-A |
| DRA262612P0176 | string → 「%%%d」 | TRK: 「%59 İNDİRİM」, tile 「Video İyileştirme」 | V-A |
| DRA262612P0179 | string → 「%d %%」 | NOR: 「59 % RABATT」, tiles 「100 kreditter i måneden」, 「Videoforbedring」 | V-A |
| DRA262612P0184 | Thai line breaker split words → no wrap in Thai links | THA: 「ข้อกำหนดในการใช้งาน」, 「นโยบายความเป็นส่วนตัว」 whole | V-A |
| DRA262611P0117 | Setup page preview total rounded down → rounds up | 150.033 s source: inline Preview total 02:31 = Selected Length = full-screen player | V-B |
| DRA262611P0433 | system toast cut to two lines on Android 12+ → the page's own toast | offline 「Enhance」: the whole sentence readable | V-B |
| DRA262610P0355 | nothing recorded the finished scene update → 「Your video has been updated.」 after a Full Edit scene update, until played or chat left | Full Edit › Regenerate › Back to chat: 「Updating 1 scene...」 on the existing card, refreshed in place, then the updated line. A chat-typed edit still adds a new card (PM spec, RD) | V-B |
| DRA262610P0356 | update seen only ~1 min after Generate → download blocked from the Generate tap | download on the chat card right after Generate (within 1 min), later in the update, and in the video room: 「Your video is still updating…」, no new file; after the update it saves | V-B |

Order: V-A first (the Pro page badge needs the Free tier), then V-B (Enhance may need the Pro test subscription; the drama
costs credits and waits). System settings and app language restored at the end of each segment.

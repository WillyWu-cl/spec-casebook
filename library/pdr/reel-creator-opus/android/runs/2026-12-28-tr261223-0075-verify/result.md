# TR261223-0075 bug verification: result

QA Report: [QR261228-0072](https://ecl.cyberlink.com/IF3/qr/BPM/FormView/QR261228-0072), filed 2026-12-28, OK 8, Fail 3.
Build 17.1.0.2612232, Samsung Galaxy A55 (SM-A5560) / Android 17, Stage. Account and tier: qaapp.pdra@gmail.com (Free; Premium test subscription for the no-network check and AI Mini Drama).
Detail per bug: `result-V-A.md`, `result-V-B.md`. Scope: bugs created by ETHAN_HSU; the TR's other 18 were not checked.

| Bug | Result | Summary |
|---|---|---|
| DRA262612P0081 | OK | the Launcher shortcut and the AI Magic card both read 「Reel Creator」 |
| DRA262612P0188 | OK | the volume icon matches the real sound after every swipe, muted or not, and one tap changes both at once |
| DRA262612P0144 | OK | the Polish template name shows whole on two lines and the buttons keep their places |
| DRA262612P0173 | OK | the badge shows 「خصم」 before the number, on the regular and the New Year page |
| DRA262612P0184 | OK | all three Thai footer links show whole on one line, on the regular and the New Year page |
| DRA262611P0117 | OK | a 150.033 s video reads 02:31 in the inline preview, Selected Length and the full-screen player; a 90 s video still reads 01:30 |
| DRA262611P0433 | OK | the whole no-network message is readable and no credit is charged |
| DRA262610P0356 | OK | download during a scene update shows 「Your video is still updating. Try again when it's done.」 and saves nothing, from the first seconds on, in the chat and in the video room; after the update it saves the new video |
| DRA262612P0176 | Fail | the badge still reads 「59% İNDİRİM」 instead of 「%59 İNDİRİM」; the wrong word and the tile are fixed |
| DRA262612P0179 | Fail | the badge still reads 「59% RABATT」 instead of 「59 % RABATT」; the wrong word and both tiles are fixed |
| DRA262610P0355 | Fail | a scene edit typed in the chat still shows no 「Updating 1 scene...」 and no 「Your video has been updated.」; 「Regenerate Clip」 from Full Edit shows both |

## Not filed
- Launcher ☰ › 「Upgrade」: after a fresh launch the first tap often does nothing; the second opens the Pro page.
- New Year Pro page in Turkish and Norwegian: the last line of the renewal text is cut at the footer until the text is scrolled (font scale 1.15).
- AI Mini Drama: 「Export Full Video」 in the video room still saves the old video while a scene updates.
- 「Export Full Video」 during an update: DRA262610P0192 covers this area and is closed.
- DRA262610P0355: Fail because the filed steps meet neither the Expect Result nor RD's resolve note (a new card), nor Q-17.

# Observations — 2026-12-22-r1-s23

## O-1 · environment · - · R1-a
Test credit pack bought at R1-a start (Mine › Buy Now › 200 credits NT$540, Play sheet 「Test card, always approves」, adb tap on 1-tap buy): log 「handlePurchaseResponse success … productId:[phd_200_credit_paiduser]」 10:06:48 and 「doVerifyPurchase … status:OK」, but the balance stays 0 (getMemberCreditRemain totalRemain=0 for creditSystemUUID 22d87396-… storedSource=ANDROID_ID, Test Server) and Credits Details is empty after 3+ min and a relaunch.
Evidence: screenshots/buy-sheet.png screenshots/credit-detail-empty.png
Outcome: knowledge — KP-194 (test credit pack credited late)

## O-2 · finding · TC-001 · R1-a
With 「Set to subscriber」 ON (Mine 「Hello VIP!」) and 0 credits, the Agent's image request opens 「Upgrade to Premium」 / 「You don't have enough credits to use this feature. Upgrade to premium to get free bonus credits every month.」: a Premium user is told to upgrade to Premium. The backdoor may set only the local flag (log 「[SubscriptionType][setSubscribed] Set to Free_Users」 after the purchase verify), so check with a real subscription before filing.
Evidence: screenshots/TC-001-nocredit.png
Outcome: none — debug Set to subscriber sets only the local flag; not raised without a real subscription to check it

## O-3 · spec · TC-016 · R1-a
Leaving the Agent chat to the Launcher after an Agent room -> Edit Room -> AI Edit Agent trip shows the Edit Room's 「Do you want to continue editing? You have an unsaved image from a previous edit.」 dialog (Cancel / Continue) on the Launcher, with the Result 2 image. No spec row says what happens to the Edit Room's unsaved image when the user goes back to the chat.
Evidence: screenshots/TC-016-after.png
Outcome: table — no spec states the Edit Room's continue-editing dialog after the round trip: row/question at the next draft; KF-001

## O-4 · knowledge · TC-002 · R1-b
On 20.20.0 a GAI suggestion chip does not send at once: its tap puts the chip's full prompt into the composer and the user sends it with the arrow. Room chips (server value iris-action://open-edit-room?tool=beautify|filter) open the room at once; the room section header arrives as a button item with value iris-action://section-header, label 「用其他工具編輯」 untranslated.
Evidence: screenshots/TC-002-sent.png
Outcome: ebug — ISS-AFR-04 (untranslated room-section header); chip behaviour in KP-197

## O-5 · tooling · TC-010 · R1-b
After a return from the Edit Room the composer carries the Edit Room image as an attachment, which makes the composer taller and covers the lower chips: a chip tap then lands on the composer. Remove the attachment (cancel_btn) and scroll before tapping a chip.
Evidence: screenshots/TC-049-smooth.png
Outcome: ebug — ISS-AFR-08 (the composer attachment behind the tooling workaround); KF-006

## O-6 · environment · TC-019 · R1-b
The server's moderation rejects the 00PHDa_Testing_Material red-haired close-up portrait (log AIEditAgent_Generate_Status generate_status nsfw_failed, errorCode 4000 External Error) in a two-image watercolor request: a warning tile in place of its result, the other image delivered, 7 charged for the delivered one only. Avoid that photo for Agent rows.
Evidence: screenshots/TC-019-try1.png
Outcome: knowledge — KP-196

## O-7 · finding · TC-017 · R1-b
In an English UI, the reply to a GAI chip's request (chip 「Storybook illustration」 under Result 2, two children watercolor) came back with its suggestion section and all 4 chips in Chinese: 「探索其他畫風」 with 「復古繪本封面」, 「柔和彩鉛插畫」, 「加上故事書標題」, 「製作橫幅構圖」 (Result 3). Same kind as TC-003's untranslated 「用其他工具編輯」 header, here on the AI-written GAI chips.
Evidence: screenshots/TC-017-r3.png
Outcome: ebug — ISS-AFR-06

## O-8 · finding · TC-025 · R1-b
In a chat that already held Result 1-4, a new photo attached in the composer (woman at a chess board, Background album) with 「Make it a watercolor painting」 was ignored: the Agent painted the previous result (moonlit cow, Result 4) as Result 5 (「The moonlit meadow is now rendered in cool silver-blue watercolor washes…」) and charged 7 (1882 -> 1875). The attached photo was shown in the composer before Send.
Evidence: screenshots/TC-025-c1.png screenshots/TC-025-r1.png
Outcome: ebug — ISS-AFR-16

## O-9 · knowledge · TC-029 · R1-b
Daily Agent limit reached at 12:07 on the S23 (Premium by Set to subscriber, Test Server): the 27th Agent request of R1-b (after about 30 requests today counting R1-a's) opened 「Today's AI Chats Are Used Up」 「They'll refresh tomorrow, and we'll be ready to chat again.」 (OK); image requests count toward the daily chat limit, not only text-only ones (KP-162). No credits taken for the refused request (1777 before and after). Remaining R1-b rows that need a new Agent request cannot run until the limit refreshes.
Evidence: screenshots/chats-used-up.png
Outcome: knowledge — KP-192

## O-10 · environment · - · R1-b
R1-b rerun setup (13:26): daily Agent limit lifted by Settings > About debug dialog 'Rest uuid : RESET' (row under 'Get Fake Credit UUID', which is on) + OK + relaunch; log 'resetUUID : 3d67e502-fdc8-11f1-bbc1-87c2c379f241' (was ef8f9d56-...). Balance after the reset 0 (Mine), tier still Hello VIP!. Bought a test credit pack (user rule 2026-12-22, I-092): Mine > Buy Now > '500' tile > 'Get 500 Credits for NT$1170'; Google Play sheet '500 credits NT$1,170.00', payment line 'Test card, always approves', 'This is a test order, you will not be charged.' > 1-tap buy (adb tap, KP-157); upsell 'Want to get 1000 credits, too?' > Not now. Balance after: 500 (Mine 13:27). Confirms I-091: the reset UUID carries its own (empty) balance (KP-148).
Evidence: screenshots/uuid-dialog-before.png screenshots/play-sheet.png screenshots/credits-after-buy.png
Outcome: knowledge — KP-148, KP-105, KP-195

## O-11 · knowledge · - · R1-b
The UUID reset does not lift the AI Edit Agent daily limit on 20.20.0 (contradicts I-091): after 'Rest uuid : RESET' (13:26, new creditSystemUUID 3d67e502-...) and then 'Rest member token : RESET' (13:36), each with OK + relaunch, an image request still opened 'Today's AI Chats Are Used Up' at once (13:29:22, 13:35:58; event AIEditAgent_Dialog_Appear trigger_source pro_plus_user_free_chats_exhausted), with no network call before the dialog: the count is kept on the phone. What lifted it: logs pulled (R1-b-1336), then 'pm clear' (app-data reset, preapproved), Test server / Set to subscriber / Support ScreenShot / Get Fake Credit UUID back ON in the debug dialog, relaunch (Test Server, Hello VIP!, balance 0), a second test pack bought ('500 credits NT$1,170.00', 'Test card, always approves', 'This is a test order, you will not be charged.', upsell Not now; balance 500 at 13:40). The next image request (13:47) was answered. The clear also dropped the app's History (all earlier chats of this run) and the 500 credits of the first pack (fake UUID, KP-148).
Evidence: screenshots/TC-017-limit.png screenshots/play-sheet2.png screenshots/credits-after-buy2.png screenshots/TC-017-r1.png
Outcome: knowledge — KP-193 (corrects I-091)

## O-12 · environment · - · R1-b
Second daily-limit reset of R1-b (14:31): 'Today's AI Chats Are Used Up' came on the 31st image request after the 13:38 clear (30 answered: TC-017 1 + TC-025 - TC-034 27 + TC-035 2), so the Test-server daily limit is 30 requests (KP-162). Balance before 290 (lost with the fake UUID). Logs pulled (R1-b-143116), pm clear, permissions granted, debug switches Test server / Set to subscriber / Support ScreenShot / Get Fake Credit UUID ON (recipe recipes/after-clear-debug.steps; its About step needed a manual retry), relaunch: Test Server, Hello VIP!, balance 0. Third test pack: '500 credits NT$1,170.00', 'Test card, always approves', 'This is a test order, you will not be charged.', 1-tap buy, upsell 'Want to get 100 credits, too?' Not now; balance 500 (14:33).
Evidence: screenshots/TC-035-limit.png screenshots/play-sheet3.png screenshots/credits-after-buy3.png
Outcome: knowledge — KP-192, KP-193

## O-13 · finding · TC-026 · R1-b
A room chip can show inside the GAI section with no 「Continue editing in other rooms」 title: TC-038 chat Result 2 (14:52) listed 「Classic black and white」 (iris-action://open-edit-room?tool=filter, it opens the Filter room) as the 4th chip of the single section 「Explore another style」. The reply's buttons list held the room chip and 3 GAI prompts with no 'iris-action://section-header' item, which the TC-031 reply (14:17) did have (「用其他工具編輯」), so the app titles the room section only when the AI sends that header. In TC-031 the AI sent 4 GAI + 1 room chip + header and the app showed 3 GAI + header + 1 room (「加上翻頁故事感」 not shown), i.e. the app keeps 4 chips.
Evidence: screenshots/TC-038-r2b.png screenshots/TC-031-r3b.png
Outcome: ebug — ISS-AFR-05

## O-14 · finding · TC-040 · R1-c
Free user, Beautify room opened from the chip 「柔化眼下陰影」 (Result 2 watercolor portrait): the first 「Auto」 after closing AI Glow Up said 「Please choose another photo. No face detected. A face is required for this feature.」; the same image's Auto from the Edit Room and a later retry from the same chip found the face (UNLOCK TO VIP, slider 50). Not reproduced.
Evidence: screenshots/TC-040-auto.png screenshots/TC-040-auto4.png
Outcome: none — not reproduced on the same image (Edit Room and a retry found the face)

## O-15 · finding · TC-040 · R1-c
After the chip room's ✕ landed in the Edit Room and Beautify was opened and closed there, the Edit Room's 「AI Edit Agent」 opened a new empty chat, not the chat the chip came from (the original was reopened from ≡ › Chats 「Watercolor portrait」). The first chip tap in that reopened chat then opened the Edit Room on its Edit tab instead of the Beautify room; the next tap opened Beautify. Each Edit Room return also added the edited image to the composer (2 attachments, @Image1 @Image2).
Evidence: screenshots/TC-040-newchat.png screenshots/TC-040-auto3.png screenshots/TC-040-chip3.png
Outcome: ebug — ISS-AFR-09 (new chat); chip to Edit tab merged into ISS-AFR-10

## O-16 · finding · TC-041 · R1-c
Free user's third chat (「Make it a pastel pencil drawing」 on Result 2, sent 15:20:18): the turn completed in the log at 15:21:28 (handleTurnComplete finalState complete, outputs 1; 4 GAI chips 「Make it a soft pastel portrait」 …; 388 -> 381), but the chat kept 「Thinking...」 and the composer 「Task in progress...」 with no result for over 10 minutes (15:30 still), until the chat was left and reopened.
Evidence: screenshots/TC-041-r3b.png
Outcome: ebug — ISS-AFR-17

## O-17 · environment · - · R1-b
R1-b second rerun, daily-limit reset (16:27): 「Today's AI Chats Are Used Up」 came on the 17th image request of this segment (16 answered since 15:56: TC-025 2, TC-027 - TC-029 9, TC-030 1, TC-031 3, TC-033 1), after the R1-b rerun and R1-c had used the rest of the 30 since the 14:31 clear. Balance before 269 (Agent header and log totalRemain=269), lost with the fake UUID. Logs pulled (R1-b2-20261222-162833), pm clear, permissions grant-all, debug switches Test server / Set to subscriber / Support ScreenShot for free user / Get Fake Credit UUID ON (recipes/after-clear-debug.steps stopped on a Premium page at first launch; finished by hand), relaunch: Test Server, Hello VIP!, balance 0, 「Check Backup Protection」 dialog (Later). Fourth test pack: Mine › Buy Now › 500 tile › 「Get 500 Credits for NT$1170」; Google Play sheet 「500 credits NT$1,170.00」, 「Test card, always approves」, 「This is a test order, you will not be charged.」, 1-tap buy (adb tap, KP-157), upsell 「Want to get 1000 credits, too?」 Not now; balance 500 (16:31).
Evidence: screenshots/TC-033-r2.png screenshots/play-sheet4.png screenshots/credits-after-buy4.png
Outcome: knowledge — KP-192, KP-193

# Push notification — request ledger

Every request about this feature's push tests (`push-notification` skill), from the user, a colleague, a reviewer or
RD. Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status
instead of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-23 | user | Test push campaigns from the MSR's 「QA Test Push」 on Android and iOS, in English, Traditional Chinese and Japanese: check each notification's language and text and that a tap opens the right deep link. The MSR differs per campaign and is given each time, as the MSR link or the TR. | run | android, ios | open |
| REQ-002 | 2026-12-23 | user | When a sent push does not show on the phone, send it again with a larger nid: that nid may already have been used. | run | android, ios | open |
| REQ-003 | 2026-12-23 | user | Try the skill on Android with TR261222-0059 (MSR-PUSH-261221-001). | run | android | done (run 2026-12-23_MSR-PUSH-261221-001, Pixel 8a 20.19.7: ENG, CHT, JPN text and deep link Pass; Action Name not in the payload, Not reached; QR261223-0037 filed) |
| REQ-004 | 2026-12-23 | user | File the QR for TR261222-0059, then test the next TR, TR261222-0051. | run | android | done (QR261223-0037 on -0059; -0051 run 2026-12-23_MSR-PUSH-261221-002, QR261223-0040) |
| REQ-005 | 2026-12-23 | user | 「請幫我把所有語言都測試了」: test TR261222-0051 (MSR-PUSH-261221-002) in every language of the MSR, and file its QR. | run | android | done (26 languages, nid 101–126, all Pass on arrival, title, message, icon and deep link SwipeCollageActivity; Action Name not in the payload, Not reached; QR261223-0040) |
| REQ-006 | 2026-12-23 | user | 「前面那一張也加測」: add the other 23 languages to TR261222-0059 (MSR-PUSH-261221-001). Profile now tests every MSR language. | run | android | done (nid 201–223, all Pass, deep link ImageToVideoActivity) |
| REQ-007 | 2026-12-23 | user | 「補測完那張QR也要改」: edit QR261223-0037 to cover all 26 languages. | run | android | done (Test Result and Details edited, saved once, read back equal) |
| REQ-008 | 2026-12-23 | user | Test the push campaigns of TR261222-0053 (MSR-PUSH-261222-003) and TR261222-0060 (MSR-PUSH-261221-001) on iOS, on the iPhone 16, every MSR language. | run | ios | done (runs 2026-12-23_MSR-PUSH-261222-003: 26 languages, all Pass; 2026-12-23_MSR-PUSH-261221-001: 7 languages per REQ-009, all Pass; Action Name not in the payload, Not reached; QR261223-0067 and QR261223-0068 filed) |
| REQ-009 | 2026-12-23 | user | 「另一張請幫我測ENG、CHT、CHS、JPN、ESP、KOR、DEU就好」「0053後續的不用跑了」: TR261222-0060 in those 7 languages only; no further sends for TR261222-0053 (all 26 had been sent by then). | run | ios | done |
| REQ-010 | 2026-12-23 | user | 「兩張都發」: file the QRs of TR261222-0053 and TR261222-0060. | qr | ios | done (QR261223-0067, QR261223-0068, read back equal) |
| REQ-011 | 2026-12-30 | user | Test TR261229-0038 (MSR-PUSH-261228-002) and TR261229-0043 (MSR-PUSH-261228-001) on the S23; first CHT, ENG, JPN, KOR, DEU, then 「改驗所有語言好了」: every language. | run | android | done (26 languages each, app 20.20.0: arrival, title, message, icon and deep link all Pass; Action Name not in the payload, Not reached); QR261230-0009 filed on -0038, QR261230-0010 on -0043; both TRs set Done, result OK, at the user's request 2026-12-30 |

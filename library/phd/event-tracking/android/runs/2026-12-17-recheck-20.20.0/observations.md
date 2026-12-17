# Observations — recheck of ebugs/2026-12-14-r1 on 20.20.0.v202612161943 (Pixel 8a)

- O-1 (TC-072) AI Edit Agent on 20.20.0: tapping a welcome suggestion now fills the input with its hidden prompt instead of sending it; Send (`edit_text_enter_btn`) sends it. 「Joyful Twirl」 was not in the pool (Change to vintage film tone, Fly Through the City, Donut Pool Chill).
- O-2 (TC-071) AI Edit Agent on 20.20.0: after the first photo upload an intro 「Now Supports Prompt-Tagged Images!」 (Try Now) appears. Typing 「@」 from the keyboard's @ key opened no tag picker; how a tag is inserted on this build was not found.
- O-3 (TC-060) Image to Video on 20.20.0: the room has Custom / Templates tabs; a selected template shows a settings sheet (Duration fixed per template, Video Quality, Generate Background Sound Off/On). 「Ghost Step」 is no longer in any template tab; 「Spooky Night」 (Halloween) used, 35 credits.
- O-4 (setup) `adb install -r` of 20.20.0 over 20.19.5 kept the debug switches (Test server ON, Support ScreenShot ON, Set to subscriber OFF) and the credit UUID (1936). First launch after the update: Swipe Collage what's-new intro then the Premium page.
- O-5 (TC-019) No 「New Content」 dialog on five cold launches; no Launcher_ContentDialog_* event in the capture.
- O-6 (setup, RC-b) On 20.20.0 the first Home after a launch can show a full-page sale offer (「Subscribe for NT$650/year」, btn_close); it sends Monetize_Subscription_Appear {feature:sale_promo_popup, sku:annual_subscription_20261106_100credits, room:launcher}: the only paywall line in the run with a sku, still no iap_layout.
- O-7 (TC-150) VIPBenefit_View is now sent once per app launch (16:29:51, 16:32:06 after relaunches), not only the first open ever; a second Mine open in the same launch sends only Credit_View_Appear.
- O-8 (TC-111) Export in the photo video editor (Add Sticker from Save & Share) sent Video_Result_Save but the editor stayed on screen with no Save & Share page (16:55:25 → 16:56:20).
- O-9 (tool) On the Premium pages and the Free Chat Limit dialog, `id btn_close` / `id button_close` sometimes waited 1–3 min before clicking (busy animation); `tap 57 173` closes the Premium page at once.

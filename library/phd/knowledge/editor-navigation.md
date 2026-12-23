# Editor and app navigation (iOS)

From a PhotoDirector iOS exploration (20.15.0, mirrored window), not all accurate: expectations to confirm.

## KP-123 Bottom navigation has five tabs
- kind: fact · platform: ios · tags: navigation, home
- source: PHDi exploration editor-navigation-map.md (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

Home (Edit, Camera, AI-tool grid), Discover (community feed, chips All / GPT Trends / Animate / Pets, 「Try it」), AI
Videos (Image to Video, AI Anime Video), AI Photos (「AI Portrait Styles」: Creative Studio, Try-On, Hairstyle, Art, Glow
Up, Face Swap), Mine (VIP status, My Credits, Buy Now, shortcuts).

## KP-124 Home AI-tool grid is a two-page carousel
- kind: fact · platform: ios · use: run · tags: navigation, home
- source: PHDi exploration editor-navigation-map.md (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

Page 1: Image to Video, AI Edit Agent, AI Video Try-On, AI Creative Studio, Character Motion Swap, AI Removal, AI
Enhance, AI Replace. Page 2: AI Art, Collage, AI Face Swap, Beautify, AI Try-On.

## KP-125 Edit and Try Now open the in-app picker
- kind: fact · platform: ios · use: run · tags: navigation, picker
- source: PHDi exploration editor-navigation-map.md (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

The picker has Sample Photos / Stock tabs and a camera; it is not the system photo picker.

## KP-126 Editor has five category tabs
- kind: fact · platform: ios · tags: navigation, editor
- source: PHDi exploration editor-navigation-map.md (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

Quick Actions (Auto, Subject, Retouch, Background, Presets), Edit (AI Edit Agent, AI Removal, Crop, Text, Cutout,
Background), Enhance (AI Enhance, Adjustments, Filter, AI Color, Deblur), Portrait (Beautify, Body Reshape, Makeup,
Hair, AI Art), Effects (Blur Tool, Fisheye, HDR, Vignette, Light Hit). Top bar: Home, layers, Download, Settings;
undo / redo appear after the first edit. Adjustments › Light / Color / Details; Crop = Crop &
Rotate + Perspective; Text = Text + Text Bubble.

## KP-127 Editor guard dialogs
- kind: rule · platform: ios · tags: editor, dialog, discard · authority: observed
- source: PHDi exploration editor-navigation-map.md (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

Flattening a text layer asks 「Save Changes?」 (it cannot be modified again); leaving the editor with edits asks
「Discard changes?」 (all changes will be lost).

## KP-128 Pre-checks on portrait tools
- kind: rule · platform: ios · tags: portrait, face-check · authority: observed
- source: PHDi exploration editor-navigation-map.md (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

Body Reshape warns when it is unable to detect certain body parts; Hair Volume pre-checks the face angle (「too
slanted」 with Continue Anyway). Camera asks for the system camera permission first.

## KP-129 Settings › About shows version, SR and build
- kind: howto · platform: ios · use: run · tags: settings, build
- source: PHDi exploration editor-navigation-map.md (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

Settings › About shows Version, SR (e.g. 「DailyBuild」) and Build.

## KP-130 Taps in a mirrored iPhone window
- kind: quirk · platform: ios · use: run · tags: tools, mirroring, tap
- source: PHDi exploration editor-navigation-map.md › Tap-delivery method (2026-07-24)

In the macOS mirrored window a plain click or a 1 s hold does not navigate (1 s reads as a long press): bring the app
to the front, then mouse down, wait about 0.15 s, mouse up. Text fields take typing after a double-click.

## KP-141 The app follows the phone's theme, and a theme switch drops the open page
- kind: quirk · platform: android · use: analysis, run · tags: theme, dark-mode, lifecycle, navigation
- source: i2v-reuse run 2026-11-19-r1 O-1 (TC-050, Pixel 8a) · verified: 20.19.0.v202611181947 (2026-11-19)

PhotoDirector Android follows the phone's dark / light theme. Switching the phone theme while a page is open (seen on
Image to Video's Save & Share) recreates the app on the Launcher's AI Videos tab and the page is lost; a dark / light
comparison opens the page again after the switch.

## KP-156 「Remove AIGC Watermark」 is on after install and free to toggle
- kind: fact · platform: android · use: analysis, run · tags: settings, watermark, aigc, free, paywall
- source: event-tracking run 2026-12-14-r1 R1-d O-12, R1-g (S23; inbox I-044) · verified: 20.19.5 (2026-12-15)

A fresh install (or `pm clear`) has Settings › 「Remove AIGC Watermark」 on; a Free user turns it off and on with no
paywall. The only Settings paywall found is Image Quality › Ultra HD / Maximum (「Use Ultra HD」).

## KP-165 The photo video editor without credits
- kind: howto · platform: android · use: run · tags: video-editor, artwork, navigation
- source: event-tracking run 2026-12-14-r1 R1-c TC-111 (S23, Free; inbox I-029) · verified: 20.19.5 (2026-12-14)

A Free user with no credits reaches the photo video editor from My AI Artwork › Recent › Video › an AI video result ›
Save & Share › Add Text / Add Sticker / Add Music (entry from = Artwork). Needs one AI video made earlier.

## KP-166 The photo picker's Stock tab has Getty / iStock and Pexels
- kind: fact · platform: android · use: analysis, run · tags: picker, stock, premium, collage, batch-editing
- source: event-tracking run 2026-12-14-r1 R1-c TC-102, TC-112 (S23; inbox I-030); batch-editing-phase2 run 2026-12-18-r1 O-15, TC-088 (S23, Batch Background Art; inbox I-076) · verified: 20.20.0 (90202000) (2026-12-18)

In the Collage and Batch Editing picker, Stock has two sources: Getty / iStock (every photo crowned, Premium) and
Pexels (free). For a Free user a Getty / iStock pick opens 「PhotoDirector Premium」 at once, before anything is applied
(Monetize_Subscription_Appear, room media_picker; seen in Batch Edit's Background Art room); a Pexels pick applies.

## KP-167 ID Photo is opened from the Home 「ID Photo」 card
- kind: howto · platform: android · use: run · tags: id-photo, navigation, home
- source: event-tracking run 2026-12-14-r1 R1-c TC-112 (S23; inbox I-030) · verified: 20.19.5 (2026-12-14)

Home 「ID Photo」 card (Trendy) opens the camera; its photo-picker button picks an existing photo.

## KP-170 Android 20.19.5 has no Image Fusion, Face Swap or AI Sketch entry
- kind: fact · platform: android · use: analysis, run · tags: navigation, launcher, ai-photos, ai-art, headshot, ai-scene
- source: event-tracking run 2026-12-14-r1 R1-b, R1-f O-21, O-22 (S23, Test server; inbox I-028, I-040) · verified: 20.19.5 (2026-12-15)

No Image Fusion, Face Swap or AI Sketch / Cartoon / Anime entry on the Launcher or in AI Photos; anime and cartoon
looks are AI Art styles (feature artistic_avatar). AI Headshot has one Generate and no pack choice. AI Scene in AI
Photos opens the same room as the Edit room's AI Scene and generates on tapping a style.

## KP-173 The Android rating dialog has two buttons and no stars
- kind: fact · platform: android · use: analysis, run, ebug · tags: rating, dialog, save
- source: event-tracking run 2026-12-14-r1 R1-b O-4, R1-g (S23, Free; inbox I-042) · verified: 20.19.5 (2026-12-15)

「Rate Us」 / 「Your photo looks perfect! Enjoying PhotoDirector?」 with 「Not Now」 and 「Totally!」: no star picker and
no feedback box. 「Totally!」 opens the app's Google Play page. It appeared by itself on the Save & Share page after
an Edit Room save (once the 2nd save of a session, the 1st having shown the Premium page).

## KP-201 iOS ids of the IAP, credit and sale screens
- kind: fact · platform: ios · use: run · tags: ids, iap, credits, interstitial, sale
- source: xmas-ny-sale iOS run 2026-12-17-r1 R1-a – R1-c (inbox I-113, I-116, I-118) · verified: 20.16.7 (2612161920) (2026-12-17)

Launcher IAP icon `btnIAP` (label 「pro n」 outside a sale); IAP page close 「btn closeIAP n」 (24,60 pt); Mine credit
card `btnMyCredit`; Credit IAP back `btnBack` (26,98); offer card `priceContentView`. A sale campaign interstitial uses
`campaignInterstitialCloseButton` / `campaignInterstitialBuyButton`; the generic premium interstitial uses
`interstitialCloseButton`. The sale countdown bubble is a StaticText 「HH:MM:SS」 left of `btnIAP`.

## KP-202 Leaving the iOS purchase pages
- kind: quirk · platform: ios · use: run · tags: iap, credits, navigation, safari
- source: xmas-ny-sale iOS run 2026-12-17-r1 R1-a (inbox I-113) · verified: 20.16.7 (2612161920) (2026-12-17)

The Credit IAP page does not close on an edge swipe: use `btnBack`. The Terms / Privacy links open Safari: return
with the status-bar 「◀ PhotoDirector」 link. 「Restore purchase」 asks for the Apple ID password (sandbox): stop there.

## KP-203 iOS Develop Info: Show Interstitial and Share logs
- kind: fact · platform: ios · use: run · tags: debug, develop-info, interstitial, logs
- source: xmas-ny-sale iOS run 2026-12-17-r1 R1-b (inbox I-116, O-5) · verified: 20.16.7 (2612161920) (2026-12-17)

Develop Info (reached as in the product profile › *Runs on iOS*) has 「Show Interstitial › Go」, which shows the
generic 「Join Premium right now」 interstitial, not a sale campaign's (so it cannot stand in for one), and 「Share logs
› Share」, an app-log share sheet: a possible iOS app-log pull, not yet tried.

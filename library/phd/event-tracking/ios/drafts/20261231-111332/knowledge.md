# Domain knowledge for phd/event-tracking (ios), for analysis

## rule

### KP-013 iOS has two paid modes: Pro and Pro+ (ios, authority team)
Pro and Pro+ are distinct modes on iOS; never apply them to Android. So the event sheet's `pro_plus` values
(`subscription_paid_plan=pro_plus`, `iap_layout` free_pro_pro_plus / pro_upgrade_pro_plus, `ai_enhance_pro_plus`,
a Pro+ `AIEditAgent` state) are iOS states.

### KP-016 A one-time free trial is consumed at once (authority spec, unverified)
After the free use, returning shows the paid Generate, never 「1 Free Trial」 again; on entry the CTA never flashes
the paid price before showing Free Trial. Seen on AI Hairstyle, AI Expand (Android) and iOS Creative Studio.

### KP-031 Save & Share Next Edit starts a new edit (ios, authority observed, verified 160 days ago)
Save & Share › 「Next Edit」 reopens the photo picker for a new edit, not continuing the current one. Expectation
unconfirmed.

### KP-127 Editor guard dialogs (ios, authority observed, verified 160 days ago)
Flattening a text layer asks 「Save Changes?」 (it cannot be modified again); leaving the editor with edits asks
「Discard changes?」 (all changes will be lost).

### KP-128 Pre-checks on portrait tools (ios, authority observed, verified 160 days ago)
Body Reshape warns when it is unable to detect certain body parts; Hair Volume pre-checks the face angle (「too
slanted」 with Continue Anyway). Camera asks for the system camera permission first.

### KP-200 Every tracked event must also be sent to UMA; Mixpanel ends 2026-12-31 (authority team, unverified)
Event tracking moves from Mixpanel to UMA: every event in the PHDM Event sheet (built for Mixpanel) must also be sent
as a UMA event, and Mixpanel support ends completely on 2026-12-31. After that the UMA line (Android: KP-140's
「[PHD-A][UMA]」) is the one to check, and a sheet event with no matching UMA line is a defect. The iOS UMA log format
is not known yet.

## risk

### KP-095 iOS animated-thumbnail cache key (ios, unverified)
Keyed by feature GUID it missed updates; now keyed by URL hash. iOS only.

## question

### KP-122 Does Export write to the Photos library? (ios)
Only inferred from reaching Save & Share; on-canvas Text box typing was not tested either.

## howto

### KP-112 Reading an old ticket (unverified)
Read the latest discussion, RD root cause and last QA recheck before the original Expected Result. Closed needs its
close reason; Propose Won't Fix is not permanent; RDResolved has no QA close yet. A fix's regression covers the
original path and the scope RD names.

### KP-199 iOS Mixpanel events are in the iPhone system log (ios)
PhotoDirector iOS writes each Mixpanel event to the iPhone system log (process photodirector, subsystem Foundation) as
「[Mixpanel] Log: <Event> { … }」, e.g. 「Monetize_Credit_Pay { from = mine_credit; sku = …; status = failed }」. Read it
through Appium's `syslog` log type (`POST /session/<id>/se/log {type: syslog}`): the buffer keeps about 10 000 lines,
each read empties it and it is lost with the session, so read it right after a row. No interstitial or campaign lines
appear there. `app-setup.ts pull-logs` does not work on PhotoDirector (it looks for PowerDirector's Launcher ids), and
`log-slice.ts` finds nothing in a syslog (the feature pattern is logcat).

## quirk

### KP-023 AI Enhance badge says 5 but VIP is charged 0 (ios, verified 160 days ago)
The displayed price does not always equal the actual charge for VIP: match the ledger, not the badge.

## fact

### KP-022 Credit costs seen on iOS 20.15 (ios, verified 160 days ago)
AI Removal (generative) 5, AI Replace (Describe text) 2, AI Creative Studio (GPT-Image-2) 6, AI Try-On 3 (badge), as
charged to a VIP account. Version-bound.

### KP-123 Bottom navigation has five tabs (ios, verified 160 days ago)
Home (Edit, Camera, AI-tool grid), Discover (community feed, chips All / GPT Trends / Animate / Pets, 「Try it」), AI
Videos (Image to Video, AI Anime Video), AI Photos (「AI Portrait Styles」: Creative Studio, Try-On, Hairstyle, Art, Glow
Up, Face Swap), Mine (VIP status, My Credits, Buy Now, shortcuts).

### KP-126 Editor has five category tabs (ios, verified 160 days ago)
Quick Actions (Auto, Subject, Retouch, Background, Presets), Edit (AI Edit Agent, AI Removal, Crop, Text, Cutout,
Background), Enhance (AI Enhance, Adjustments, Filter, AI Color, Deblur), Portrait (Beautify, Body Reshape, Makeup,
Hair, AI Art), Effects (Blur Tool, Fisheye, HDR, Vignette, Light Hit). Top bar: Home, layers, Download, Settings;
undo / redo appear after the first edit. Adjustments › Light / Color / Details; Crop = Crop &
Rotate + Perspective; Text = Text + Text Bubble.

Not shown: KP-149 (superseded by KP-161), KP-150 (superseded by KP-162), KP-162 (superseded by KP-192), KP-133 (superseded by KP-136), KP-136 (superseded by KP-148), KF-003 (disputed: differs from the PHDM Event sheet, which stands until RD / PM answer), KF-004 (disputed: differs from the PHDM Event sheet (TC-060), which stands until RD / PM answer), KF-005 (disputed: differs from the PHDM Event sheet (TC-054), which stands until RD / PM answer), KF-010 (disputed: the sheet lists Push_View_Click for a notification tap with push_type and push_source)

<!-- knowledge hash: b18f1f11ce18a92a -->

# Domain knowledge for phd/event-tracking (android), for analysis

## rule

### KP-012 Android has one paid mode: VIP = Pro = paid user (android, authority team, unverified)
VIP, Pro and 「paid user」 in any PHD Android spec name the same Android VIP mode, not tiers; a naming difference is
never an undefined entitlement. Prices and the out-of-credits path still come from each feature's spec.

### KP-014 AI Exposure is paid-only (android, authority team, unverified)
Free user taps the entry → 「Upgrade to VIP」 dialog → Upgrade opens IAP (no Try Before Buy). Paid user → 「Try it」
dialog → Try it opens the feature screen (not Generate). No purchase needs to be completed; prices unchanged.

### KP-015 Mine refreshes entitlement after buying Premium (android, authority spec, unverified)
After buying Premium, Mine's entitlement styling updates when the user returns to it.

### KP-016 A one-time free trial is consumed at once (authority spec, unverified)
After the free use, returning shows the paid Generate, never 「1 Free Trial」 again; on entry the CTA never flashes
the paid price before showing Free Trial. Seen on AI Hairstyle, AI Expand (Android) and iOS Creative Studio.

### KP-017 Credit Detail lists every AI use with feature name and amounts (android, authority team)
After the Generate flow of any credit-using AI feature ends, Buy Credit › Detail (top right) lists the use under the
right feature name with the credits deducted and any refunded, amounts correct. Check the Detail entry, not only the
balance; a refund is required only when one happens.

### KP-018 Credit Auto Pass keeps its own name in the Detail (android, authority spec, unverified)
Credit Auto Pass shows its own name in the credit detail, never 「Yearly Credit Bonus」 (server-side copy).

### KP-019 A burst of Generate taps charges once (android, authority spec)
Once the first Generate is accepted, further taps are blocked until the job takes over, including the gap before the
loading indicator appears: one charge, one result (seen on AI Expand).

### KP-020 Blue credit button opens Buy Credit (android, authority team)
AI features show a blue button holding the current credit balance and a [+]; tapping it opens the Buy Credit page.
The balance shown must match the account's.

### KP-021 Premium chat quota is higher, not unlimited (android, authority spec, unverified)
Premium chat copy promises a higher chat quota under normal server conditions, never 「unlimited」. No fixed number is
the rule (30 appeared once): do not assert one.

### KP-024 Finished AI images save to their feature tab (android, authority team, unverified)
Every credit-deducting AI feature that finishes an image Generate saves the result to My AI Artwork automatically,
under that feature's own tab. Images only (not video, failed or unfinished jobs); tab names and order are not set here.

### KP-025 AI Exposure results go to Recent and the AI Exposure tab (android, authority team, unverified)
A finished Generate is saved to My AI Artwork › Recent and › AI Exposure whether or not [V] brings it back to
Adjustment; no jump to Artwork is required. Artwork entry: Launcher › AI Photos › My Artwork (top right). Not
extended to other features.

### KP-026 History button opens the feature's Artwork tab (android, authority team)
Some AI features have a History button (a sheet of paper with a clock at its bottom right); tapping it opens My AI
Artwork with that feature's own tab selected. Only where the spec draws the button.

### KP-027 New features' works reach Recent (android, authority spec, unverified)
A new feature's works appear in Recent when the feature is meant to (Headshot V3 fix).

### KP-028 Empty Artwork filter shows Nothing yet (android, authority spec, unverified)
An Artwork filter with no matching item shows 「Nothing yet」 (e.g. Group Shot with videos only, Photo filter).

### KP-029 Long-task tiles and completion notifications (android, authority spec)
Processing tiles of long tasks show the source thumbnail. Long video jobs (Cinematic Reel Creator, Group Shot video)
send a completion notification whose title, message and deep link open the right page. On 20.20.0 Image to Video sent
「Image To Video Ready!」 about 90 s after Generate while the job ran 12 more minutes, and none at the end: a defect
(ISS-ART-04; the closed PHA262026-0090 came back), not a change of rule.

### KP-030 Saved output matches the last preview (android, authority spec, unverified)
The saved file matches the preview the user last saw (e.g. Collage pinch-zoom).

### KP-032 Features opened from Edit Room get the edited image (android, authority spec)
Opening a feature from Edit Room carries the current edited image, not the original file (Cinematic Reel Creator,
AI Headshot).

### KP-033 Banners and deep links preselect the linked style (android, authority spec, unverified)
A banner or deep link opens the feature with the linked style, type and category selected and the style scrolled
into view.

### KP-034 Discover tip bubble lifecycle (android, authority spec, unverified)
The bubble disappears for the session once Discover is opened, shows again on later launches until 「Use this
template」 is tapped once, then never again. Seen-tutorial, entered-feature and completed-key-action are three
different onboarding states.

### KP-035 AI Replace: reference image or prompt enables Next (android, authority spec, unverified)
With source and mask done, a reference image or a prompt enables the next step; with a reference image the prompt is
optional.

### KP-036 A custom prompt reaches the generator (android, authority spec, unverified)
Input, request and result agree (AI Hairstyle field `user_prompt`), not just that the box takes text.

### KP-037 AI Try-On: no face check on clothing or pets (android, authority spec, unverified)
A clothing reference without a face is accepted. Pet types never run the person check: a dog photo must not report
「No face」.

### KP-038 AI Group Shot photo picking (android, authority spec, unverified)
The first pick is multi-select and Next enables once the template's photo count is picked; changing photos later from
the Photo Picker replaces one at a time. Check slot order and removal. (2026-08-24 update replaces 「always re-pick two」.)

### KP-039 Agent job finished in background shows on return (android, authority spec, unverified)
An Agent job running when the app goes to background shows its result after returning to foreground. The
「thinking」 timing is still open (see the open question on Agent thinking in background).

### KP-040 Crop tabs keep one consistent state (android, authority spec, unverified)
Across Crop & Rotate, Perspective and AI Expand tabs, rotation, preview, crop frame, ratio and tool state stay
consistent; re-entering a tab shows the current image. A ratio stays selected only while the frame keeps it (Rotate /
Flip that resets the frame clears it).

### KP-041 Undo, Redo and Reset (android, authority spec, unverified)
Undo steps back one record; Redo enables only when a redo record exists. Reset's base is the image first shown on
entering the transform screen: enabled only when the preview differs, stays on the current tab, restores image and
options to defaults, and is itself an undo record.

### KP-042 Restored state restores highlight and transform together (android, authority spec, unverified)
Restoring a state restores the button highlight and the real transform together (AI Expand ratio pill and preview;
initial Custom mode drives Reset enablement).

### KP-043 Video Editing template titles keep their look (android, authority spec, unverified)
Cancel, Undo or opacity changes never wash a template title to white / no preset.

### KP-044 Video Editing panels: X discards, V commits (android, authority spec, unverified)
X discards everything changed in the panel; V commits; the two must differ. Not every video panel was rechecked.

### KP-045 Audio Range Select close target (android, authority spec, unverified)
Video Editing › Audio Range Select: closing returns to the audio panel when a track exists, else to the picker; X and
system Back behave the same.

### KP-046 Try-On / Hairstyle Back keeps the style (android, authority spec, unverified)
Back after generating keeps the previous style and any reusable reference image; importing a photo does not reset
the category to All. Create More keeping the whole session is an open question.

### KP-047 Masks survive returning from Artwork or Store (android, authority spec, unverified)
AI Replace returning from Artwork to edit the mask shows the red mask; VHS / Glitch returning from Store keep a
working mask.

### KP-048 Arabic may keep Western digits (android, authority spec, unverified)
Arabic UI may show digits 0–9 (Quick Actions sliders align with iOS, `Locale.US`, decided 2026-05). Do not fail
Arabic for Western digits.

### KP-049 Localised strings keep their placeholders (android, authority spec, unverified)
Translations keep the platform's placeholders, types and argument count (`%1$s` on Android); a wrong placeholder
crashes the screen.

### KP-050 RTL mirrors layout, not only text (android, authority spec, unverified)
Bubbles point at the real button; prompt text leaves room for its buttons; slider drag matches the effect (Skin Tone,
AI Relight); lists and toolbars stay in bounds and scroll (Blender, Mosaic); measured views keep a size (ID Photo);
text and icons stay centred.

### KP-134 Android Adjustment Undo switches the tab (android, authority spec, unverified)
In the Android Adjustment room, Undo / Redo switches to the Light / Color / Details tab of the value it undoes or
redoes. Whether the iOS single Adjustment room does the same is not stated (Batch Editing iOS Q-18).

## decision

### KP-051 AI Group Shot accepts pets: no face check (android)
Group Shot supports people or pets; face detection was skipped on purpose. No blocking dialog for a
photo with no person.

### KP-052 Character Motion Swap shows plain Generate until ready (android)
While content or selection is not ready the button shows just 「Generate」. Do not expect 「--」 or a fixed price while
the video length is unknown.

### KP-053 Group Shot Create a Video has no extra confirmation (android)
Artwork › 「Create a Video」 looks like Generate and shows the credits; PM skipped a confirmation dialog.

### KP-054 AI Enhance Try First result cannot be applied (android)
Do not expect every trial preview to be savable, nor other features' free-generation semantics for it.

### KP-055 Leaving AI Agent needs no warning dialog (android)
Normal exit; a hint bubble on the History button guides users back.

### KP-056 Arabic translation is decided per string (android)
Translated after PM asked: Blur, Conceal, Presets, Launcher shortcuts, Edit Room feature names. Kept English: Camera
ON/OFF, HD / Ultra HD, some Premium / AI Denoise / AI Deblur / ISO labels. No 「all proper nouns stay English」.

### KP-057 Interstitial localisation is phased (android)
Phase 1 covers the main languages; others stay English for now. Missing MEX / THA / ARA / VIT is not a defect while
Phase 1 holds, nor 「never translated」.

### KP-058 Collage search tags are English for now (android)
Switched to English after a Stage data move broke Arabic / Vietnamese search (to protect iOS GM). Transitional: do
not assert 「local-language search is not supported」.

### KP-059 AI quality issues are open, not rules (android)
AI Enhance adding people, AI Headshot cropping the head or keeping the background, AI Face Swap lower resolution, AI
Replace mask residue ≈ 3 % (Postponed). File only with evidence on the tested build.

### KP-060 AI Enhance waiting time is a limit (android)
≈ 48 s average was accepted; the fix improved the waiting cursor (iOS mentions ≈ 1 min). Judge the waiting UI, not
a duration.

### KP-061 Daily Bonus limits are not fixed (android)
Stage allows up to 3 products per member per day; a UUID used 3 times a day can still log in. No firm limit.

### KP-062 Group Shot result BGM may differ from the preview (android)
Handled by CMS `audio_setting_toServer=none`; vendor mode under review.

### KP-063 Share targets depend on region and installs (android)
TikTok share to a store item unavailable in the region is still open; Discover author links open the Instagram
profile from CMS `social_media_link`. No 「shown in every country」 default.

### KP-064 Prompt length limits are per feature and model (android)
Values at the time: AI Replace 500 characters (20.13; was wrongly 101); AI Creative Studio 5000 (20.13, set in code
while XML capped 600); Image to Video Pixverse V6 `promptCharLimit` 2000 characters.

### KP-065 AI Try-On custom prompt price (android)
Custom prompt cost 3 credits on 20.13, not 6. Version-bound; depends on the real mode.

### KP-066 Video length rounds up to whole seconds (android)
AI Video Try-On / Character Motion Swap display length with `ceil()` to match billing. Not 「always round down」:
check Trim time, UI and price at the boundary.

### KP-067 Image to Video no longer has Duo (android)
Duo was removed; templates from Discover default to Single.

### KP-068 1600 px is a repro condition, not a cap (android)
The large-photo path (long edge > 1600 px, full-resolution stack) was the ticket's repro condition, not a general
resolution limit.

### KP-069 Undo granularity on 20.17 (android)
Tab switch and Reset make records; button actions do, except Perspective selection-only changes; Crop / Perspective
sliders record on finger-up with a changed value.

### KP-070 Stage timings are not an SLA (android)
AI Expand took 1 min 48 s on Stage vs ≈ 17 s on Production; an RTDN account hold of 「76320 days」 = 53 × 1440 Stage
time scale. Not values to assert. Test Server waits also differ by day or device: AI Hair Color's Soft Black template
took 34–36 s (Pixel 8a, 2026-11-20) against 16.2 s (S23, 2026-11-17), same build 90201901.

### KP-135 Photo guide heading is 「Recommendation」 in every AI feature (android, authority team)
The guide shown before the photo picker uses the app-wide heading 「Recommendation」. Its recommend / avoid items
change per feature, and the picker's first tab shows the album name, which changes by itself. Do not file the
heading, the items or the tab name as differing from the spec.

### KP-178 Android does not follow iOS's source-photo NSFW check (android)
PM decided PhotoDirector Android does not add the source-photo NSFW check iOS 20.16.6 has in AI Art, AI Creative
Studio, AI Glow Up and AI Background. That the source photo is still accepted (KP-176) is not a bug: those bugs are
reported OK per PM, and no row asserts a source-photo rejection on Android.

### KP-186 In delete mode a tap outside the photo strip exits delete mode (by design) (android)
With delete mode on in the Batch Edit Room, a tap anywhere outside the photo strip, on a dimmed control or a blank
area, only exits delete mode; it is not a bug. Assert that the tap exits delete mode, not that a dimmed control does
nothing. A dimmed control's own action is reached only after delete mode is off (✕ in a feature room: KF-009 of
batch-editing-phase2).

## risk

### KP-071 PHD regression matrix (android, unverified)
Vary the entry, first use vs re-entry (cold start, tutorial shown / skipped, Create More), the AI input (preset,
prompt, reference, person, pet), lifecycle (background while thinking / generating, re-creation), geometry (large,
very wide, Crop → Save), operations (X, V, Back, Undo, Redo, Reset, rapid taps), entitlement, Artwork filters, locale,
device, Stage / Production and CMS state.

### KP-072 Every entry is its own path (android, unverified)
Each entry brings its own photo, style, category, tutorial state and back path: AI Replace lost its top toolbar only
via Edit Room → Artwork → Edit Room.

### KP-073 Photo identity drives picker re-selection (android, unverified)
Edit Room images with id 0 / -1 were not ticked in the Photo Picker (AI Agent, Group Shot): check id mapping.

### KP-074 Tutorials and cold start change init order (android, unverified)
Try-On with 「Don't show again」 put a pet style in the wrong tab; Creative Studio cold-started from a deep link
crashed before data loaded. Cover tutorial shown, skipped, cold start and data loaded.

### KP-075 Refactors move navigation (android, unverified)
AI Replace became its own Activity and an old notification path via Edit Room showed black: re-walk notification and
deep-link paths after a feature moves.

### KP-076 Selection state leaks across features (android, unverified)
After AI Replace uploaded a reference, Text Bubble / Text / Sticker added it as Add Photo: 「after using another
feature」 is its own precondition.

### KP-077 Inspirations obey the model too (android, unverified)
Official inspirations were too long or hit content checks; one truncated by an old model looked user-edited
(「Use Another Inspiration」).

### KP-078 Sub-types keep their own selection (android, unverified)
AI Hairstyle My Style shared one GUID across Photos / Prompts; a preloaded inactive tab overwrote the selection, so
Generate was wrongly disabled or enabled.

### KP-079 Video features share Trim and take different media (android, unverified)
Motion Swap and Video Try-On take a photo and a video (guides must name the right one); AI Anime Video, Video Try-On,
Motion Swap and Cinematic Reel Creator share Trim / Continue, so one missing module breaks all four.

### KP-080 Image and mask must align (android, unverified)
AI Removal failed on 2560×909: the scaled mask rounded to another ratio. Vary very wide images and edge masks.

### KP-081 Price follows the real mode (android, unverified)
Prompt vs reference image must be told apart before action and style ids are picked: check the price per mode.

### KP-082 Large photos have two stacks (android, unverified)
Crop / Perspective committed only the thumbnail stack, so Save used the uncropped original: chain geometry →
Adjustment → Save and check the file.

### KP-083 Back must find real resources (android, unverified)
Create More from Artwork deleted the original's video; Try-On deleted the reference, then showed Network error on redo.

### KP-084 Temporary mask is not the output (android, unverified)
A visible mask while editing is required; residue in the result is a quality issue. Judge them separately.

### KP-085 IAP visibility needs the whole entitlement (android, unverified)
The shop entry and new-user offer bubble used different checks; the shared subscribe dialog (AI Expand, Image to
Video, Hair Volume) crashed from AI Expand → Credits → Subscribe.

### KP-086 Agent turns: completion is not success, and once only (android, unverified)
A session holds history and jobs; a turn is one send and its replies. `final_state=block`, error 0 and no outputs
showed only a generic error; a native agent initialised twice wrote `turn_complete` twice (duplicate replies).

### KP-087 Agent foreground resume (android, unverified)
History load waited on a destroyed native agent and blocked events: vary background while thinking and generating.

### KP-088 Work type is not job type (android, unverified)
Long-task images filtered as error packs hid Headshot images; Headshot V3 became a short task to reach Recent.

### KP-089 Taps right after opening a pack (android, unverified)
Taps within 800 ms of opening a pack were swallowed; fixed with a wait indicator.

### KP-090 Display size is not resolution (android, unverified)
512×512 Image to Video works looked tiny (fit mode); Face Swap resolution is separate. Check the file's pixels.

### KP-091 Mute state survives template switches (android, unverified)
Group Shot mute state must survive template switches and MediaPlayer re-creation.

### KP-092 Generated is not saved (android, unverified)
Group Shot 「returning to Recent」 after Save was a native audio crash: check the file exists and opens.

### KP-093 Built-in and CMS both supply content (android, unverified)
CMS supplies banners, names, translations, templates, categories, style GUIDs, inspirations, samples, audio settings,
tags and navigation, and the app has built-in copies (AI Agent icons needed both): vary light / dark, first launch
offline.

### KP-094 Language and content version (android, unverified)
APIs carry lang and contentVer / metaDataVer; a new-tag fix needed a new tag GUID and an eTag reset. Vary a language
switch with a warm cache.

### KP-096 Collage search indexes must agree (android, unverified)
Metadatas (tags), contents and indexdocs must agree per language.

### KP-097 Background and Activity re-creation are separate tests (android, unverified)
Motion Swap lost its model list after re-creation (Don't keep activities); a language change destroys the Activity
(IAP on a detached fragment crashed).

### KP-098 System Back on every screen (android, unverified)
SDK 36 Predictive Back broke onBackPressed paths (Blur Tool black, Edit Room exiting to Launcher).

### KP-099 Edge-to-edge and keyboard (android, unverified)
On Android 15 the AI Agent prompt sat under the keyboard, and a keyboard listener stopped the Image to Video model list
scrolling.

### KP-100 Foldables unfolded (android, unverified)
Fold7 unfolded: prompt boxes, bottom sheets, Task Center, Credits pack and Mosaic preview had height or reach problems.

### KP-101 Long strings (android, unverified)
NLD, IND, PLK, ESP, PTB, RUS: check readability and reach (padding, centring, scrolling, toolbar tabs), not just that a
translation exists.

### KP-102 View reuse and async loads (android, unverified)
A reused cell showed the wrong AI Agent icon; a Camera filter crashed on a null template name. Wrong visuals are not
always wrong CMS data.

### KP-103 Mixpanel by feature and entry (android, unverified)
`Monetize_Subscription_Appear` carries `feature=ai_video_try_on` / `ai_enhance_advanced`; Artwork single Save must
send the real item. Single and multi-select download are both paths.

## question

### KF-016 Which is_no_credit does a short balance send? (android)
Monetize_Subscription_Appear from AI Hair Color's Generate sent is_no_credit false with a balance (5) below the price
(6); Reel Creator's Generate with too few credits sent is_no_credit true with iap_trigger_by 「Credit dialog」. Ask RD
which the sheet means before asserting either.

### KP-113 Create More keeps inputs? (android)
UX proposal to keep source and category (Try-On, Image to Video), NewCreated. Not the same as Back keeping the style.

### KP-114 Open UX proposals with no decision (android)
Repeated 「Custom」 names in AI Background; what belongs in Mine; whether Edit Room shows lock / crown / credits up
front; no clear 「saved」 confirmation; a whole-collage preview; whether switching stock tabs clears the search text;
the order of AI Photos features.

### KP-115 Retry CTA after Undo (android)
Shows 「Retry 2 credits」 that does nothing; final meaning not decided.

### KP-116 RTDN notification conditions (android)
Cancelling an annual free trial, or one of two subscriptions: no formal decision.

### KP-117 AI Exposure Artwork tab ticket (android)
The ticket expects its own tab (NewCreated); the user's later rule (Recent + AI Exposure tab) already states it.

### KP-118 Agent thinking in background (android)
Returns with Network error; Assigned, not covered by the closed foreground-resume fix.

### KP-119 Language switch refresh (android)
Banners and Image to Video samples not updating after switching language. Seen again on 20.19.5: after an app-language
change back to English the Launcher hero banner kept its German text 「Collage mit einem Wisch」 until the next relaunch.

### KP-120 ID Photo cutout cancel (android)
Eraser X changes the cutout background; Assigned, no root cause.

### KP-121 Device and emulator sightings (android)
Camera frame missing, ID Photo black after cancelling Makeup, Reshape stuck after purchase, LDPlayer video formats and
Agent replies: one-device or emulator sightings, not general rules.

## howto

### KP-112 Reading an old ticket (unverified)
Read the latest discussion, RD root cause and last QA recheck before the original Expected Result. Closed needs its
close reason; Propose Won't Fix is not permanent; RDResolved has no QA close yet. A fix's regression covers the
original path and the scope RD names.

### KP-140 Mixpanel and UMA events are written to logcat (android)
PhotoDirector Android logs every Mixpanel event to logcat under the tag 「[PHD-A][Mixpanel]」: an event with
parameters as 「<Event>:{json}」 (e.g. 「ImageToVideo_Result_Generate:{…"model":"Model_Kling-2.6","from":"artwork_reuse",…}」),
one without as 「logEvent name=<Event>」, and the entry source as 「[setCurFrom] from = …」. Each event is logged again,
same name and JSON, under 「[PHD-A][UMA]」; tag 「UMAAgentHelper」 adds UMA-only records (「[UMA] Send --> recordEvent
name=Launch_PHDA」, 「landing_view」, with buildVerName, purchasedMode, SR) and the 「UMA server url = …」 in use. A logcat
capture (`device-android.ts … logcat start` / `pull-logs`, or `adb logcat -s "[PHD-A][Mixpanel]:I" "[PHD-A][UMA]:I"
UMAAgentHelper:D`) is therefore the event log for tracking rows. After `pm clear` they are off until 「Test server」 is on (KP-155).

### KP-181 Adjustment slider scales (Batch Edit Room) (android)
The tool is labelled 「Adjustments」. Exposure is EV: progress 0–880, label −4.0 … +4.0, non-linear (528 = 「0.48」,
540 = 「0.6」, 572 = 「0.92」; a tap at +30 % of the half range reads 「1.07」), so a row's 「Exposure +30」 means any
visible Exposure change. Contrast / Saturation 0–220 with a dead zone round the centre (above it label = progress −
120); Sharpness 0–100 linear; HSL Hue 0–220 (140 = 「(20)」). A thumb drag makes one Undo step per finger-up; setting
a Light slider directly (`setval`) shows the label but makes no Undo step (HSL ones did), so use thumb drags.

## quirk

### KF-015 general_failed cannot be forced from the phone (android)
Airplane mode before Generate gives 「Network Error」 and sends no GenAI_Feature_Generate or Generate_Status; after the
request the job still succeeds (KP-163). A general_failed status needs a server-side fault, not the phone's network.

### KP-141 The app follows the phone's theme, and a theme switch drops the open page (android)
PhotoDirector Android follows the phone's dark / light theme. Switching the phone theme while a page is open (seen on
Image to Video's Save & Share) recreates the app on the Launcher's AI Videos tab and the page is lost; a dark / light
comparison opens the page again after the switch.

### KP-184 「Don't show again today」 keeps one date, compared for equality (android)
The Delete Confirm Dialog's 「Don't show again today」 stores only the date it was ticked on: a tick on a later date
replaces the earlier one, and the dialog shows on any other date, earlier ones included (ticked on Dec 22, ticked
again on a moved clock Dec 23, back on Dec 22: shown again). To see the dialog after a tick, move the clock one day
ahead (KP-143); a Free user's launch on the moved date may first open the yearly subscription offer page (Back closes it).

### KP-187 No neutral input makes an AI task fail (android)
Ways tried to get a failed task in My AI Artwork, none worked: AI Headshot rejects a no-face photo before submit
(「No face detected.」); AI Glow Up on an all-black 1024² photo generated a face (2 credits); the Image to Video picker
rejects a 24×24 or 2400×80 JPEG (「This file format is not supported.」) and a 3000×400 one (aspect-ratio message);
cutting the network does not fail a sent job (KP-163). Use a failed task already on the account, or moderation input.

## fact

### KF-001 User properties are not events (android)
User properties (theme, notifications, plan…) send no UMA event: they appear only as 「MixpanelAgentHelper
setUserProperties」 lines, on a launch after a value changed. Check them there, after a relaunch.

### KF-006 A Pexels stock photo is logged as unsplash (android)
A photo from the picker's free Pexels source (KP-166) is logged used_stocks 「["unsplash"]」; Getty / iStock is the
Premium source.

### KF-007 Discover (UGC) items and their events (android)
With the Discover tab shown (KP-159) its items log UGC_Content_Appear for ai_creative_studio, ai_try_on,
character_motion_swap and image_to_video; generating from one logs GenAI_Feature_Generate from 「Discover」, a value
not in the sheet's from list.

### KF-008 AI Edit Agent trigger_source by user state (android)
AIEditAgent_Dialog_Appear: an Android Premium user past the daily chats sends 「pro_plus_user_free_chats_exhausted」
(Android has only Pro; the sheet's note says so); a Free user past the 3 lifetime chats sends
「free_user_free_chats_exhausted」 whatever the balance. 「credits_insufficient」 needs a user with chats left
(Premium) and a balance below the request's cost (KP-162).

### KF-009 Rating dialog events (android)
The two-button dialog (KP-173) sends RatingDialog_Appear {}; 「Not Now」 sends RatingDialog_Tap star 「0」, 「Totally!」
star 「5」. There is no feedback box, so RatingDialog_ResponseFeedback cannot be produced on Android.

### KF-012 AI Replace and AI Headshot events (android)
Replace_More_Generate is sent when 「Replace More」 is tapped (prompt_artwork / ref_image_artwork), before any
Generate; with no result page (KP-168) prompt_resultpage and Replace_GenerateMore_Generate are unreachable. An AI
Headshot generation sends AITryOn_Generate_Status with the headshot style.

### KF-013 Swipe Collage sends only its Save event (android)
Editing a Swipe Collage sends no tracking; only SwipeCollage_Result_Save at Save.

### KF-014 VIP Benefit sends only VIPBenefit_View, once a session (android)
The VIP Benefit page is a Premium user's Mine tab. It sent VIPBenefit_View on the first open of the session only;
scrolling to the bottom, a banner's media and 「View more features」 sent no VIPBenefit_* event.

### KP-156 「Remove AIGC Watermark」 is on after install and free to toggle (android)
A fresh install (or `pm clear`) has Settings › 「Remove AIGC Watermark」 on; a Free user turns it off and on with no
paywall. The only Settings paywall found is Image Quality › Ultra HD / Maximum (「Use Ultra HD」).

### KP-160 Where a Free user meets the Premium page on Android 20.19.5 (android)
Paywalls open on the action, not on save. VIP-locked for Free (Premium page or 「UNLOCK TO VIP」): AI Removal's ✓
(Remove itself runs), AI Enhance apply, AI Enhance Advanced (an 「Unlock Pro Premium」 dialog, no generation, no
charge), AI Exposure (an 「Unlock AI Features」 dialog; KP-014 names it 「Upgrade to VIP」), Quick Actions (Auto),
AI Glow Up, premium filters / stickers on ✓, premium AI Hair Color colours and Reel Creator on Generate, Swipe
Collage premium background / sticker / frame on the tap and a premium template on ✓, AI Background crown styles
(「Sunset Beach」) on Generate. Closing a Premium page never showed the 「Wait, don't leave」 dialog for this user.

### KP-161 Credit costs seen on Android 20.19.5 (android)
AI Scene 1; AI Art, AI Expand, Hair Volume, AI Glow Up 2; AI Hairstyle, AI Hair Color, AI Replace, AI Group Shot
image, Advanced Enhance 6; AI Creative Studio template 6–8; AI Exposure, AI Headshot 8; AI Background 9; Image to
Video 5 s Standard and Group Shot video 20; AI Anime Video packs 40 / 80 / 120; Reel Creator 48–90. Removal 2 on
Premium (ObjectRemovalV2); nothing for Standard Enhance or a Removal with PRO (Gen AI) off. Version-bound: check the ledger.

### KP-163 Cutting the network after Generate does not cancel an AI job (android)
Airplane mode on before Generate: 「Network Error」, no charge, no job. On once the request is sent: still charged,
the server finishes the job, and the result reaches My AI Artwork when the network is back; no failure, no refund.
AI Headshot: Wi-Fi cut 0.3–4.8 s after Generate still gave 「Network Error」 (no task); cut at 6 s the task finished.
Seen on AI Creative Studio and AI Headshot; a forced failure needs another way (KP-187).

### KP-164 Credit-center tasks pay when the share sheet opens; the daily bonus is claimed only there (android)
The credit center is Mine › gift icon (TaskCenterActivity). 「Share Artwork」 +1 and 「Invite Friends」 +2 are paid as
soon as the Android share sheet opens, even when it is cancelled; YouTube +2 and Instagram +2 pay after the app is
visited. The daily bonus (3 credits, valid 1 day) is claimed only there; Mine and the credit shop have no claim control.

### KP-166 The photo picker's Stock tab has Getty / iStock and Pexels (android)
In the Collage and Batch Editing picker, Stock has two sources: Getty / iStock (every photo crowned, Premium) and
Pexels (free). For a Free user a Getty / iStock pick opens 「PhotoDirector Premium」 at once, before anything is applied
(Monetize_Subscription_Appear, room media_picker; seen in Batch Edit's Background Art room); a Pexels pick applies.

### KP-168 AI Replace results go straight to My AI Artwork (android)
An AI Replace generation shows no result page: it lands in My AI Artwork as 「Processing…」, so anything on a result
page (Generate More) is unreachable; Replace More is reached from the item in My AI Artwork.

### KP-170 Android 20.19.5 has no Image Fusion, Face Swap or AI Sketch entry (android)
No Image Fusion, Face Swap or AI Sketch / Cartoon / Anime entry on the Launcher or in AI Photos; anime and cartoon
looks are AI Art styles (feature artistic_avatar). AI Headshot has one Generate and no pack choice. AI Scene in AI
Photos opens the same room as the Edit room's AI Scene and generates on tapping a style.

### KP-173 The Android rating dialog has two buttons and no stars (android)
「Rate Us」 / 「Your photo looks perfect! Enjoying PhotoDirector?」 with 「Not Now」 and 「Totally!」: no star picker and
no feedback box. 「Totally!」 opens the app's Google Play page. It appeared by itself on the Save & Share page after
an Edit Room save (once the 2nd save of a session, the 1st having shown the Premium page).

### KP-176 Android 20.20.0 has no app-side NSFW check on the source photo (android)
AI Art, AI Creative Studio, AI Glow Up and AI Background accept an explicit source photo. AI Art logs
`ArtisticAvatar_Generate_Status` succeed then `nsfw_failed` and shows 「Please Try Different Content」; AI Background
gets provider moderation error 4002 and shows 「Unsuccessful, please try again. Credits refunded.」; Creative Studio
and Glow Up generate (the Glow Up result stays nude). Whether this is a bug: KP-178.

### KP-177 AI Glow Up warns on a small or blurry face but lets you go on (android)
On a photo whose face is too small or blurry, AI Glow Up shows 「Please choose another photo — face too small or
blurry」 with 「Continue Anyway」, which goes on with the same photo.

### KP-183 Batch AI Enhance: one confirmation, no credits (android)
AI Enhance in the Batch Edit Room asks once, 「Enhance 4 photos?」 / 「Processing takes a moment and cannot be canceled
once started.」 (「Start」), then enhances every photo of the batch; 4 photos took 29 s. It charges no credits (772
before and after) and the saved result is not C2PA-signed (`usedGenerativeAi=false`).

### KP-188 AI Headshot results go straight to My AI Artwork (android)
AI Headshot (8 credits, Premium) shows no result page: Generate opens My AI Artwork on the AI Headshot tab with a
「Processing…」 tile, and the job finishes in about 25–50 s. Like AI Replace (KP-168).

### KP-190 Failed tasks in My AI Artwork show 「View Detail」 (android)
A failed job keeps its thumbnail and shows 「View Detail」 where a finished work shows 「Expires on」. The tile or
「View Detail」 opens 「An Error Has Occurred」 「The credits have been refunded. Modify the prompt or image, and then
try again.」 with 「OK」. Which failed task the QA account holds is in the feature's `fixtures.md`, not here.

### KP-192 AI Edit Agent chats, limits and costs on Android (android)
A Free user has 3 Edit Agent chats in all, each image request charged 7 (S23: 402 → 395 → 388 → 381); the 4th Send
opens 「Free Chat Limit Reached」 whatever the balance. A Premium user's requests, image requests included, count toward
a daily limit (30 on the Test server, 2026-12-14 and 2026-12-22; KP-021: do not assert a number), then 「Today's AI
Chats Are Used Up」 「They'll refresh tomorrow…」 (OK; event AIEditAgent_Dialog_Appear trigger_source
pro_plus_user_free_chats_exhausted); the refused request charges nothing. An image request is charged at once with no
cost dialog: 7 on 20.20.0 (6 on 2026-11-25); a video shows a cost dialog, 4 credits per second. Lifting the limit: KP-193.

### KP-197 AI Edit Agent suggestion chips on Android 20.20.0 (android)
A GAI chip does not send: its tap puts the chip's full prompt in the composer and the user sends it with the arrow. A
room chip (server value 「iris-action://open-edit-room?tool=<room>」: beautify, filter, wire_removal…) opens that room
at once. The room section's title comes from the reply as a button item 「iris-action://section-header」 (its label
may be untranslated, 「用其他工具編輯」); a reply without it shows the room chip under the GAI section's title. At most
4 chips are shown.

## term

### KP-001 PHD feature areas (android)
Home and discovery (Launcher, AI Photos, AI Videos, Discover, Mine), photo editing (Edit Room), portrait, photo
generation (Creative Studio, Try-On, Hairstyle, Headshot, Face Swap, Group Shot), AI editing (Replace, Removal,
Expand, Enhance, Exposure), video (Image to Video, Video Try-On, Motion Swap, Cinematic Reel Creator), works and
business (My AI Artwork, Credits, Credit Auto Pass, IAP, Task Center, RTDN). Not a full catalogue.

### KP-002 Code names in code and logs (android)
「Creative Lab」 = AI Creative Studio; 「CineStory」 = Cinematic Reel Creator; 「AI Editor image ID」 = the Edit Room
source image id.

### KP-003 Image being edited (android)
The bitmap Edit Room has composed so far, not the original file URI.

### KP-004 Source image vs reference image (android)
Source = the photo being changed; reference = clothing or replacement content. Face checks for a person photo do not
apply to a clothing reference.

### KP-005 Template / Style (android)
Preset content and the chosen style: GUID, category and generation settings. Not the same as the custom-prompt or
reference-image modes on the same screen.

### KP-006 Inspiration (android)
A suggested prompt from the content service; still bound by the chosen model's length and content checks.

### KP-007 Task / Pack (android)
Implementation names for a generation job and a collection of works. Image vs video is not the same as short vs
long task.

### KP-008 My AI Artwork (android)
The library of jobs and results. Recent, the feature tab and the Photo / Video filter are separate dimensions.

### KP-009 Credits and subscription states (android)
Credits = balance and bonus sources; subscription = entitlements. Premium, Credit Auto Pass and a one-time free trial
are three different states.

### KP-010 Built-in vs CMS content (android)
Many icons, banners, templates and tags exist both in the app and on CMS; either can be the stale one.

### KP-198 Body Tuner (was Body Reshape) (android)
The Edit Room's Portrait › Body Reshape room is now named 「Body Tuner」: the same room. Older entries and specs (KP-126,
KP-128, iOS 20.15) say Body Reshape.

Not shown: KP-149 (superseded by KP-161), KP-150 (superseded by KP-162), KP-162 (superseded by KP-192), KP-133 (superseded by KP-136), KP-136 (superseded by KP-148), KF-003 (disputed: differs from the PHDM Event sheet, which stands until RD / PM answer), KF-004 (disputed: differs from the PHDM Event sheet (TC-060), which stands until RD / PM answer), KF-005 (disputed: differs from the PHDM Event sheet (TC-054), which stands until RD / PM answer), KF-010 (disputed: the sheet lists Push_View_Click for a notification tap with push_type and push_source)

<!-- knowledge hash: f0cada944cc99147 -->

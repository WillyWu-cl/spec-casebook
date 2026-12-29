# Generate and credits

## KF-005 Short of credits on Free, Generate opens the Pro paywall
- kind: fact · platform: android · use: analysis, run, ebug · tags: credits, paywall, tier, free
- source: Reel Creator AI Transition Android run 2026-12-04-r1-full O-7 (R1-c, TC-059; which page is intended is not in the spec, for PM); Reel Creator Opus Android run 2026-12-07-recheck-questions O-1 (Travel Recap, 77 < 90; inbox I-067); Reel Creator Opus Android run 2026-12-10-mui (Free, every Generate opened the paywall); Reel Creator AI Transition Android run 2026-12-10-mui (every Generate opened My Credits, tier not recorded); Reel Creator AI Transition Android 2026-12-15-r6-full TC-059–061; Reel Creator AI Transition Android run 2026-12-16-r7-full TC-059 – TC-061; Reel Creator AI Transition Android run 2026-12-10-r3-full R9-c TC-059, TC-061, TC-132 (Selfie Shake ◆36, balance 25) · verified: 17.0.0 build 2612081 (2026-12-10); 17.0.0 build 2612101 (2026-12-16)

With too few credits (41 < 54) 「Generate」 on a Free account opens the 「PowerDirector Pro」 subscription paywall; on Pro
it opens My Credits or, on Stage 2612101 at 74 and 30 < 90, the 「Christmas Special」 credit packs directly. The paywall's ‹ (`[AID]IAP_Back`) returns to the preview page with the picked
media kept, no task and no charge. Note the tier with every short-of-credits result.
On 2612081 the paywall read NT$1190/Year, NT$240/Month; system Back returns as ‹ does.

## KF-006 A generation can be refused as a content violation and pass on retry
- kind: quirk · platform: android · use: run, ebug · tags: generation, failure, moderation, refund, logs
- source: Reel Creator AI Transition Android run 2026-12-04-r1-full O-10a (R1-d, TC-091, ISS-RCAT-11; inbox I-064); Reel Creator AI Transition Android run 2026-12-11-r2-full TC-084 (Travel Recap refused once, +90 at once, retry generated; inbox I-193); Reel Creator AI Transition Android run 2026-12-15-r5-full O-6, TC-054 (ApplyFail refunded after ~15 min); Reel Creator AI Transition Android run 2026-12-16-r8-full O-5 (ApplyFail refund) · verified: 17.0.0 build 2612101 (2026-12-16)

A Travel Recap task ended after ~3.5 min with 「View Details」 and 「Try Different Content / Credits have been refunded. Your
content may violate our terms of service…」 on photos that generated before and again on retry; logcat has only
`applyEffect status: Error null`. The ledger shows 「Generation failed, credits returned +90」. Retry once before
treating it as moderation (compare KP-120).
Not every server failure reads so: on 2612101 a Memory Quest task with task cache ApplyFail was refunded +70 only
~15 min later, and its 「View Details」 showed only 「Need Help?」 (Not now / Send Feedback), no reason (ISS-RCAT6-01).
R8 confirmed the same dialog with a −90 charge at 16:44 and +90 refund at 17:01 (DRA262612P0216).


## KF-007 An AI Transition result shares to Shorts, YouTube, TikTok, Facebook and More
- kind: fact · platform: android · use: analysis, run · tags: result, share, quick-actions · authority: observed
- source: Reel Creator Opus Android run 2026-12-07-recheck-questions O-4 (Travel Recap result, beside TC-072; not judged against a spec there); Reel Creator AI Transition Android run 2026-12-15-r5-full TC-077 (Micro Cinema result; corrected: 「Shorts」 now first); Reel Creator AI Transition Android run 2026-12-16-r7-full TC-072, TC-077; Reel Creator AI Transition Android run 2026-12-10-r3-full O-2, TC-050, TC-076 (2612081: YouTube, TikTok, Instagram, WhatsApp, Facebook, More) · verified: 17.0.0 build 2612041 (2026-12-07); 17.0.0 build 2612081 (2026-12-10); 17.0.0 build 2612101 (2026-12-16)

The result page of an AI Transition (photo template) reel has a 「Share to」 row of Shorts, YouTube, TikTok, Facebook, More
(2612041 showed no 「Shorts」; 2612101 Micro Cinema does), and
「Quick actions」 with a fifth button 「Add Sticker」. A 「Photos & Videos」 reel's result is specified differently (Shorts,
Youtube, TikTok, IG Reels, Instagram and four quick actions), so read each family's result on its own reel.
Earlier, on 2612081 (2026-12-10, A53), the row read YouTube, TikTok, Instagram, WhatsApp, Facebook, More (no Shorts or IG
Reels: DRA262611P0422, DRA262612P0097). YouTube first shows 「Before sharing to YouTube」; Instagram opens the system share
sheet with Instagram targets only; TikTok asks its own photo permission, then opens its editor.

## KF-011 Micro Cinema output follows the input orientation
- kind: fact · platform: android · use: analysis, run, ebug · tags: aspect-ratio, micro-cinema, output, cinematic
- source: Reel Creator AI Transition Android run 2026-12-15-r5-full TC-056 (A55, square photo) (inbox I-255); Reel Creator AI Transition Android 2026-12-15-r6-full TC-056–057; Reel Creator AI Transition Android run 2026-12-16-r7-full TC-045, TC-050, TC-056, TC-057 · verified: 17.0.0 build 2612101 (2026-12-16)

Micro Cinema (Cinematic, 「1 Photo」) has no Aspect Ratio row: a square photo
gave a 1440 × 1440 result. A 756 × 1344 photo gave 1080 × 1920 and a 1344 × 756 photo gave 1920 × 1080.
The spec's default ratio (R-071) is not stated, so pick the photo's
orientation on purpose in any row that checks the output ratio.

## KF-012 The 「Good news!」 notice's View opens the result with a new back stack
- kind: quirk · platform: android · use: run, ebug · tags: notification, navigation, back, recent-task, result
- source: Reel Creator AI Transition Android run 2026-12-15-r5-full O-7, TC-084 (A55; inbox I-256; ISS-RCAT5-02) · verified: 17.0.0 build 2612101 (2026-12-15)

「View」 on Reel Creator's in-app 「Good news! Your Reel Creator task has been completed」 notice opens the result, but ‹
there goes to Recent Task and Recent Task's ‹ to the Launcher Home tab. The card's own 「View」 keeps the stack (result ›
Recent Task › preview pages › Reel Creator Home › entry). Rows that check Back after a generation close the notice
(「Close」) and use the card's 「View」.

## KF-013 Moving source photos can leave blank thumbnails in My Artwork
- kind: quirk · platform: android · use: run, ebug · tags: my-artwork, thumbnail, recent-task, micro-cinema
- source: Reel Creator AI Transition Android 2026-12-15-r6-full TC-085 (I-260); Reel Creator AI Transition Android run 2026-12-16-r7-full TC-085 (sources kept in place); Reel Creator AI Transition Android run 2026-12-16-r8-full TC-085 (I-269) · verified: 17.0.0 build 2612101 (2026-12-16)

After two Micro Cinema source photos were moved, My Artwork showed two empty slots. Glide logged ENOENT for the
original paths. Tapping the gap opened Recent Task, where both pictures appeared. Keep source files in place
until thumbnail checks are complete unless testing moved media.
With the sources left in place (R7) all three My Artwork thumbnails were filled.
Restoring the original album and reopening My Artwork immediately filled both blank slots in R8.

## KF-014 Recheck completion push routing separately from in-app notices
- kind: risk · platform: android · use: run, ebug · tags: push, notification, result, micro-cinema
- source: Reel Creator AI Transition Android run 2026-12-16-r8-full TC-071 (I-269, DRA262612P0217) · verified: 17.0.0 build 2612101 (2026-12-16)

On A55, one of two system push taps opened Launcher with 「An error has occurred」 after closing and relaunching the app.
The reel opened from history. Both attempts logged `URI is not absolute`, so that line alone cannot identify a failure.
R-087 still requires the result page. The ticket reports a fix in 2612151, outside this run.

## KF-015 A Transitions generation over 5 minutes on Stage is recorded, not filed
- kind: decision · platform: android · use: analysis, run, ebug · tags: generation, timing, performance, stage, selfie-shake
- source: user 2026-12-11 (chat, eBug review of phase R9 (run as round R3), ISS-RCAT-39 / TC-080 not filed; REQ-064); times: Reel Creator AI Transition Android run 2026-12-10-r3-full R9-e TC-080 (A53, 2612081)

On Stage a Transitions generation over KP-140's 5 minutes is not filed as an eBug: its time is recorded, and TC-080's
5-minute limit is reported as a measured time. Five Selfie Shake generations in a row (4 photos, ◆36, 2026-12-11) took
3:53, 3:58, 5:14, 5:57 and 8:17, about 5 min 28 s on average (KP-246).

## KF-020 Recent Task polls a reel only while it is open
- kind: fact · platform: android · use: run · tags: generation, recent-task, timing, logs, notification
- source: Reel Creator AI Transition Android run 2026-12-10-r3-full O-4, TC-056, TC-062; extended by the same run's R9-e TC-069, TC-070, TC-071 · verified: 17.0.0 build 2612081 (2026-12-11)

The app asks the server for a task's progress (every ~5 s) only while Recent Task is the current page: it stops when
another page, the Launcher included, is opened, and resumes on reopening. Sent to the background on Recent Task it
went on polling for ~3.5 min, then stopped. When not polling, the completion notice (and the system notification in the
background) comes with the FCM push at the server's completion, and the file downloads only when the notice's View or
Recent Task is opened (swiped away: at the next launch). Time a generation from the push (FcmInstanceIDService Msg) or
`applyEffect status: Done`, not from the card. Compare reel-creator-opus KF-021.

## KF-021 Send Feedback from a Reel Creator result
- kind: fact · platform: android · use: analysis, run, ebug · tags: result, feedback, form
- source: Reel Creator AI Transition Android run 2026-12-10-r3-full R9-c TC-079 · verified: 17.0.0 build 2612081 (2026-12-10)

The feedback icon (!) opens 「Send Feedback」 on 「AI Issues」 (tabs General, AI Issues, Order Problems), Contact Information
prefilled with the account's e-mail and 「1. AI Feature Name*」 with 「Reel Creator」, 「Submit」 disabled until filled. On
2612041 「Attach Screenshots (Images)」 had a ＋ tile and 「0 MB of 5 MB used」; on 2612081 nothing is under the label
(DRA262612P0099, draft ISS-RCAT-38 held).

## KF-022 Selfie Shake needs real selfies to test photo use
- kind: quirk · platform: android · use: run · tags: generation, test-data, selfie-shake
- source: Reel Creator AI Transition Android run 2026-12-10-r3-full O-5, TC-058 (question for PM) · verified: 17.0.0 build 2612081 (2026-12-10)

Fed test-pattern photos, Selfie Shake invents a person and uses each photo as a backdrop (one shot per photo, pick
order); one run used only two of the four. A row checking that every photo is used needs real selfies.

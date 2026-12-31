# Segment V-A: TR261223-0075 bug verification (Launcher, Reel Creator, languages)

Device: Samsung Galaxy A55 (SM-A5560), serial R5CXA1FBTFJ, Android 17, system language zh-Hant-TW, font scale 1.15.
Build: PowerDirector 17.1.0, versionCode 2612232. Server: Stage (「STAGE」 pill). Account: 「PDRA」 as the ☰ Menu shows it, **Free**
(「PowerDirector Pro」 card with 「Upgrade」). Credits: 564 at the start, 564 at the end. Time: 2026-12-28 15:38 to 16:05.
No Generate tap, no purchase button tapped. Languages by per-app language (`launch --lang`, pl, ar-SA, tr-TR, nb-NO, th-TH).

| Bug | Verdict | One line |
|---|---|---|
| DRA262612P0081 | OK | shortcut and AI Magic card both read 「Reel Creator」; NEW badge on the shortcut |
| DRA262612P0188 | OK | icon = real sound at all 24 readings, every tap acted at once |
| DRA262612P0144 | OK | 「Przesunięcie podczas / chodzenia」 whole on two lines, 「Użyj」 in the English place |
| DRA262612P0173 | OK | badge 「خصم / 59%」 (regular), 「خصم / 58%」 (New Year) |
| DRA262612P0176 | **Fail** | badge still 「59%」, not 「%59」, on both pages; word and tile are fixed |
| DRA262612P0179 | **Fail** | badge still 「59%」, not 「59 %」, on both pages; word and both tiles are fixed |
| DRA262612P0184 | OK | both Thai links whole on one line, both pages |

**Pro page variants.** On today's date the page is the New Year sale (「$1210」 a year, 58 %, countdown). The regular page (「$1190」 a year,
59 %) was reached by setting the phone date to 2027-01-07 in Settings; the date is automatic again. Entry: ☰ Menu › 「Upgrade」 (this
account has no 「Try Pro」 pill; the Launcher shows a gift icon with a countdown, which opens the same sale page, checked in Arabic).

## DRA262612P0081 — OK
Steps: Launcher, shortcut grid; AI Magic tab › AI Creation (en-US).
What happened: the shortcut reads 「Reel Creator」 with a pink 「NEW」 badge; the AI Creation card reads 「Reel Creator」. The shortcut opens Reel Creator.
Icon: the film-camera glyph is the one in the Design (Entry Points board 1423-37789, `ic_cinematic_reel_creator`). It is also the same
glyph as in the filed screenshot, so the filing's 「old icon」 was not a real difference. The card is a picture card and has no icon.
Evidence: `17.1.0.2612232_DRA262612P0081_01_launcher_shortcut.png`, `…_02_ai_magic_card.png`
RD note: no resolve note; comments say CMS data updated. The AI Magic card that failed on 2612151 is now changed.
Side effects: none seen (name on one line, badge clear of the icon and of the neighbours; card title whole).

## DRA262612P0188 — OK
Steps (media volume 1): opened Walking Shift, tapped the icon, swiped up, tapped, swiped down, then more swipes both ways. The template after
Walking Shift is now 「Snap & Sway」, the one before it 「One Shot Flow」 (order changed since the filing).
What happened: from muted, 5 swipes (3 up, 2 down) kept the muted icon with the track at -inf; from unmuted, 5 swipes (2 up, 3 down) kept
the sound icon with the track at 0 dB. A single tap was made after 6 of the 10 swipes (3 from muted, 3 from unmuted) and
each one changed icon and sound at once; the other 4 swipes were followed by another swipe, with no tap. The icon was read by eye
from the screenshot taken just before each track reading.
Evidence: `17.1.0.2612232_DRA262612P0188_01_snap_sway_muted_after_swipe.png`, `…_02_walking_shift_sound_after_swipe.png`,
`…_03_one_shot_flow_first_tap_unmutes.png`, `…_04_all_steps_icon_sheet.jpg` (steps 1 to 17), `17.1.0.2612232_DRA262612P0188_log.txt`
RD note: cached pages were not refreshed → icon set from the shared mute state each time a page returns. Matches what was seen.
Side effects: none seen (muted state also right after 「Use」 › Add Media › Back and after Home › return; sound on after leaving and reopening the
template). Not checked: leaving to the Reel Creator Home while muted.

## DRA262612P0144 — OK
Steps: pl-PL, 「Kreator rolek」 › 「Przejścia」 › first template, swiped up four times.
What happened: 「Przesunięcie podczas / chodzenia」 whole on two lines. Against English, the description (y 1947), the info row (y 2072), the button
(821,2008, 191 × 113) and the volume icon keep their places; the name grows upwards (y 1820 instead of 1879).
Other long name: 「Podsumowanie Stylizacji」 whole on one line. None of the other Polish names opened (20 names in all) needed two lines.
Evidence: `17.1.0.2612232_DRA262612P0144_01_plk_name_two_lines.png`, `…_02_plk_other_long_name.png`
RD note: one-line limit → wraps to two lines, buttons do not move. Matches.
Side effects: none seen (「Więcej」 opens the whole description; the name moves up with it and overlaps nothing).

## DRA262612P0173 — OK
What happened: regular page 「خصم」 / 「59%」; New Year page 「خصم」 / 「58%」: the word 「خصم」 (discount) comes before the number, 「إيقاف」 is gone.
Evidence: `17.1.0.2612232_DRA262612P0173_01_ara_sale_page.png`, `…_02_ara_regular_page.png`, `…_03_ara_badge_regular_over_sale.png`
RD note: string → 「خصم\n%s」. Matches.
Side effects: none seen in the badge (two lines, clear of the divider and the tag). The two other strings RD changed
(`premiumIAPDlg_price_promotion_html`, `open_intro_newbie_plan`) were not seen on these pages.

## DRA262612P0176 — Fail
What happened: regular page 「59%」 / 「İNDİRİM」; New Year page 「58%」 / 「İNDİRİM」. Expect Result is 「%59 İNDİRİM」: the percent sign still follows the
number, while the subtitle on the same page reads 「%50 indirimli」. Fixed parts: 「KAPALI」 is gone; the tile reads 「Video / İyileştirme」.
Evidence: `17.1.0.2612232_DRA262612P0176_01_trk_sale_page.png`, `…_02_trk_regular_page.png` (tile in view), `…_03_trk_badge_regular_over_sale.png`
RD note: `summer_discount` → 「%%%d」. The string is in the APK (plan's pre-check), but the badge on this page does not show its format; it may be
using another string (inference, the code was not read).
Side effects: none seen (badge and tile whole).

## DRA262612P0179 — Fail
What happened: regular page 「59%」 / 「RABATT」; New Year page 「58%」 / 「RABATT」. Expect Result is 「59 % RABATT」: the space is still missing, while the
subtitle on the same page reads 「50 % rabatt」. Fixed parts: 「AV」 is gone; tiles read 「100 kreditter i / måneden」 and 「Videoforbedring」.
Evidence: `17.1.0.2612232_DRA262612P0179_01_nor_sale_page.png`, `…_02_nor_regular_page.png` (both tiles in view), `…_03_nor_badge_regular_over_sale.png`
RD note: `summer_discount` → 「%d %%」. Same situation as DRA262612P0176.
Side effects: none seen (footer 「Personvernerklæring」 whole on one line).

## DRA262612P0184 — OK
What happened: 「ข้อกำหนดในการใช้งาน」, 「นโยบายความเป็นส่วนตัว」 and the Restore Purchase link 「คืนค่าการซื้อ」 are each whole on one line on both pages.
Evidence: `17.1.0.2612232_DRA262612P0184_01_tha_sale_page.png`, `…_02_tha_regular_page.png`, `…_03_tha_footer_regular_over_sale.png`
RD note: Thai links no longer wrap; the others share the width. Matches.
Side effects: none seen (separators clear of the text; the Terms and Privacy links open their pages in Chrome). Restore Purchase was not tapped. The very
large font case RD names was not checked (font scale here is 1.15).

## Other observations (not filed)
- **First tap on 「Upgrade」 does nothing.** After a fresh launch, ☰ Menu › 「Upgrade」 usually opened nothing on the first tap (waited up to 18 s); the
  second opened the Pro page. English 2/2 on today's date; also seen in ar-SA, nb-NO, tr-TR and th-TH, but the first tap worked twice in tr-TR and once in th-TH.
- **New Year page, renewal text.** In tr-TR and nb-NO the last line of the renewal text is cut at the footer until the text is scrolled
  (scrolled whole in tr-TR; font scale 1.15). Not cut on the regular page.
- tr-TR tile 「100 Aylık krediler」 keeps the wording style that was corrected in Norwegian; not part of DRA262612P0176.
- 「AI-generated content」 under the Reel Creator shelf titles is in English in Polish.

## State left
App language English, date and time automatic (read back 2026-12-28 16:04), Wi-Fi on, media volume 0, Free, 564 credits, app on the Launcher.
Logs in `logs/` (V-A, `--end`), capture not running. Knowledge parked: I-421, I-422, I-423. Two Chrome pages (Terms, Privacy) were opened.

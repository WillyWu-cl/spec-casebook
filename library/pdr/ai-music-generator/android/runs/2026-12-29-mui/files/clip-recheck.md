# Recheck for letters cut at the top or bottom (existing screenshots only)

Tool: tools/clip-sheet-all.py on mui/walk-TC-218 to TC-238. English (ENU) has no walk log, so it was compared by eye on ENU-music.png.

| TC | Language | Result | Note |
|---|---|---|---|
| TC-218 | CHT | clean | 「依主題」, 「依情態」 touch the bottom edge of their 56 px box but are whole: same shape as 「主題」 on the form and Search Music |
| TC-219 | CHS | clean | 「按主题」, 「按气氛音乐」 touch the box edge but are whole (same comparison) |
| TC-220 | JPN | clean | 「テーマ別」, 「ムード別」 touch the box edge; the last pixel row fades out as in CHT and CHS, nothing visibly missing |
| TC-221 | ESP | clean | letters with descenders and accents whole |
| TC-222 | KOR | clean | letters with descenders and accents whole |
| TC-223 | DEU | clean | letters with descenders and accents whole |
| TC-224 | FRA | clean | letters with descenders and accents whole |
| TC-225 | ITA | clean | letters with descenders and accents whole |
| TC-226 | RUS | clean | у р ц щ д whole. The two width findings already recorded (Language menu, Add Media) are not vertical clips |
| TC-227 | PTB | clean | letters with descenders and accents whole |
| TC-228 | NLD | clean | letters with descenders and accents whole |
| TC-229 | IND | clean | letters with descenders and accents whole |
| TC-230 | THA | **CLIPPED (certain)** | 「Personal Library」 「ไลบรารี่ส่วนตัว」, see below; everything else whole |
| TC-231 | MAY | clean | letters with descenders and accents whole |
| TC-232 | HIN | **CLIPPED (certain)** | 「Personal Library」 「निजी लाइब्रेरी」, see below; everything else whole |
| TC-233 | ESM | clean | letters with descenders and accents whole |
| TC-235 | VIT | clean | stacked marks and dots below whole, titles 「Theo Mẫu」, 「Tâm Trạng」 too |
| TC-236 | PLK | clean | ą ę ś ż g j y whole, titles 「Według motywu」, 「Według Nastroju」 too |
| TC-237 | TRK | clean | ç ş ğ g y whole, titles 「Temaya göre」, 「Duyguya göre」 too |

## Certain clips

| TC | Screen | English | Shown | What is cut | Screenshot | Sure |
|---|---|---|---|---|---|---|
| TC-230 | Music page, bottom panel title (`tv_personal_library`) | Personal Library | ไลบรารี่ส่วนตัว | Top: 「ไ」 ends in a flat line, and the tone mark over 「รี่」 is about 6 px high while the one over 「ส่」 in the same word is about 10 px | TC-230-music.png | Certain, small (about 4 px) |
| TC-232 | same | Personal Library | निजी लाइब्रेरी | Top: the loops of 「नि」, 「जी」, 「ब्रे」, 「री」 all end in one flat line; the same loops are round in 「मीडिया जोड़ें」 (Add Media) and 「थीम」 (Search Music) | TC-232-music.png | Certain, small (a few px at most) |

- English 「Personal Library」, 「By Theme」 and 「By Mood」 are whole in ENU-music.png, so these are language findings.
- The cut is inside the text box (7 px and 9 px below its top), not at its edge, so an edge test alone misses it; the tool now has a second hint for it.
- The Arabic and Persian clips are a different place: 「By Theme」 and 「By Mood」, cut at the bottom. The tool finds them again. Those two titles are whole in all 19 languages here.

## Doubtful clips

None.

## Seen, not language findings

- Landscape Manage: the date heading is partly covered by the bar at the bottom in CHT, CHS, JPN and HIN; the list scrolls under that bar (already noted as the same in English).
- Tag rows and the Language menu cut by their scrolling list; Search Music keywords under the notice.
- HIN 「सभी का चयन रद्द क」: the string itself stops mid-word (already TD-47).

## Not covered

- Keywords hidden by the Search Music notice, and tags scrolled out of view.
- Screens with no bounds in the log: the AI Magic card captions and the first page of the Language menu were looked at by eye in all 19 languages (whole); the later menu pages, the gender menu and the 11-photo message were not; the two hints were opened only for THA (English text).
- Songs' own titles and prompts (English in every language).

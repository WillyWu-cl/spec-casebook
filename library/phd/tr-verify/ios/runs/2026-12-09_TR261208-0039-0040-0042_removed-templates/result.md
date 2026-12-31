# Removed CMS templates — PhotoDirector iOS, 2026-12-09

Request (user, 2026-12-09): verify on the iPhone 15 that the templates in the two attached pages
(`20261209_creative_studio_thumbs.html`, `extra_removed.html`) do not appear in the app.

| TR | Feature | CMS ContentType (TR) | Templates that must not appear |
| --- | --- | --- | --- |
| TR261208-0040 | AI Creative Studio (drop) | CreativeStudio_Template, 792, contentVer 2.0 | 17 |
| TR261208-0042 | AI Try-On (+ check tag) | AITryOn_Style, 622, contentVer 3.0 | 60 |
| TR261208-0039 | Image to Video (+ check tag) | TTV_Inspiration, 315, contentVer 8.0 | 11 |

Lists extracted to `expected/removed.json` (+ `expected/thumbs/`).

## Phone and app

- iPhone 15 QADM_DST2310049 (iOS 17.6.1), WDA 8101. PhotoDirector 20.16.6 (2612081936), Demo Server on.
- Not signed in, Free tier (the template lists do not depend on tier), 1429 credits; no credits spent.

## Method

1. Each feature was opened on the phone, which re-downloaded its CMS list into the app (file times 12/9 16:26–16:58);
   the lists were copied off the phone (`app-data/`) and the 88 GUIDs checked in them.
2. Every template list on screen was scrolled to the end and every card collected:
   - Image to Video and AI Try-On cells carry the CMS GUID (`CMS-<guid>`), so the lists in `app-lists/` are exact.
   - Creative Studio cards carry no GUID: each card was cropped from the screenshots and de-duplicated by image hash
     (`cardhash.py`); the count was compared with the CMS count and each card matched against the 17 thumbnails.
     Positive control: CMS thumbnails of 10 templates that are shown matched their cards at distance 3–11; the
     closest any removed thumbnail came to any card was 40+.

## Results — all three: Pass

| Feature | In the app's CMS list | On screen |
| --- | --- | --- |
| Image to Video (11) | All 11 present with tag `TTV_Tag_check` (60 `check` in all) | None of the 11, and none of the 60 `check` templates, in All / Female / Male tabs (every category) or the main-screen strip. Every category shows exactly its non-`check` templates; the strip shows all 255 non-`check` + Custom. |
| AI Try-On (60) | All 60 present with the `check` tag (126 `check` in all) | None in Female All (364), Male All (96), Pet & Doll All (30) = every non-`check` style per gender (the 2 missing per gender are the Custom entries). Not in My Style history. |
| AI Creative Studio (17) | None of the 17 in the list (792 items, project APPCMS20261208-0008); 16 of them were in the phone's 12/7 list (841) | Portrait 129 cards = 131 − 2 `check`; Creative 65/65; Halloween 36/36; no card resembles any of the 17 thumbnails. The `Football Fever` category (39/39 `check`) is no longer shown. |

Not walked on screen: Creative Studio Collage (502 cards; none of the 17 belong to it and none are in the data) and
an exact Makeup count (its cards are near-identical faces, so the image hash merged them; none of the 17 belong to
Makeup). The Try-On and I2V category chips were covered by their All lists.

Screenshots: `screenshots/` (local only, not committed).

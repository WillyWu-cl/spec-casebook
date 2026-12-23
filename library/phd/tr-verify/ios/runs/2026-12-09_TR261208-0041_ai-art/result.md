# TR261208-0041 PHDi AI Art: drop templates & update thumbnails — PhotoDirector iOS, 2026-12-09

CMS ContentType ArtisticAvatar_Style, 461 items, contentVer 3.0 (TR). Same phone and app as
`../2026-12-09_TR261208-0039-0040-0042_removed-templates/result.md` (iPhone 15, iOS 17.6.1, PhotoDirector 20.16.6
(2612081936), Demo Server on, not signed in, no credits spent).

## Results — Pass

| Check | Result |
| --- | --- |
| Drop `Style_078_Berry-Wink_Gemini`, `Style_079_Sweet-Tempt_Gemini` (AI Art) | Not in the app's refreshed list (`app-data/artisticAvatarStyleContentList.json`, 461 items, APPCMS20261208-0012); not on screen. |
| Drop `Style_025_Swimsuit`, `Style_021_Bikini`, `Style_022_Lingerie` (AI Anime) | Not in the list; not on screen. |
| Screen vs list | Female All 254 + Male All 207 = all 461 list items, nothing extra (`app-lists/`). |
| Update thumbnails of the 22 styles `Style_001…012_<name>_Female/_Male` | All 22 now use images uploaded 2026-12-08; the app's 「Artistic Art」 category (Female and Male) shows them, and each matches the same-named image in the TR's OneDrive folder 「AI Sketch Realistic」 (Colorful, Crayon, Graffiti, Intricate, Lovely, Marker, Minimalist, Oil Painting, Pop, Romantic, Sweet). Evidence: `screenshots/art-artistic-female.png`, `art-artistic-male.png`, `thumbs/cms_sheet.jpg`. |

## Notes for the tester

- The TR calls the 22 styles 「AI Sketch Realistic」; in the app they are in the category 「Artistic Art」 (the
  category next to them is 「Realistic Art」).
- The Male styles use the same image as the Female ones (a girl with a cake), as the OneDrive folder has one image per
  style; nothing in the TR says whether Male should have its own.
- The 5 dropped style IDs are still in the server's engine support lists (`ani_ani_SupportStyleList.json`,
  `ext_iti_SupportStyleList.json`, 12/8). Those lists say what the generator accepts, not what the app shows.
- AI Anime Video (AI Videos tab) has only its 3 built-in styles (Vivid, Subtle, Exquisite).

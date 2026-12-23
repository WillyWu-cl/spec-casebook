# Board notes — Filter: favorite hint & apply users' image (Figma only)

Read from the Figma text layer (boards/pm-filter-hint.md) and the mockup image (figma/pm-filter-hint.png). No
inventory read and no Design read (figma-pending.json).

## pm-filter-hint
One requirement note (Chinese, with a 12/15 addition) and five iPhone mockups of the Filter panel in the editor, all
with the photo at the top, 「Favorites」 (highlighted) 「Trending」 「Pure」 「Basic」 chips, the strip 「Custom Filter」 |
Vlogger 05, HDR 07, HDR 05, Vlogger 02 …, and ✕ / ✓ at the bottom.

The note: from user feedback PHI262610P0054, a new toggle lets the user choose whether thumbnails use their own photo;
default off; the panel can be collapsed; the designer sets the label's character limit; with the toggle on the filters
load automatically; the colour-match hint bubble is removed and replaced by a favourite hint. 12/15 addition: every
entry to the room starts with the toggle off and the panel open. Favourite hint rules: applying a filter dismisses
the bubble; once the user has added a filter to Favorites the bubble never shows again on entry; until then it shows
on every entry. With the toggle off filters are not downloaded automatically (as the room was before).

1. Toggle off, panel open, hint bubble 「Long-press any style to add it to Favorites」 (close button) pointing at the
   first style; thumbnails are stock images.
2. Toggle off, no bubble, stock thumbnails.
3. Toggle on: thumbnails show the user's photo with each filter.
4. Toggle on, 「Vlogger 05」 selected (framed), intensity slider 「70」 between the toggle row and the chips; the photo
   shows the filter.
5. Panel collapsed: the toggle row is gone, a ^ button sits at the right above the slider; slider 「70」, chips, strip
   and ✕ / ✓ stay.

The changelog line given with the links adds 「an always-visible Favorites category」: every mockup draws 「Favorites」
as the first chip, though the note does not mention it.

### Controls (read by eye)
- Toggle 「Preview: use your image in thumbnails」 — toggle rows
- ⌄ (collapse) on the toggle row, ^ (expand) when collapsed — panel rows
- Hint bubble close button — hint rows
- Category chips 「Favorites」 「Trending」 「Pure」 「Basic」 … — Favorites and category rows
- Filter thumbnails (tap, long-press), 「Custom Filter」 — apply / favourite rows
- Intensity slider — slider row
- ✕ / ✓ — exit rows

"""Reproduction probe: (optionally) enter the sticker room from Home, select CATEGORY,
tap the given app slots one by one (Undo between), save the screen + preview crop.
usage: TEST_OUTDIR=<root>/cat_<Cat> CATEGORY=<Cat> python probe.py <tag> 29,30 [enter]
Output: probe_<tag>_NNNN.jpg / _crop.png / _tile_live.png in TEST_OUTDIR.
Use it for: 'does this slot apply the right sticker after leaving/re-entering, after
force-stop, after clearing cache', and for slots whose grid thumbnail looked wrong."""
import sys, os, time, cv2
tag = sys.argv[1]; idx = [int(x) for x in sys.argv[2].split(",")]
enter = len(sys.argv) > 3 and sys.argv[3] == "enter"
sys.argv = sys.argv[:1]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import batch_apply as ba
from cat import enter_room, select_category
if enter:
    enter_room(ba.d)
select_category(ba.d, os.environ["CATEGORY"]); ba.to_top()
for k, i in enumerate(idx):
    dd = ba.goto_and_tap(i)
    time.sleep(2.5)
    img = ba.shot(); fr = ba.find_frame(img)
    cv2.imwrite(f"{ba.B}/probe_{tag}_{i:04d}.jpg", img, [cv2.IMWRITE_JPEG_QUALITY, 85])
    if fr:
        x1, y1, x2, y2 = fr; cv2.imwrite(f"{ba.B}/probe_{tag}_{i:04d}_crop.png", img[y1 + 6:y2 - 6, x1 + 6:x2 - 6])
    print(i, "tile_dist", round(dd, 1), "flags", dict(ba.FLAG), "frame", fr, flush=True)
    if k < len(idx) - 1:
        ba.fast_reopen()

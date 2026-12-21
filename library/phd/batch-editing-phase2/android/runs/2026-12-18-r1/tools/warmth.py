# warmth.py — prints size, mean RGB and R-B (warmth) of each JPEG given; used for TC-048 to show which saved copies carry the Warm filter.
# Usage: python -I tools/warmth.py <file.jpg> [...]   (files pulled with adb from /sdcard/DCIM/PhotoDirector, kept outside the repo)
import sys
from PIL import Image, ImageStat
for p in sys.argv[1:]:
    im = Image.open(p).convert('RGB'); m = ImageStat.Stat(im).mean
    print(p, im.size, [round(x) for x in m], 'R-B', round(m[0] - m[2]))

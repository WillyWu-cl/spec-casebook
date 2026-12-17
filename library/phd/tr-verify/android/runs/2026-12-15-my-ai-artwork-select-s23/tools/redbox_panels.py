# Builds the eBug images of this run: screenshots side by side, each with a caption and red boxes.
# Usage: python redbox_panels.py <screenshots dir> <out.jpg> "<name>|<caption>|x1,y1,x2,y2;..." ...
# Boxes are in device pixels (1080 x 2340 on the S23); used for MAS-01..03 in the eBug batch.
import sys
from PIL import Image, ImageDraw, ImageFont
shots, out, panels = sys.argv[1], sys.argv[2], sys.argv[3:]
H = 1100; imgs = []
try: font = ImageFont.truetype("arial.ttf", 30)
except Exception: font = ImageFont.load_default()
for p in panels:
    name, cap, boxes = (p.split("|") + [""])[:3]
    im = Image.open(f"{shots}/{name}.png").convert("RGB")
    d = ImageDraw.Draw(im)
    for b in filter(None, boxes.split(";")):
        x1, y1, x2, y2 = map(int, b.split(","))
        d.rectangle([x1, y1, x2, y2], outline=(255, 0, 0), width=10)
    w = int(im.width * H / im.height); im = im.resize((w, H))
    c = Image.new("RGB", (w, H + 50), "white"); c.paste(im, (0, 50))
    ImageDraw.Draw(c).text((10, 10), cap, fill="black", font=font)
    imgs.append(c)
W = sum(i.width for i in imgs) + 20 * (len(imgs) - 1)
o = Image.new("RGB", (W, H + 50), "white"); x = 0
for i in imgs: o.paste(i, (x, 0)); x += i.width + 20
o.save(out, quality=88); print(out)

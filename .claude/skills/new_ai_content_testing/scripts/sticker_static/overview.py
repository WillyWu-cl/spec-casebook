"""Contact sheet for building / checking the app↔sheet map by eye:
top block = app tiles #1..N (enumeration crops), bottom block = this category's sheet thumbnails in sheet order.
usage: TEST_OUTDIR=<root>/cat_<Cat> python overview.py <out.png> [N_app_tiles=120]"""
import json, os, sys, glob
from PIL import Image, ImageDraw
B = os.environ["TEST_OUTDIR"].replace("\\", "/")
L = json.load(open(f"{B}/sheet_list.json", encoding="utf-8"))
N = min(len(glob.glob(f"{B}/app_tiles/*.png")), int(sys.argv[2]) if len(sys.argv) > 2 else 120)
def thumb(g):
    p = f"{B}/sheet_thumbs/{g}.jpg"
    return p if os.path.exists(p) else f"{os.path.dirname(B)}/sheet_thumbs/{g}.jpg"
R1, R2 = (N + 11) // 12, (len(L) + 11) // 12
W = Image.new("RGB", (12 * 100, R1 * 100 + 10 + R2 * 115), "white"); dr = ImageDraw.Draw(W)
for k in range(N):
    x, y = (k % 12) * 100, (k // 12) * 100
    W.paste(Image.open(f"{B}/app_tiles/{k+1:04d}.png").convert("RGB").resize((95, 85)), (x, y + 12))
    dr.text((x, y), f"app#{k+1}", fill="red")
for k, o in enumerate(L):
    x, y = (k % 12) * 100, R1 * 100 + 10 + (k // 12) * 115
    W.paste(Image.open(thumb(o["guid"])).convert("RGB").resize((95, 95)), (x, y))
    dr.text((x, y + 97), f"r{o['order']} {o['name'][-10:]}", fill="blue")
W.save(sys.argv[1])

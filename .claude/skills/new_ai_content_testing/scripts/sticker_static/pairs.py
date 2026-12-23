"""Sheet thumbnail (bottom) vs matched app tile (top) for each sheet item, in app order.
usage: pairs.py <out.png> [a-b]   (range = positions in app_map, 1-based)"""
import json,sys,os
from PIL import Image, ImageDraw
B=os.environ["TEST_OUTDIR"].replace("\\","/")
M=json.load(open(f"{B}/app_map.json",encoding="utf-8"))
if len(sys.argv)>2: a,b=map(int,sys.argv[2].split("-")); M=M[a-1:b]
def thumb(g):
    p=f"{B}/sheet_thumbs/{g}.jpg"
    return p if os.path.exists(p) else f"{os.path.dirname(B)}/sheet_thumbs/{g}.jpg"
W=Image.new("RGB",(10*130,((len(M)+9)//10)*275),"white"); dr=ImageDraw.Draw(W)
for k,m in enumerate(M):
    x=(k%10)*130; y=(k//10)*275
    W.paste(Image.open(f"{B}/app_tiles/{m['app_idx']:04d}.png").convert("RGB").resize((120,107)),(x,y+14))
    W.paste(Image.open(thumb(m['guid'])).convert("RGB").resize((120,120)),(x,y+125))
    dr.text((x,y),f"#{m['app_idx']} d{m['d1']:.0f}"+(" DUP" if m.get('dup') else ""),fill="red")
    dr.text((x,y+248),f"r{m['order']} {m['name']}"[:20],fill="black")
W.save(sys.argv[1])

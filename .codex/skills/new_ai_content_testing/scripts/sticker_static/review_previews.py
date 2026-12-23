"""Per mapped item: sheet thumbnail (top), enumerated app tile (middle), applied preview crop (bottom).
usage: review_previews.py <out.png> [a-b] (app_map positions, 1-based)"""
import json,sys,os
from PIL import Image, ImageDraw
B=os.environ["TEST_OUTDIR"].replace("\\","/")
M=json.load(open(f"{B}/app_map.json",encoding="utf-8"))
if len(sys.argv)>2: a,b=map(int,sys.argv[2].split("-")); M=M[a-1:b]
def thumb(g):
    p=f"{B}/sheet_thumbs/{g}.jpg"
    return p if os.path.exists(p) else f"{os.path.dirname(B)}/sheet_thumbs/{g}.jpg"
H=355
W=Image.new("RGB",(10*130,((len(M)+9)//10)*H),"white"); dr=ImageDraw.Draw(W)
for k,m in enumerate(M):
    i=m['app_idx']; x=(k%10)*130; y=(k//10)*H
    W.paste(Image.open(thumb(m['guid'])).convert("RGB").resize((110,110)),(x+5,y+14))
    W.paste(Image.open(f"{B}/app_tiles/{i:04d}.png").convert("RGB").resize((110,98)),(x+5,y+128))
    p=f"{B}/preview_crops/{i:04d}.png"
    if os.path.exists(p): W.paste(Image.open(p).convert("RGB").resize((110,110)),(x+5,y+230))
    else: dr.rectangle((x+5,y+230,x+115,y+340),fill="red")
    lm=os.path.exists(f"{B}/live_tile_mismatch/{i:04d}_live.png")
    dr.text((x,y),f"#{i}"+(" LIVE-MISMATCH" if lm else ""),fill="red"); dr.text((x,y+342),m['name'][:20],fill="black")
W.save(sys.argv[1])

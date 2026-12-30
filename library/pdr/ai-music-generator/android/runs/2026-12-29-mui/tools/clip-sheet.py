# Cuts every right-to-left text out of one language's walk captures (bounds from mui/walk-<TC>.log) and puts the cuts, enlarged twice, on one
# sheet, so letters cut at the top or bottom of their box (Music page titles, Arabic and Persian) can be seen; the page source has the whole text.
# A cut takes 14 px around the box; a letter that stops in a straight line at the box edge is clipped. Usage: python3 tools/clip-sheet.py TC-234 OUT.jpg
# Serves TC-234 and TC-238 (TC-239 Hebrew too). A text shown at the same height with the same view id is taken once.
import os,re,sys
from PIL import Image,ImageDraw
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); tc,out=sys.argv[1:3]
buf=[];cuts=[];seen=set();scr=None
def flush(name):
    p=os.path.join(R,'screenshots','%s-%s.png'%(tc,name))
    if os.path.exists(p):
        im=Image.open(p).convert('RGB')
        for i,t,x,y,w,h in buf:
            if (i,t,h) in seen or w<1 or h<20: continue
            seen.add((i,t,h)); c=im.crop((max(0,x-14),max(0,y-14),min(im.width,x+w+14),min(im.height,y+h+14)))
            cuts.append((name,i,h,c.resize((c.width*3//2,c.height*3//2))))
for l in open(os.path.join(R,'mui','walk-%s.log'%tc),encoding='utf-8'):
    m=re.search(r'→ screenshots/%s-(\S+)\.png'%tc,l)
    if m:
        if scr: flush(scr)
        scr=m[1];buf=[];continue
    p=[s.strip() for s in l.split(' | ')]
    if len(p)>=5 and re.search('[\u0590-\u06ff]',p[2]) and re.match(r'-?\d+,-?\d+,\d+,\d+$',p[4]): buf.append((p[1],p[2],*map(int,p[4].split(','))))
if scr: flush(scr)
W=2300;x=y=rh=0;pos=[]
for c in cuts:
    im=c[3]
    if x and x+im.width>W: x=0;y+=rh+24;rh=0
    pos.append((x,y));x+=im.width+14;rh=max(rh,im.height)
s=Image.new('RGB',(W,y+rh+30),(70,0,0));d=ImageDraw.Draw(s)
for (n,i,h,im),(a,b) in zip(cuts,pos): s.paste(im,(a,b+12));d.text((a,b),'%s %s h%d'%(n,i,h),fill=(255,220,0))
s.save(out);print(len(cuts),s.size)

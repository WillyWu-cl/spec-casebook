# clip-sheet.py for any script: cuts every shown text out of one language's walk captures (bounds from mui/walk-<TC>.log), enlarged,
# on numbered sheets, so letters cut at the top or bottom of their box can be seen (the page source always has the whole text).
# Pre-filter: in the box's first and last rows it looks for a run of glyph pixels (far from the box's own background) that ends in a
# straight line: ink inside the edge row, none just outside. Such cuts get a red frame and a line in OUTDIR/<TC>.tsv. It is only a hint.
# Usage: python3 tools/clip-sheet-all.py TC-237 OUTDIR   (writes OUTDIR/TC-237-1.jpg ..., OUTDIR/TC-237.tsv; no existing file is changed)
# Second hint (column inner, no frame): the first ink row anywhere in the box is at full strength over 12+ px, as when the view cuts the text inside
# its box (Thai and Hindi "Personal Library"). Flat letter tops give it too, so enlarge before believing it: a loop or mark must end flat or short.
# Report only: serves files/clip-recheck.md. A text with the same view id and height is taken once.
import os,re,sys
from PIL import Image,ImageDraw,ImageFont
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); tc,out=sys.argv[1:3]; os.makedirs(out,exist_ok=True)
F=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Unicode.ttf',17)
buf=[];cuts=[];seen=set();scr=None
def edge(g,x,y,w,h):
    # ink = differs from the box's median grey by > 70
    b=sorted(g.crop((x,y,x+w,y+h)).resize((60,20)).tobytes())[600]
    row=lambda r:[abs(v-b)>70 for v in g.crop((x,r,x+w,r+1)).tobytes()] if 0<=r<g.height else [False]*w
    n={}
    for k,a,o in(('top',y,y-1),('bot',y+h-1,y+h)):
        i,j=row(a),row(o); n[k]=sum(1 for p,q in zip(i,j) if p and not q)
        if sum(j)>0.6*w or sum(i)>0.6*w: n[k]=0
    ink=[r for r in range(y,min(y+h,g.height)) if any(row(r))]; n['inner']=0
    if ink:
        v=[abs(q-b) for q in g.crop((x,ink[0],x+w,ink[0]+1)).tobytes()]; mx=max(abs(q-b) for q in g.crop((x,y,x+w,y+h)).tobytes())
        c=sum(1 for q in v if q>.93*mx); n['inner']=c if 12<=c<.6*w else 0
    return n
def flush(name):
    p=os.path.join(R,'screenshots','%s-%s.png'%(tc,name))
    if not os.path.exists(p): return
    im=Image.open(p).convert('RGB');g=im.convert('L')
    for i,t,x,y,w,h in buf:
        if (i,t,h) in seen or w<8 or h<20 or x<0 or y<0 or x+w>im.width or y+h>im.height: continue
        seen.add((i,t,h)); e=edge(g,x,y,w,h)
        c=im.crop((max(0,x-10),max(0,y-10),min(im.width,x+w+10),min(im.height,y+h+10)))
        cuts.append((name,i,t,(x,y,w,h),e,c.resize((c.width*3//2,c.height*3//2),Image.LANCZOS)))
for l in open(os.path.join(R,'mui','walk-%s.log'%tc),encoding='utf-8'):
    m=re.search(r'→ screenshots/%s-(\S+)\.png'%tc,l)
    if m:
        if scr: flush(scr)
        scr=m[1];buf=[];continue
    p=[s.strip() for s in l.split(' | ')]
    if len(p)>=5 and re.search(r'[^\W\d_]',p[2]) and re.match(r'-?\d+,-?\d+,\d+,\d+$',p[4]): buf.append((p[1],p[2],*map(int,p[4].split(','))))
if scr: flush(scr)
cuts.sort(key=lambda c:-max(c[4]['top'],c[4]['bot']))
with open(os.path.join(out,tc+'.tsv'),'w') as f:
    for k,(n,i,t,b,e,_) in enumerate(cuts): f.write('%d\t%s\t%s\t%s\ttop%d\tbot%d\tinner%d\t%s\n'%(k,n,i,','.join(map(str,b)),e['top'],e['bot'],e['inner'],t[:70]))
W,H=1700,1500;pages=[[]];x=y=rh=0
for k,c in enumerate(cuts):
    im=c[5]
    if im.width>W: im=im.crop((0,0,W,im.height))
    if im.height>400: im=im.crop((0,0,im.width,400))
    if x and x+im.width>W: x=0;y+=rh+24;rh=0
    if y+im.height+24>H and pages[-1]: pages.append([]);x=y=rh=0
    pages[-1].append((k,im,c,x,y));x+=max(im.width,150)+12;rh=max(rh,im.height)
for q,pg in enumerate(pages,1):
    s=Image.new('RGB',(W,H),(0,60,90));d=ImageDraw.Draw(s)
    for k,im,c,a,b in pg:
        s.paste(im,(a,b+20)); d.text((a,b),'%d %s'%(k,c[0]),fill=(255,220,0),font=F)
        if max(c[4]['top'],c[4]['bot'])>=4: d.rectangle((a,b+20,a+im.width-1,b+19+im.height),outline=(255,0,0),width=2)
    s.save(os.path.join(out,'%s-%d.jpg'%(tc,q)),quality=80)
print(tc,len(cuts),'cuts',len(pages),'sheets',sum(max(c[4]['top'],c[4]['bot'])>=4 for c in cuts),'flagged')

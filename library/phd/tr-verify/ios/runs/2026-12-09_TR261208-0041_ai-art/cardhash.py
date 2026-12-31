# usage: .venv/bin/python cardhash.py <run> <name> [top] [bottom]
# scrolls a masonry grid; crops every fully visible Cell, dedupes by dHash; matches the removed thumbs
import sys,os,subprocess,json,re
from PIL import Image
R,name=sys.argv[1],sys.argv[2]; TOP=int(sys.argv[3]) if len(sys.argv)>3 else 163; BOT=int(sys.argv[4]) if len(sys.argv)>4 else 666
env=dict(os.environ,PATH=os.path.expanduser('~/.local/node/bin')+':'+os.environ['PATH'],SPEC_AGENT_V2_WDA_PORT='8101')
D=lambda *a: subprocess.run(['node','scripts/device.ts',R,*a],capture_output=True,text=True,env=env).stdout
def dh(im,n=12):
    g=im.convert('L').resize((n+1,n)); p=list(g.getdata())
    return sum(1<<i for i,(a,b) in enumerate((p[r*(n+1)+c],p[r*(n+1)+c+1]) for r in range(n) for c in range(n)) if a>b)
ham=lambda a,b: bin(a^b).count('1')
def center(im):  # central square crop so thumbs and cards compare
    w,h=im.size; s=min(w,h); return im.crop(((w-s)//2,(h-s)//2,(w+s)//2,(h+s)//2))
thumbs=[]
for e in json.load(open(R+'/expected/removed.json')):
    if e['thumb']: thumbs.append((e['section'],e['guid'],dh(center(Image.open(R+'/expected/'+e['thumb'])))))
out=f'{R}/app-lists/{name}'; os.makedirs(out,exist_ok=True)
cards=[]; idle=0; i=0
while idle<3 and i<200:
    els=D('els','Cell'); D('shot',f'{name}-{i:03d}')
    im=Image.open(f'{R}/screenshots/{name}-{i:03d}.png'); sc=im.size[0]/320
    new=0
    for l in els.splitlines():
        f=l.split(' | ')
        if len(f)<5 or not f[1].startswith('CMS-'): continue
        x,y,w,h=map(int,f[4].split(','))
        if y<TOP or y+h>BOT: continue
        c=im.crop((int(x*sc)+6,int(y*sc)+6,int((x+w)*sc)-6,int((y+h)*sc)-6)); hv=dh(center(c))
        if all(ham(hv,o)>18 for o,_ in cards):
            fn=f'{out}/card{len(cards)+1:03d}.jpg'; c.convert('RGB').resize((c.size[0]//3,c.size[1]//3)).save(fn,quality=70)
            cards.append((hv,fn)); new+=1
    idle=0 if new else idle+1; i+=1
    D('drag','160','560','160','330','700')
res=[]
for s,g,t in thumbs:
    best=min(((ham(t,hv),fn) for hv,fn in cards),default=(999,''))
    res.append((best[0],s,g,best[1]))
res.sort()
print(f'{name}: {len(cards)} unique cards after {i} screens')
print('closest removed-thumb matches (lower = more alike, <=18 would be suspicious):')
for r in res[:6]: print(' ',r)
json.dump({'cards':len(cards),'screens':i,'closest':res[:20]},open(out+'/summary.json','w'),indent=1)

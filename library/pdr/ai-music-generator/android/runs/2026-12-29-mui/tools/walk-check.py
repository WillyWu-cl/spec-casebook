# Reads the element bounds in mui/walk-<TC>.log and lists texts that end in an ellipsis, pass the screen edge or overlap another text,
# leaving out what TC-218 and TC-222 (passed) show too. It cannot see the Language menu (not in the page source), nor a title whose second line
# is hidden (Dutch, landscape): look at those. The slider_song_count overlap in -genre is a hidden slider value, not a fault.
# Usage: python3 tools/walk-check.py TC-228 [TC-229 ...]   Serves TC-228 to TC-243.
import os,sys,re
B=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','mui','walk-%s.log')
def run(tc):
    out={};scr='?';E=[]
    def flush():
        W=2400 if 'land' in scr else 1080
        for i,(id,t,x,y,w,h) in enumerate(E):
            if re.search(r'(…|\.\.\.)$',t): out[(scr,'ell',id)]=t
            if x+w>W: out[(scr,'edge',id,t)]=(x,y,w,h)
            for (id2,t2,x2,y2,w2,h2) in E[i+1:]:
                ox=min(x+w,x2+w2)-max(x,x2); oy=min(y+h,y2+h2)-max(y,y2)
                if ox>2 and oy>2: out[(scr,'ovl',id,id2)]=(t[:45],t2[:45],ox,oy)
    for l in open(B%tc):
        m=re.search(r'→ screenshots/%s-(\S+)\.png'%tc,l)
        if m: flush();E=[];scr=m[1];continue
        p=[s.strip() for s in l.split(' | ')]
        if len(p)>=5 and p[2] and re.match(r'-?\d+,-?\d+,\d+,\d+$',p[4]):
            E.append((p[1],p[2],*map(int,p[4].split(','))))
    flush();return out
base=set()
for b in ('TC-218','TC-222'):
    base|={k[:3]+k[3:] if k[1]!='edge' else k[:3] for k in run(b)}
for tc in sys.argv[1:]:
    print('==',tc)
    for k,v in run(tc).items():
        kk=k[:3] if k[1]=='edge' else k
        if kk not in base: print(k,v)

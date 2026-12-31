# 2026-12-29, second step: withdraws ISS-AFR-04, -07 and -10 (user) and renumbers. Run once, after withdraw-20261229.py; from the repo root.
import re, os, sys
A='library/phd/ai-edit-agent-feature-rooms/android/ebugs/2026-12-22-r1'
N='20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0'
p=f'{A}/{N}.md'; t=open(p,encoding='utf-8').read()
WD=('ISS-AFR-04','ISS-AFR-07','ISS-AFR-10')
if '⛔ WITHDRAWN — ISS-AFR-04' in t: sys.exit('already done')
i=t.index('## 1. ISS-'); w=t.index('# ⛔ Withdrawn'); w2=t.index('## 14. ⛔'); j=t.index('## Not raised')
head,keep,sec,old,tail=t[:i],t[i:w],t[w:w2],t[w2:j],t[j:]
sp=lambda s:[(int(re.match(r'## (\d+)\.',e)[1]),re.search(r'ISS-AFR-\d+',e)[0],e) for e in re.split(r'(?m)^(?=## \d+\. )',s) if e.strip()]
K,O=sp(keep),sp(old); assert len(K)==13 and len(O)==3
live=[x for x in K if x[1] not in WD]; order=live+O+[x for x in K if x[1] in WD]
m={x[1]:n for n,x in enumerate(order,1)}; IMG=f'{A}/{N}_images'
for o,s,_ in order: os.rename(f'{IMG}/{o:02d}_{s}',f'{IMG}/TMP_{s}')
def ren(o,s,e):
    n=m[s]; os.rename(f'{IMG}/TMP_{s}',f'{IMG}/{n:02d}_{s}')
    e=e.replace(f'## {o}. ',f'## {n}. '+('⛔ WITHDRAWN — ' if s in WD else ''),1).replace(f'_images/{o:02d}_{s}/',f'_images/{n:02d}_{s}/')
    if s in WD: e=e.replace('\n\n','\n\n> **Withdrawn 2026-12-29 (user: 「3 張都撤下」):** covered by an open same-OS ticket filed 2026-12-29 (`dedupe.txt`).\n\n',1)
    return e
es=[ren(*x) for x in order]
tail=re.sub(r'\b\d+\. (ISS-AFR-\d+)',lambda k:f'{m[k[1]]}. {k[1]}'+(' (withdrawn 2026-12-29)' if k[1] in WD else ''),tail)
def r(s,a,b): assert s.count(a)==1,a; return s.replace(a,b)
tail=r(tail,'13 entries (3 more withdrawn on 2026-12-29)','10 entries (6 more withdrawn on 2026-12-29)')
tail=r(tail,'ISS-AFR-06 a duplicate | −3 | 13 |','ISS-AFR-06 a duplicate | −3 | 13 |\n| ISS-AFR-04, -07 and -10 withdrawn, each covered by an open ticket | −3 | 10 |')
own={}
for o,s,e in live: own.setdefault(re.search(r'Owner: (\w+)',e)[1],[]).append(str(m[s]))
for o in own: tail,n=re.subn(rf'(?m)^\| {o} \| [\d, ]+ \|$',f'| {o} | {", ".join(own[o])} |',tail); assert n==1
tail=re.sub(r'\*\*1\*\*(, \*\*\d+\*\*)+',', '.join(f'**{n}**' for n in range(1,11)),tail)
head=r(head,'ISS-AFR-01, -06 and -08 are withdrawn from this batch (section at the end); 13 entries remain (9 to RD, 4 to PM)',f'ISS-AFR-01, -04, -06, -07, -08 and -10 are withdrawn from this batch (section at the end); 10 entries remain ({len(own["RD"])} to RD, {len(own["PM"])} to PM)')
head=r(head,' Tickets filed the same day may cover more of them: see `dedupe.txt` before filing.','')
open(p,'w',encoding='utf-8',newline='\n').write(head+''.join(es[:len(live)])+sec+''.join(es[len(live):])+tail); print(m,own)

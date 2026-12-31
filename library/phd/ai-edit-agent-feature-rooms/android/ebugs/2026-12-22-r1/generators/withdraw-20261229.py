# 2026-12-29: moves ISS-AFR-01, -06 and -08 to the Withdrawn section and renumbers (run once, after gen.py; from the repo root).
import re, os, sys
A='library/phd/ai-edit-agent-feature-rooms/android/ebugs/2026-12-22-r1'
N='20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0'
p=f'{A}/{N}.md'; t=open(p,encoding='utf-8').read()
if '⛔' in t: sys.exit('already done')
NEW='library/phd/tr-verify/android/ebugs/2026-12-29-tr261223-0009'
WD={'ISS-AFR-01':f'moved to the batch `{NEW}/` (entry 6) with evidence of build 202612221949; file it from there.',
    'ISS-AFR-06':'same-OS duplicate of an open ticket filed 2026-12-29 (`dedupe.txt`).',
    'ISS-AFR-08':f'moved to the batch `{NEW}/` (entry 7) with evidence of build 202612221949; file it from there.'}
i=t.index('## 1. ISS-AFR-01'); j=t.index('## Not raised')
head,body,tail=t[:i],t[i:j],t[j:]
ent=re.split(r'(?m)^(?=## \d+\. ISS-)',body); ent=[e for e in ent if e.strip()]
info=[(int(re.match(r'## (\d+)\.',e)[1]),re.match(r'## \d+\. (\S+)',e)[1],e) for e in ent]
order=[x for x in info if x[1] not in WD]+[x for x in info if x[1] in WD]
m={old:n for n,(old,_,_) in enumerate(order,1)}; iss={x[1]:m[x[0]] for x in info}
IMG=f'{A}/{N}_images'
for old,s,_ in info: os.rename(f'{IMG}/{old:02d}_{s}',f'{IMG}/TMP_{s}')
out=[]; first=True
for old,s,e in order:
    n=m[old]; os.rename(f'{IMG}/TMP_{s}',f'{IMG}/{n:02d}_{s}')
    e=e.replace(f'## {old}. {s}',f'## {n}. '+('⛔ WITHDRAWN — ' if s in WD else '')+s,1).replace(f'_images/{old:02d}_{s}/',f'_images/{n:02d}_{s}/')
    if s in WD:
        if first:
            out.append('# ⛔ Withdrawn by QA — do not file\n\nTaken out on 2026-12-29 after the change-log check on build 202612221949. Kept with their full text for the record; paste nothing from here.\n\n---\n\n'); first=False
        e=e.replace('\n\n','\n\n> **Withdrawn 2026-12-29:** '+WD[s]+'\n\n',1)
    out.append(e)
tail=re.sub(r'\b(\d+)\. (ISS-AFR-\d+)',lambda k:f'{iss[k[2]]}. {k[2]}'+(' (withdrawn 2026-12-29)' if k[2] in WD else ''),tail)
tail=tail.replace('by design: 16 entries.','by design: 13 entries (3 more withdrawn on 2026-12-29).')
tail=re.sub(r'(\| TC-044\'s failure .*\| 16 \|)',r'\1'+'\n| ISS-AFR-01 and -08 moved to the 2026-12-29 batch, ISS-AFR-06 a duplicate | −3 | 13 |',tail)
own={}
for old,s,e in order:
    if s not in WD: own.setdefault(re.search(r'Owner: (\w+)',e)[1],[]).append(str(m[old]))
for o in own: tail=re.sub(rf'(?m)^\| {o} \| [\d, ]+ \|$',f'| {o} | {", ".join(own[o])} |',tail)
tail=re.sub(r'\*\*1\*\*(, \*\*\d+\*\*)+',', '.join(f'**{n}**' for n in range(1,14)),tail)
head=head.replace('**What is drafted:** 16 entries (ISS-AFR-01…17 without 13)','**Changed 2026-12-29:** ISS-AFR-01, -06 and -08 are withdrawn from this batch (section at the end); 13 entries remain (9 to RD, 4 to PM), renumbered, so the ISS-ID, not the number, identifies an entry. Tickets filed the same day may cover more of them: see `dedupe.txt` before filing.\n\n**What was drafted on 2026-12-22:** 16 entries (ISS-AFR-01…17 without 13)')
open(p,'w',encoding='utf-8',newline='\n').write(head+''.join(out)+tail); print(m,own)

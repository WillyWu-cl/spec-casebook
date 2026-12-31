import sys; sys.path.insert(0,'tools'); import batch as B; from tw_refs import *
I=Image.open
G={40329:('新年','ny_1',(551,733,1069,1510)),40328:('新年','ny_2',(11,1373,529,2063)),40334:('肖像','portrait_end',(11,864,529,1557)),40333:('肖像','portrait_end',(551,855,1069,1548)),40332:('肖像','portrait_end',(551,1570,1069,2263)),40340:('創意','creative_end',(11,740,529,1430)),40341:('創意','creative_end',(551,861,1069,1551)),40339:('創意','creative_end',(11,1452,529,2142)),40337:('創意','creative_end',(551,1573,1069,2263)),40336:('創意',None,None)}
B.REF.clear()
for k,(c,f,b) in G.items():
    if f: B.REF[k]=I(f'l10n/CHT_{f}.png').convert('RGB').crop(b); B.REF[k].save(f'refs/{k}.png')
cur=[None]
def open_tpl(i):
    c=G[i][0]
    if not to_grid(): return None
    if cur[0]!=c: chip(c); bottom(); cur[0]=c; time.sleep(1)
    for k in range(9):
        if i==40336:
            d.swipe(540,1000,540,1500,900); time.sleep(1.5); t=B.tiles()
            if 40341 in t:
                y=t[40341][0][1]; d.tap(810,y-150); sc='above 40341'
            else: continue
        else:
            t=B.tiles()
            if i not in t: d.swipe(540,1000,540,1600,800); time.sleep(1.3); continue
            b,sc=t[i]; d.tap((b[0]+b[2])//2,(b[1]+min(b[3],2250))//2)
        time.sleep(3)
        if page(d.dump())=='tpl': return sc
    cur[0]=None; return None
B.open_tpl=open_tpl
_d=d.dump
def dump(r=4):
    ns=_d(r)
    for n in ns:
        if n['id']=='processing_description_textview': n['text']='Processing'
    return ns
d.dump=dump
for i in map(int,sys.argv[1].split(',')):
    for att in (1,2,3):
        r=B.run(i,att)
        if r in('ok','stop'): break
    if r=='stop': break
log(res='END')

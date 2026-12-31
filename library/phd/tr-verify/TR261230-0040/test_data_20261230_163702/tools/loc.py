import sys; sys.path.insert(0,'tools'); from ui import *; from cms import *; import os
exec(open('tools/l10n.py',encoding='utf-8').read().split("def link")[0].split("P='com")[1].join(["P='com",""]))
TT=['40318','40326','40327','40338']
def go(col):
    loc=L[col]; rtl=loc[:2] in('ar','fa','iw'); d.sh('shell','am','force-stop',P); d.sh('shell','cmd','locale','set-app-locales',P,'--locales',loc); d.sh('logcat','-G','16M'); d.sh('logcat','-c')
    d.sh('shell','monkey','-p',P,'-c','android.intent.category.LAUNCHER','1'); time.sleep(5.5); ok=False
    for k in range(14):
        f=d.focus()
        if 'AICreativeLab' in f: ok=True; break
        ns=d.dump(1); t=sorted([n for n in ns if n['id']=='itemText' and n['y1']<1210],key=lambda n:n['x1'],reverse=rtl)
        if len(t)>=4: d.tap(t[3]['cx'],t[3]['cy']-50); time.sleep(3); continue
        if k>2 and ns: d.back()
        time.sleep(1)
    for _ in range(8):
        ns=d.dump(1); b=[n for n in ns if n['id']=='try_continue_btn']
        if b: d.tap(b[0]['cx'],b[0]['cy']); time.sleep(1.5); continue
        if sum(n['id']=='ai_creative_lab_normal_template_main' for n in ns)>2: break
        time.sleep(1)
    time.sleep(2.5); shot(f'l10n/{col}_grid.png'); chips=[]
    for k in range(4):
        row=sorted([n for n in d.dump(2) if n['text'] and 395<n['y1']<440],key=lambda n:n['x1'],reverse=rtl); new=[n['text'] for n in row if n['text'] not in chips and n['x2']-n['x1']>25]; chips+=new
        if k and not new: break
        d.swipe(*((900,438,250,438) if not rtl else (250,438,900,438)),400); time.sleep(.7)
    raw=d.sh('logcat','-d','-v','time').stdout.decode('utf-8','replace').splitlines()
    open(f'l10n/{col}_cms.txt','w',encoding='utf-8').write('\n'.join(l for l in raw if 'AICreativeLab' in l and 'insert successfully' in l))
    return chips
def want(col):
    ci=C[0].index(CC.get(col,col)); fi=[k for k,h in enumerate(F[0]) if h==('Name(ENU)' if col=='ENU' else 'ESP' if col in('ESP','ESM') else col)][-1 if col=='ESM' else 0]
    return [next(r[ci].strip() for r in C if r[2]=='CreativeStudio_Template_'+c) for c in ['NewYear','Portrait','Creative','Christmas','Collage','HalloweenMakeup']],{t:[r[fi].strip() for r in F if t in r[1]] for t in TT}
a=sys.argv[1:]; a=list(L) if a==['all'] else a
for col in a:
    chips=go(col); T=parse(f'l10n/{col}_cms.txt'); ny=[t for t in T if any(c[0].endswith('_NewYear') for c in t['cats'])]; w,wf=want(col)
    got={x:[p['name'] for t in ny if x in t['guid'] for p in t['fill']] for x in TT}; dv={x:[p['defaultValue'] for t in ny if x in t['guid'] for p in t['fill']] for x in TT}
    ids=[t['guid'] for t in ny]; o='global' if ids==sheet('newyear') else 'jptw' if ids==sheet('newyear_jptw') else 'OTHER'
    r=dict(col=col,loc=L[col],templates=len(T),newyear=len(ny),order=o,chips=chips,chips_want=w,chips_ok=chips==w,fields=got,fields_want=wf,fields_ok=got==wf,defaults=dv)
    json.dump(r,open(f'l10n/{col}.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print(col,len(T),len(ny),o,'chips',r['chips_ok'],'' if r['chips_ok'] else (chips,w),'fields',r['fields_ok'],'' if r['fields_ok'] else [(x,got[x],wf[x]) for x in TT if got[x]!=wf[x]],flush=True)

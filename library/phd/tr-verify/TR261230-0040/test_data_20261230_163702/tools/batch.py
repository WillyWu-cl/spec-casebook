import sys,time,json,io,os; sys.path.insert(0,'tools')
from ui import *; from PIL import Image,ImageChops,ImageStat
LOG='batch_log.jsonl'
CUSTOM={5:['Cheers Willow'],17:['Happy 2027','Mia Chen']}
def log(**k):
    k['t']=time.strftime('%H:%M:%S'); open(LOG,'a',encoding='utf-8').write(json.dumps(k,ensure_ascii=False)+'\n'); print(k,flush=True)
def cap(): return Image.open(io.BytesIO(d.sh('exec-out','screencap','-p').stdout)).convert('RGB')
def F(ns,i): return next((n for n in ns if n['id']==i),None)
def diff(a,b):
    a=a.resize((48,64)).convert('RGB');b=b.resize((48,64)).convert('RGB'); return sum(ImageStat.Stat(ImageChops.difference(a,b)).mean)/3
REF={i:Image.open(f'refs/{i:02d}.png') for i in range(1,22)}
def ident(im,b):
    x1,y1,x2,y2=b; c=im.crop(b); h=y2-y1; s=[]
    for i,r in REF.items():
        m=min(h,r.height)
        if m<250 or (y2<2270 and i not in(7,8) and abs(h-r.height)>6): continue
        s.append((diff(c.crop((0,0,518,m)),r.crop((0,0,518,m))),i))
    s.sort(); return s[0] if s else (99,0)
def tiles():
    ns=d.dump(); im=cap(); out={}
    for n in ns:
        if n['id']=='ai_creative_lab_normal_template_main' and n['y1']>545:
            b=(n['x1'],n['y1'],n['x2'],n['y2']); sc,i=ident(im,b)
            if sc<12: out[i]=(b,round(sc,1))
    return out
def page(ns):
    f=[n['id'] for n in ns]
    if 'ai_creative_lab_swap_main_layout' in f: return 'tpl'
    if 'artwork_title_textview' in f: return 'art'
    if 'try_continue_btn' in f: return 'intro'
    if any(n['id']=='ai_creative_lab_normal_template_main' for n in ns): return 'grid'
    return '?'
def to_grid():
    for _ in range(6):
        ns=d.dump(); p=page(ns)
        x=[n for n in ns if n['text']=='Discard']
        if x: d.tap(x[0]['cx'],x[0]['cy']); time.sleep(1.5); continue
        if p=='grid': return True
        d.back(); time.sleep(1.5)
    return False
def open_tpl(i):
    if not to_grid(): return None
    for k in range(14):
        t=tiles()
        if i in t:
            b,sc=t[i]; d.tap((b[0]+b[2])//2,(b[1]+min(b[3],2250))//2); time.sleep(2.5)
            ns=d.dump()
            if page(ns)=='tpl': return sc
        ids=sorted(t) or [99]
        up= i<ids[0] if ids!=[99] else k%2==0
        d.swipe(540,900 if up else 1950,540,1800 if up else 1050,700); time.sleep(1.2)
    return None
def upload():
    ns=d.dump()
    if F(ns,'cancel_btn'): return True
    d.tap(168,1926) if not F(ns,'ai_creative_lab_normal_template_main') else d.tap(F(ns,'ai_creative_lab_normal_template_main')['cx'],F(ns,'ai_creative_lab_normal_template_main')['cy'])
    time.sleep(2)
    for _ in range(6):
        ns=d.dump()
        if F(ns,'top_button'): d.tap(F(ns,'top_button')['cx'],F(ns,'top_button')['cy']); time.sleep(1.5); continue
        if F(ns,'pickedApplyBtn'): break
        time.sleep(1)
    d.tap(170,520); time.sleep(1); ns=d.dump(); b=F(ns,'pickedApplyBtn')
    if b: d.tap(b['cx'],b['cy'])
    time.sleep(2.5); return F(d.dump(),'cancel_btn') is not None
def customize(vals):
    b=F(d.dump(),'ai_creative_lab_main_page_customize_block'); d.tap(b['cx'],b['cy']); time.sleep(1.5)
    for k,v in enumerate(vals):
        f=[n for n in d.dump() if n['id']=='ai_creative_lab_customize_field_input'][k]
        d.tap(f['x2']-30,f['cy']); time.sleep(1.2)
        d.sh('shell','input','keycombination','113','29'); d.sh('shell','input','keyevent','67')
        d.sh('shell','input','text',v.replace(' ','%s')); time.sleep(1)
        if d.sh('shell','dumpsys input_method | grep mInputShown=true').stdout: d.back(); time.sleep(1)
    ns=d.dump(); got=[n['text'] for n in ns if n['id']=='ai_creative_lab_customize_field_input']
    c=F(ns,'ai_creative_lab_customize_panel_confirm'); d.tap(c['cx'],c['cy']); time.sleep(1.5); return got
def bal(ns):
    n=F(ns,'txtCreditRemain'); return int(n['text']) if n and n['text'].isdigit() else None
def run(i,att):
    sc=open_tpl(i)
    if sc is None: return log(i=i,att=att,res='TOOL: tile not opened')
    ns=d.dump(); title=(F(ns,'ai_creative_lab_main_page_upload_photo_title') or {}).get('text')
    im=cap(); im.save(f'outputs/{i:02d}_tpl.png')
    cst=F(ns,'ai_creative_lab_main_page_customize_block') is not None
    if not upload(): return log(i=i,att=att,res='TOOL: upload failed',upload=title)
    got=customize(CUSTOM[i]) if i in CUSTOM else None
    ns=d.dump(); b0=bal(ns); cost=(F(ns,'credit_cost') or {}).get('text')
    if not (cost or '').isdigit(): cap().save(f'outputs/{i:02d}_a{att}_cost.png'); d.back(); return log(i=i,att=att,res='cost not shown',cost=cost)
    if b0 is not None and b0<int(cost): log(i=i,res='STOP low credits',bal=b0); return 'stop'
    cap().save(f'outputs/{i:02d}_ready.png')
    g=F(ns,'button_view')
    if not g['enabled']: return log(i=i,att=att,res='generate disabled',upload=title)
    d.tap(g['cx'],g['cy']); t=time.time(); txt=''
    while time.time()-t<90:
        ns=d.dump(1)
        if page(ns)=='art': break
        x=' '.join(n['text'] for n in ns if n['text'] and n['y1']>265)
        if any(w in x.lower() for w in('try again','unable','error','failed','please choose','another photo','violat','not enough')):
            txt=x; break
        time.sleep(1.5)
    if page(ns)!='art':
        cap().save(f'outputs/{i:02d}_a{att}_err.png'); return log(i=i,att=att,res='no artwork page',text=txt[:300],upload=title)
    nav=round(time.time()-t); im=cap(); im.save(f'outputs/{i:02d}_art.png')
    log(i=i,att=att,res='submitted',match=sc,upload=title,custom=cst,filled=got,cost=cost,before=b0,nav=nav)
    # the previous job (2nd tile) must be done before going on
    n=0
    while sum('rocess' in x['text'] for x in d.dump(2))>1 and n<20: time.sleep(3); n+=1
    return 'ok'
if __name__=='__main__':
    for i in map(int,sys.argv[1].split(',')):
        for att in (1,2,3):
            r=run(i,att)
            if r in('ok','stop'): break
        if r=='stop': break
    log(res='END')

import sys; sys.path.insert(0,'tools'); from batch import *
P='com.cyberlink.photodirector'
def chip(name):
    n=[x for x in d.dump() if x['text']==name and 395<x['y1']<440]
    d.tap(n[0]['cx'],n[0]['cy']); time.sleep(2.5)
def bottom():
    prev=None
    for _ in range(45):
        for _ in range(4): d.sh('shell','input','swipe','540','2000','540','700','90')
        time.sleep(1); im=cap()
        if prev is not None and diff(im,prev)<.6: return
        prev=im
if __name__=='__main__':
    d.sh('shell','am','force-stop',P); d.sh('shell','cmd','locale','set-app-locales',P,'--locales','zh-TW'); d.sh('shell','monkey','-p',P,'-c','android.intent.category.LAUNCHER','1'); time.sleep(7)
    d.tap(917,1050); time.sleep(4); b=F(d.dump(),'try_continue_btn')
    if b: d.tap(b['cx'],b['cy']); time.sleep(3)
    for name in ('肖像','創意'):
        chip(name); t=time.time(); bottom(); time.sleep(2); im=cap(); im.save(f'l10n/CHT_{ {"肖像":"portrait","創意":"creative"}[name] }_end.png')
        print(name,round(time.time()-t),[(n['x1'],n['y1'],n['x2'],n['y2']) for n in d.dump() if n['id']=='ai_creative_lab_normal_template_main'],flush=True)

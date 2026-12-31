"""tiny helper: python ui.py [tap X Y | text T | id I | back | swipe x1 y1 x2 y2 | wait S]... [shot F] ; then prints the screen"""
import sys,time,os
sys.path.insert(0,r'C:/Users/willy_wu/.claude/skills/new_ai_content_testing/scripts')
from uiauto import Device
d=Device('42201JEKB02229')
def shot(f): open(f,'wb').write(d.sh('exec-out','screencap','-p').stdout)
def show(ns=None):
    for n in ns or d.dump():
        if n['y2']<=265 and n['id'] in('key','value'): continue
        if n['text'] or n['desc'] or n['clickable']:
            print(n['id'],'|',n['text'][:150],'|',n['desc'][:60],'|',(n['x1'],n['y1'],n['x2'],n['y2']),'SEL' if n['sel'] else '','' if n['enabled'] else 'DISABLED','C' if n['clickable'] else '')
if __name__=='__main__':
    a=sys.argv[1:]
    while a:
        c=a.pop(0)
        if c=='tap': d.tap(a.pop(0),a.pop(0))
        elif c in('text','id','desc'):
            v=a.pop(0); n=[x for x in d.dump() if x[c]==v]
            if not n: print('NOT FOUND',v); break
            d.tap(n[0]['cx'],n[0]['cy'])
        elif c=='back': d.back()
        elif c=='swipe': d.swipe(*[a.pop(0) for _ in range(4)])
        elif c=='wait': time.sleep(float(a.pop(0))); continue
        elif c=='shot': shot(a.pop(0)); continue
        time.sleep(2)
    print(d.focus()); show()

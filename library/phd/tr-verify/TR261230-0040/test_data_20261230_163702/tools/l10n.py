"""python tools/l10n.py <sheetcol|all>... : category chips + fill-in field labels per app language, against the TR's sheets"""
import csv,sys,json,time; sys.path.insert(0,'tools')
from ui import *
P='com.cyberlink.photodirector'
L={'ENU':'en-US','CHT':'zh-TW','CHS':'zh-CN','JPN':'ja-JP','ESP':'es-ES','KOR':'ko-KR','DEU':'de-DE','FRA':'fr-FR','ITA':'it-IT','RUS':'ru-RU','PTB':'pt-BR','NLD':'nl-NL','IDN':'in-ID','THA':'th-TH','MAY':'ms-MY','HIN':'hi-IN','ESM':'es-MX','ARA':'ar-SA','VIT':'vi-VN','PLK':'pl-PL','TRK':'tr-TR','FPO':'fil-PH','FAR':'fa-IR','HEB':'iw-IL','SVE':'sv-SE','DAN':'da-DK','NOR':'nb-NO','UKR':'uk-UA'}
CC={'ENU':'Category name (EN)','PLK':'pl','TRK':'tr','FPO':'fil','FAR':'fa','HEB':'he','SVE':'sv','DAN':'da','NOR':'nb','UKR':'uk'}
C=list(csv.reader(open('sheet/categories.csv',encoding='utf-8'))); F=list(csv.reader(open('sheet/l10n.csv',encoding='utf-8')))
T=['Style_40318_Portrait-New-Year-Frame_customized_Gemini','Style_40326_Portrait-Red-Japan-Card_customized_Gemini','Style_40327_Portrait-Sheep-Japan-Card_customized_Gemini','Style_40338_Portrait-Kanji-Of-Year_customized_Gemini']
CATS=['NewYear','Portrait','Creative','Christmas','Collage','HalloweenMakeup']
def link(u): d.sh('shell',f"am start -a android.intent.action.VIEW -d '{u}' {P}")
def want(col):
    ci=C[0].index(CC.get(col,col)); fi=2 if col=='ENU' else (F[0].index('ESP') if col=='ESM' else F[0].index(col))
    if col=='ESM': fi=[k for k,h in enumerate(F[0]) if h=='ESP'][-1]
    cats=[next(r[ci].strip() for r in C if r[2]=='CreativeStudio_Template_'+c) for c in CATS]
    return cats,{t:[r[fi].strip() for r in F if r[1].strip()==t] for t in T}
def chips():
    out=[]
    for k in range(4):
        ns=d.dump(); row=sorted([n for n in ns if n['text'] and 395<n['y1']<440],key=lambda n:n['x1'],reverse=RTL)
        new=[n['text'] for n in row if n['text'] not in out and n['x2']-n['x1']>25]; out+=new
        if k and not new: break
        a,b=(900,250) if not RTL else (250,900); d.swipe(a,438,b,438,500); time.sleep(1)
    return out
def one(col):
    global RTL
    loc=L[col]; RTL=loc[:2] in('ar','fa','iw'); r={'col':col,'loc':loc}
    d.sh('shell','am','force-stop',P); d.sh('shell','cmd','locale','set-app-locales',P,'--locales',loc); time.sleep(.5)
    link('phd://navigate/page?name=ai_creative_studio')
    for _ in range(15):
        time.sleep(1.5); ns=d.dump(1); b=[n for n in ns if n['id']=='try_continue_btn']
        if b: d.tap(b[0]['cx'],b[0]['cy']); time.sleep(2); continue
        if any(n['id']=='ai_creative_lab_normal_template_main' for n in ns): break
    shot(f'l10n/{col}_grid.png'); r['chips']=chips(); wc,wf=want(col); r['chips_want']=wc; r['fields']={}; r['fields_want']=wf
    for t in T:
        d.sh('shell','am','force-stop',P); link(f'phd://navigate/page?name=ai_creative_studio&style_guid={t}'.replace('&','\\&') if 0 else f'phd://navigate/page?name=ai_creative_studio&style_guid={t}')
        for _ in range(15):
            time.sleep(1.2); ns=d.dump(1); b=[n for n in ns if n['id']=='try_continue_btn']; c=[n for n in ns if n['id']=='ai_creative_lab_main_page_customize_block']; f=[n['text'] for n in ns if n['id']=='ai_creative_lab_customize_field_label']
            if f: break
            x=(b or c)
            if x: d.tap(x[0]['cx'],x[0]['cy'])
        shot(f'l10n/{col}_{t[6:11]}.png'); r['fields'][t]=f
        r.setdefault('defaults',{})[t]=[n['text'] for n in ns if n['id']=='ai_creative_lab_customize_field_input']
    # the sheet's 'Name' label etc. compared exactly
    r['chips_ok']=r['chips']==wc; r['fields_ok']=r['fields']==wf
    json.dump(r,open(f'l10n/{col}.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print(col,'chips',r['chips_ok'],'' if r['chips_ok'] else (r['chips'],wc),'fields',r['fields_ok'],'' if r['fields_ok'] else [(t[6:11],r['fields'][t],wf[t]) for t in T if r['fields'][t]!=wf[t]],flush=True)
a=sys.argv[1:]; a=list(L) if a==['all'] else a
for c in a:
    try: one(c)
    except Exception as e: print(c,'TOOL Error',repr(e),flush=True)
d.sh('shell','cmd','locale','set-app-locales',P,'--locales','')
print('L10N END',flush=True)

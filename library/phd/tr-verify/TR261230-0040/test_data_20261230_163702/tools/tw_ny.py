import sys; sys.path.insert(0,'tools'); from tw_refs import *
chip('新年'); bottom(); R={}
for k in range(5):
    im=cap(); im.save(f'l10n/CHT_ny_{k}.png')
    print(k,[(n['x1'],n['y1'],n['x2'],n['y2']) for n in d.dump() if n['id']=='ai_creative_lab_normal_template_main'],flush=True)
    d.swipe(540,900,540,1800,800); time.sleep(1.5)

import sys, json, time, subprocess, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np, cv2
from uiauto import Device
from feat import *
SER=os.environ.get("ADB_SERIAL","R5CX30YHZHV"); OUT=os.environ["TEST_OUTDIR"].replace("\\","/")
d=Device(SER)
from cat import select_category
CAT=os.environ.get("CATEGORY")
if CAT: print("category",CAT,select_category(d,CAT),flush=True)
os.makedirs(f"{OUT}/app_tiles",exist_ok=True)
SF=sheet_feats()
def shot():
    raw=subprocess.run(["adb","-s",SER,"exec-out","screencap","-p"],capture_output=True).stdout
    return cv2.cvtColor(cv2.imdecode(np.frombuffer(raw,np.uint8),1),cv2.COLOR_BGR2RGB)
def tiles():
    nodes=d.dump()
    rv=[n for n in nodes if n["id"]=="stickerRecycleView"][0]
    t=[n for n in nodes if n["id"]=="sticker_icon"]
    return [n for n in t if n["y2"]-n["y1"]>=181 and n["y1"]>=rv["y1"] and n["y2"]<=rv["y2"]], rv
glob=[]  # list of dict(feat, crop)
stall=0
for it in range(200):
    T,rv=tiles(); img=shot()
    cur=[]
    for n in T:
        c=img[n["y1"]:n["y2"],n["x1"]:n["x2"]]
        cur.append({"f":from_tile(c),"crop":c})
    # overlap: largest k with cur[:k] ~ glob[-k:]
    best=0
    for k in range(min(len(cur),len(glob)),0,-1):
        if all(dist(cur[i]["f"],glob[len(glob)-k+i]["f"])<6 for i in range(k)): best=k; break
    new=cur[best:]
    if it>0 and best==0: print("WARN no overlap at iter",it, flush=True)
    for c in new:
        i=len(glob); glob.append(c)
        cv2.imwrite(f"{OUT}/app_tiles/{i+1:04d}.png",cv2.cvtColor(c["crop"],cv2.COLOR_RGB2BGR))
    print(f"iter {it} visible={len(cur)} overlap={best} new={len(new)} total={len(glob)}",flush=True)
    if not new: stall+=1
    else: stall=0
    if stall>=2: break
    d.swipe(540,1950,540,1000,1500); time.sleep(1.2)
res=[]
for i,c in enumerate(glob):
    r=sorted((dist(c["f"],v),k) for k,v in SF.items())[:2]
    res.append({"app_idx":i+1,"best":r[0][1],"d1":round(r[0][0],2),"second":r[1][1],"d2":round(r[1][0],2)})
json.dump(res,open(f"{OUT}/app_enum.json","w"),indent=1)
print("TOTAL",len(glob))
# sheet -> app: best app tile for each sheet item
L=json.load(open(f"{OUT}/sheet_list.json",encoding="utf-8"))
amap=[]
for o in L:
    r=sorted((dist(SF[o["guid"]],c["f"]),i+1) for i,c in enumerate(glob))
    amap.append({"guid":o["guid"],"name":o["name"],"order":o["order"],"usage":o.get("usage"),"app_idx":r[0][1],"d1":round(r[0][0],2),"second_idx":r[1][1] if len(r)>1 else None,"d2":round(r[1][0],2) if len(r)>1 else None})
from collections import Counter
dupl=[k for k,v in Counter(a["app_idx"] for a in amap).items() if v>1]
for a in amap: a["dup"]=a["app_idx"] in dupl
amap.sort(key=lambda a:a["app_idx"])
json.dump(amap,open(f"{OUT}/app_map.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
print("MAP",len(amap),"dup_app_idx",dupl,"max_d1",max(a["d1"] for a in amap),flush=True)

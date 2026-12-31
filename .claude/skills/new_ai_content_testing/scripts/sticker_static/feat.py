"""Tile/thumbnail normalisation + matching. App tiles sit on #D9D9D9; sheet
thumbnails sit on black. Grey -> black on the app side, then both go through
the same crop-to-content + resize."""
import numpy as np, cv2, json, os
BG=np.array([217,217,217])
def from_tile(rgb):  # rgb uint8 HxWx3 (tile crop, icon bounds)
    rgb=rgb[10:-10,10:-10]
    a=rgb.astype(int)
    if os.environ.get("APPEARANCE","dark")=="light":
        near=(np.abs(a-BG).max(2)<=4)|(a.min(2)>=250)   # tile grey + white rounded-corner margin
    else:  # dark: page is black, white stickers sit on a #666666 card
        near=(np.abs(a-102).max(2)<=4)|(a.max(2)<=12)
    n,lab=cv2.connectedComponents(near.astype(np.uint8),connectivity=4)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    m=np.isin(lab,list(border)) & near
    out=rgb.copy(); out[m]=0
    return norm(out)
def norm(rgb,S=40):
    g=rgb.max(2)
    ys,xs=np.where(g>40)
    if len(xs)<20: return np.zeros((S,S,3),np.float32), 1.0
    y1,y2,x1,x2=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    c=rgb[y1:y2,x1:x2]
    h,w=c.shape[:2]; side=max(h,w)
    pad=np.zeros((side,side,3),np.uint8); pad[(side-h)//2:(side-h)//2+h,(side-w)//2:(side-w)//2+w]=c
    v=cv2.resize(pad,(S,S),interpolation=cv2.INTER_AREA).astype(np.float32)
    return v, w/h
def dist(a,b):
    (va,ra),(vb,rb)=a,b
    return float(np.abs(va-vb).mean()) + 20*abs(np.log(ra/rb))
def sheet_feats(base=None):
    base = base or os.environ["TEST_OUTDIR"].replace("\\", "/")
    L=json.load(open(f"{base}/sheet_list.json",encoding="utf-8"))
    out={}
    for o in L:
        p=f"{base}/sheet_thumbs/{o['guid']}.jpg"
        if not os.path.exists(p): p=f"{os.path.dirname(base)}/sheet_thumbs/{o['guid']}.jpg"
        im=cv2.cvtColor(cv2.imread(p),cv2.COLOR_BGR2RGB)
        out[o['guid']]=norm(im)
    return out

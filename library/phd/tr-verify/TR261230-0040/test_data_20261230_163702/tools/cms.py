import re,json,csv
def rx(p,l):
    m=re.search(p,l); return m[1] if m else None
def parse(f):
    T=[]
    for l in open(f,encoding='utf-8',errors='replace'):
        if 'AICreativeLabTemplateContract' not in l: continue
        g=re.search(r' guid=(\S+) name=',l); c=re.search(r' categories=(\[.*?\]) sampleImageList',l); p=re.search(r'fillInParams=(\[.*?\]) thumbnailMD5',l)
        if not(g and c): continue
        T.append(dict(guid=g[1],cats=[(x['guid'],x['name'],x.get('order')) for x in json.loads(c[1])],fill=json.loads(p[1]) if p else [],new=rx(r'showNewTag=(\d)',l),thumb=(rx(r'thumbnailUrl=(\S+)',l) or '').split('/')[-1],minp=rx(r'minUploadPhotoCount=(\d+)',l),maxp=rx(r'maxUploadPhotoCount=(\d+)',l),use=rx(r'usageType=(\S+)',l),tags=rx(r' tags=(\[.*?\])',l)))
    return T
def bycat(T):
    o={}
    for t in T:
        for g,n,k in t['cats']: o.setdefault((k,g.replace('CreativeStudio_Template_',''),n),[]).append(t['guid'])
    return dict(sorted(o.items(),key=lambda x:x[0][0] or 0))
def sheet(f):
    return [r[2].strip() for r in csv.reader(open(f'sheet/{f}.csv',encoding='utf-8')) if len(r)>2 and r[0].strip().isdigit() and r[2].startswith('Style')]
def cmp(app,sh):
    miss=[x for x in sh if x not in app]; extra=[x for x in app if x not in sh]
    a=[x for x in app if x in sh]; s=[x for x in sh if x in app]
    return dict(app=len(app),sheet=len(sh),missing=miss,extra=extra,order_same=a==s,first_diff=next(((k+1,x,y) for k,(x,y) in enumerate(zip(a,s)) if x!=y),None))

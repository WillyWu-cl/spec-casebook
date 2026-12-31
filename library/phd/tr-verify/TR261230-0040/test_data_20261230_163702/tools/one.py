import sys; sys.path.insert(0,'tools'); from cms import *
T=parse(sys.argv[1]); B=bycat(T)
for k,v in B.items():
    n={'NewYear':'newyear_jptw','Portrait':'portrait_jptw','Creative':'creative_jptw','Christmas':'christmas','Collage':'collage','Makeup':'makeup'}.get(k[1])
    if n: c=cmp(v,sheet(n)); print(k,n,{a:b for a,b in c.items()})
for x in ('40307','40317','40316','40099'): print(x,[(t['guid'],t['cats']) for t in T if x in t['guid']])

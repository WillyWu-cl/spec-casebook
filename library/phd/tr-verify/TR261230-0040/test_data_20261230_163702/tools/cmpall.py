import sys; sys.path.insert(0,'tools'); from cms import *
T=parse(sys.argv[1]); print(len(T)); B=bycat(T)
M={'NewYear':'newyear','Portrait':'order','Creative':'creative','Christmas':'christmas','Collage':'collage','Makeup':'makeup','HalloweenMakeup':'makeup','FIFA':'fifa'}
S=sys.argv[2:]
for k,v in B.items():
    n=M.get(k[1]); 
    if n and n+'_jptw' in S: n+='_jptw'
    print(k,len(v),len(set(v)), {t['tags'] for t in T if t['guid'] in v}); 
    if n: print('   ',n,cmp(v,sheet(n)))
print('noNEW/new:',[(t['guid'][6:11],t['new'],t['minp'],t['maxp'],t['tags']) for t in T if any(c[0].endswith('NewYear') for c in t['cats'])])

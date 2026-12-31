import sys; sys.path.insert(0,'tools'); from batch import *
for i in map(int,sys.argv[1].split(',')):
    sc=open_tpl(i); v=[]
    for _ in range(3): v.append((F(d.dump(),'credit_cost') or {}).get('text')); time.sleep(1.5)
    print(i,sc,v,flush=True)

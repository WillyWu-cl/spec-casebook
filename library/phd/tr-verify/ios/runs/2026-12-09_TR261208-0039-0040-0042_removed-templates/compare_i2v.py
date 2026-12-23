import json,sys,glob,os
R=sys.argv[1]
cl=json.load(open(R+'/app-data/ImageToVideoStyleContentList.json'))['contentList']
by={c['guid']:c for c in cl}
chk={g for g,c in by.items() if any(t['guid'].endswith('_check') for t in c['tags'])}
mine={e['guid'] for e in json.load(open(R+'/expected/removed.json')) if e['section'].startswith('Image')}
cats={}
for c in cl:
  for k in c['categories']: cats.setdefault(k['name'],set()).add(c['guid'])
seen=set()
for f in sorted(glob.glob(R+'/app-lists/i2v-*.txt')):
  s={l.split(' | ')[0][4:] for l in open(f) if l.strip()}
  seen|=s
  best=max(cats,key=lambda k:len(s&cats[k])/max(1,len(s|cats[k])))
  exp=cats[best]-chk
  print(f"{os.path.basename(f):18s} {len(s):3d} shown | best {best} ({len(cats[best])} in CMS, {len(exp)} without check) | missing-unchecked {len(exp-s)} | shown-not-in-cat {len(s-cats[best])} | check shown {sorted(s&chk)}")
print('TOTAL shown',len(seen),'| listed-11 shown:',sorted(seen&mine),'| any check shown:',sorted(seen&chk))

# usage: compare.py <run> <feature: tryon|cs> <cms json> <list-glob-prefix>
import json,sys,glob,base64,os
R,feat,src,pref=sys.argv[1:5]
d=json.load(open(src))
if 'data' in d and isinstance(d['data'],str): d=json.loads(base64.b64decode(d['data']))
cl=d['contentList']; by={c['guid']:c for c in cl}
print('CMS',d.get('projectCode'),'count',len(cl),d.get('totalCount'))
sec={'tryon':'AI Try-On','cs':'AI Creative Studio'}[feat]
mine=[e['guid'] for e in json.load(open(R+'/expected/removed.json')) if e['section'].startswith(sec)]
chk={g for g,c in by.items() if any('check' in t['guid'].lower() for t in c.get('tags',[]))}
seen={l.split(' | ')[0][4:] for f in glob.glob(R+f'/app-lists/{pref}*.txt') for l in open(f) if l.strip()}
print(f'listed {len(mine)}: in CMS {sum(g in by for g in mine)}, tagged check {sum(g in chk for g in mine)}')
print('not in CMS:',[g for g in mine if g not in by])
print('in CMS untagged:',[g for g in mine if g in by and g not in chk])
print('shown in app:',len(seen),'| listed shown:',sorted(set(mine)&seen),'| check shown:',sorted(chk&seen))

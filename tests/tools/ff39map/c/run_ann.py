import json,subprocess,sys
import os
G=json.load(open(os.environ.get('GRAPH','/tmp/ff39/map/graph.json')));P=G['P']
pre=tuple(sys.argv[1].split(',')); lam=sys.argv[2]; step=sys.argv[3]; it=sys.argv[4]; seed=sys.argv[5] if len(sys.argv)>5 else '1'
src=sys.argv[6] if len(sys.argv)>6 else None
INF=(sys.argv[7]+'.in') if len(sys.argv)>7 else '/tmp/ff39/map/c/in.txt'
pos={k:(v[1],v[2]) for k,v in P.items()}
if src: pos.update({k:tuple(v) for k,v in json.load(open(src)).items()})
keys=[k for k in P if k.startswith(pre)]; ix={k:i for i,k in enumerate(keys)}
E=[(ix[a],ix[b]) for a,b in G['pairs'] if a in ix and b in ix]
with open(INF,'w') as f:
  f.write(f'{len(keys)} {len(E)}\n'); [f.write(f'{pos[k][0]} {pos[k][1]} 0\n') for k in keys]; [f.write(f'{a} {b}\n') for a,b in E]
r=subprocess.run(['/tmp/ff39/map/c/ann',INF,lam,step,it,seed],capture_output=True,text=True)
o=r.stdout.split('\n'); print('cost',o[0],'crossings',o[1])
for l in r.stderr.split('\n'):
  if l.startswith('X'): a,b,c,d=map(int,l.split()[1:]); print('  X',keys[a],keys[b],'|',keys[c],keys[d])
out={k:tuple(map(float,o[2+i].split())) for i,k in enumerate(keys)}
json.dump(out,open(sys.argv[7] if len(sys.argv)>7 else f'/tmp/ff39/map/c/pos_{sys.argv[1].replace(",","")}.json','w'))

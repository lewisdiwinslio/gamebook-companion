import json,subprocess,sys,networkx as nx
G=json.load(open('/tmp/ff39/map/graph.json'));P=G['P']
pre=sys.argv[1]; lam=sys.argv[2]; it=sys.argv[3]; seed=sys.argv[4]; out=sys.argv[5]
keys=[k for k in P if k.startswith(pre) and k not in ('o_fangs','o_heiokji')]; ix={k:i for i,k in enumerate(keys)}
E=[(ix[a],ix[b]) for a,b in G['pairs'] if a in ix and b in ix]
g=nx.Graph(); g.add_nodes_from(keys); g.add_edges_from([(keys[a],keys[b]) for a,b in E])
geo={k:(P[k][1],P[k][2]) for k in keys}
# planar start: combinatorial layout, then affine-fit to geography
import numpy as np
pl=nx.planar_layout(g)
A=np.array([[pl[k][0],pl[k][1],1] for k in keys]); B=np.array([geo[k] for k in keys])
best=None
for fx in (1,-1):
  A2=A.copy(); A2[:,0]*=fx
  M,res,_,_=np.linalg.lstsq(A2,B,rcond=None); err=((A2@M-B)**2).sum()
  if best is None or err<best[0]: best=(err,A2@M)
S=best[1]
S=np.array([json.load(open(sys.argv[6]))[k] for k in keys]) if len(sys.argv)>6 and sys.argv[6] else B.copy()
with open(out+'.in','w') as f:
  f.write(f'{len(keys)} {len(E)}\n')
  for i,k in enumerate(keys): f.write(f'{geo[k][0]} {geo[k][1]} 0 {S[i][0]} {S[i][1]}\n')
  for a,b in E: f.write(f'{a} {b}\n')
r=subprocess.run(['/tmp/ff39/map/c/ann3',out+'.in',lam,sys.argv[7] if len(sys.argv)>7 else '0.25',it,seed],capture_output=True,text=True)
o=r.stdout.split('\n'); print('cost',o[0],'crossings',o[1])
for l in r.stderr.split('\n'):
  if l.startswith('X'): a,b,c,d=map(int,l.split()[1:]); print('  X',keys[a],keys[b],'|',keys[c],keys[d])
json.dump({k:tuple(map(float,o[2+i].split())) for i,k in enumerate(keys)},open(out,'w'))

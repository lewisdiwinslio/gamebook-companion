import json,subprocess,sys,networkx as nx,math,numpy as np
G=json.load(open('/tmp/ff39/map/graph.json'));P=G['P']
pre=sys.argv[1]; lam=sys.argv[2]; it=sys.argv[3]; seed=sys.argv[4]; out=sys.argv[5]
keys=[k for k in P if k.startswith(pre)]; ix={k:i for i,k in enumerate(keys)}
E=[(ix[a],ix[b]) for a,b in G['pairs'] if a in ix and b in ix]
g=nx.Graph(); g.add_nodes_from(keys); g.add_edges_from([(keys[a],keys[b]) for a,b in E])
geo={k:np.array((P[k][1],P[k][2])) for k in keys}
ok,emb=nx.check_planarity(g)
faces=[];seen=set()
for u,v in emb.edges():
  if (u,v) in seen: continue
  f=emb.traverse_face(u,v,mark_half_edges=seen); faces.append(f)
cen=np.mean([geo[k] for k in keys],axis=0)
def score(f): return sum(np.linalg.norm(geo[k]-cen) for k in set(f))
outer=max(faces,key=lambda f:(len(set(f)),score(f)))
outer=list(dict.fromkeys(outer))
# orient by geography: angles
ang=[math.atan2(geo[k][1]-cen[1],geo[k][0]-cen[0]) for k in outer]
# place on ellipse in face order starting at node with min angle, direction matching geography
n=len(outer); W=max(v[0] for v in geo.values())-min(v[0] for v in geo.values()); H=max(v[1] for v in geo.values())-min(v[1] for v in geo.values())
def place(order):
  pos={}
  for i,k in enumerate(order): t=ang[outer.index(order[0])]+2*math.pi*i/n; pos[k]=cen+np.array((W/2*1.05*math.cos(t),H/2*1.05*math.sin(t)))
  return pos
cand=[]
for o in (outer, outer[::-1]):
  p=place(o); err=sum(np.linalg.norm(p[k]-geo[k]) for k in o); cand.append((err,p))
pos=min(cand,key=lambda x:x[0])[1]
inner=[k for k in keys if k not in pos]
for k in inner: pos[k]=geo[k].copy()
for _ in range(3000):
  for k in inner: pos[k]=np.mean([pos[m] for m in g[k]],axis=0) if len(g[k]) else pos[k]
with open(out+'.in','w') as f:
  f.write(f'{len(keys)} {len(E)}\n')
  for i,k in enumerate(keys): f.write(f'{geo[k][0]} {geo[k][1]} 0 {pos[k][0]} {pos[k][1]}\n')
  for a,b in E: f.write(f'{a} {b}\n')
r=subprocess.run(['/tmp/ff39/map/c/ann2',out+'.in',lam,'0.1',it,seed],capture_output=True,text=True)
o=r.stdout.split('\n'); print('outer',len(outer),'cost',o[0],'crossings',o[1])
for l in r.stderr.split('\n'):
  if l.startswith('X'): a,b,c,d=map(int,l.split()[1:]); print('  X',keys[a],keys[b],'|',keys[c],keys[d])
json.dump({k:tuple(map(float,o[2+i].split())) for i,k in enumerate(keys)},open(out,'w'))

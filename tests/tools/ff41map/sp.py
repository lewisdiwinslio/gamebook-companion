import json,networkx as nx,sys,random
G=json.load(open('graph.json')); pre=sys.argv[1]
es=[(a,b) for a,b in G['pairs'] if a[:2]==pre and b[:2]==pre]
h=nx.Graph(es)
def cr(p):
  def ccw(A,B,C): return (C[1]-A[1])*(B[0]-A[0])-(B[1]-A[1])*(C[0]-A[0])
  n=0
  for i,(a,b) in enumerate(es):
    for c,d in es[i+1:]:
      if len({a,b,c,d})<4: continue
      A,B,C,D=p[a],p[b],p[c],p[d]
      if (ccw(A,C,D)>0)!=(ccw(B,C,D)>0) and (ccw(A,B,C)>0)!=(ccw(A,B,D)>0): n+=1
  return n
fixed=json.loads(sys.argv[2]) if len(sys.argv)>2 else {}
best=None
for s in range(3000):
  init={k:(v[0]+random.random()*0.01,v[1]) for k,v in fixed.items()}
  p=nx.spring_layout(h,seed=s,pos=init or None,fixed=list(fixed) or None,iterations=200)
  c=cr(p)
  if c==0:
    # quality: min node distance
    ks=list(p); md=min(((p[a][0]-p[b][0])**2+(p[a][1]-p[b][1])**2)**.5 for i,a in enumerate(ks) for b in ks[i+1:])
    if best is None or md>best[0]: best=(md,s,p)
if best: print('seed',best[1],'mind',round(best[0],3)); json.dump({k:[float(v[0]),float(v[1])] for k,v in best[2].items()},open(f'c/sp_{pre}.json','w'))
else: print('none')

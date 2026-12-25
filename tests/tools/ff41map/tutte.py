import json,networkx as nx,sys,math,numpy as np
G=json.load(open('graph.json')); pre=sys.argv[1]
es=[(a,b) for a,b in G['pairs'] if a[:2]==pre and b[:2]==pre]
h=nx.Graph(es); ok,emb=nx.check_planarity(h)
# collect faces
faces=[];seen=set()
for u,v in emb.edges():
  if (u,v) in seen: continue
  f=emb.traverse_face(u,v,mark_half_edges=seen); faces.append(f)
want=sys.argv[2].split(',') if len(sys.argv)>2 else []
# outer face: the largest face containing wanted nodes
faces.sort(key=lambda f:(-sum(w in f for w in want),-len(f)))
outer=faces[0]; print('outer',outer)
n=list(h); ix={k:i for i,k in enumerate(n)}
P=np.zeros((len(n),2))
for i,k in enumerate(outer): a=2*math.pi*i/len(outer); P[ix[k]]=(math.cos(a),math.sin(a))
inner=[k for k in n if k not in outer]
A=np.zeros((len(inner),len(inner))); bx=np.zeros(len(inner)); by=np.zeros(len(inner)); ii={k:i for i,k in enumerate(inner)}
for k in inner:
  i=ii[k]; nb=list(h[k]); A[i,i]=len(nb)
  for m in nb:
    if m in ii: A[i,ii[m]]-=1
    else: bx[i]+=P[ix[m]][0]; by[i]+=P[ix[m]][1]
X=np.linalg.solve(A,bx); Y=np.linalg.solve(A,by)
for k in inner: P[ix[k]]=(X[ii[k]],Y[ii[k]])
json.dump({k:[float(P[ix[k]][0]),float(P[ix[k]][1])] for k in n},open(f'c/tu_{pre}.json','w'))
for k in n: print(k,round(P[ix[k]][0],2),round(P[ix[k]][1],2))

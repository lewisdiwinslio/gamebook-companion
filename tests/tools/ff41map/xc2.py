import json,sys
G=json.load(open('graph.json')); pre=sys.argv[1]; p=json.load(open(sys.argv[2]))
es=[(a,b) for a,b in G['pairs'] if a[:2]==pre and b[:2]==pre]
def ccw(A,B,C): return (C[1]-A[1])*(B[0]-A[0])-(B[1]-A[1])*(C[0]-A[0])
n=0
for i,(a,b) in enumerate(es):
  for c,d in es[i+1:]:
    if len({a,b,c,d})<4: continue
    A,B,C,D=p[a],p[b],p[c],p[d]
    if (ccw(A,C,D)>0)!=(ccw(B,C,D)>0) and (ccw(A,B,C)>0)!=(ccw(A,B,D)>0): n+=1; print('X',a[2:],b[2:],'|',c[2:],d[2:])
# near-node passes
import math
for a,b in es:
  A,B=p[a],p[b]
  for k,K in p.items():
    if k in (a,b) or k[:2]!=pre: continue
    dx,dy=B[0]-A[0],B[1]-A[1]; L=dx*dx+dy*dy; u=max(0,min(1,((K[0]-A[0])*dx+(K[1]-A[1])*dy)/L)); d=math.hypot(A[0]+u*dx-K[0],A[1]+u*dy-K[1])
    if d<0.45: print('near',k[2:],'on',a[2:],b[2:],round(d,2))
print('crossings',n)

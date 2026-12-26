import importlib.util,math,sys
sp=importlib.util.spec_from_file_location('p','/tmp/ff51/map/place.py');H=importlib.util.module_from_spec(sp);sp.loader.exec_module(H)
def P(k): return H.PLACES[k][1:3] if k in H.PLACES else H.POINTS[k]
segs=[]
for _,seq,kd in H.ROADS:
  for a,b in zip(seq,seq[1:]): segs.append((a,b))
def ccw(A,B,C): return (C[1]-A[1])*(B[0]-A[0])-(B[1]-A[1])*(C[0]-A[0])
n=0
for i,(a,b) in enumerate(segs):
  for c,d in segs[i+1:]:
    if len({a,b,c,d})<4: continue
    A,B,C,D=P(a),P(b),P(c),P(d)
    if (ccw(A,C,D)>0)!=(ccw(B,C,D)>0) and (ccw(A,B,C)>0)!=(ccw(A,B,D)>0): n+=1; print('X',a,b,'|',c,d)
for a,b in segs:
  A,B=P(a),P(b)
  for k in list(H.PLACES)+list(H.POINTS):
    if k in (a,b) or k[:2]!=a[:2]: continue
    K=P(k); dx,dy=B[0]-A[0],B[1]-A[1]; L=dx*dx+dy*dy; u=max(0,min(1,((K[0]-A[0])*dx+(K[1]-A[1])*dy)/L)); d=math.hypot(A[0]+u*dx-K[0],A[1]+u*dy-K[1])
    if d<0.9: print('near',k,'on',a,b,round(d,2))
print('crossings',n)

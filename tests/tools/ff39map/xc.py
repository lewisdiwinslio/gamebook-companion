import json
G=json.load(open('graph.json'));P=G['P']
pt=lambda k:(P[k][1],P[k][2])
E=[(a,b) for a,b in G['pairs'] if a[:2]=='o_' and b[:2]=='o_']
def ccw(a,b,c): return (c[1]-a[1])*(b[0]-a[0])-(b[1]-a[1])*(c[0]-a[0])
n=0
for i,(a,b) in enumerate(E):
  for c,d in E[i+1:]:
    if len({a,b,c,d})<4: continue
    A,B,C,D=map(pt,(a,b,c,d))
    if ccw(A,C,D)*ccw(B,C,D)<0 and ccw(A,B,C)*ccw(A,B,D)<0: print('X',a[2:],b[2:],'|',c[2:],d[2:]); n+=1
print('crossings',n)

import importlib.util,random,math,re,sys
sp=importlib.util.spec_from_file_location('p','place.py');H=importlib.util.module_from_spec(sp);sp.loader.exec_module(H)
pre=sys.argv[1]; step=float(sys.argv[2])
segs=[]
for _,ch,kd in H.ROADS:
    for a,b in zip(ch,ch[1:]): segs.append((a,b))
segs=[s for s in segs if s[0].startswith(pre) and s[1].startswith(pre)]
keys=sorted({k for s in segs for k in s}|{k for k in H.P if k.startswith(pre)})
pos={k:(H.P[k][1],H.P[k][2]) for k in keys}
xs=[p[0] for p in pos.values()];ys=[p[1] for p in pos.values()]
x0,y0=min(xs),min(ys)
g={k:(round((p[0]-x0)/step),round((p[1]-y0)/step)) for k,p in pos.items()}
import os
if os.environ.get('PLANAR'):
    import networkx as nx
    G=nx.Graph(); G.add_nodes_from(keys); G.add_edges_from(segs)
    L=nx.planar_layout(G, scale=1)
    n=int(os.environ.get('PLANAR'))
    g={}
    used=set()
    for k,(x,y) in sorted(L.items()):
        p=(round((x+1)*n),round((1-y)*n))
        while p in used: p=(p[0]+1,p[1])
        used.add(p); g[k]=p
W=max(v[0] for v in g.values())+3;Hh=max(v[1] for v in g.values())+3
g={k:(v[0]+2,v[1]+2) for k,v in g.items()}; x0-=2*step; y0-=2*step; W+=2; Hh+=2
def ccw(a,b,c): return (c[1]-a[1])*(b[0]-a[0])-(b[1]-a[1])*(c[0]-a[0])
def cost(g):
    n=0
    for i,(a,b) in enumerate(segs):
        A,B=g[a],g[b]
        for c,d in segs[i+1:]:
            if len({a,b,c,d})<4: continue
            C,Dd=g[c],g[d]
            if ccw(A,C,Dd)*ccw(B,C,Dd)<0 and ccw(A,B,C)*ccw(A,B,Dd)<0: n+=10
        # node on segment
        for k,P in g.items():
            if k in (a,b): continue
            if ccw(A,B,P)==0 and min(A[0],B[0])<=P[0]<=max(A[0],B[0]) and min(A[1],B[1])<=P[1]<=max(A[1],B[1]): n+=10
            else:
                dx,dy=B[0]-A[0],B[1]-A[1]; l2=dx*dx+dy*dy or 1; u=max(0,min(1,((P[0]-A[0])*dx+(P[1]-A[1])*dy)/l2)); dd=math.hypot(A[0]+u*dx-P[0],A[1]+u*dy-P[1])
                if dd<1.0: n+=2*(1.0-dd)
    L=sum(math.hypot(g[a][0]-g[b][0],g[a][1]-g[b][1]) for a,b in segs)
    return n+0.12*L+0.02*sum(max(0,math.hypot(g[a][0]-g[b][0],g[a][1]-g[b][1])-3)**2 for a,b in segs)
random.seed(int(sys.argv[3]) if len(sys.argv)>3 else 1); cur=cost(g); best=dict(g); bc=cur
occ=lambda g:set(g.values())
N=int(sys.argv[4]) if len(sys.argv)>4 else 60000
for it in range(N):
    k=random.choice(keys); old=g[k]
    nx=(min(W,max(0,old[0]+random.randint(-2,2))),min(Hh,max(0,old[1]+random.randint(-2,2))))
    if nx in occ(g): 
        k2=[kk for kk in keys if g[kk]==nx][0]; g[k],g[k2]=nx,old
    else: k2=None; g[k]=nx
    c=cost(g); T=max(0.01,2*(1-it/N))
    if c<=cur or random.random()<math.exp((cur-c)/T): cur=c
    else:
        if k2: g[k],g[k2]=old,nx
        else: g[k]=old
    if cur<bc: bc=cur; best=dict(g)
print('cost',bc)
print({k:(round(x0+v[0]*step,2),round(y0+v[1]*step,2)) for k,v in best.items()})
for i,(a,b) in enumerate(segs):
    A,B=best[a],best[b]
    for c,d in segs[i+1:]:
        if len({a,b,c,d})<4: continue
        C,Dd=best[c],best[d]
        if ccw(A,C,Dd)*ccw(B,C,Dd)<0 and ccw(A,B,C)*ccw(A,B,Dd)<0: print('X',a,b,c,d)
    for k,P in best.items():
        if k in (a,b): continue
        if ccw(A,B,P)==0 and min(A[0],B[0])<=P[0]<=max(A[0],B[0]) and min(A[1],B[1])<=P[1]<=max(A[1],B[1]): print('ON',k,a,b)

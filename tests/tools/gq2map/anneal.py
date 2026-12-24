import json,random,math,itertools,sys
pe=json.load(open('/tmp/gq2/map/pedges.json'))
pre=sys.argv[1]; W,H=float(sys.argv[2]),float(sys.argv[3])
E=[(a,b) for a,b in pe if a.startswith(pre) and b.startswith(pre)]
N=sorted({x for e in E for x in e})
PIN={'w_field':(3.0,30.0),'w_valley':(12.0,3.0)}
E=[e for e in E if not ({'w_dead','w_waste','w_lava','w_mouth','w_door','w_road'}&set(e))]
N=sorted({x for e in E for x in e})
def X(p,q,r,s):
    def o(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    return o(p,q,r)*o(p,q,s)<0 and o(r,s,p)*o(r,s,q)<0
def segd(p,a,b):
    (x,y),(ax,ay),(bx,by)=p,a,b; dx,dy=bx-ax,by-ay; t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy+1e-9))); return math.hypot(x-ax-dx*t,y-ay-dy*t)
def cost(P):
    c=0
    for e,f in itertools.combinations(E,2):
        if set(e)&set(f): continue
        if X(P[e[0]],P[e[1]],P[f[0]],P[f[1]]): c+=100
    for n in N:
        for a,b in E:
            if n in (a,b): continue
            d=segd(P[n],P[a],P[b])
            if d<1.2: c+=(1.2-d)*20
    for a,b in itertools.combinations(N,2):
        d=math.dist(P[a],P[b])
        if d<2.4: c+=(2.4-d)*20
    for a,b in E: c+=math.dist(P[a],P[b])*0.3
    return c
best=None
for run in range(6):
    random.seed(run); P={n:(random.uniform(1,W-1),random.uniform(1,H-1)) for n in N}; P.update(PIN); c=cost(P); T=50
    for it in range(25000):
        n=random.choice([m for m in N if m not in PIN]); old=P[n]; P[n]=(min(W-1,max(1,old[0]+random.gauss(0,1.2))),min(H-1,max(1,old[1]+random.gauss(0,1.2))))
        c2=cost(P)
        if c2<c or random.random()<math.exp((c-c2)/T): c=c2
        else: P[n]=old
        T=max(0.05,T*0.9996)
    if not best or c<best[0]: best=(c,dict(P))
    print(run,round(c,1),file=sys.stderr)
c,P=best
cr=sum(1 for e,f in itertools.combinations(E,2) if not set(e)&set(f) and X(P[e[0]],P[e[1]],P[f[0]],P[f[1]]))
print('crossings',cr); print({k:(round(v[0],1),round(v[1],1)) for k,v in P.items()})

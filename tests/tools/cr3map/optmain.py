# Lay out the main map's sea lanes without crossings: the places whose position the book does not pin down may move a little
# (FREE: how far, in units), and every long voyage gets waypoints that may move anywhere at sea. Writes override.json (places)
# and via.json (each lane's waypoints).
import json,sys,math,random,itertools
sys.path.insert(0,'/tmp/cr3/map')
import coords
iters=int(sys.argv[1]) if len(sys.argv)>1 else 40000; random.seed(int(sys.argv[2]) if len(sys.argv)>2 else 1)
FREE={'aea_voyage':6,'ogygia':3,'markos_isle':2,'storm':2,'adrift':2,'west_sea':4,'homeward':6,'african_town':5,'purged_sea':4,'althenesos':4,
 'furies':4,'italy':2,'djinn':3,'cumae':1.2,'sirens':1.2,'troad_sea':1.2,'aegean':2,'caravan':3,'desert':4,'phthia':0.6,'thrace':1.5,'lemnos':0.6,
 'pelion_shore':0.8,'demetrias':0.6,'pelion_path':0.8,'chiron':0.6,'flowers':0.8,'pelion':0.6,'road':0.6,'snow':0.8,'phytalidae':0.8,'troezen':0.6,
 'piraeus':0.5,'athens':0.4,'thebes':0.4,'naxos':0.6,'liguria':1.0,'olbia':0.8,'aea':0.6,'circe':0.6,'lotus':1.0,'africa_shore':1.5,'paphos':0.6,
 'paphos_temple':0.8,'scylla':0.8,'taenarum':0.4,'symplegades':0.6,'chalcedon':0.6,'oasis':1.0,
 }
pe=[tuple(e) for e in json.load(open('/tmp/cr3/map/pedges.json'))]
pfx=lambda k:k[:2] if len(k)>2 and k[1]=='_' else ''
E=[(a,b) for a,b in pe if pfx(a)=='' and pfx(b)=='' and frozenset((a,b)) not in __import__('roads').JUMPPAIR]
import roads as _R
SEA=lambda a,b: frozenset((a,b)) not in _R.LAND and frozenset((a,b)) not in _R.RIVER
exec(open('/tmp/cr3/map/head.txt').read())
def inpoly(x,y,P_):
    c=False; n=len(P_)
    for i in range(n):
        (x1,y1),(x2,y2)=P_[i],P_[(i+1)%n]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1+1e-12)+x1: c=not c
    return c
def onland(x,y): return (inpoly(x,y,COAST) or any(inpoly(x,y,P_) for P_ in ISLES)) and not any(inpoly(x,y,P_) for P_ in LAKES)
BOX=[(a[0],a[1],a[2],a[3]) for a in INSETS]
def inbox(x,y): return any(b[0]-0.3<=x<=b[2]+0.3 and b[1]-0.3<=y<=b[3]+0.3 for b in BOX)
C0={k:tuple(coords._BASE[k]) for a,b in E for k in (a,b)}
P=dict(C0)
for k,v in coords.C.items():
    if k in P: P[k]=tuple(v)
NW=int(__import__('os').environ.get('NW','2')); LONG=float(__import__('os').environ.get('LONG','6'))
VIA={}
old=json.load(open('/tmp/cr3/map/via.json')) if __import__('os').path.exists('/tmp/cr3/map/via.json') and not __import__('os').environ.get('FRESH') else {}
for a,b in E:
    k=a+'|'+b
    if k in old: VIA[k]=[tuple(p) for p in old[k]]; continue
    L=math.dist(P[a],P[b])
    if L>LONG and SEA(a,b): VIA[k]=[(P[a][0]+(P[b][0]-P[a][0])*t/(NW+1),P[a][1]+(P[b][1]-P[a][1])*t/(NW+1)) for t in range(1,NW+1)]
NV={a+'|'+b:v for (a,b),v in _R.NILEVIA.items()}; NV.update({b+'|'+a:v[::-1] for (a,b),v in _R.NILEVIA.items()})
def segs(P,V):
    S=[]
    for a,b in E:
        pts=[P[a]]+(NV.get(a+'|'+b) or V.get(a+'|'+b,[]))+[P[b]]
        for i in range(len(pts)-1): S.append(((a,b,i),pts[i],pts[i+1]))
    return S
def X(p,q,r,s):
    def o(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    return o(p,q,r)*o(p,q,s)<0 and o(r,s,p)*o(r,s,q)<0
def dseg(p,a,b):
    (x,y),(ax,ay),(bx,by)=p,a,b; dx,dy=bx-ax,by-ay; t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy+1e-9))); return math.hypot(x-ax-dx*t,y-ay-dy*t)
N=sorted(C0)
def cost(P,V,detail=False):
    S=segs(P,V); cr=0; nr=0; cl=0; dv=0
    for (ka,p,q),(kb,r,s) in itertools.combinations(S,2):
        if {ka[0],ka[1]}&{kb[0],kb[1]} and (ka[:2]==kb[:2] or p in (r,s) or q in (r,s)): continue
        if X(p,q,r,s): cr+=1
    for k in N:
        for (ka,p,q) in S:
            if k in ka[:2]: continue
            if dseg(P[k],p,q)<0.8: nr+=1
    for a,b in itertools.combinations(N,2):
        d=math.dist(P[a],P[b])
        if d<1.5: cl+=1.5-d
    for k in N: dv+=math.dist(P[k],C0[k])
    L=sum(math.dist(p,q) for _,p,q in S)
    # sharp bends at waypoints read badly
    bend=0
    for a,b in E:
        pts=[P[a]]+V.get(a+'|'+b,[])+[P[b]]
        for i in range(1,len(pts)-1):
            u=(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); w=(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1])
            nu=math.hypot(*u)+1e-9; nw=math.hypot(*w)+1e-9; cosv=(u[0]*w[0]+u[1]*w[1])/nu/nw
            if cosv<0.3: bend+=(0.3-cosv)
    land=0; inb=0
    for (ka,p,q) in S:
        sea=SEA(ka[0],ka[1]); L_=math.dist(p,q); n_=max(1,int(L_/0.6))
        for t in range(1,n_):
            x=p[0]+(q[0]-p[0])*t/n_; y=p[1]+(q[1]-p[1])*t/n_
            if inbox(x,y): inb+=1
            if sea and onland(x,y) and math.dist((x,y),P[ka[0]])>1.2 and math.dist((x,y),P[ka[1]])>1.2: land+=1
    for k in N:
        if inbox(*P[k]): inb+=5
    c=cr*1000+nr*120+cl*80+dv*4+L*0.25+bend*40+land*int(__import__('os').environ.get('LANDW','70'))+inb*60
    return (round(c),cr,nr,round(cl,2),round(dv,1),land,inb) if detail else c
cur=cost(P,VIA); best=(dict(P),{k:list(v) for k,v in VIA.items()}); bc=cur
T=200.0; keys=[k for k in N if k in FREE]; vk=list(VIA)
print('start',cost(P,VIA,True))
for i in range(iters):
    if vk and random.random()<0.55:
        k=random.choice(vk); j=random.randrange(len(VIA[k])); x,y=VIA[k][j]; s=random.choice([0.5,1,2,4])
        old=VIA[k][j]; VIA[k][j]=(x+random.uniform(-s,s),y+random.uniform(-s,s)); c=cost(P,VIA)
        if c<cur or random.random()<math.exp((cur-c)/max(T,0.01)): cur=c
        else: VIA[k][j]=old
    else:
        k=random.choice(keys); r=FREE[k]; x,y=P[k]; s=random.choice([0.3,0.6,1.2])
        nx,ny=x+random.uniform(-s,s),y+random.uniform(-s,s)
        if math.dist((nx,ny),C0[k])>r: continue
        old=P[k]; P[k]=(nx,ny); c=cost(P,VIA)
        if c<cur or random.random()<math.exp((cur-c)/max(T,0.01)): cur=c
        else: P[k]=old
    if cur<bc: bc=cur; best=(dict(P),{k:list(v) for k,v in VIA.items()})
    T*=0.9997
P,VIA=best
print('best',cost(P,VIA,True))
ov=json.load(open('/tmp/cr3/map/override.json')) if __import__('os').path.exists('/tmp/cr3/map/override.json') else {}
for k in N: ov[k]=[round(P[k][0],2),round(P[k][1],2)]
json.dump(ov,open('/tmp/cr3/map/override.json','w'),indent=0)
json.dump({k:[[round(x,2),round(y,2)] for x,y in v] for k,v in VIA.items()},open('/tmp/cr3/map/via.json','w'),indent=0)

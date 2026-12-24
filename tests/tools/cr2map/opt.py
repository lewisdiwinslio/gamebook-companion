# Move the places of one plan to take out crossings and near-misses, keeping each painted hall's compass ways true.
import json,sys,math,random,itertools,importlib
sys.path.insert(0,'/tmp/cr2/map')
import coords; importlib.reload(coords)
pre=sys.argv[1]; iters=int(sys.argv[2]) if len(sys.argv)>2 else 20000; seed=int(sys.argv[3]) if len(sys.argv)>3 else 1
random.seed(seed)
TH=float(__import__("os").environ.get("TH","1.9")); LW=float(__import__("os").environ.get("LW","0.3"))
C=dict(coords.C)
if __import__('os').environ.get('FRESH'):
    import importlib
    for k in list(C):
        if k.startswith(pre) and k in coords._BASE: C[k]=coords._BASE[k]
pe=[tuple(e) for e in json.load(open('/tmp/cr2/map/pedges.json'))]
pfx=lambda k:k[:2] if k[:2] in ('k_','l_','r_') else ''
E=[(a,b) for a,b in pe if pfx(a)==pre and pfx(b)==pre] if pre!='' else [(a,b) for a,b in pe if pfx(a)=='' and pfx(b)=='']
N=sorted({x for e in E for x in e})
# compass constraints from the book (labyrinth halls)
DIRS=[]
if pre=='l_':
    import subprocess
    Ed=json.loads(subprocess.run(['node','/tmp/cr2/map/e.js'],capture_output=True,text=True).stdout)
    sys.path.insert(0,'/tmp/cr2/map'); import assign
    PL={str(s):k for k,(n,kd,ss) in assign.A.items() for s in ss}
    for a,b,(dx,dy) in Ed:
        pa,pb=PL.get(str(a)),PL.get(str(b))
        if pa and pb and pa!=pb and pa.startswith('l_') and pb.startswith('l_'): DIRS.append((pa,pb,dx,dy))
FIX=set(json.load(open('/tmp/cr2/map/fix.json')).get(pre,[])) if __import__('os').path.exists('/tmp/cr2/map/fix.json') else set()
def X(p,q,r,s):
    def o(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    return o(p,q,r)*o(p,q,s)<0 and o(r,s,p)*o(r,s,q)<0
def dseg(p,a,b):
    (x,y),(ax,ay),(bx,by)=p,a,b; dx,dy=bx-ax,by-ay; t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy+1e-9))); return math.hypot(x-ax-dx*t,y-ay-dy*t)
def cost(P,detail=False):
    c=0; cr=0; nr=0; dv=0; cl=0
    for (a,b),(r,s) in itertools.combinations(E,2):
        if {a,b}&{r,s}: continue
        if X(P[a],P[b],P[r],P[s]): cr+=1
    for k in N:
        for a,b in E:
            if k in (a,b): continue
            if dseg(P[k],P[a],P[b])<0.9: nr+=1
    for a,b in itertools.combinations(N,2):
        d=math.dist(P[a],P[b])
        if d<TH: cl+=(TH-d)
    for a,b,dx,dy in DIRS:
        vx,vy=P[b][0]-P[a][0],P[b][1]-P[a][1]
        if dx: ok=(vx*dx>0.4) and abs(vy)<=abs(vx)*1.2
        else: ok=(vy*dy>0.4) and abs(vx)<=abs(vy)*1.2
        if not ok: dv+=1
    L=sum(math.dist(P[a],P[b]) for a,b in E)
    c=cr*100+nr*40+dv*60+cl*30+L*0.3
    return (c,cr,nr,dv,round(cl,1)) if detail else c
P={k:C[k] for k in N}
INC={k:[e for e in E if k in e] for k in N}
DK={k:[d for d in DIRS if k in d[:2]] for k in N}
def local(P,k):
    c=0
    for e in INC[k]:
        for f in E:
            if set(e)&set(f): continue
            if X(P[e[0]],P[e[1]],P[f[0]],P[f[1]]): c+=1000
        c+=math.dist(P[e[0]],P[e[1]])*LW
    for a,b in E:
        if k in (a,b): continue
        if dseg(P[k],P[a],P[b])<0.9: c+=150
    for e in INC[k]:
        for j in N:
            if j in e: continue
            if dseg(P[j],P[e[0]],P[e[1]])<0.9: c+=150
    for j in N:
        if j==k: continue
        d=math.dist(P[k],P[j])
        if d<TH: c+=(TH-d)*30
    for a,b,dx,dy in DK[k]:
        vx,vy=P[b][0]-P[a][0],P[b][1]-P[a][1]
        if dx: ok=(vx*dx>0.4) and abs(vy)<=abs(vx)*1.2
        else: ok=(vy*dy>0.4) and abs(vx)<=abs(vy)*1.2
        if not ok: c+=60
    return c
cur=cost(P); best=dict(P); bc=cur
box=json.load(open('/tmp/cr2/map/boxes.json'))[pre]
T=40.0
for i in range(iters):
    k=random.choice(N)
    if k in FIX: continue
    x,y=P[k]; s=random.choice([0.4,0.8,1.6,3.0])
    nx=min(box[2],max(box[0],round((x+random.uniform(-s,s))*5)/5)); ny=min(box[3],max(box[1],round((y+random.uniform(-s,s))*5)/5))
    l0=local(P,k); old=P[k]; P[k]=(nx,ny); l1=local(P,k); c=cur+l1-l0
    if c<cur or random.random()<math.exp((cur-c)/max(T,0.01)): cur=c
    else: P[k]=old
    if cur<bc: bc=cur; best=dict(P)
    T*=0.9996
print(pre,'cost',cost(best,True))
OUT=__import__('os').environ.get('OUT','/tmp/cr2/map/override.json')
ov=json.load(open('/tmp/cr2/map/override.json')) if __import__('os').path.exists('/tmp/cr2/map/override.json') else {}
for k,v in best.items(): ov[k]=[round(v[0],2),round(v[1],2)]
json.dump(ov,open(OUT,'w'),indent=0)

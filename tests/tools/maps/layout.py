import json,sys,re,subprocess,statistics,math,concurrent.futures as cf
key=sys.argv[1]; S=json.load(open(f'/tmp/dm/{key}.spec.json'))
P=S['places']; ids=list(P); ix={k:i for i,k in enumerate(ids)}
pl={s:k for k,v in P.items() for s in v['secs']}
W=re.compile(r'\b(north|south|east|west)(?:ward|wards|ern)?\b',re.I); DC={'north':1,'south':2,'east':3,'west':4}
dirs={}
for a,b,l in S.get('labels',[]):
    A,B=pl.get(a),pl.get(b)
    if not A or not B or A==B: continue
    m=W.findall(l)
    if len(set(x.lower() for x in m))==1: dirs.setdefault((A,B),DC[m[0].lower()])
OV=json.load(open('/tmp/dm/overrides.json')).get(key,{})
for a,b,d in OV.get('dirs',[]):
    A,B=pl.get(a,a),pl.get(b,b); dirs[(A,B)]=DC[d]
L={}
for a,b,t in S['links']:
    if a not in P or b not in P or a==b: continue
    k=tuple(sorted((a,b)))
    if k in L: L[k]['j']=L[k]['j'] and t!='w'; continue
    L[k]={'j':t!='w'}
for k,v in L.items(): v['da']=dirs.get((k[0],k[1]),0); v['db']=dirs.get((k[1],k[0]),0)
if OV.get('compass'):
    for k,v in L.items():
        if not (v['da'] or v['db']): v['j']=True
lens=[math.hypot(P[a]['x']-P[b]['x'],P[a]['y']-P[b]['y']) for (a,b),v in L.items() if not v['j']]
sc=statistics.median(lens) if lens else 1
pin=float(sys.argv[2]) if len(sys.argv)>2 else 0.0
start=S.get('start_place') or pl.get('start')
T0='1.5'; HARDv='0'; MINRv=sys.argv[sys.argv.index('--minr')+1] if '--minr' in sys.argv else '0.8'
if '--kk' in sys.argv:
    import networkx as nx
    G=nx.Graph(); G.add_nodes_from(ids); G.add_edges_from([k for k,v in L.items() if not v['j']]); G.add_edges_from([k for k,v in L.items() if v['j']],weight=3)
    pp=nx.kamada_kawai_layout(G)
    xs_=[v[0] for v in pp.values()]; ys_=[v[1] for v in pp.values()]; span=max(max(xs_)-min(xs_),max(ys_)-min(ys_)) or 1; n_=len(ids)**0.5*1.6
    for k in ids: P[k]['x'],P[k]['y']=pp[k][0]/span*n_*sc, pp[k][1]/span*n_*sc
if '--tutte' in sys.argv:
    import networkx as nx
    G=nx.Graph(); G.add_nodes_from(ids); G.add_edges_from([k for k,v in L.items() if not v['j']])
    ok,emb=nx.check_planarity(G)
    comps=sorted(nx.connected_components(G),key=len,reverse=True); off=0.0; pp={}
    for comp in comps:
        H=G.subgraph(comp)
        if len(comp)<3:
            for q,k in enumerate(comp): pp[k]=(off+q,0)
            off+=3; continue
        ok,em=nx.check_planarity(H)
        seen=set(); faces=[]
        for u,v in em.edges():
            if (u,v) in seen: continue
            fc=em.traverse_face(u,v,mark_half_edges=seen); faces.append(fc)
        outer=max(faces,key=len); R=len(comp)**0.5*1.2
        pos_={}
        for q,k in enumerate(outer): a=2*math.pi*q/len(outer); pos_[k]=(R*math.cos(a),R*math.sin(a))
        inner=[k for k in comp if k not in pos_]
        for k in inner: pos_[k]=(0.0,0.0)
        for it in range(3000):
            for k in inner:
                nb=list(H.neighbors(k)); pos_[k]=(sum(pos_[n][0] for n in nb)/len(nb),sum(pos_[n][1] for n in nb)/len(nb))
        for k,(x,y) in pos_.items(): pp[k]=(x+off+R,y)
        off+=2*R+3
    for k in ids: P[k]['x'],P[k]['y']=pp[k][0]*sc, pp[k][1]*sc
    T0='1.0'; HARDv='1'
if '--planar' in sys.argv:
    import networkx as nx
    G=nx.Graph(); G.add_nodes_from(ids); G.add_edges_from([k for k,v in L.items() if not v['j']])
    ok,emb=nx.check_planarity(G)
    if ok:
        pp=nx.combinatorial_embedding_to_pos(emb) if hasattr(nx,'combinatorial_embedding_to_pos') else nx.planar_layout(G)
        pp=nx.planar_layout(G)
        xs_=[v[0] for v in pp.values()]; ys_=[v[1] for v in pp.values()]
        span=max(max(xs_)-min(xs_),max(ys_)-min(ys_)) or 1
        n_=len(ids)**0.5*1.6
        for k in ids: P[k]['x'],P[k]['y']=pp[k][0]/span*n_*sc, pp[k][1]/span*n_*sc
        T0='1.0'; HARDv='1'
inp=[f"{len(ids)} {len(L)}"]
for k in ids: inp.append(f"{P[k]['x']/sc:.4f} {P[k]['y']/sc:.4f} 1 {1 if k==start and pin>0 else 0}")
for (a,b),v in L.items(): inp.append(f"{ix[a]} {ix[b]} {v['da']} {v['db']} {1 if v['j'] else 0}")
inp='\n'.join(inp)+'\n'
iters=int(sys.argv[3]) if len(sys.argv)>3 else 400000
def run(seed):
    r=subprocess.run(['/tmp/dm/c/anneal',str(iters),str(seed),str(pin),T0,HARDv,MINRv],input=inp,capture_output=True,text=True)
    x,w=map(int,re.findall(r'\d+',r.stderr)[:2]); return (x,w,seed,r.stdout)
def check(pp):
    def o(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    def cr(p1,p2,p3,p4): return o(p1,p2,p3)*o(p1,p2,p4)<0 and o(p3,p4,p1)*o(p3,p4,p2)<0
    Wk=[(a,b,v) for (a,b),v in L.items() if not v['j']]; n=0; bad=0
    for i in range(len(Wk)):
        for j in range(i+1,len(Wk)):
            a,b,_=Wk[i];c,d,_=Wk[j]
            if len({a,b,c,d})==4 and cr(pp[a],pp[b],pp[c],pp[d]): n+=1
    V={1:(0,-1),2:(0,1),3:(1,0),4:(-1,0)}
    for a,b,v in Wk:
        dx,dy=pp[b][0]-pp[a][0],pp[b][1]-pp[a][1]; r=math.hypot(dx,dy)+1e-9
        for d,sg in ((v['da'],1),(v['db'],-1)):
            if d and (dx*sg*V[d][0]+dy*sg*V[d][1])/r<0.5: bad+=1
    return n,bad
orig={k:[P[k]['x']/sc,P[k]['y']/sc] for k in ids}
on,ob=check(orig)
print('original layout: crossings',on,'wrong way',ob)
if on==0 and ob==0 and '--force' not in sys.argv:
    json.dump({'pos':orig,'links':[[a,b,v['j'],v['da'],v['db']] for (a,b),v in L.items()]},open(f'/tmp/dm/{key}.lay.json','w')); print(key,'kept as drawn'); sys.exit()
with cf.ThreadPoolExecutor(2) as ex: res=list(ex.map(run,range(1,5)))
res.sort(); x,w,seed,out=res[0]
if '--hard2' in sys.argv:
    pos0=[list(map(float,q.split())) for q in out.strip().split('\n')]
    inp2=[inp.split('\n')[0]]+[f"{pos0[i][0]:.4f} {pos0[i][1]:.4f} 1 0" for i in range(len(ids))]+inp.strip().split('\n')[1+len(ids):]
    inp=('\n'.join(inp2))+'\n'; T0='0.6'; HARDv='1'
    with cf.ThreadPoolExecutor(2) as ex: res=list(ex.map(run,range(11,13)))
    res.sort(); x,w,seed,out=res[0]
pos=[list(map(float,l.split())) for l in out.strip().split('\n')]
print(key,'places',len(ids),'links',len(L),'directions',sum(1 for v in L.values() if v['da'] or v['db']),'best crossings',x,'wrong way',w,'all',[(r[0],r[1]) for r in res])
json.dump({'pos':{k:pos[i] for i,k in enumerate(ids)},'links':[[a,b,v['j'],v['da'],v['db']] for (a,b),v in L.items()]},open(f'/tmp/dm/{key}.lay.json','w'))

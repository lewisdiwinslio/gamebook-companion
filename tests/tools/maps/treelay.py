# Lay out a book with no compass as a real place: the way you first reach each place forms the roads out from the start;
# other walks are drawn only where they fit without crossing a road. Then polish with the annealer (no new crossings allowed).
import json,sys,math,collections,subprocess,re
key=sys.argv[1]; S=json.load(open(f'/tmp/dm/{key}.spec.json')); P=S['places']; ids=list(P)
pl={s:k for k,v in P.items() for s in v['secs']}; start=pl.get('start',ids[0])
W=collections.defaultdict(set); J=collections.defaultdict(set)
for a,b,t in S['links']:
    if a==b: continue
    (W if t=='w' else J)[a].add(b); (W if t=='w' else J)[b].add(a)
# roots: start; tree by BFS over walks, then jumps to reach the rest
par={start:None}; order=[start]; q=[start]
while q:
    nq=[]
    for u in q:
        for v in sorted(W[u],key=lambda x:-len(W[x])):
            if v not in par: par[v]=u; nq.append(v); order.append(v)
    q=nq
    if not q:
        rest=[k for k in ids if k not in par]
        for u in order:
            for v in J[u]:
                if v not in par and not q: par[v]=u; q=[v]; order.append(v)
        if not q and rest: par[rest[0]]=start; q=[rest[0]]; order.append(rest[0])
ch=collections.defaultdict(list)
for v,u in par.items():
    if u is not None: ch[u].append(v)
size={}
def sz(u):
    size[u]=1+sum(sz(v) for v in ch[u]); return size[u]
sz(start)
pos={}
def place(u,a0,a1,d):
    a=(a0+a1)/2; r=d*1.15; pos[u]=[r*math.cos(a),r*math.sin(a)]
    tot=sum(size[v] for v in ch[u]); x=a0
    for v in sorted(ch[u],key=lambda v:size[v]):
        w=(a1-a0)*size[v]/tot; place(v,x,x+w,d+1); x+=w
place(start,-math.pi,math.pi,0)
# tree links are roads; jumps stay jumps; other walks are added if they cross nothing
def o(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def cr(p1,p2,p3,p4): return o(p1,p2,p3)*o(p1,p2,p4)<0 and o(p3,p4,p1)*o(p3,p4,p2)<0
links={}
for v,u in par.items():
    if u is not None: links[tuple(sorted((u,v)))]='w' if v in W[u] or u==start else 'j'
for a,b,t in S['links']:
    k=tuple(sorted((a,b)))
    if a!=b and k not in links: links[k]='x' if t=='w' else 'j'
json.dump({'pos':pos},open('/tmp/dm/_tl.json','w'))
ix={k:i for i,k in enumerate(ids)}
def anneal(lk,hard,T0,iters,seed):
    inp=[f"{len(ids)} {len(lk)}"]+[f"{pos[k][0]:.4f} {pos[k][1]:.4f} 1 {1 if k==start else 0}" for k in ids]+[f"{ix[a]} {ix[b]} 0 0 {0 if t=='w' else 1}" for (a,b),t in lk.items()]
    r=subprocess.run(['/tmp/dm/c/anneal',str(iters),str(seed),'0',str(T0),str(hard),sys.argv[2] if len(sys.argv)>2 else '1.2'],input='\n'.join(inp)+'\n',capture_output=True,text=True)
    return [list(map(float,l.split())) for l in r.stdout.strip().split('\n')],r.stderr.strip()
roads={k:t for k,t in links.items() if t in 'wj'}
p2,msg=anneal(roads,1,1.0,int(sys.argv[3]) if len(sys.argv)>3 else 300000,1)
for i,k in enumerate(ids): pos[k]=p2[i]
# add extra walks that cross nothing now drawn
drawn=[k for k,t in roads.items() if t=='w']
for k,t in links.items():
    if t!='x': continue
    a,b=k
    if not any(len({a,b,c,d})==4 and cr(pos[a],pos[b],pos[c],pos[d]) for c,d in drawn):
        links[k]='w'; drawn.append(k)
    else: links[k]='r'   # the way back: not drawn
print(key,'places',len(ids),msg,'roads',len(roads),'extra walks drawn',sum(1 for t in links.values() if t=='w')-sum(1 for t in roads.values() if t=='w'),'left as way back',sum(1 for t in links.values() if t=='r'))
json.dump({'pos':pos,'links':[[a,b,t!='w',0,0] for (a,b),t in links.items() if t!='r']},open(f'/tmp/dm/{key}.lay.json','w'))

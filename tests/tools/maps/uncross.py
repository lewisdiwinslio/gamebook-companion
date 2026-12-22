# Keep the roads that lie flat: first the ones that first reach each place from the start, then any others that
# cross nothing already drawn. The rest are left for the map to show as the way round (or a dotted jump).
import json,sys,collections
key=sys.argv[1]; L=json.load(open(f'/tmp/dm/{key}.lay.json')); pos=L['pos']
S=json.load(open(f'/tmp/dm/{key}.spec.json')); pl={s:k for k,v in S['places'].items() for s in v['secs']}; start=pl.get('start')
def o(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def cr(p1,p2,p3,p4): return o(p1,p2,p3)*o(p1,p2,p4)<0 and o(p3,p4,p1)*o(p3,p4,p2)<0
W=[l for l in L['links'] if not l[2]]; J=[l for l in L['links'] if l[2]]
adj=collections.defaultdict(list)
for l in W: adj[l[0]].append(l); adj[l[1]].append(l)
order=[]; seen={start}; q=[start]; used=set()
while q:
    u=q.pop(0)
    for l in sorted(adj[u],key=lambda l:abs(pos[l[0]][0]-pos[l[1]][0])+abs(pos[l[0]][1]-pos[l[1]][1])):
        v=l[1] if l[0]==u else l[0]
        if v not in seen: seen.add(v); q.append(v); order.append(l); used.add(id(l))
order+= sorted([l for l in W if id(l) not in used],key=lambda l:abs(pos[l[0]][0]-pos[l[1]][0])+abs(pos[l[0]][1]-pos[l[1]][1]))
keep=[]
for l in order:
    a,b=l[0],l[1]
    if any(len({a,b,c[0],c[1]})==4 and cr(pos[a],pos[b],pos[c[0]],pos[c[1]]) for c in keep): continue
    keep.append(l)
print(key,'roads',len(W),'kept',len(keep))
L['links']=keep+J
json.dump(L,open(f'/tmp/dm/{key}.lay.json','w'))

# Make sure every move the book allows shows on the map: each section has a spot, and each step from one place
# to another lights up the road between them, or, where no road joins them, a dotted line for the jump.
import json,sys,collections,math
key=sys.argv[1]
p='/tmp/land/items.json' if key=='ff3' else f'/tmp/dm/{key}.items.json'
D=json.load(open(p)); S=json.load(open(f'/tmp/dm/{key}.spec.json')) if key!='ff3' else None
if key=='ff3':
    E=[tuple(x[:2]) for x in json.load(open('/tmp/land/dirs2.json'))]; secs_all=sorted({s for e in E for s in e}|{'start'})
    E+= [('start','1')]
else:
    E=[tuple(e) for e in S['edges']]; secs_all=S['sections']
items=D['items']; loc=D['loc']
# groups of sections that make up one place
grp={}
def gid(lst): return tuple(sorted(lst))
for it in items:
    if it['k']=='x': continue
    for k in ('s','a','b'):
        if it.get(k):
            g=gid(it[k])
            for s in it[k]: grp.setdefault(s,g)
# sections with no place: put them where they are reached from (or lead to)
nb=collections.defaultdict(list)
for a,b in E: nb[a].append(b); nb[b].append(a)
fixed=0
STAY=set(S.get('stay',[])) if S else set()   # sections shown where you were (a death reached from many places)
for _ in range(5):
    for s in secs_all:
        if s in STAY: continue
        if s in grp and s in loc: continue
        for t in nb.get(s,[]):
            if t in grp and t in loc:
                grp.setdefault(s,grp[t]); loc.setdefault(s,loc[t]); fixed+=1; break
nogrp=[s for s in secs_all if s not in grp or s not in loc]
# the roads between places
adj=collections.defaultdict(list)
trail=[it for it in items if it['k']=='t' and it.get('a') and it.get('b')]
for i,it in enumerate(trail):
    A,B=gid(it['a']),gid(it['b'])
    if A!=B: adj[A].append((B,i)); adj[B].append((A,i))
def path(A,B,limit=40 if key in ('gq3','ff54') else 6):
    prev={A:None}; q=[A]
    while q:
        u=q.pop(0)
        if u==B: break
        for v,i in adj[u]:
            if v not in prev: prev[v]=(u,i); q.append(v)
    if B not in prev: return None
    seq=[]; u=B
    while prev[u]: u,i=prev[u]; seq.append(i)
    return seq if len(seq)<=limit else None
# where a place's sections were added for a section (so the place itself shows)
newjump=collections.defaultdict(list); onroad=0
ins=set(x for it in trail for x in it.get('s',[]))
self_lit=0
for a,b in E:
    if a not in grp or b not in grp: continue
    A,B=grp[a],grp[b]
    if A==B: continue
    if a in ins or b in ins or key in ('ak','akd'):
        self_lit+=1; continue
    pa=path(A,B)
    if pa:
        onroad+=1
        for i in pa:
            for it in trail:
                pass
        # every piece of road with the same ends gets the step
        ends=set()
        for i in pa: ends.add((gid(trail[i]['a']),gid(trail[i]['b'])))
        for it in trail:
            if (gid(it['a']),gid(it['b'])) in ends: it.setdefault('e',[]); 
            if (gid(it['a']),gid(it['b'])) in ends and f'{a}>{b}' not in it['e']: it['e'].append(f'{a}>{b}')
    else:
        covered=any(it['k']=='j' and f'{a}>{b}' in it.get('e',[]) for it in items)
        if not covered: newjump[tuple(sorted((A,B)))].append(f'{a}>{b}')
for (A,B),ev in newjump.items():
    (ax,ay)=loc[A[0]]; (bx,by)=loc[B[0]]
    mx,my=(ax+bx)/2,(ay+by)/2; nx,ny=-(by-ay),(bx-ax); L=math.hypot(nx,ny)+1e-6; mx+=nx/L*min(50,L*.18); my+=ny/L*min(50,L*.18)
    items.append({'k':'j','z':5,'e':ev,'m':f'<path d="M{ax:.0f},{ay:.0f} Q{mx:.0f},{my:.0f} {bx:.0f},{by:.0f}" class="lm-jump" fill="none" stroke="#7a2e1f" stroke-width="1.6" stroke-dasharray="2 4"/>'})
# every section's place must be drawn: if a section's group has no place item, show the section with its neighbours' place
shown=set()
for it in items:
    for k in ('s',):
        for s in it.get(k,[]): shown.add(s)
unseen=[s for s in secs_all if s not in shown]
# attach unseen sections to the place items of their group so the place shows when they are reached
for it in items:
    if it['k'] in ('p','l') and it.get('s'):
        g=gid(it['s'])
        add=[s for s in unseen if grp.get(s)==g]
        if add: it['s']=it['s']+add
# and to trail ends
for it in trail:
    for k in ('a','b'):
        g=gid(it[k]); add=[s for s in unseen if grp.get(s)==g and s not in it[k]]
        if add: it[k]=it[k]+add
D['items']=sorted(items,key=lambda i:i.get('z',0)); D['loc']=loc
json.dump(D,open(p,'w'))
# final audit
allshow=set(s for it in D['items'] for k in ('s','a','b') for s in it.get(k,[]))
noloc=[s for s in secs_all if s not in loc]
print(f"{key}: sections {len(secs_all)}, no spot {len(noloc)}, never shown {len([s for s in secs_all if s not in allshow])}, moves between places {sum(1 for a,b in E if a in grp and b in grp and grp[a]!=grp[b])}, on roads {onroad}, as jumps {sum(len(v) for v in newjump.values())}, along trails {self_lit}, unplaced {nogrp[:8]}")

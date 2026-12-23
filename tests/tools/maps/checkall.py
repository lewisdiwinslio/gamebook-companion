# For every choice in every book (each step from one section to another), work out exactly what the map would show
# after taking it, the same way the app does, and report any step where you would be off the map, the place you
# reached would not be drawn, or nothing would join where you were to where you went.
import json,sys
keys=sys.argv[1:]
tot=0
for key in keys:
    p='/tmp/land/items.json' if key=='ff3' else f'/tmp/dm/{key}.items.json'
    D=json.load(open(p)); loc=D['loc']; items=D['items']
    if key=='ff3': E=[tuple(x[:2]) for x in json.load(open('/tmp/land/dirs2.json'))]+[('start','1')]
    else: E=[tuple(e) for e in json.load(open(f'/tmp/dm/{key}.spec.json'))['edges']]
    E=sorted(set((a,b) for a,b in E if a!=b))
    # sections that no choice in the book leads to: traps for readers who skip ahead (Buffalo Castle's 7E gives a "magic sword",
    # then 19E vaporizes the cheater). No player can take these steps, so they need no place on the map.
    TRAPS={'bc':{'7E'},'bcd':{'7E'}}
    E=[(a,b) for a,b in E if a not in TRAPS.get(key,set())]
    def show(been,took):
        any_=lambda L:any(s in been for s in (L or []))
        vis=[]
        sh={}
        for it in items:
            if it['k']=='t': sh[it.get('id')]=(any_(it['s']) if it['s'] else (any_(it.get('a')) and any_(it.get('b')))) or any(e in took for e in it.get('e',[])) or any_(it.get('a')) or any_(it.get('b'))
        for it in items:
            k=it['k']
            if k=='g': continue
            if k=='j':
                if any(e in took for e in it.get('e',[])): vis.append(it)
                continue
            if k=='t':
                walked=(any_(it['s']) if it['s'] else (any_(it.get('a')) and any_(it.get('b')))) or any(e in took for e in it.get('e',[]))
                if walked or any_(it.get('a')) or any_(it.get('b')): vis.append(it)
                continue
            if any_(it.get('s')): vis.append(it)
        return vis
    bad={'offmap':[], 'notdrawn':[], 'nolink':[]}
    STAY=set() if key=='ff3' else set(json.load(open(f'/tmp/dm/{key}.spec.json')).get('stay',[]))
    for a,b in E:
        if a in STAY: continue   # after a stay section you are where you were before it
        been={a,b}; took={f'{a}>{b}'}
        vis=show(been,took)
        if b not in loc and a not in loc: bad['offmap'].append((a,b)); continue
        if not any(b in (it.get('s') or []) or b in (it.get('a') or []) or b in (it.get('b') or []) for it in vis) and b in loc:
            bad['notdrawn'].append((a,b))
        if a in loc and b in loc and loc[a]!=loc[b]:
            joined=any(f'{a}>{b}' in it.get('e',[]) for it in vis) or any((a in (it.get('a') or []) and b in (it.get('b') or [])) or (b in (it.get('a') or []) and a in (it.get('b') or [])) or (a in it.get('s',[]) and b in it.get('s',[])) or (it['k']=='t' and it.get('s') and (a in it['s'] or b in it['s'])) for it in vis if it['k'] in ('t','j'))
            if not joined and key not in ('ak','akd'): bad['nolink'].append((a,b))
    n=sum(len(v) for v in bad.values()); tot+=n
    print(f"{key:5} steps {len(E):4}  off the map {len(bad['offmap']):3}  place not drawn {len(bad['notdrawn']):3}  not joined {len(bad['nolink']):3}", (bad['offmap']+bad['notdrawn']+bad['nolink'])[:6])
print('total problems',tot)

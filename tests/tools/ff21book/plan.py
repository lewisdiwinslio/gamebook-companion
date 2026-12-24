import json,collections,sys
E=json.load(open('/tmp/dm/ff21.spec.json'))['edges']
G=collections.defaultdict(list)
for a,b in E: G[a].append(b)
DEAD=set(sys.argv[2].split(',')) if len(sys.argv)>2 else set()
def reach(s):
    S={s};Q=[s]
    while Q:
        x=Q.pop()
        for y in G[x]:
            if y not in S and y not in DEAD: S.add(y);Q.append(y)
    return S
R=sys.argv[1].split(',')
RS={r:reach(r) for r in R}
for a in R: print(a, [b for b in R if b!=a and b in RS[a]])

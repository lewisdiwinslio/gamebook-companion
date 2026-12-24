import json,collections,sys
E=json.load(open('/tmp/dm/ff21.spec.json'))['edges']
G=collections.defaultdict(list)
for a,b in E: G[a].append(b)
AV=set(sys.argv[2].split(',')) if len(sys.argv)>2 and sys.argv[2] else set()
def path(s,t):
    P={s:None};Q=[s]
    while Q:
        x=Q.pop(0)
        if x==t:
            r=[]
            while x: r.append(x); x=P[x]
            return r[::-1]
        for y in G[x]:
            if y not in P and (y not in AV or y==t): P[y]=x;Q.append(y)
T=sys.argv[1].split(','); full=[T[0]]
for a,b in zip(T,T[1:]):
    p=path(a,b)
    if not p: print('NOPATH',a,b); sys.exit()
    full+=p[1:]
print(','.join(full))

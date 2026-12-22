import sys,re,collections
exec(open('/tmp/sim/gpath.py').read().split("def path")[0].replace("f=sys.argv[1]","f=sys.argv[1]"))
a=int(sys.argv[2]); T=set(map(int,sys.argv[3].split(',')))
P={a:None};Q=[a]
for x in Q:
    if x in T:
        r=[]
        while x is not None: r.append(x); x=P[x]
        print(r[::-1]); break
    for y in sorted(G[x]):
        if y not in P: P[y]=x; Q.append(y)
else: print('None; reach',len(P))

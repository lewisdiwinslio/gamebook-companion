import re,collections,sys
f=sys.argv[1]
G=collections.defaultdict(set)
for l in open(f):
    m=re.match(r"def\((\d+),(.*)",l)
    if not m: continue
    s=int(m.group(1)); raw=m.group(2)
    for sp in re.findall(r"'((?:[A-Z]{3} \d+ ?)+)'",raw):
        for n in re.findall(r"\d+",sp): G[s].add(int(n))
    body=re.sub(r"'(?:[^'\\]|\\.)*'","",raw)
    body=re.sub(r"\[\s*\d+\s*,\s*\d+\s*,","[",body)
    body=re.sub(r"foe\([^)]*\)|(gold|lk|st|sk|cost|eat|lose|drop|flag|stD|dice|eat)\([^)]*\)|\b(?!win\b|to\b|late\b|lose\b|after\b)\w+:\s*-?\d+","",body)
    for n in re.findall(r"\b(\d{1,3})\b",body):
        n=int(n)
        if 1<=n<=800: G[s].add(n)
def path(a,b):
    P={a:None};Q=[a]
    for x in Q:
        if x==b:
            r=[]
            while x is not None: r.append(x);x=P[x]
            return r[::-1]
        for y in sorted(G[x]):
            if y not in P: P[y]=x;Q.append(y)
for p in sys.argv[2:]:
    a,b=map(int,p.split('-')); print(a,b,path(a,b))

import json,re,sys
secs=json.load(open(sys.argv[1]))['secs']; D=json.load(open(sys.argv[2]))
W={'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'twenty':20,'hundred':100}
for k,t in secs.items():
    dk=[x for x in D if x.upper()==k.upper()]
    if not dk: continue
    t2=re.sub(r'\b\d{1,2}[A-Ga-g]a?\b','',t)
    a=set(int(x) for x in re.findall(r'\b\d+\b',t2))|set(W[w.lower()] for w in re.findall(r'\b('+'|'.join(W)+r')\b',t2,re.I))
    g=' '.join(D[dk[0]]); g=re.sub(r'→ \w+|"to":"\w+"','',g)
    b=set(int(x) for x in re.findall(r'(?<![A-Za-z])\d+',g))
    miss=sorted(x for x in a-b if x>1 and x not in (100,))
    if miss: print(k, 'book numbers not in guide:', miss, '|', re.sub(r'\s+',' ',t)[:160])

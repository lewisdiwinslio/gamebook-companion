import json,re,sys
secs=json.load(open(sys.argv[1]))['secs']; D=json.load(open(sys.argv[2]))
ign=set(sys.argv[3].split(',')) if len(sys.argv)>3 else set()
def tg_text(t):
    t=re.sub(r'\s+',' ',t)
    return set(m.upper() for m in re.findall(r'\b(\d{1,2}[A-Ga-g]a?)\b',t))
def tg_desc(lines):
    out=set()
    for l in lines:
        for m in re.findall(r'→ (\w+)|"to":"(\w+)"|to=(\w+)',l):
            for x in m:
                if x: out.add(x.upper())
    return out
bad=0
for k,t in secs.items():
    K=k.upper()
    if K in ign: continue
    a=tg_text(t)-{K}; dk=[x for x in D if x.upper()==K]
    if not dk: print('MISSING in guide',k); bad+=1; continue
    b=tg_desc(D[dk[0]])
    if a-b or b-a: print(k,'book:',sorted(a-b),'guide only:',sorted(b-a)); bad+=1
for k in D:
    if k!='start' and k.upper() not in {x.upper() for x in secs}: print('guide has extra',k)
print('mismatches',bad)

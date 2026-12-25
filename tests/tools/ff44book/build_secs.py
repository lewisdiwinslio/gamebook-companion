import json,glob,re,collections
A={int(k):v for k,v in json.load(open('/tmp/ff44/assign.json')).items()}
rh={int(k):v for k,v in json.load(open('/tmp/ff44/hdrs.json'))['rh'].items()}
bypage=collections.defaultdict(list)
for s,(p,y) in A.items(): bypage[p].append((y,s))
S=collections.defaultdict(list); P={}
for s,(p,y) in A.items(): P[s]=p
for f in sorted(glob.glob('/tmp/ff44/uv/p-*.tsv')):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<27: continue
    L=collections.OrderedDict()
    for r in [l.rstrip('\n').split('\t') for l in open(f)][1:]:
        if len(r)<12 or r[0]!='5' or not r[11].strip(): continue
        L.setdefault((r[2],r[3],r[4]),[]).append((int(r[6]),int(r[7]),int(r[8]),int(r[9]),r[11]))
    st=sorted(bypage.get(n,[]))
    for ws in L.values():
        y=min(w[1] for w in ws)
        if y<180 or y>2090: continue
        t=' '.join(w[4] for w in sorted(ws))
        cur=None
        for yy,s in st:
            if yy-12<=y: cur=s
        if cur is None:
            if st: cur=st[0][1]-1
            else:
                prev=[s for s,(p,yy) in A.items() if p<n]
                if not prev: continue
                cur=max(prev)
            if cur<1: continue
        if re.fullmatch(r'[\d\s\W]{1,5}',t) and not S[cur]: continue
        S[cur].append(t)
S={k:re.sub(r'\s+',' ',' '.join(v)).strip() for k,v in S.items()}
S={k:re.sub(r'^\S{1,4}\s+(?=[A-Z‘\'“"(])','',v) for k,v in S.items()}
json.dump({str(k):S.get(k,'') for k in range(1,401)},open('/tmp/ff44/secs.json','w')); json.dump({str(k):P[k] for k in sorted(P)},open('/tmp/ff44/pg.json','w'))
print(len(S),[k for k in range(1,401) if not S.get(k)]); print(S[1][:200]); print(S[309][-200:]); print(S[400][:200])

import json,glob,re,collections
A={int(k):v for k,v in json.load(open('assign.json')).items()}
starts=sorted((v[0],v[1],k) for k,v in A.items())
lines=[]
for f in sorted(glob.glob('tsv/p-*.tsv')):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<30 or n>279 or n in (39,49,57,67,77,85,95,105,115,123,131,141,149,157,167,175,183,191,199,207,215,223,229,237,243,249,257,265,273,278): continue
    L=collections.OrderedDict()
    for r in [l.rstrip('\n').split('\t') for l in open(f)][1:]:
        if len(r)<12 or r[0]!='5' or not r[11].strip(): continue
        L.setdefault((r[2],r[3],r[4]),[]).append((int(r[6]),int(r[7]),int(r[8]),int(r[9]),r[11]))
    for ws in L.values():
        y=min(w[1] for w in ws); x=min(w[0] for w in ws)
        if y<235 or y>2790: continue
        lines.append((n,y,x,' '.join(w[4] for w in sorted(ws))))
lines.sort()
S={}; P={}; cur=None; si=0
for n,y,x,t in lines:
    while si<len(starts) and (starts[si][0],starts[si][1]-12)<=(n,y):
        cur=starts[si][2]; S[cur]=[]; P[cur]=n; si+=1
    if cur is None: continue
    if re.fullmatch(r'[\d\s]{1,4}',t) and S[cur]==[]: continue
    S[cur].append(t)
S={k:re.sub(r'\s+',' ',' '.join(v)).strip() for k,v in S.items()}
# strip a leading header number token
S={k:re.sub(r'^\S{1,4}\s+(?=[A-Z‘\'“"(])','',v) for k,v in S.items()}
json.dump({str(k):S[k] for k in sorted(S)},open('secs.json','w')); json.dump({str(k):P[k] for k in sorted(P)},open('pg.json','w'))
print(len(S)); print(S[1][:150]); print(S[179][:150]); print(S[400][:300])

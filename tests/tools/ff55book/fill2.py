import json
S=json.load(open('assign2.json')); B=json.load(open('bands.json'))
used={tuple(v) for v in S.values()}
cands=sorted((int(n),y,t) for n,v in B.items() for y,t in v)
def near(n,y): return any(n==a and abs(y-b)<60 for a,b in used)
cands=[c for c in cands if not near(c[0],c[1])]
miss=[i for i in range(1,401) if str(i) not in S]
groups=[];g=[]
for k in miss:
    if g and k!=g[-1]+1: groups.append(g); g=[]
    g.append(k)
groups.append(g)
for g in groups:
    lo=S[str(g[0]-1)] if g[0]>1 else [26,0]; hi=S[str(g[-1]+1)] if g[-1]<400 else [210,9999]
    cc=[c for c in cands if (lo[0],lo[1])<(c[0],c[1])<(hi[0],hi[1])]
    print(g,lo,hi,cc, 'OK' if len(cc)==len(g) else '')
    if len(cc)==len(g):
        for k,c in zip(g,cc): S[str(k)]=[c[0],c[1]]
json.dump(S,open('assign3.json','w')); print('left',[i for i in range(1,401) if str(i) not in S])

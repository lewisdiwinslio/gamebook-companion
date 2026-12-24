import json,glob,os,bisect
files=[os.path.basename(f)[:-4] for f in sorted(glob.glob('/tmp/wot4/half/*.png'))]
A=json.load(open('heads34.json')); B=json.load(open('cand2.json'))
C=[[a[0],a[1],a[2],'img'] for a in A]
for b in B:
    if not any(c[0]==b[0] and abs(c[1]-b[1])<16 for c in C): C.append([b[0],b[1],b[2],'ocr'])
    else:
        for c in C:
            if c[0]==b[0] and abs(c[1]-b[1])<16 and c[2]!=b[2]: c.append('alt:'+b[2])
C.sort(key=lambda c:(files.index(c[0]),c[1]))
N=420
def nums(c):
    r=[]
    for t in [c[2]]+[x[4:] for x in c[4:]]:
        if t.isdigit() and 1<=int(t)<=N: r.append(int(t))
    return r
# DP over candidates choosing a number for each (or skip) strictly increasing, maximizing count
import functools
best={}  # LIS with multiple options: process candidates, options sorted desc
tails=[];tp=[];prev={}
items=[]
for i,c in enumerate(C):
    for v in sorted(set(nums(c)),reverse=True): items.append((i,v))
tails=[];tidx=[];par=[None]*len(items)
for j,(i,v) in enumerate(items):
    k=bisect.bisect_left(tails,v)
    # ensure previous in tail has different candidate i (strictly earlier) -- since options per i are desc, bisect_left on strictly increasing prevents reuse
    if k==len(tails): tails.append(v); tidx.append(j)
    else: tails[k]=v; tidx[k]=j
    par[j]=tidx[k-1] if k>0 else None
j=tidx[-1]; ch=[]
while j is not None: ch.append(items[j]); j=par[j]
ch=ch[::-1]
G={str(v):[C[i][0],C[i][1]] for i,v in ch}
used={i for i,v in ch}
print('chain',len(G))
miss=[n for n in range(1,N+1) if str(n) not in G]
# fill gaps with unused candidates when counts match
pos=lambda p:(files.index(p[0]),p[1])
keys=sorted(G,key=int); anchors=[(0,(files.index('012b'),0))]+[(int(k),pos(G[k])) for k in keys]+[(N+1,(len(files),0))]
prob=[]
for (n1,p1),(n2,p2) in zip(anchors,anchors[1:]):
    need=n2-n1-1
    if need<=0: continue
    cs=[(i,c) for i,c in enumerate(C) if i not in used and p1<pos(c)<p2]
    if len(cs)==need:
        for k,(i,c) in enumerate(cs): G[str(n1+1+k)]=[c[0],c[1]]
    else: prob.append((n1,n2,need,[(c[0],c[1],c[2]) for i,c in cs]))
print('after fill',len(G))
for p in prob: print(p)
json.dump(G,open('heads_comb.json','w')); json.dump(C,open('allcand.json','w'))

import json
A=json.load(open('heads2.json'))   # [b,s,y,t,a,bq]  coords in half px
T=json.load(open('cand.json'))     # [b,y,t,h,x,x2] coords in 2x px
cands=[[b,s,t] for b,s,y,t,a,bq in A]
for b,y,t,h,x,x2 in T:
    if y>2500: continue
    yy=y//2
    if any(c[0]==b and abs(c[1]-yy)<12 for c in cands):
        for c in cands:
            if c[0]==b and abs(c[1]-yy)<12 and not c[2]: c[2]=t
        continue
    cx=(x+x2)/4
    if 300<cx<560: cands.append([b,yy,t])
cands.sort(key=lambda c:(c[0],c[1]))
N=420
# DP: assign each candidate either a section number (increasing) or noise
import math
n=len(cands); 
val=[int(c[2]) if c[2].isdigit() else None for c in cands]
# best[i][k]: max matches using first i cands, last assigned number k
NEG=-10**9
best=[[NEG]*(N+1) for _ in range(n+1)]; best[0][0]=0; bk={}
for i in range(n):
    for k in range(N+1):
        if best[i][k]==NEG: continue
        # skip as noise
        if best[i][k]-0.3>best[i+1][k]: best[i+1][k]=best[i][k]-0.3; bk[(i+1,k)]=(k,None)
        # assign k2>k
        for k2 in range(k+1,min(N,k+6)+1):
            sc=best[i][k]+(1 if val[i]==k2 else 0.2 if val[i] is None else -0.1)-(k2-k-1)*0.5
            if sc>best[i+1][k2]: best[i+1][k2]=sc; bk[(i+1,k2)]=(k,k2)
k=max(range(N+1),key=lambda k:best[n][k]); print('last',k,best[n][k])
asg=[None]*n; i=n
while i>0:
    pk,k2=bk[(i,k)]; asg[i-1]=k2; k=pk; i-=1
got={a:cands[i] for i,a in enumerate(asg) if a}
miss=[s for s in range(1,N+1) if s not in got]
dis=[(a,cands[i][2]) for i,a in enumerate(asg) if a and cands[i][2]!=str(a)]
print('missing',miss); print('disagree',dis)
json.dump({str(a):cands[i][:2] for i,a in enumerate(asg) if a},open('heads_asg.json','w'))

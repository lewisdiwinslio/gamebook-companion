import json
U=json.load(open('/tmp/cr1/hcu.json'))
N=620
def score(d,n):
    s=str(n)
    if d==s: return 4
    if d=='': return 0.6
    if len(d)==len(s) and sum(a==b for a,b in zip(d,s))>=len(s)-1: return 1.5
    if s in d or (d in s and len(d)>=len(s)-1): return 1.2
    return -3
# DP over candidates: best[i][n]? too big naive: 638*620 fine
import math
M=len(U); NEG=-1e9
best=[[NEG]*(N+2) for _ in range(M+1)]; back=[[None]*(N+2) for _ in range(M+1)]
best[0][0]=0
for i in range(M):
    for n in range(N+1):
        b=best[i][n]
        if b==NEG: continue
        # skip candidate
        if b-0.4>best[i+1][n]: best[i+1][n]=b-0.4; back[i+1][n]=(i,n,None)
        # assign candidate i to number m in n+1..n+4 (gaps cost)
        for m in range(n+1,min(N,n+5)+1):
            v=b+score(U[i][5],m)-1.0*(m-n-1)
            if v>best[i+1][m]: best[i+1][m]=v; back[i+1][m]=(i,n,m)
n=max(range(N+1),key=lambda k:best[M][k]); print('end at',n,best[M][n])
A={}; i=M; k=n
while i>0:
    pi,pn,m=back[i][k]
    if m is not None: A[m]=U[pi]
    i,k=pi,pn
missing=[x for x in range(1,n+1) if x not in A]
print('assigned',len(A),'missing',len(missing),missing[:100])
json.dump({str(k):v for k,v in A.items()},open('/tmp/cr1/assign.json','w'))

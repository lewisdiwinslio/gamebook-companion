import json
H=json.load(open('hdrnum.json')); rh={int(k):v for k,v in json.load(open('rh.json')).items()}
H=[h for h in H if h[0]>=24 and h[0] not in (169,170)]
N=400; M=len(H); NEG=-1e9
import functools,sys
sys.setrecursionlimit(10000)
# dp[i][j]: best score using first i candidates, having assigned 1..j
dp=[[NEG]*(N+1) for _ in range(M+1)]; bk=[[None]*(N+1) for _ in range(M+1)]
dp[0][0]=0
def sc(h,k):
    p,y,t=h; r=rh.get(p)
    pen=0 if (not r or r[0]<=k<=r[1]) else (2.0 if min(abs(k-r[0]),abs(k-r[1]))<=4 else 99)
    if pen>=99: return None
    if t==str(k): return 3-pen
    if t=='': return 0.2-pen
    CL={'3':'3', '9':'3', '5':'3', '1':'1', '4':'1', '7':'1'}
    t2=t.replace(' ','')
    if len(t2)==len(str(k)) and all(a==b or CL.get(a,a)==CL.get(b,b) for a,b in zip(t2,str(k))): return 2-pen
    if len(t2)==len(str(k)) and sum(a==b for a,b in zip(t2,str(k)))>=len(t2)-1: return 1-pen
    return -0.6-pen
for i in range(M):
    for j in range(N+1):
        if dp[i][j]==NEG: continue
        # skip candidate
        v=dp[i][j]-0.8
        if v>dp[i+1][j]: dp[i+1][j]=v; bk[i+1][j]=(j,'skip')
        # assign j+1 .. j+1+gap (missing headers penalised)
        for g in range(0,3):
            k=j+1+g
            if k>N: break
            s=sc(H[i],k)
            if s is None: continue
            v=dp[i][j]+s-2.5*g
            if v>dp[i+1][k]: dp[i+1][k]=v; bk[i+1][k]=(j,'asg')
j=N; i=M; A={}
print('score',dp[M][N])
while i>0:
    pj,op=bk[i][j]
    if op=='asg': A[j]=H[i-1]
    i-=1; j=pj
miss=[k for k in range(1,N+1) if k not in A]
print('missing',miss)
json.dump({k:A[k] for k in A},open('assign.json','w'))
import os
if os.path.exists('force.json'):
    F={int(k):v for k,v in json.load(open('force.json')).items()}
    A={k:v for k,v in A.items() if (v[0],v[1]) not in {(p,y) for p,y in F.values()}}
    for k,(p,y) in F.items(): A[k]=[p,y,'F']
    miss=[k for k in range(1,N+1) if k not in A]
    bad=[k for k in range(2,N+1) if k in A and k-1 in A and (A[k][0],A[k][1])<=(A[k-1][0],A[k-1][1])]
    print('after force missing',miss,'order bad',bad)
    json.dump({k:A[k] for k in A},open('assign.json','w'))

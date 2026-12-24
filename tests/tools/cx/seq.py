# Give each found header its paragraph number: the numbers run 1, 2, 3 ... through the book, so choose the
# numbering that best agrees with what was read, allowing a few headers the finder missed and stray marks it took.
import json,sys,difflib
D=sys.argv[1]; H=[h for h in json.load(open(f'{D}/heads.json')) if (h[4]-h[3]<=75 and h[2]-h[1]<=36) or (h[2]-h[1]<=36 and (h[5] or (len(h)>6 and h[6])))]; N=int(sys.argv[2]) if len(sys.argv)>2 else 650
def ndig(h):
    w=h[4]-h[3]; return 1 if w<=17 else 2 if w<=31 else 3
def sc(t,n,h=None):
    s=str(n)
    if t==s: return 3.0
    if not t: return 0.2
    r=difflib.SequenceMatcher(None,t,s).ratio(); return 2.0*r-0.8
NEG=-1e9; m=len(H)
best=[[NEG]*(N+1) for _ in range(m+1)]; bp=[[None]*(N+1) for _ in range(m+1)]
best[0][0]=0
for i in range(m):
    for n in range(N+1):
        v=best[i][n]
        if v<=NEG/2: continue
        # head i is a stray mark
        if v-0.6>best[i+1][n]: best[i+1][n]=v-0.6; bp[i+1][n]=(i,n,'skip')
        for g in range(0,4):          # g headers the finder missed before this one
            k=n+1+g
            if k>N: break
            w=v+max(sc(H[i][5],k),sc(H[i][6] if len(H[i])>6 else '',k))-2.5*g
            if w>best[i+1][k]: best[i+1][k]=w; bp[i+1][k]=(i,n,'hd')
end=max(range(N+1),key=lambda n:best[m][n]); print('last paragraph',end,'score',round(best[m][end],1))
out=[]; i,n=m,end
while i>0:
    pi,pn,kind=bp[i][n]
    if kind=='hd': out.append((n,pi))
    i,n=pi,pn
out.reverse()
json.dump([[n,H[i]] for n,i in out],open(f'{D}/hnum.json','w'))
nums={n for n,_ in out}; print('headers',len(out),'missing',[k for k in range(1,end+1) if k not in nums])
bad=[(n,H[i][5],H[i][6]) for n,i in out if H[i][5]!=str(n) and H[i][6]!=str(n)]; print('read differently',len(bad),bad[:60])

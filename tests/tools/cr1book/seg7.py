import json,re,glob
MAP=str.maketrans({'g':'9','o':'0','O':'0','S':'5','§':'5','l':'1','I':'1','i':'1','|':'1','B':'8','Z':'2','z':'2','s':'5','t':'1','?':'7','b':'6','q':'9','D':'0','G':'6','T':'7'})
RH={int(k):v for k,v in json.load(open('/tmp/cr1/rh.json')).items()}
pages=sorted(glob.glob('/tmp/cr1/pp/q*.png.6.txt'))
def pn(p):
    m=re.search(r'q(\d+)([ab])',p); return int(m[1])*2+(m[2]=='b')
pages.sort(key=pn)
lines=[]
for p in pages:
    L=open(p).read().split('\n'); k=0
    while k<len(L) and not L[k].strip(): k+=1
    if k<len(L) and re.fullmatch(r'[\s\d\-—–gos§lI|.,]{1,14}',L[k].strip()) and re.search(r'\d',L[k]): k+=1
    for x in L[k:]: lines.append((pn(p),x))
def hdr(s):
    s=s.strip()
    if len(s)>14: return None
    toks=[t for t in re.split(r'[\s!:;,.\'‘’"“”\-—_~°*•^`]+',s) if t]
    best=None
    for t in toks:
        d=t.translate(MAP)
        if d.isdigit() and 1<=len(d)<=3: best=int(d) if best is None or len(d)>len(str(best)) else best
    return best
C=[]
for i,(p,x) in enumerate(lines):
    v=hdr(x)
    if v is None: continue
    r=RH.get(p)
    if r and not (r[0]<=v<=r[1]): continue
    if not r:
        # neighbours' ranges
        lo=max([RH[q][1] for q in RH if q<p] or [0]); hi=min([RH[q][0] for q in RH if q>p] or [999])
        if not (lo<=v<=hi): continue
    C.append((i,v))
# LIS strictly increasing values
import bisect
n=len(C); best=[1]*n; prev=[-1]*n
for a in range(n):
    for b in range(max(0,a-60),a):
        if C[b][1]<C[a][1] and best[b]+1>best[a]: best[a]=best[b]+1;prev[a]=b
a=max(range(n),key=lambda k:best[k]); ch=[]
while a>=0: ch.append(C[a]); a=prev[a]
ch.reverse()
print('chain',len(ch))
vals=[v for _,v in ch]
miss=[x for x in range(1,621) if x not in vals]; print('missing',miss)
secs={}
for k,(i,v) in enumerate(ch):
    j=ch[k+1][0] if k+1<len(ch) else len(lines)
    secs[str(v)]={'p':lines[i][0],'t':'\n'.join(x for _,x in lines[i+1:j])}
json.dump(secs,open('/tmp/cr1/s7.json','w'))

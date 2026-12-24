import json,re,glob
H={int(k):v for k,v in json.load(open('/tmp/cr1/H.json')).items()}
MAP=str.maketrans({'g':'9','o':'0','O':'0','S':'5','§':'5','l':'1','I':'1','i':'1','|':'1','B':'8','Z':'2','z':'2','s':'5','t':'1','?':'7','b':'6','q':'9','D':'0','G':'6','T':'7'})
pages=sorted(glob.glob('/tmp/cr1/pp/q*.png.6.txt'))
def pn(p):
    m=re.search(r'q(\d+)([ab])',p); return int(m[1])*2+(m[2]=='b')
pages.sort(key=pn)
lines=[]
for p in pages:
    L=open(p).read().split('\n'); k=0
    while k<len(L) and not L[k].strip(): k+=1
    if k<len(L) and re.search(r'\d',L[k]) and len(L[k].strip())<=18 and re.search(r'\d\s*[-—–]\s*\S',L[k]): k+=1
    for x in L[k:]: lines.append((pn(p),x))
def lo(v):
    for k in range(v,0,-1):
        if k in H: return H[k][0]
    return 0
def hi(v):
    for k in range(v,700):
        if k in H: return H[k][0]
    return 999
C=[]
for i,(p,x) in enumerate(lines):
    s=x.strip()
    if len(s)>14 or not s: continue
    for t in re.split(r'[\s!:;,.\'‘’"“”\-—_~°*•^`]+',s):
        d=t.translate(MAP)
        if d.isdigit() and 1<=len(d)<=3:
            v=int(d)
            if 1<=v<=620 and lo(v)<=p<=hi(v): C.append((i,v))
n=len(C); best=[1]*n; prev=[-1]*n
for a in range(n):
    for b in range(max(0,a-80),a):
        if C[b][1]<C[a][1] and C[b][0]<C[a][0] and best[b]+1>best[a]: best[a]=best[b]+1;prev[a]=b
a=max(range(n),key=lambda k:best[k]); ch=[]
while a>=0: ch.append(C[a]); a=prev[a]
ch.reverse()
vals=[v for _,v in ch]
print('chain',len(ch),'missing',[x for x in range(1,621) if x not in vals])
secs={}
for k,(i,v) in enumerate(ch):
    j=ch[k+1][0] if k+1<len(ch) else len(lines)
    secs[str(v)]={'p':lines[i][0],'t':'\n'.join(x for _,x in lines[i+1:j])}
json.dump(secs,open('/tmp/cr1/s8.json','w'))

import json,re,glob
MAP=str.maketrans({'g':'9','o':'0','O':'0','S':'5','§':'5','l':'1','I':'1','i':'1','|':'1','B':'8','Z':'2','z':'2','s':'5','t':'1','?':'7','b':'6','q':'9','D':'0','G':'6','T':'7'})
pages=sorted(glob.glob('/tmp/cr1/pp/q*.png.6.txt'))
def pn(p):
    m=re.search(r'q(\d+)([ab])',p); return int(m[1])*2+(m[2]=='b')
pages.sort(key=pn)
lines=[]
for p in pages:
    L=open(p).read().split('\n')
    # drop running head: first non-empty line
    k=0
    while k<len(L) and not L[k].strip(): k+=1
    if k<len(L) and re.fullmatch(r'[\s\d\-—–gos§lI]{1,12}',L[k].strip()): k+=1
    for x in L[k:]: lines.append((pn(p),x))
secs={};cur=None;n=0;log=[]
def hdr(s):
    s=s.strip()
    s2=re.sub(r'[\s!:;,.\'‘’"“”\-—_~°*•^`]+','',s)
    if not s2 or len(s2)>5 or len(s)>14: return None
    d=s2.translate(MAP)
    if not d.isdigit(): return None
    return d
for (p,x) in lines:
    h=hdr(x)
    if h:
        v=int(h)
        if v==n+1 or (n+1<v<=n+2 and False):
            n=v;cur=str(v);secs[cur]={'p':p,'t':''};continue
        # tolerate misread: if a header-like line and next expected not matched, record
        if cur and len(h)>=len(str(n+1))-0 and h!=str(n+1):
            log.append((p,n+1,x.strip()))
    if cur: secs[cur]['t']+=x+'\n'
print('last',n,'misreads',len(log))
for l in log[:80]: print(l)
json.dump(secs,open('/tmp/cr1/s6.json','w'))

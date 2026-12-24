import json,re,glob,difflib
S=json.load(open('/tmp/cr1/secs_c.json')); H={k:v for k,v in json.load(open('/tmp/cr1/H.json')).items()}
pages=sorted(glob.glob('/tmp/cr1/pp/q*.png.6.txt'))
def pn(p):
    m=re.search(r'q(\d+)([ab])',p); return int(m[1])*2+(m[2]=='b')
pages.sort(key=pn)
W=[];RAW=[]  # tokens with raw text
for p in pages:
    L=open(p).read().split('\n')
    first=True
    for li,x in enumerate(L):
        if first and x.strip():
            first=False
            if len(x.strip())<=18 and re.search(r'\d',x): continue
        for t in x.split():
            W.append((p,re.sub(r'[^a-z0-9]','',t.lower()),t))
        W.append((p,'\n','\n'))
toks=[w[1] for w in W]
def norm(s): return [re.sub(r'[^a-z0-9]','',t.lower()) for t in s.split()]
keys=sorted(S,key=int); pos=0; ends={}
for k in keys:
    nt=[t for t in norm(S[k]) if t][-7:]
    if not nt: continue
    best=(0,None)
    hi=min(len(toks),pos+6000)
    idx=[i for i in range(pos,hi) if toks[i] not in ('\n','')]
    for a in range(len(idx)-len(nt)+1):
        seg=[toks[i] for i in idx[a:a+len(nt)]]
        r=difflib.SequenceMatcher(None,' '.join(seg),' '.join(nt)).ratio()
        if r>best[0]: best=(r,idx[a+len(nt)-1])
        if r>0.97: break
    if best[0]>0.75: ends[k]=best[1]; pos=best[1]+1
    else: print('nomatch',k,best[0])
out={};prev=0
for k in keys:
    if k not in ends: continue
    seg=W[prev:ends[k]+1]; prev=ends[k]+1
    txt=' '.join(w[2] for w in seg).replace(' \n ','\n').replace('\n ','\n')
    out[k]=txt.strip()
json.dump(out,open('/tmp/cr1/s6m.json','w'))
print(len(out))

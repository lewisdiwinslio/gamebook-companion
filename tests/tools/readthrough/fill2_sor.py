import json,sys,csv,os,re
src,dst,N=sys.argv[1],sys.argv[2],int(sys.argv[3])
A={int(k):tuple(v) for k,v in json.load(open(dst+'/asg.json')).items()}
S=json.load(open(src+'/secs.json'))['secs']
pages=sorted({re.match(r'p-(\d+)([LR])\.png',f).groups() for f in os.listdir(src) if re.match(r'p-\d+[LR]\.png',f)},key=lambda x:(int(x[0]),x[1]))
PN={}
inv={i:(p,s) for i,(p,s) in enumerate(pages,1)}
def lines(i):
    p,s=inv[i]; f=f'{src}/p-{p}{s}.tsv'
    if not os.path.exists(f): return []
    R=list(csv.DictReader(open(f,errors='ignore'),delimiter='\t',quoting=csv.QUOTE_NONE)); L={}
    for r in R:
        if r['level']=='5' and r['text'].strip(): L.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    return sorted((int(ws[0]['top']),' '.join(w['text'] for w in ws)) for ws in L.values())
norm=lambda t: re.sub(r'[^a-z]','',t.lower())
miss=[]
for n in range(1,N+1):
    if n in A: continue
    txt=S.get(str(n),'').strip().split('\n')[0] if S.get(str(n)) else ''
    key=norm(txt)[:25]
    lo=max([A[m] for m in A if m<n],default=(1,0)); hi=min([A[m] for m in A if m>n],default=(10**4,0))
    hit=None
    if len(key)>=8:
        for i in range(lo[0],min(hi[0],max(inv))+1):
            for y,t in lines(i):
                if (i,y)<=lo or (i,y)>=hi: continue
                if norm(t)[:12] and key.startswith(norm(t)[:12]) or norm(t)[:18]==key[:18]:
                    hit=(i,max(0,y-40)); break
            if hit: break
    if hit: A[n]=hit
    else: miss.append(n)
json.dump({str(k):list(v) for k,v in A.items()},open(dst+'/asg.json','w'))
o=sorted(((tuple(v),int(k)) for k,v in A.items())); print('missing',miss,'order',[ (a,b) for a,b in zip(o,o[1:]) if a[1]>b[1]][:5])

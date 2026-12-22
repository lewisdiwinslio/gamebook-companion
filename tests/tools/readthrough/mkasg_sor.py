import json,sys,csv,os,re,bisect
src,dst,N=sys.argv[1],sys.argv[2],int(sys.argv[3])
os.makedirs(dst,exist_ok=True)
pages=sorted({re.match(r'p-(\d+)([LR])\.png',f).groups() for f in os.listdir(src) if re.match(r'p-\d+[LR]\.png',f)},key=lambda x:(int(x[0]),x[1]))
PN={}
idx={}
for i,(p,s) in enumerate(pages,1):
    idx[(int(p),s)]=i
    for ext in ('png','tsv'):
        t=f'{dst}/p-{i:03d}L.{ext}'
        if not os.path.exists(t) and os.path.exists(f'{src}/p-{p}{s}.{ext}'): os.symlink(f'{src}/p-{p}{s}.{ext}',t)
C=[]
for (p,s),i in idx.items():
    f=f'{dst}/p-{i:03d}L.tsv'
    if not os.path.exists(f): continue
    R=list(csv.DictReader(open(f,errors='ignore'),delimiter='\t',quoting=csv.QUOTE_NONE))
    lines={}
    for r in R:
        if r['level']=='5' and r['text'].strip(): lines.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    from PIL import Image
    W=Image.open(f'{dst}/p-{i:03d}L.png').width
    for ws in lines.values():
        t=' '.join(w['text'] for w in ws).strip()
        if re.fullmatch(r'\d{1,3}',t):
            x=int(ws[0]['left'])+int(ws[0]['width'])/2
            if abs(x-W/2)<W*0.12 and 1<=int(t)<=N: C.append((i,int(ws[0]['top']),int(t)))
C.sort()
tails=[];prev=[None]*len(C);ix=[]
for k,(p,y,n) in enumerate(C):
    j=bisect.bisect_left([C[t][2] for t in ix],n)
    if j>0: prev[k]=ix[j-1]
    if j==len(ix): ix.append(k)
    else: ix[j]=k
seq=[];k=ix[-1] if ix else None
while k is not None: seq.append(C[k]); k=prev[k]
A={n:(p,y) for p,y,n in seq[::-1]}
json.dump({str(k):list(v) for k,v in A.items()},open(dst+'/asg.json','w'))
print('found',len(A),'missing',[n for n in range(1,N+1) if n not in A][:80])

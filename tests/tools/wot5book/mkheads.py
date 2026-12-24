import csv,glob,os,collections,json,re,bisect
files=sorted(os.path.basename(f)[:-4] for f in glob.glob('/tmp/wot5/half/*.png'))
out=[]
for b in files:
    if b<'005b': continue
    rows=list(csv.DictReader(open(f'tsv/{b}.tsv'),delimiter='\t',quoting=csv.QUOTE_NONE))
    L=collections.OrderedDict()
    for r in rows:
        if r['level']!='5' or not r['text'].strip(): continue
        L.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    for ws in L.values():
        t=' '.join(w['text'] for w in ws).strip()
        y=min(int(w['top']) for w in ws)//2; h=max(int(w['height']) for w in ws)
        x=min(int(w['left']) for w in ws)//2; x2=max(int(w['left'])+int(w['width']) for w in ws)//2
        if y>1290: continue
        d=re.sub(r'[^0-9]','',t)
        if d and len(t)<=7 and x2-x<120 and h>=24: out.append([b,y,d,'ocr'])
for b,s,t,a0,z,a in json.load(open('heads4.json')):
    m=[o for o in out if o[0]==b and abs(o[1]-s)<16]
    if not m: out.append([b,s,t,'img'])
    else:
        for o in m:
            if o[2]!=t: o.append('alt:'+t)
out.sort(key=lambda o:(files.index(o[0]),o[1]))
N=420
items=[]
for i,c in enumerate(out):
    vs=set()
    for t in [c[2]]+[x[4:] for x in c[4:]]:
        if t.isdigit() and 1<=int(t)<=N: vs.add(int(t))
    for v in sorted(vs,reverse=True): items.append((i,v))
tails=[];tidx=[];par=[None]*len(items)
for j,(i,v) in enumerate(items):
    k=bisect.bisect_left(tails,v)
    if k==len(tails): tails.append(v); tidx.append(j)
    else: tails[k]=v; tidx[k]=j
    par[j]=tidx[k-1] if k>0 else None
j=tidx[-1]; ch=[]
while j is not None: ch.append(items[j]); j=par[j]
G={str(v):[out[i][0],out[i][1]] for i,v in ch[::-1]}; used={i for i,v in ch}
pos=lambda p:(files.index(p[0]),p[1])
# fill gaps: between two anchors, unused candidates in order matching the count of missing numbers
keys=sorted(G,key=int)
anc=[(0,(files.index('005b'),0))]+[(int(k),pos(G[k])) for k in keys]+[(N+1,(len(files),0))]
filled=0
for (n1,p1),(n2,p2) in zip(anc,anc[1:]):
    need=list(range(n1+1,n2))
    if not need: continue
    cs=[i for i,c in enumerate(out) if i not in used and p1<pos(c[:2])<p2]
    if len(cs)==len(need):
        for n,i in zip(need,cs): G[str(n)]=out[i][:2]; filled+=1
miss=[n for n in range(1,N+1) if str(n) not in G]
print('lis',len(ch),'filled',filled,'missing',len(miss),miss)
json.dump(G,open('heads_comb.json','w')); json.dump(out,open('allcand.json','w'))

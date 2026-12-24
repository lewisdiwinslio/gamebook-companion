import csv,glob,os,collections,json,re
files=[os.path.basename(f)[:-4] for f in sorted(glob.glob('/tmp/wot3/tsv/*.tsv'))]
short=[]
for b in files:
    if b<'012b': continue
    rows=list(csv.DictReader(open(f'/tmp/wot3/tsv/{b}.tsv'),delimiter='\t',quoting=csv.QUOTE_NONE))
    L=collections.OrderedDict()
    for r in rows:
        if r['level']!='5' or not r['text'].strip(): continue
        L.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    for k,ws in L.items():
        t=' '.join(w['text'] for w in ws).strip()
        y=min(int(w['top']) for w in ws)//2; h=max(int(w['height']) for w in ws)
        x=min(int(w['left']) for w in ws)//2; x2=max(int(w['left'])+int(w['width']) for w in ws)//2
        if y>1290: continue
        if len(t)<=8 and x2-x<130 and 300<(x+x2) and h>=20: short.append([b,y,t,x,x2,h])
G=json.load(open('/tmp/wot3/heads_lis.json'))
pos=lambda p:(files.index(p[0]),p[1])
keys=sorted(G,key=int)
filled={}; prob=[]
anchors=[(0,(files.index('012b'),0))]+[(int(k),pos(G[k])) for k in keys]+[(421,(len(files),0))]
for (n1,p1),(n2,p2) in zip(anchors,anchors[1:]):
    need=n2-n1-1
    if need<=0: continue
    cs=[s for s in short if p1<pos(s)<p2 and abs(pos(s)[1]-p1[1])+ (pos(s)[0]-p1[0])*1000>10]
    cs=[s for s in cs if not (pos(s)==p1 or pos(s)==p2)]
    if len(cs)==need:
        for i,s in enumerate(cs): filled[str(n1+1+i)]=[s[0],s[1]]
    else: prob.append((n1,n2,need,[(s[0],s[1],s[2]) for s in cs]))
G2=dict(G); G2.update(filled)
print('filled',len(filled),'total',len(G2)); 
for p in prob: print(p)
json.dump(G2,open('/tmp/wot3/heads_fill.json','w'))

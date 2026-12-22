import json,sys,csv,os,re
src,dst,N=sys.argv[1],sys.argv[2],int(sys.argv[3])
A={int(k):tuple(v) for k,v in json.load(open(dst+'/asg.json')).items()}
pages=sorted({re.match(r'p-(\d+)([LR])\.png',f).groups() for f in os.listdir(src) if re.match(r'p-\d+[LR]\.png',f)},key=lambda x:(int(x[0]),x[1]))
PN={}
inv={i:(p,s) for i,(p,s) in enumerate(pages,1)}
def toks(i):
    p,s=inv[i]; f=f'{src}/p-{p}{s}.tsv'
    if not os.path.exists(f): return []
    R=list(csv.DictReader(open(f,errors='ignore'),delimiter='\t',quoting=csv.QUOTE_NONE))
    lines={}
    for r in R:
        if r['level']=='5' and r['text'].strip(): lines.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    return [(int(ws[0]['top']),int(ws[0]['left']),' '.join(w['text'] for w in ws).strip()) for ws in lines.values()]
tr=str.maketrans({'O':'0','o':'0','l':'1','I':'1','i':'1','S':'5','s':'5','B':'8','g':'9','Z':'2','z':'2','G':'6','b':'6','T':'7','?':'7'})
left=[]
for n in range(1,N+1):
    if n in A: continue
    lo=max([A[m] for m in A if m<n],default=(1,0)); hi=min([A[m] for m in A if m>n],default=(10**4,0))
    c=[]
    for i in range(lo[0],min(hi[0],max(inv))+1):
        for y,x,t in toks(i):
            if (i,y)<=lo or (i,y)>=hi: continue
            if len(t)<=5 and re.sub(r'[^0-9]','',t.translate(tr))==str(n): c.append((i,y-3))
    if len(c)>=1: A[n]=c[0]
    else:
        # between neighbors: if only one gap page/line available, use the line just after lo whose text is short
        left.append((n,lo,hi))
json.dump({str(k):list(v) for k,v in A.items()},open(dst+'/asg.json','w'))
print('still missing',[x[0] for x in left]); print(left[:20])

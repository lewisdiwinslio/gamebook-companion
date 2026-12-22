import json,sys,csv,bisect
d=sys.argv[1]; H=json.load(open(d+'/heads.json'))
C=sorted((int(p),y,n) for p,v in H.items() for y,n in v)
# longest increasing subsequence on n (strict), over (page,y) order
import itertools
tails=[];prev=[None]*len(C);idx=[]
for i,(p,y,n) in enumerate(C):
    j=bisect.bisect_left([C[t][2] for t in idx],n)
    if j>0: prev[i]=idx[j-1]
    if j==len(idx): idx.append(i)
    else: idx[j]=i
seq=[];k=idx[-1] if idx else None
while k is not None: seq.append(C[k]); k=prev[k]
seq=seq[::-1]; A={n:(p,y) for p,y,n in seq}
print('from heads',len(A))
# fill gaps from OCR: a line that is exactly the number
def toks(p):
    try: R=list(csv.DictReader(open(f'{d}/p-{p:03d}L.tsv',errors='ignore'),delimiter='\t',quoting=csv.QUOTE_NONE))
    except FileNotFoundError: return []
    lines={}
    for r in R:
        if r['level']!='5' or not r['text'].strip(): continue
        lines.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    out=[]
    for ws in lines.values():
        t=' '.join(w['text'] for w in ws).strip()
        out.append((int(ws[0]['top']),int(ws[0]['left']),t))
    return out
for n in range(1,401):
    if n in A: continue
    lo=max([A[m] for m in A if m<n],default=(1,0)); hi=min([A[m] for m in A if m>n],default=(999,0))
    found=None
    for p in range(lo[0],hi[0]+1):
        for y,x,t in toks(p):
            if (p,y)<=lo or (p,y)>=hi: continue
            if t.replace('O','0').replace('o','0').replace('l','1').replace('I','1')==str(n) and 400<x<800: found=(p,y-5); break
        if found: break
    if found: A[n]=found
miss=[n for n in range(1,401) if n not in A]
print('missing',miss)
json.dump({str(k):list(v) for k,v in A.items()},open(d+'/asg.json','w'))

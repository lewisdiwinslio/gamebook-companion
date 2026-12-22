import json,sys
import numpy as np
from PIL import Image
dst,N=sys.argv[1],int(sys.argv[2])
A={int(k):tuple(v) for k,v in json.load(open(dst+'/asg.json')).items()}
def rows(i):
    im0=np.asarray(Image.open(f'{dst}/p-{i:03d}L.png').convert('L'))<110
    W0=im0.shape[1]; a,b=int(W0*0.1),int(W0*0.92); im=im0[:,a:b]
    H,W=im.shape; r=im.sum(1)>0; out=[]; y=0
    while y<H:
        if r[y]:
            y0=y
            while y<H and r[y]: y+=1
            band=im[y0:y]; cols=np.where(band.any(0))[0]
            if len(cols): out.append((y0,y,cols[0],cols[-1],W))
        y+=1
    return out
miss=[]
for n in range(1,N+1):
    if n in A: continue
    lo=max([A[m] for m in A if m<n]); hi=min([A[m] for m in A if m>n])
    k=[m for m in range(n,N+1) if m not in A and m<min(x for x in A if x>n)]  # run of missing
    cand=[]
    for i in range(lo[0],hi[0]+1):
        for y0,y1,x0,x1,W in rows(i):
            if (i,y0)<=(lo[0],lo[1]+30) or (i,y0)>=(hi[0],hi[1]-5): continue
            if 8<=y1-y0<=40 and (x1-x0)<W*0.09 and abs((x0+x1)/2-W/2)<W*0.08: cand.append((i,y0-5))
    pos=k.index(n)
    if len(cand)==len(k): A[n]=cand[pos]
    else: miss.append((n,len(cand),len(k)))
json.dump({str(k):list(v) for k,v in A.items()},open(dst+'/asg.json','w'))
o=sorted(((tuple(v),int(k)) for k,v in A.items())); print('missing',miss,'order',[ (a,b) for a,b in zip(o,o[1:]) if a[1]>b[1]][:5], len(A))

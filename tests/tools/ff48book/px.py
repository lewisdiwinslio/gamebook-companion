import numpy as np,json,glob,re
from PIL import Image
R={}
for n in range(28,257):
    a=np.array(Image.open('img/p-%03d.png'%n).convert('L'))<120; H,W=a.shape
    a[:150]=False; a[H-130:]=False  # skip running heads / dice
    cols=a.sum(0); xs=np.where(cols>40)[0]
    if len(xs)==0: continue
    L0,R0=xs.min(),xs.max(); CX=(L0+R0)/2
    rows=a.sum(1)>0
    y=0;out=[]
    while y<H:
        if rows[y]:
            y0=y
            while y<H and rows[y]: y+=1
            band=a[y0:y]; xx=np.where(band.sum(0)>0)[0]
            w=xx.max()-xx.min(); c=(xx.max()+xx.min())/2
            if 18<=y-y0<=75 and w<170 and abs(c-CX)<60: out.append(int(y0))
        y+=1
    R[n]=out
json.dump(R,open('px.json','w'))
A=json.load(open('assign0.json'))
have={(v[0],v[1]) for v in A.values()}
new=[]
for n,v in R.items():
    for y in v:
        if not any(p==n and abs(q-y)<40 for p,q in have): new.append((n,y))
print(len(new)); print(new)
json.dump(new,open('pxnew.json','w'))

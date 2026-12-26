import numpy as np,json,glob,re
from PIL import Image
R={}
for f in sorted(glob.glob('/tmp/ff57/img/p-*.png')):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<20 or n>246: continue
    a=np.array(Image.open(f).convert('L'))<128; H,W=a.shape
    a[:,a.mean(0)>0.3]=False; a[:,:100]=False; a[:,W-100:]=False
    # text column extents
    colink=a[300:H-200].sum(0); xs=np.where(colink>60)[0]; L0,R0=xs.min(),xs.max(); CX=(L0+R0)/2
    cen=a[:,int(CX-170):int(CX+170)].sum(1); side=a[:,L0:int(CX-230)].sum(1)+a[:,int(CX+230):R0].sum(1)
    ok=(cen>0)&(side==0)
    out=[];y=230
    while y<H-120:
        if ok[y]:
            y0=y
            while y<H and ok[y]: y+=1
            h=y-y0
            # require blank rows (no ink at all in column) just above
            if 18<=h<=90 and a[max(0,y0-8):y0,L0:R0].sum()==0:
                out.append(int(y0))
        y+=1
    R[n]=out
json.dump(R,open('/tmp/ff57/bands2.json','w'))
print(sum(len(v) for v in R.values()))

import glob,re,json
import numpy as np
from PIL import Image
out=[]
for f in sorted(glob.glob('img/p-*.png')):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<32 or n>273 or n in (255,256): continue
    a=np.array(Image.open(f).convert('L'))<128
    H,W=a.shape
    a[:, :120]=False; a[:, W-120:]=False
    rows=a.sum(1)>0
    y=0; bands=[]
    while y<H:
        if rows[y]:
            y0=y
            while y<H and rows[y]: y+=1
            bands.append((y0,y))
        y+=1
    wide=[]
    for y0,y1 in bands:
        cols=np.where(a[y0:y1].any(0))[0]
        if cols.max()-cols.min()>1000: wide.append((cols.min()+cols.max())/2)
    CX=float(np.median(wide)) if wide else W/2
    for y0,y1 in bands:
        h=y1-y0
        if h<24 or h>90 or y0<200 or y0>H-200: continue
        cols=np.where(a[y0:y1].any(0))[0]
        x0,x1=cols.min(),cols.max()
        if x1-x0<190 and abs((x0+x1)/2-CX)<70:
            # isolated: blank above and below
            out.append([n,int(y0),int(y1),int(x0),int(x1)])
json.dump(out,open('hdr2.json','w')); print(len(out))

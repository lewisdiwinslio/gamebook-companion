from PIL import Image, ImageFilter
import numpy as np, glob, re, json, subprocess, os
os.makedirs('/tmp/cr1/hc',exist_ok=True)
res=[]
for f in sorted(glob.glob('/tmp/cr1/pg/q*.png')):
    m=re.search(r'q(\d+)([ab])',f); pn=int(m.group(1))*2+(m.group(2)=='b')
    if pn<18: continue
    im=Image.open(f).filter(ImageFilter.MedianFilter(3)); a=np.array(im)<128
    H,W=a.shape
    rows=a.sum(1)
    # text line bands
    ink=rows>2; bands=[]; y=0
    while y<H:
        if ink[y]:
            y0=y
            while y<H and ink[y]: y+=1
            bands.append((y0,y))
        else: y+=1
    for y0,y1 in bands:
        if y1-y0<10 or y0<90: continue
        cols=np.where(a[y0:y1].sum(0)>0)[0]
        if not len(cols): continue
        # cluster columns
        groups=[]; s=cols[0]; p=cols[0]
        for c in cols[1:]:
            if c-p>25: groups.append((s,p)); s=c
            p=c
        groups.append((s,p))
        colsum=a[y0:y1].sum(0); big=[g for g in groups if colsum[g[0]:g[1]+1].sum()>60]
        if len(big)==1:
            x0,x1=big[0]; cx=(x0+x1)/2
            if x1-x0<80 and abs(cx-W/2)<110 and y1-y0>=14:
                crop=im.crop((x0-12,y0-8,x1+12,y1+8)).resize(((x1-x0+24)*4,(y1-y0+16)*4),Image.LANCZOS)
                fn=f'/tmp/cr1/hc/h{pn:03d}_{y0:04d}.png'; crop.save(fn)
                res.append((pn,y0,int(x0),int(x1),fn))
json.dump(res,open('/tmp/cr1/hc.json','w')); print(len(res))

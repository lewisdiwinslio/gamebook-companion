from PIL import Image, ImageFilter
import numpy as np, glob, re, json, os
os.makedirs('/tmp/cr1/hc',exist_ok=True)
for f in glob.glob('/tmp/cr1/hc/*'): os.remove(f)
res=[]
for f in sorted(glob.glob('/tmp/cr1/pg/q*.png')):
    m=re.search(r'q(\d+)([ab])',f); pn=int(m.group(1))*2+(m.group(2)=='b')
    if pn<18: continue
    im=Image.open(f).filter(ImageFilter.MedianFilter(3)); a=(np.array(im)<128).astype(np.int32)
    H,W=a.shape
    # find the text column bounds
    colsum=a.sum(0); xs=np.where(colsum>H*0.02)[0]
    L,Rr=(xs.min(),xs.max()) if len(xs) else (100,W-100)
    cx=(L+Rr)/2
    c0,c1=int(cx-55),int(cx+55)
    cen=a[:,c0:c1].sum(1); out=a[:,L:c0].sum(1)+a[:,c1:Rr].sum(1)
    mark=(cen>=4)&(out<=12)
    y=90
    while y<H-5:
        if mark[y]:
            y0=y
            while y<H and mark[y]: y+=1
            if y-y0>=11:
                sub=a[y0:y, c0:c1]; xx=np.where(sub.sum(0)>0)[0]
                x0,x1=c0+xx.min(),c0+xx.max()
                crop=im.crop((x0-10,y0-6,x1+10,y+6)); crop=crop.resize((crop.width*4,crop.height*4),Image.LANCZOS)
                fn=f'/tmp/cr1/hc/h{pn:03d}_{y0:04d}.png'; crop.save(fn); res.append((pn,y0,int(x0),int(x1),fn))
        else: y+=1
json.dump(res,open('/tmp/cr1/hc.json','w')); print(len(res))

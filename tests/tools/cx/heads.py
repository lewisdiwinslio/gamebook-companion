# Find paragraph headers (a number alone on a centered line) on the page images of a Cretan Chronicles book.
import sys, glob, re, json, os, subprocess
from PIL import Image, ImageFilter
import numpy as np
D=sys.argv[1]; first=int(sys.argv[2]) if len(sys.argv)>2 else 18
os.makedirs(f'{D}/hc',exist_ok=True)
for f in glob.glob(f'{D}/hc/*'): os.remove(f)
res=[]
for f in sorted(glob.glob(f'{D}/pg/q*.png')):
    m=re.search(r'q(\d+)([ab])\.png$',f); pn=int(m.group(1))*2+(m.group(2)=='b')
    if pn<first: continue
    im=Image.open(f).filter(ImageFilter.MedianFilter(3)); a=(np.array(im)<128).astype(np.int32); H,W=a.shape
    colsum=a.sum(0); seen=[]
    md=np.median(colsum[int(W*0.3):int(W*0.7)])
    for thr in (max(H*0.02,0.4*md), H*0.02):
      ok=(colsum>thr)&(colsum<H*0.5); run=np.convolve(ok.astype(int),np.ones(25,int),'same')>=23
      xs=np.where(run)[0]
      L,Rr=(xs.min(),xs.max()) if len(xs) else (100,W-100)
      cx=(L+Rr)/2; c0,c1=int(cx-55),int(cx+55)
      cen=a[:,c0:c1].sum(1); out=a[:,L:c0].sum(1)+a[:,c1:Rr].sum(1)
      mark=(cen>=4)&(out<=12); y=90
      while y<H-5:
        if mark[y]:
            y0=y
            while y<H and mark[y]: y+=1
            if y-y0>=11 and not any(abs(y0-s0)<8 for s0 in seen):
                seen.append(y0)
                sub=a[y0:y,c0:c1]; xx=np.where(sub.sum(0)>0)[0]; x0,x1=c0+xx.min(),c0+xx.max()
                crop=im.crop((x0-10,y0-6,x1+10,y+6)); crop=crop.resize((crop.width*4,crop.height*4),Image.LANCZOS)
                fn=f'{D}/hc/h{pn:03d}_{y0:04d}.png'; crop.save(fn)
                t=subprocess.run(['tesseract',fn,'-','--psm','7','-c','tessedit_char_whitelist=0123456789'],capture_output=True,text=True).stdout.strip()
                res.append((pn,y0,int(y),int(x0),int(x1),t))
        else: y+=1
    if seen: res[-len(seen):]=sorted(res[-len(seen):],key=lambda r:r[1])
json.dump(res,open(f'{D}/heads.json','w')); print(len(res))

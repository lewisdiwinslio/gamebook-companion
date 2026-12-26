import glob,re,json,subprocess,numpy as np,sys
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
def page(f):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<32 or n>291: return n,[]
    im=Image.open(f).convert('L'); a=np.array(im)<128; H,W=a.shape
    a[:, :120]=False; a[:, W-120:]=False
    rows=a.sum(1)>0; y=0; bands=[]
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
    out=[]
    for i,(y0,y1) in enumerate(bands):
        h=y1-y0
        if h<28 or h>100 or y0<230 or y0>H-150: continue
        cols=np.where(a[y0:y1].any(0))[0]; x0,x1=cols.min(),cols.max()
        if x1-x0<260 and abs((x0+x1)/2-CX)<110:
            c=im.crop((max(0,x0-25),max(0,y0-20),x1+25,y1+20)); p=f'/tmp/ff56/bc3/bc_{n}_{i}.png'; c.save(p)
            t=subprocess.run(['tesseract',p,'-','--psm','7','-c','tessedit_char_whitelist=0123456789'],capture_output=True,text=True).stdout.strip()
            out.append([int(y0),t])
    return n,out
fs=sorted(glob.glob('/tmp/ff56/img/p-*.png'))
with ThreadPoolExecutor(2) as ex: R=dict(ex.map(page,fs))
json.dump(R,open('/tmp/ff56/bands.json','w')); print(sum(len(v) for v in R.values()))

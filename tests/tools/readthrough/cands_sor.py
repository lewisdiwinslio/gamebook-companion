import json,sys
import numpy as np
from PIL import Image, ImageDraw
dst,N=sys.argv[1],int(sys.argv[2]); miss=[int(x) for x in sys.argv[3].split(',')]; out=sys.argv[4]
A={int(k):tuple(v) for k,v in json.load(open(dst+'/asg.json')).items()}
def rows(i):
    im0=np.asarray(Image.open(f'{dst}/p-{i:03d}L.png').convert('L'))<110
    W0=im0.shape[1]; a,b=int(W0*0.1),int(W0*0.92); im=im0[:,a:b]
    H,W=im.shape; r=im.sum(1)>0; o=[]; y=0
    while y<H:
        if r[y]:
            y0=y
            while y<H and r[y]: y+=1
            band=im[y0:y]; cols=np.where(band.any(0))[0]
            if len(cols): o.append((y0,y,cols[0],cols[-1],W))
        y+=1
    return o
tiles=[]
for n in miss:
    lo=max([A[m] for m in A if m<n]); hi=min([A[m] for m in A if m>n])
    for i in range(lo[0],hi[0]+1):
        for y0,y1,x0,x1,W in rows(i):
            if (i,y0)<=(lo[0],lo[1]+30) or (i,y0)>=(hi[0],hi[1]-5): continue
            if 8<=y1-y0<=40 and (x1-x0)<W*0.09 and abs((x0+x1)/2-W/2)<W*0.08:
                im=Image.open(f'{dst}/p-{i:03d}L.png').convert('RGB'); c=im.crop((0,max(0,y0-10),im.width,y0+60)).resize((500,36))
                t=Image.new('RGB',(700,36),'white'); t.paste(c,(200,0)); ImageDraw.Draw(t).text((5,10),f'n{n} p{i} y{y0-5}',fill='red'); tiles.append(t)
H=Image.new('RGB',(700,36*len(tiles)),'white')
for k,t in enumerate(tiles): H.paste(t,(0,36*k))
H.save(out); print(len(tiles))

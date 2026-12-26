import json,sys,textwrap
from PIL import Image,ImageDraw,ImageFont
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
A={int(k):v for k,v in json.load(open('assign.json')).items()}; D=json.load(open('defs.json'))
SC=3.0
from functools import lru_cache
@lru_cache(64)
def half(pg):
    L=pg if pg%2 else pg-1
    import os
    a=Image.open('img/p-%03d.png'%L).convert('L'); b=Image.open('img/p-%03d.png'%(L+1)).convert('L') if os.path.exists('img/p-%03d.png'%(L+1)) else Image.new('L',a.size,255)
    w=Image.new('L',(a.width+b.width,a.height),255); w.paste(a,(0,0)); w.paste(b,(a.width,0))
    return w.crop((0,0,a.width+150,a.height)) if pg%2 else w.crop((a.width-130,0,w.width,a.height))
def crop(k):
    p,y=A[k]; q=A.get(k+1,[p+2,0]); out=[]
    pg=p
    while True:
        im=half(pg)
        y0=max(0,y-10) if pg==p else 120
        y1=q[1] if q[0]==pg else 2090
        if y1>y0+5:
            c=im.crop((0,y0,im.width,y1)); out.append(c.resize((int(c.width/SC),int(c.height/SC))))
        if q[0]<=pg or pg>=256: break
        pg+=1
        if pg-p>2: break
    return out
a,b=int(sys.argv[1]),int(sys.argv[2]); H=2400
cols=[[]];hc=0
for k in range(a,b+1):
    t,x=D[str(k)]; L=textwrap.wrap(f'[{k}] → {", ".join(t)} | '+'; '.join(x),62)
    hd=Image.new('L',(470,4+18*len(L)),235); d=ImageDraw.Draw(hd)
    for i,l in enumerate(L): d.text((4,2+18*i),l,font=F,fill=0)
    blk=[hd]+crop(k); h=sum(i.height for i in blk)+6
    if hc+h>H and cols[-1]: cols.append([]); hc=0
    cols[-1].append(blk); hc+=h
n=0
for i in range(0,len(cols),3):
    pr=cols[i:i+3]; o=Image.new('L',(475*len(pr),H),255)
    for j,col in enumerate(pr):
        y=0
        for blk in col:
            for im in blk: o.paste(im,(j*475,y)); y+=im.height
            ImageDraw.Draw(o).line((j*475,y+2,j*475+470,y+2),fill=0); y+=6
    o.save(f'fs/s{a:03d}_{n}.png'); print(f'fs/s{a:03d}_{n}.png'); n+=1

import sys
from PIL import Image, ImageDraw, ImageFont
import numpy as np
D=sys.argv[1]; ks=[int(x) for x in sys.argv[2].split(',')]; out=sys.argv[3]; W=int(sys.argv[4]) if len(sys.argv)>4 else 760
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
parts=[]
for k in ks:
    im=Image.open(f'{D}/crop/{k}.png').convert('L'); im=im.crop((60,0,im.width-60,im.height))
    # squeeze long blank or speckle-only runs
    a=np.array(im); ink=(a<100)[:,int(im.width*.1):int(im.width*.9)].sum(1)
    keep=[]; run=0
    for y,v in enumerate(ink):
        if v<10: run+=1
        else: run=0
        if run<30: keep.append(y)
    im=Image.fromarray(a[keep])
    im=im.resize((W,int(im.height*W/im.width))); parts.append((k,im))
H=sum(c.height+6 for k,c in parts); S=Image.new('L',(W+50,H),255); d=ImageDraw.Draw(S); y=0; ys=[]
for k,c in parts:
    ys.append(y); d.line((0,y,W+50,y),fill=0,width=2); d.text((2,y+4),str(k),font=F,fill=0); S.paste(c,(50,y+3)); y+=c.height+6
n=0; st=0
while st<H:
    en=min(H,st+1960); cand=[v for v in ys if st<v<=en]
    if en<H and cand: en=cand[-1]
    if en==st: en=min(H,st+1960)
    S.crop((0,st,W+50,en)).save(out+f'_{n}.png'); n+=1; st=en
print(n)

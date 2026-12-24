import sys,os
from PIL import Image, ImageDraw, ImageFont
import numpy as np
D=sys.argv[1]; ks=[int(x) for x in sys.argv[2].split(',')]; out=sys.argv[3]; LAST=int(sys.argv[4]) if len(sys.argv)>4 else 900
W=760; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
parts=[]
for k in ks:
    im=Image.open(f'{D}/crop/{k}.png').convert('L')
    A=(np.array(im)<95)[:,150:-150].mean(1)>0.045; ys=np.where(A)[0]
    a=np.array(im)<110; w=im.width; c=a[:,int(w*0.12):int(w*0.88)].sum(1)
    ok=np.where((c>14)&(c<0.45*w))[0]
    # ignore a lone row band in the last 3% (page edge)
    yb=(ok[-1]+16) if len(ok) else im.height
    im=im.crop((60,max(0,yb-LAST) if LAST>0 else 0,im.width-60,yb))
    im=im.resize((W,int(im.height*W/im.width))); parts.append((k,im))
H=sum(c.height+6 for k,c in parts); S=Image.new('L',(W+50,H),255); d=ImageDraw.Draw(S); y=0; ys=[]
for k,c in parts:
    ys.append(y); d.line((0,y,W+50,y),fill=0,width=2); d.text((2,y+4),str(k),font=F,fill=0); S.paste(c,(50,y+3)); y+=c.height+6
n=0; st=0
while st<H:
    en=min(H,st+1960); cand=[v for v in ys if st<v<=en]
    if en<H and cand: en=cand[-1]
    S.crop((0,st,W+50,en)).save(out+f'_{n}.png'); n+=1; st=en
print(n)

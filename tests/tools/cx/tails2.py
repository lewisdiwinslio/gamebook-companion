import sys,os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D=sys.argv[1]; a,b=int(sys.argv[2]),int(sys.argv[3]); out=sys.argv[4]; HH=int(sys.argv[5]) if len(sys.argv)>5 else 300
W=700; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
parts=[]
for k in range(a,b+1):
    p=f'{D}/crop/{k}.png'
    if not os.path.exists(p): continue
    im=Image.open(p).convert('L'); A=np.array(im)<140; A=A[:,150:-150]; r=A.mean(1)
    # last text row: a row with ink between 1% and 18%, inside a band of text-like rows
    txt=(r>0.012)&(r<0.2)
    ys=np.where(txt)[0]
    if not len(ys): continue
    # walk up from the bottom, skipping illustration bands (rows >0.25 nearby)
    dense=np.convolve((r>0.25).astype(float),np.ones(40),'same')>0
    cand=[y for y in ys[::-1] if not dense[y]]
    if not cand: continue
    yb=min(im.height,cand[0]+12); ya=max(0,yb-HH)
    # include more if text above is dense? keep fixed
    c=im.crop((60,ya,im.width-60,yb)); sc=W/c.width; c=c.resize((W,int(c.height*sc)))
    parts.append((k,c))
H=sum(c.height+4 for k,c in parts)
S=Image.new('L',(W+48,H),255); d=ImageDraw.Draw(S); y=0; ys=[]
for k,c in parts:
    ys.append(y); d.line((0,y,W+48,y),fill=0,width=2); d.text((2,y+4),str(k),font=F,fill=0); S.paste(c,(48,y+2)); y+=c.height+4
n=0; st=0
while st<H:
    en=min(H,st+1960); cand=[v for v in ys if st<v<=en]
    if en<H and cand: en=cand[-1]
    S.crop((0,st,W+48,en)).save(out+f'_{n}.png'); n+=1; st=en
print(n)

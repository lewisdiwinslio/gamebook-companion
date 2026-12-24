# paragraph crops with the pictures taken out (dense row bands removed, blank runs shortened); the last N pixel rows, or all
import sys,os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D=sys.argv[1]; ks=[int(x) for x in sys.argv[2].split(',')]; out=sys.argv[3]; N=int(sys.argv[4]) if len(sys.argv)>4 else 320
W=720; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
def textonly(im):
    A=np.array(im)<95; C=A[:,150:-150]; d=C.mean(1)
    ill=np.convolve((d>0.25).astype(float),np.ones(61),'same')>0
    # vertical-stripe noise: rows whose ink is all within a narrow column band are not text
    keep=[]; blank=0
    for y in range(len(d)):
        if ill[y]: continue
        if d[y]<0.007:
            blank+=1
            if blank>14: continue
        else: blank=0
        keep.append(y)
    return Image.fromarray(np.array(im)[keep]) if keep else None
parts=[]
for k in ks:
    p=f'{D}/crop/{k}.png'
    if not os.path.exists(p): continue
    t=textonly(Image.open(p).convert('L'))
    if t is None: continue
    if N>0:
        B=(np.array(t)<95)[:,150:-150].mean(1)>0.045
        ys=np.where(B)[0]
        if len(ys):
            yb=ys[-1]+8; t=t.crop((0,max(0,yb-N),t.width,min(t.height,yb)))
    t=t.crop((70,0,t.width-70,t.height)); sc=W/t.width; t=t.resize((W,int(t.height*sc)))
    parts.append((k,t))
H=sum(c.height+6 for k,c in parts)
S=Image.new('L',(W+50,H),255); d=ImageDraw.Draw(S); y=0; ys=[]
for k,c in parts:
    ys.append(y); d.line((0,y,W+50,y),fill=0,width=2); d.text((2,y+4),str(k),font=F,fill=0); S.paste(c,(50,y+3)); y+=c.height+6
n=0; st=0
while st<H:
    en=min(H,st+1960); cand=[v for v in ys if st<v<=en]
    if en<H and cand: en=cand[-1]
    S.crop((0,st,W+50,en)).save(out+f'_{n}.png'); n+=1; st=en
print(n)

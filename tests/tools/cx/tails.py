# the last text lines of every paragraph, from the crop images (row projection, illustrations skipped)
import sys,os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D=sys.argv[1]; a,b=int(sys.argv[2]),int(sys.argv[3]); out=sys.argv[4]; NR=int(sys.argv[5]) if len(sys.argv)>5 else 5
W=760; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
def rows(im):
    A=np.array(im)<140; A=A[:,80:-80]
    r=A.sum(1); on=r>45; R=[]; i=0; n=len(r)
    while i<n:
        if on[i]:
            j=i
            while j<n and on[j]: j+=1
            R.append([i,j]); i=j
        else: i+=1
    # merge tiny gaps (accents)
    M=[]
    for y0,y1 in R:
        if M and (M[-1][1]-M[-1][0]<18) and y0-M[-1][1]<8: M[-1][1]=y1
        else: M.append([y0,y1])
    good=[]
    for y0,y1 in M:
        h=y1-y0; dens=A[y0:y1].mean()
        if 22<=h<=75 and dens<0.2: good.append((y0,y1))
    return good
import csv
def lines(k,im):
    t=f'{D}/crop/{k}.png.c.tsv'; L=[]
    A=np.array(im)<140
    for r in csv.DictReader(open(t),delimiter='\t',quoting=csv.QUOTE_NONE):
        if r['level']!='4': continue
        x,y,w,h=int(r['left']),int(r['top']),int(r['width']),int(r['height'])
        if h<22 or h>130 or w<120: continue
        d=A[y:y+h,x:x+w].mean()
        if d>0.2: continue
        L.append((y,y+h))
    L.sort(); M=[]
    for y0,y1 in L:
        if M and y0<M[-1][1]-8: M[-1]=(M[-1][0],max(M[-1][1],y1))
        else: M.append((y0,y1))
    return [m for m in M if m[1]-m[0]<=140]
parts=[]
for k in range(a,b+1):
    p=f'{D}/crop/{k}.png'
    if not os.path.exists(p): continue
    im=Image.open(p).convert('L'); R=lines(k,im)[-NR:]
    if not R: continue
    sc=W/(im.width-120); strip=[]
    for y0,y1 in R:
        c=im.crop((60,max(0,y0-5),im.width-60,y1+5)); strip.append(c.resize((W,max(1,int(c.height*sc)))))
    parts.append((k,strip))
H=sum(sum(c.height for c in s)+6 for k,s in parts)
S=Image.new('L',(W+52,H),255); d=ImageDraw.Draw(S); y=0; ys=[]
for k,s in parts:
    ys.append(y); d.line((0,y,W+52,y),fill=0,width=2); d.text((2,y+4),str(k),font=F,fill=0); y+=3
    for c in s: S.paste(c,(52,y)); y+=c.height
    y+=3
n=0; st=0
while st<H:
    en=min(H,st+1950); cand=[v for v in ys if st<v<=en]
    if en<H and cand: en=cand[-1]
    S.crop((0,st,W+52,en)).save(out+f'_{n}.png'); n+=1; st=en
print(n)

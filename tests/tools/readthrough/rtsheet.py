import json,sys,textwrap
import numpy as np
from PIL import Image, ImageDraw, ImageFont
d,descf,a,b,out=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
A={int(k):tuple(v) for k,v in json.load(open(d+'/asg.json')).items()}
D=json.load(open(descf))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',15)
FB=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',24)
ims={}
def P(p):
    if p not in ims: ims[p]=Image.open(f'{d}/p-{p:03d}L.png').convert('L')
    return ims[p]
SC=0.42; TW=640
def tile(n):
    p,y=A[n]; q,z=A.get(n+1,(p,10**6)); parts=[]
    for pp in range(p,q+1):
        im=P(pp); y0=max(0,y-30) if pp==p else 0; y1=min(im.height,z-15) if pp==q else im.height
        if y1-y0<25: continue
        cr=im.crop((0,y0,im.width,y1))
        if pp!=p and (np.asarray(cr)<120).mean()>0.22: continue
        parts.append(cr)
    W=max(x.width for x in parts); H=sum(x.height for x in parts)
    pg=Image.new('L',(W,H),255); yy=0
    for x in parts: pg.paste(x,(0,yy)); yy+=x.height
    pg=pg.resize((int(W*SC),int(H*SC)))
    lines=[]
    for l in D.get(str(n),[]):
        ind=len(l)-len(l.lstrip()); w=textwrap.wrap(l.strip(),width=max(20,70-ind)) or ['']
        lines+=[' '*ind+w[0]]+[' '*(ind+2)+x for x in w[1:]]
    th=40+18*len(lines)
    t=Image.new('L',(pg.width+TW+20,max(pg.height,th)+10),255); dr=ImageDraw.Draw(t)
    t.paste(pg,(0,0)); dr.text((pg.width+16,4),f'[{n}]',font=FB,fill=0)
    for i,l in enumerate(lines): dr.text((pg.width+16,36+18*i),l,font=F,fill=0)
    dr.line([(pg.width+8,0),(pg.width+8,t.height)],fill=150,width=2); dr.line([(0,t.height-2),(t.width,t.height-2)],fill=120,width=3)
    return t
sheets=[]; cur=[]; h=0
for n in range(a,b+1):
    if n not in A: print('noasg',n); continue
    t=tile(n)
    if h+t.height>2000 and cur: sheets.append(cur); cur=[]; h=0
    cur.append(t); h+=t.height
if cur: sheets.append(cur)
for i,c in enumerate(sheets):
    W=max(x.width for x in c); s=Image.new('L',(W,sum(x.height for x in c)),255); y=0
    for x in c: s.paste(x,(0,y)); y+=x.height
    s.save(f'{out}{i:02d}.png')
print(len(sheets))

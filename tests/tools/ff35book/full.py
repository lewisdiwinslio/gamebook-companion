import json,re,sys
from PIL import Image, ImageDraw, ImageFont
A=json.load(open('assign.json')); D=json.load(open('desc.json'))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
def guide(k):
    g=D.get(str(k),[])+sum([D[x] for x in D if re.fullmatch(str(k)+'[a-z]',x)],[])
    t=sorted(set(re.findall(r'→ (\w+)',' '.join(g))),key=lambda x:int(re.sub(r'\D','',x) or 0))
    fo=re.findall(r'([A-Z][\w’\' -]+?) sk(\d+) st(\d+)',' '.join(g))
    return t,fo
def crop(k):
    p,y=A[k][0],A[k][1]; q=A[str(int(k)+1)] if str(int(k)+1) in A else [p,9999]
    ims=[]
    im=Image.open('img/p-%03d.png'%p); y2=q[1] if q[0]==p else im.height
    c=im.crop((0,max(0,y-20),im.width,min(im.height,y2))); ims.append(c.resize((int(c.width/3.4),max(1,int(c.height/3.4)))))
    nxt=p+1
    while q[0]>nxt-1 and nxt<=q[0] and nxt<=279:
        if nxt in (39,49,57,67,77,85,95,105,115,123,131,141,149,157,167,175,183,191,199,207,215,223,229,237,243,249,257,265,273,278): nxt+=1; continue
        im2=Image.open('img/p-%03d.png'%nxt); yb=q[1] if q[0]==nxt else im2.height
        c2=im2.crop((0,150,im2.width,yb)); ims.append(c2.resize((int(c2.width/3.4),max(1,int(c2.height/3.4)))))
        if q[0]==nxt: break
        nxt+=1
    return ims
ks=[k for k in sorted(A,key=int) if int(sys.argv[1])<=int(k)<=int(sys.argv[2])]
cols=[[]];hcur=0;H=2600
for k in ks:
    t,fo=guide(k)
    hdr=Image.new('L',(500,20),255); d=ImageDraw.Draw(hdr); d.text((4,2),f'[{k}] → {", ".join(t)}  '+'; '.join(f'{a} {b}/{c}' for a,b,c in fo),font=F,fill=0)
    blk=[hdr]+crop(k); h=sum(i.height for i in blk)+6
    if hcur+h>H and cols[-1]: cols.append([]); hcur=0
    cols[-1].append(blk); hcur+=h
out=[]
for i in range(0,len(cols),3):
    pair=cols[i:i+3]; W=505*len(pair); o=Image.new('L',(W,H),255)
    for j,col in enumerate(pair):
        y=0
        for blk in col:
            for im in blk: o.paste(im.crop((0,0,500,im.height)),(j*505,y)); y+=im.height
            ImageDraw.Draw(o).line((j*505,y+2,j*505+500,y+2),fill=0); y+=6
    o.save(f'fs/{sys.argv[1]}_{i//3:02d}.png'); out.append(f'fs/{sys.argv[1]}_{i//3:02d}.png')
print(out)

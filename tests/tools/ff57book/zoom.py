import json,sys
from PIL import Image, ImageDraw, ImageFont
A=json.load(open('assign.json')); ORD=json.load(open('order.json')); pos={v:i for i,v in enumerate(ORD)}
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
SC=float(sys.argv[2]) if len(sys.argv)>2 else 2.0
def crop(k):
    p,y=A[k]; q=A.get(str(int(k)+1),[p,9999]); ims=[]
    im=Image.open('img/p-%03d.png'%p).convert('L'); y2=q[1] if q[0]==p else im.height
    ims.append(im.crop((150,max(0,y-10),1600,min(im.height,y2))))
    if q[0]!=p:
        i=pos[p]+1
        while i<len(ORD):
            n=ORD[i]; im2=Image.open('img/p-%03d.png'%n).convert('L'); yb=q[1] if q[0]==n else im2.height
            ims.append(im2.crop((150,150,1600,yb)))
            if q[0]==n: break
            i+=1
    return [x.resize((int(x.width/SC),max(1,int(x.height/SC)))) for x in ims]
ks=sys.argv[1].split(',')
blocks=[]
for k in ks:
    h=Image.new('L',(int(1450/SC),30),255); ImageDraw.Draw(h).text((4,2),'['+k+']',font=F,fill=0); blocks.append([h]+crop(k))
W=int(1450/SC); cols=[[]]; hc=0; H=2400
for b in blocks:
    hh=sum(i.height for i in b)
    if hc+hh>H and cols[-1]: cols.append([]); hc=0
    cols[-1].append(b); hc+=hh
o=Image.new('L',(W*len(cols)+10*len(cols),H),255)
for j,col in enumerate(cols):
    y=0
    for b in col:
        for im in b: o.paste(im,(j*(W+10),y)); y+=im.height
o.save('/tmp/k57/zoom.png'); print(o.size)

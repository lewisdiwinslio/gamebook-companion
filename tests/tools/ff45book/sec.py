import json,sys
from PIL import Image
A=json.load(open('/tmp/ff45/assign.json'))
ORD=list(range(22,65))+[293,294]+list(range(65,293)); pos={v:i for i,v in enumerate(ORD)}
ims=[]
for k in sys.argv[2:]:
    p,y=A[k]; q=A.get(str(int(k)+1),[p,9999])
    im=Image.open(f'/tmp/ff45/img/p-{p:03d}.png'); y2=q[1] if q[0]==p else im.height
    ims.append(im.crop((0,max(0,y-15),im.width,min(im.height,y2))).resize((im.width//2,max(1,(min(im.height,y2)-max(0,y-15))//2))))
    if q[0]!=p:
        n=ORD[pos[p]+1]; im2=Image.open(f'/tmp/ff45/img/p-{n:03d}.png'); yb=q[1] if q[0]==n else im2.height
        ims.append(im2.crop((0,150,im2.width,yb)).resize((im2.width//2,max(1,(yb-150)//2))))
W=max(i.width for i in ims); H=sum(i.height for i in ims)
o=Image.new('L',(W,H),255); y=0
for i in ims: o.paste(i,(0,y)); y+=i.height
o.save(sys.argv[1])
print(o.size)

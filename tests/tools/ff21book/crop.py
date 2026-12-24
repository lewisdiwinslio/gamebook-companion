import json,sys
from PIL import Image
A=json.load(open('assign.json'))
ims=[]
for k in sys.argv[2:]:
    p,y=A[k][0],A[k][1]; q=A[str(int(k)+1)] if str(int(k)+1) in A else [p,9999]
    im=Image.open('img/p-%03d.png'%p); y2=q[1] if q[0]==p else im.height
    c=im.crop((0,max(0,y-20),im.width,min(im.height,y2))); c=c.resize((c.width//3,c.height//3)); ims.append(c)
    if q[0]!=p and q[0]==p+1:
        im2=Image.open('img/p-%03d.png'%(p+1)); c2=im2.crop((0,200,im2.width,q[1])); c2=c2.resize((c2.width//3,c2.height//3)); ims.append(c2)
H=sum(i.height for i in ims); W=max(i.width for i in ims); o=Image.new('L',(W,H),255); y=0
for i in ims: o.paste(i,(0,y)); y+=i.height
o.save(sys.argv[1])

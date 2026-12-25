import json,sys
from PIL import Image
A=json.load(open('assign.json'))
ims=[]
for k in sys.argv[2:]:
    k=int(k); a=A[str(k-1)]; b=A[str(k+1)]
    for p in range(a[0],b[0]+1):
        im=Image.open('img/p-%03d.png'%p); y0=a[1] if p==a[0] else 0; y1=b[1]+60 if p==b[0] else im.height
        c=im.crop((0,y0,im.width,y1)); ims.append(c.resize((c.width//4,max(1,c.height//4))))
W=sum(i.width for i in ims); H=max(i.height for i in ims); o=Image.new('L',(W,H),255); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width
o.save(sys.argv[1]); print(o.size)
for k in sys.argv[2:]: print(k, A[str(int(k)-1)], A[str(int(k)+1)])

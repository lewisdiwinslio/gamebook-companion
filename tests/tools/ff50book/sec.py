import json,sys
from PIL import Image
A=json.load(open('/tmp/ff50/assign.json'))
ims=[]
for k in sys.argv[2:]:
    p,y=A[k]; q=A.get(str(int(k)+1),[p+1,1200])
    pages=list(range(p,q[0]+1))
    for n in pages:
        im=Image.open(f'/tmp/ff50/img/p-{n:03d}.png')
        y0=max(0,y-15) if n==p else 150
        y1=q[1] if n==q[0] else im.height-60
        if y1-y0<20: continue
        ims.append(im.crop((0,y0,im.width,y1)).resize((im.width//2,(y1-y0)//2)))
W=max(i.width for i in ims); H=sum(i.height for i in ims)
o=Image.new('L',(W,H),255); y=0
for i in ims: o.paste(i,(0,y)); y+=i.height
o.save(sys.argv[1]); print(o.size)

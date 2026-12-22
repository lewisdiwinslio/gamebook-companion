import json,sys
from PIL import Image
d=sys.argv[1]; A=json.load(open(d+'/asg.json'))
for n in sys.argv[3:]:
    p,y=A[n]; q,z=A.get(str(int(n)+1),(p,10**6))
    ims=[]
    for pp in range(p,q+1):
        im=Image.open(f'{d}/p-{pp:03d}L.png').convert('L'); y0=max(0,y-30) if pp==p else 0; y1=min(im.height,z-10) if pp==q else im.height
        if y1-y0>25: ims.append(im.crop((0,y0,im.width,y1)))
    W=max(i.width for i in ims); H=sum(i.height for i in ims); o=Image.new('L',(W,H),255); yy=0
    for i in ims: o.paste(i,(0,yy)); yy+=i.height
    o=o.resize((W*45//100,H*45//100)); o.save(f'{sys.argv[2]}_{n}.png')

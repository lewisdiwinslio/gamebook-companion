import json,sys
from PIL import Image
G=json.load(open('/tmp/wot3/heads_fix.json')); ANG=json.load(open('/tmp/wot3/angles.json'))
import glob,os
files=[os.path.basename(f)[:-4] for f in sorted(glob.glob('/tmp/wot3/half/*.png'))]
def sec(k):
    b,y=G[str(k)]; nb,ny=G.get(str(int(k)+1),[b,1300])
    out=[]
    if nb==b: out.append(Image.open(f'/tmp/wot3/half/{b}.png').crop((0,max(0,y-10),839,ny)))
    else:
        out.append(Image.open(f'/tmp/wot3/half/{b}.png').crop((0,max(0,y-10),839,1300)))
        i=files.index(b)+1
        while files[i]!=nb: out.append(Image.open(f'/tmp/wot3/half/{files[i]}.png').crop((0,0,839,1300))); i+=1
        out.append(Image.open(f'/tmp/wot3/half/{nb}.png').crop((0,0,839,ny)))
    H=sum(o.height for o in out); im=Image.new('L',(839,H),255); y0=0
    for o in out: im.paste(o.convert('L'),(0,y0)); y0+=o.height
    return im
ks=sys.argv[1].split(','); ims=[sec(k) for k in ks]
H=sum(i.height for i in ims); W=Image.new('L',(839,H),255); y=0
for i in ims: W.paste(i,(0,y)); y+=i.height
if len(sys.argv)>2 and sys.argv[2]=='tail': W=W.crop((0,max(0,H-260),839,H))
W.save('/tmp/v3.png'); print(W.size)

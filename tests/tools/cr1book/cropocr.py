import json,subprocess,os
from PIL import Image
H=json.load(open('/tmp/cr1/H.json'))
items=sorted(((v[0],v[1],k) for k,v in H.items()))
def img(p): return '/tmp/cr1/pp/q%03d%s.png'%(p//2,'ab'[p%2])
jobs=[]
for i,(p,y,k) in enumerate(items):
    nxt=items[i+1] if i+1<len(items) else (p+1,0,None)
    parts=[]
    if nxt[0]==p: parts.append((p,y-6,nxt[1]-6))
    else:
        parts.append((p,y-6,1534))
        for q in range(p+1,nxt[0]+1):
            parts.append((q,55,nxt[1]-6 if q==nxt[0] else 1534))
    ims=[]
    for (q,a,b) in parts:
        if b-a<8: continue
        im=Image.open(img(q)); ims.append(im.crop((0,max(0,a)*2,im.size[0],min(1534,b)*2)))
    W=max(m.size[0] for m in ims); Ht=sum(m.size[1] for m in ims)
    out=Image.new('L',(W,Ht),255); yy=0
    for m in ims: out.paste(m.convert('L'),(0,yy)); yy+=m.size[1]
    out.save('/tmp/cr1/crop/%s.png'%k)

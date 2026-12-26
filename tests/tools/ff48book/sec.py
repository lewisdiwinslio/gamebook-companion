import json,sys
from PIL import Image
A={int(k):v for k,v in json.load(open('assign.json')).items()}
def half(pg):
    L=pg if pg%2 else pg-1
    a=Image.open('img/p-%03d.png'%L).convert('L'); b=Image.open('img/p-%03d.png'%(L+1)).convert('L')
    w=Image.new('L',(a.width+b.width,a.height),255); w.paste(a,(0,0)); w.paste(b,(a.width,0))
    return w.crop((0,0,a.width+150,a.height)) if pg%2 else w.crop((a.width-130,0,w.width,a.height))
out=[]
for k in map(int,sys.argv[1:]):
    p,y=A[k]; q=A.get(k+1,[p+2,0]); pg=p
    while True:
        im=half(pg); y0=max(0,y-10) if pg==p else 120; y1=q[1] if q[0]==pg else 2090
        if y1>y0+5: out.append(im.crop((0,y0,im.width,y1)))
        if q[0]<=pg or pg-p>2: break
        pg+=1
W=max(i.width for i in out); H=sum(i.height for i in out)
o=Image.new('L',(W,H),255); yy=0
for i in out: o.paste(i,(0,yy)); yy+=i.height
s=min(1.0, 1900/H); o=o.resize((int(W*s),int(H*s))); o.save('q.png'); print(o.size)

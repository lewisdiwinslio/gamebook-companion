# crop.py N [N...]: save the image of each section (from its header to the next) as /tmp/wot1/crop/N.png
import json,sys,os
from PIL import Image
h=json.load(open('/tmp/wot1/heads_both.json')); P=json.load(open('/tmp/wot1/secpage.json'))
allp=sorted(x[:-4] for x in os.listdir('/tmp/wot1/half'))
os.makedirs('/tmp/wot1/crop',exist_ok=True)
def ys(pg): return sorted(x[1] for x in h if x[0]==pg)
def secs_on(pg): return sorted([k for k in P if P[k]==pg],key=int)
def start(n):
    pg=P[n]; L=secs_on(pg); Y=ys(pg)
    if len(L)==len(Y): return pg,Y[L.index(n)]-10
    return pg,None
for n in sys.argv[1:]:
    pg,y0=start(n)
    nxt=str(int(n)+1)
    while nxt not in P and int(nxt)<421: nxt=str(int(nxt)+1)
    if y0 is None: y0=0
    if nxt in P and P[nxt]==pg:
        p2,y1=start(nxt); parts=[(pg,y0,y1 if y1 else 2052)]
    else:
        i=allp.index(pg); nx=allp[i+1]
        y1=start(nxt)[1] if nxt in P and P[nxt]==nx else None
        parts=[(pg,y0,2052),(nx,0,y1 if y1 is not None else 2052)]
    ims=[Image.open(f'/tmp/wot1/half/{p}.png').crop((0,a,1258,b)) for p,a,b in parts]
    Ht=sum(i.size[1] for i in ims); out=Image.new('L',(1258,Ht),255);y=0
    for i in ims: out.paste(i.convert('L'),(0,y)); y+=i.size[1]
    out.resize((629,Ht//2)).save(f'/tmp/wot1/crop/{n}.png')
    print(n, parts)

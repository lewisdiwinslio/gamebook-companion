import json,sys
from PIL import Image, ImageDraw
D=sys.argv[1]; lo,hi=int(sys.argv[2]),int(sys.argv[3]); out=sys.argv[4]
H=json.load(open(f'{D}/heads.json')); A={tuple(h[:2]):n for n,h in json.load(open(f'{D}/hnum.json'))}
T=[]
for h in H:
    pn,y0=h[0],h[1]; n=A.get((pn,y0))
    T.append((n,h))
# show heads whose neighbours fall in the range (assigned or not)
idx=[i for i,(n,h) in enumerate(T) if n is not None and lo<=n<=hi]
if not idx: sys.exit()
sel=T[max(0,idx[0]-2):idx[-1]+3]
tiles=[]
for n,h in sel:
    pn,y0,y1,x0,x1,t=h[:6]; t=t+'|'+(h[6] if len(h)>6 else ''); q=pn//2; side='b' if pn%2 else 'a'
    im=Image.open(f'{D}/pg/q{q:03d}{side}.png').convert('L')
    c=im.crop((max(0,x0-140),max(0,y0-12),x1+140,y1+40)); c.thumbnail((300,90)); tiles.append((f'{n if n else "-"} ({t}) p{pn} y{y0}',c))
cols=5; rows=(len(tiles)+cols-1)//cols; sh=Image.new('L',(cols*310,rows*110),255); d=ImageDraw.Draw(sh)
for i,(lab,c) in enumerate(tiles): x=(i%cols)*310; y=(i//cols)*110; sh.paste(c,(x+5,y+2)); d.text((x+5,y+94),lab,fill=0)
sh.save(out); print(len(tiles))

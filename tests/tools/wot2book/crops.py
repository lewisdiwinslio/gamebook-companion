import json,sys,glob,os
from PIL import Image, ImageDraw
G=json.load(open('heads_fix.json')); halves=sorted(os.path.basename(f)[:-4] for f in glob.glob('half/*.png'))
keys=sorted(G,key=int)
def crop(k):
    i=keys.index(k); b,y=G[k]; nb,ny=G[keys[i+1]] if i+1<len(keys) else (halves[-1],1368)
    parts=[]; hi=halves.index(b); he=halves.index(nb)
    for h in range(hi,he+1):
        im=Image.open(f'half/{halves[h]}.png').convert('L')
        y0=y-5 if h==hi else 0; y1=ny if h==he else 1300
        if y1-y0>15: parts.append(im.crop((40,y0,800,y1)))
    H=sum(p.height for p in parts); out=Image.new('L',(760,H),255); yy=0
    for p in parts: out.paste(p,(0,yy)); yy+=p.height
    return out.crop((0,max(0,out.height-int(sys.argv[3]) if len(sys.argv)>3 else 0),760,out.height))
secs=sys.argv[1].split(','); ims=[crop(k) for k in secs]
W=760; tot=sum(m.height for m in ims)+10*len(ims)
S=Image.new('L',(W,tot),255); yy=0
for m in ims: S.paste(m,(0,yy)); yy+=m.height+10
S.save(sys.argv[2]); print(S.size)

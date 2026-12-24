# Cut each paragraph out of the page images, from its number to the next number (across page turns), and read it.
import json,sys,os,subprocess
from PIL import Image
import numpy as np
D=sys.argv[1]; H=json.load(open(f'{D}/H.json')); ks=sorted(H,key=int)
os.makedirs(f'{D}/crop',exist_ok=True)
def page(pn):
    q=pn//2; s='b' if pn%2 else 'a'; return Image.open(f'{D}/pg/q{q:03d}{s}.png').convert('L')
def body(im):   # rows of the text block, leaving out the page number (a short centred line at the foot)
    a=(np.array(im)<128); c=a[:, int(im.width*0.08):int(im.width*0.92)]; rs=np.where(c.sum(1)>2)[0]
    if not len(rs): return 0, im.height
    top, bot = rs.min(), rs.max()
    # group the last rows into a line; if that line is narrow (a page number), drop it
    y=bot
    while y>0 and c[y].sum()>2: y-=1
    line=c[y:bot+1]; cols=np.where(line.sum(0)>0)[0]
    if len(cols) and (cols.max()-cols.min()) < im.width*0.12 and bot-y<60:
        rest=rs[rs<y-2]; bot = rest.max() if len(rest) else bot
    return top, bot
last_pn=int(sys.argv[2]) if len(sys.argv)>2 else 10**6
for i,k in enumerate(ks):
    pn,y0,y1=H[k][:3]
    if i+1<len(ks): pn2,ny0=H[ks[i+1]][0],H[ks[i+1]][1]
    else: pn2,ny0=pn,page(pn).height
    parts=[]
    for p in range(pn,pn2+1):
        im=page(p); t,b=body(im)
        top=y1+2 if p==pn else max(t,85)         # skip the running head
        bot=ny0-4 if p==pn2 else b+6   # skip the page number
        if bot-top>8: parts.append(im.crop((0,top,im.width,bot)))
    h=sum(x.height for x in parts) or 1; out=Image.new('L',(parts[0].width if parts else 10,h),255); y=0
    for x in parts: out.paste(x,(0,y)); y+=x.height
    out=out.resize((out.width*2,out.height*2),Image.LANCZOS); fn=f'{D}/crop/{k}.png'; out.save(fn)
print('cropped',len(ks))

import json
from PIL import Image,ImageDraw
A=json.load(open('assign.json'))
for sh in range(2):
    ks=[str(i) for i in range(1+sh*200,201+sh*200)]
    cw,chh=300,44; cols=5; rows=40
    o=Image.new('L',(cw*cols,chh*rows),255); d=ImageDraw.Draw(o)
    for i,k in enumerate(ks):
        if k not in A: continue
        p,y=A[k][0],A[k][1]; im=Image.open(f'img/p-{p:03d}.png')
        c=im.crop((550,max(0,y-50),1150,y+60)).resize((cw-60,chh))
        x0=(i%cols)*cw; y0=(i//cols)*chh
        o.paste(c,(x0+60,y0)); d.text((x0+4,y0+14),k,fill=0)
    o.save(f'hs{sh}.png')

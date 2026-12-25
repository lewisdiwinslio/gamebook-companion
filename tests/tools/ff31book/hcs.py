import json
from PIL import Image,ImageDraw
H=json.load(open('hdr2.json'))
for sh in range((len(H)+199)//200):
    cw,chh=300,44; cols=5; rows=40
    o=Image.new('L',(cw*cols,chh*rows),255); d=ImageDraw.Draw(o)
    for i,h in enumerate(H[sh*200:sh*200+200]):
        p,y0,y1,x0,x1=h; im=Image.open(f'img/p-{p:03d}.png')
        c=im.crop((x0-140,y0-12,x1+140,y1+12)); c=c.resize((min(230,int(c.width*44/c.height)),chh))
        X=(i%cols)*cw; Y=(i//cols)*chh
        o.paste(c,(X+60,Y)); d.text((X+4,Y+14),str(sh*200+i),fill=0)
    o.save(f'hc{sh}.png')

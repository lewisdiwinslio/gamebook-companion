import json
from PIL import Image,ImageDraw
G=json.load(open('/tmp/wot4/heads_comb.json')); ANG=json.load(open('/tmp/wot4/angles.json'))
cache={}
def img(b):
    if b not in cache: cache[b]=Image.open(f'/tmp/wot4/half/{b}.png').convert('L').rotate(ANG.get(b,0),fillcolor=255)
    return cache[b]
ks=sorted(G,key=int)
for s in range(0,len(ks),70):
    sh=Image.new('L',(10*150,7*70),255); d=ImageDraw.Draw(sh)
    for i,k in enumerate(ks[s:s+70]):
        b,y=G[k]; im=img(b); c=im.crop((422-75,y-8,422+75,y+34))
        x,yy=(i%10)*150,(i//10)*70; sh.paste(c,(x,yy+22)); d.text((x+4,yy+4),k,fill=0)
        d.rectangle((x,yy,x+149,yy+69),outline=128)
    sh.save(f'/tmp/wot4/sheet{s//70}.png')

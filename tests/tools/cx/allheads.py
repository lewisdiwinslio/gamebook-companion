import json,sys
from PIL import Image, ImageDraw
D=sys.argv[1]; H=json.load(open(f'{D}/H.json')); keys=sorted(H,key=int)
tiles=[]
for k in keys:
    pn,y0,y1=H[k][:3]; q=pn//2; s='b' if pn%2 else 'a'
    im=Image.open(f'{D}/pg/q{q:03d}{s}.png').convert('L'); W=im.width
    c=im.crop((W//2-170,max(0,y0-10),W//2+170,y1+34)); c.thumbnail((250,70)); tiles.append((k,c))
per=48
for s0 in range(0,len(tiles),per):
    sh=Image.new('L',(6*256,8*84),255); d=ImageDraw.Draw(sh)
    for i,(k,c) in enumerate(tiles[s0:s0+per]): x=(i%6)*256; y=(i//6)*84; sh.paste(c,(x+3,y+2)); d.text((x+3,y+72),'#'+k,fill=0)
    sh.save(f'{D}/ah{s0//per:02d}.png')
print(len(tiles))

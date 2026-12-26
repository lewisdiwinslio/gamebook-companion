import json
from PIL import Image,ImageDraw,ImageFont
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
R=json.load(open('cand.json'))
items=[(int(n),y,t) for n,v in R.items() for y,t in v]; items.sort()
json.dump(items,open('items.json','w'))
per=48
for s in range(0,len(items),per):
    sh=Image.new('L',(4*620,12*120),255);d=ImageDraw.Draw(sh)
    for k,(n,y,t) in enumerate(items[s:s+per]):
        im=Image.open('img/p-%03d.png'%n)
        c=im.crop((337,max(0,y-15),937,y+75))
        X=(k%4)*620;Y=(k//4)*120
        sh.paste(c.resize((450,68)),(X+165,Y+25));d.text((X+3,Y+45),f'#{s+k} {t}',fill=0,font=F)
    sh.save('hs%02d.png'%(s//per))
print(len(items))

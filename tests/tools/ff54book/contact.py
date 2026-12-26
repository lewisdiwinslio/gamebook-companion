import json,sys
from PIL import Image,ImageDraw,ImageFont
S=json.load(open(sys.argv[1])); ks=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 and sys.argv[2] else range(1,401)
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
tiles=[]
for k in ks:
    if str(k) not in S: continue
    p,y=S[str(k)]; im=Image.open('img/p-%03d.png'%p)
    c=im.crop((450,max(0,y-40),1250,min(im.height,y+70))).resize((400,55))
    t=Image.new('L',(400,80),255); t.paste(c,(0,25)); d=ImageDraw.Draw(t); d.text((2,0),f'{k} p{p} y{y}',fill=0,font=F); tiles.append(t)
cols=5; rows=(len(tiles)+cols-1)//cols
out=Image.new('L',(cols*404,rows*84),200)
for i,t in enumerate(tiles): out.paste(t,((i%cols)*404,(i//cols)*84))
out.save(sys.argv[3] if len(sys.argv)>3 else 'ms/c.png'); print(len(tiles))

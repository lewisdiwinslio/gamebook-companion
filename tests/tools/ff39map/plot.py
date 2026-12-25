import json,sys
from PIL import Image,ImageDraw,ImageFont
pos=json.load(open(sys.argv[1])); G=json.load(open('graph.json'))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13)
xs=[v[0] for v in pos.values()]; ys=[v[1] for v in pos.values()]
S=60; ox=min(xs)-1; oy=min(ys)-1
im=Image.new('RGB',(int((max(xs)-ox+2)*S),int((max(ys)-oy+2)*S)),'white'); d=ImageDraw.Draw(im)
T=lambda p:((p[0]-ox)*S,(p[1]-oy)*S)
for a,b in G['pairs']:
  if a in pos and b in pos: d.line([T(pos[a]),T(pos[b])],fill=(150,150,150),width=2)
for k,v in pos.items():
  x,y=T(v); d.ellipse([x-4,y-4,x+4,y+4],fill='red'); d.text((x+5,y-7),k[2:],font=F,fill='black')
im.save(sys.argv[2]); print(im.size)

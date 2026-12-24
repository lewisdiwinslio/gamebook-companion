import sys,importlib.util; sys.path.insert(0,'/tmp/cr3/map')
from PIL import Image, ImageDraw
spec=importlib.util.spec_from_file_location('m','/tmp/hand/cr3_place.py');H=importlib.util.module_from_spec(spec);spec.loader.exec_module(H)
S=int(__import__('os').environ.get('S','16')); W,Hh=int(80*S),int(82*S); im=Image.new('RGB',(W,Hh),(180,200,200)); d=ImageDraw.Draw(im)
T=lambda p:(p[0]*S,p[1]*S)
d.polygon([T(p) for p in H.COAST],fill=(234,220,180))
for P_ in H.ISLES: d.polygon([T(p) for p in P_],fill=(234,220,180))
for P_ in H.LAKES: d.polygon([T(p) for p in P_],fill=(180,200,200))
for pts,w in H.RIVERS: d.line([T(p) for p in pts],fill=(120,160,170),width=4)
for a in H.INSETS: d.rectangle([a[0]*S,a[1]*S,a[2]*S,a[3]*S],outline=(90,60,30),width=2)
P=lambda k:(H.PLACES[k][1],H.PLACES[k][2]) if k in H.PLACES else H.POINTS[k]
for n,seq,k in H.ROADS:
    if __import__('os').environ.get('NOSAIL') and k=='sail': continue
    d.line([T(P(x)) for x in seq],fill=(150,40,30) if k=='sail' else (40,40,40),width=2)
for k,v in H.PLACES.items():
    x,y=T((v[1],v[2])); d.ellipse([x-4,y-4,x+4,y+4],fill=(0,0,0)); d.text((x+5,y-6),k,fill=(0,0,0))
for k,(x,y) in H.POINTS.items(): x,y=T((x,y)); d.text((x+2,y-5),k,fill=(120,0,0))
for gx in range(0,81,5): d.line([(gx*S,0),(gx*S,Hh)],fill=(200,200,210),width=1); d.text((gx*S+2,2),str(gx),fill=(0,0,120))
for gy in range(0,82,5): d.line([(0,gy*S),(W,gy*S)],fill=(200,200,210),width=1); d.text((2,gy*S+2),str(gy),fill=(0,0,120))
box=[float(v) for v in sys.argv[1].split(',')] if len(sys.argv)>1 else None
if box: im=im.crop([int(b*S) for b in box])
import os
im.save('/tmp/cr3/map/viz.png'); print(im.size)

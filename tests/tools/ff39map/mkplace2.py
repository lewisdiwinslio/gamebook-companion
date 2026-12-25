import json,os
L=json.load(open('layout.json')); pos=L['pos']; I=L['I']; TIT=L['TIT']
G=json.load(open('graph.json')); P=G['P']
exec(open('hub.py').read())
SC=1.5
S=lambda pts:[(round(x*SC,2),round(y*SC,2)) for x,y in pts]
lines=["# Fangs of Fury, laid out from the book's own directions. The besieged Citadel of Zamarra stands on the coast in the",
"# south-west, with Karakum Island off the shore in the Bay of Sharks. North of the siege lines run the Potamos river and",
"# Salik's Way; the reedy plain, the forest and the villages lie beyond, and the northern mountains and the Fangs of Fury",
"# at the top. The caves and buildings are plans beside the map, laid out from the book's directions.",
"TITLE='Fangs of Fury'","STYLE='island'","LANDLOCK=False","GRID_PRE=('m_','t_','h_','f_','d_')","U=52","PAD=0.6","P={}"]
for k,v in P.items():
  x,y=pos[k]; lines.append(f"P[{k!r}]=({v[0]!r},{x},{y},{v[3]!r},{v[4]!r})")
R=[];seen=set()
for a,b in L['ROADS']:
  kd='lane' if a[:2]!='o_' else 'path'
  key=tuple(sorted((a,b)))
  if key in seen: continue
  seen.add(key); R.append(('',[a,b],kd))
lines.append("POINTS={}")
lines.append("ROADS="+repr(R))
lines.append("WALK_EXITS="+repr(L['EXITS']))
lines.append("LABEL_OFF=22")
LP=json.load(open("labpos.json")) if os.path.exists("labpos.json") else {}
lines.append("LABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
lines.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}")
lines.append("WHERE={}")
lines.append("WALL=[]")
lines.append("GATES=[]")
COAST=[(1.6,0.2),(17.2,0.2),(17.2,14.4),(15.2,15.0),(13.2,14.5),(11.4,14.7),(9.6,15.9),(8.7,17.2),(8.8,19.4),(9.1,22.8),(1.6,22.8)]
lines.append("COAST="+repr(S(COAST)))
lines.append("ISLES="+repr([S([(9.2,17.7),(10.9,17.5),(11.5,18.8),(11.0,20.4),(9.5,20.5),(9.1,19.2)])]))
lines.append("LAKES=[]")
RV=[(5.2,8.4),(6.5,10.0),(7.2,11.4),(7.55,12.5),(7.55,13.5),(8.3,14.8),(9.3,15.8),(10.0,16.5)]
lines.append("RIVERS="+repr([(S(RV),0.3)]))
lines.append("REGIONS=[('peaks',"+repr(S([(7.8,3.4),(13.6,3.4),(13.6,6.4),(7.8,6.4)]))+"),")
lines.append(" ('woods',"+repr(S([(8.2,8.2),(12,8.2),(12,10.4),(8.2,10.4)]))+"),")
lines.append(" ('woods',"+repr(S([(12.4,10.4),(14.4,10.4),(14.4,11.6),(12.4,11.6)]))+"),")
lines.append(" ('marsh',"+repr(S([(9.4,7.3),(11.8,7.3),(11.8,8.3),(9.4,8.3)]))+")]")
lines.append("REGION_LABELS=[('Zamarra',4.4*SC,22.2*SC,0,'o_citadel'),('Karakum',10.2*SC,20.9*SC,0,'o_karakum'),('Bay of Sharks',12.6*SC,18.6*SC,0,'o_ship'),('The northern mountains',10.6*SC,3.0*SC,0,'o_mount'),('The Potamos',5.2*SC,11.4*SC,0,'o_bridge')]".replace('*SC','*'+str(SC)))
ins=[]
for p in ['f_','h_','d_','m_','t_']:
  x0,y0,x1,y1=I[p]; ins.append((round(x0,2),round(y0,2),round(x1,2),round(y1,2),TIT[p],p))
lines.append("INSETS="+repr(ins))
lines.append("EXTENT=[(1.0,-0.4),(%.2f,%.2f)]"%(max(i[2] for i in ins)+0.8, max(max(i[3] for i in ins),23*SC)+0.8))
src=open('/tmp/ff35/map/place.py').read(); lines.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(lines)+'\n')
print('ok')

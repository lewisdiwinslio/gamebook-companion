import json,os
L=json.load(open('layout.json')); pos=L['pos']; I=L['I']; TIT=L['TIT']
G=json.load(open('graph.json')); P=G['P']
exec(open('hub.py').read()); G=json.load(open('graph.json')); P=G['P']
def via(a,b):
  for t,(h,ok) in NEAR.items():
    if t in (a,b):
      o=b if a==t else a
      if o not in ok and o[:2]=='g_': return h
  for h,m in HUB.items():
    if a in m and b in m: return h
KFIX={}
lines=["# Vault of the Vampire, laid out from the book's own directions. Leverhelven lies to the south-west; the forest trail",
"# runs north-east past the archer and her bear to the Gnome's ferry, across the river to the forester's cottage, and up",
"# the night road to Castle Heydrich on its hill. The coach road runs straight to the Castle above the precipice.",
"# The ground floor, the upper floor and the Crypt are plans beside the map, laid out from the book's directions.",
"TITLE='Vault of the Vampire'","STYLE='island'","LANDLOCK=True","GRID_PRE=('g_','u_','v_')","U=56","PAD=0.6","P={}"]
for k,v in P.items():
  x,y=pos[k]; kd=KFIX.get(v[3],v[3])
  lines.append(f"P[{k!r}]=({v[0]!r},{x},{y},{kd!r},{v[4]!r})")
R=[];seen=set()
for a,b in L['ROADS']:
  kd='lane' if a[:2] in ('g_','u_','v_') else 'path'
  h=via(a,b)
  if h:
    for u,w in ((a,h),(h,b)):
      key=tuple(sorted((u,w)))
      if key in seen: continue
      seen.add(key); R.append(('',[u,w],kd))
  else:
    key=tuple(sorted((a,b)))
    if key in seen: continue
    seen.add(key); R.append(('',[a,b],kd))
lines.append("POINTS={}")
lines.append("ROADS="+repr(R))
lines.append("WALK_EXITS="+repr(L['EXITS']))
lines.append("LABEL_OFF=24")
LP=json.load(open("labpos.json")) if os.path.exists("labpos.json") else {}
lines.append("LABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
lines.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}")
lines.append("WHERE={}")
lines.append("WALL=[]")
lines.append("GATES=[]")
lines.append("LANDW=21.6; LANDH=22.4")
lines.append("COAST=[(-0.6,5.2),(LANDW,5.2),(LANDW,LANDH),(-0.6,LANDH)]")
lines.append("LAKES=[]")
RV=[(11.3,5.3),(11.2,9.6),(11.4,13.0),(11.2,16.4),(11.3,19.0),(11.2,22.3)]
lines.append("RIVERS="+repr([(RV,0.34)]))
lines.append("REGIONS=[('woods',[(-0.5,14.2),(9.2,14.6),(10.8,15.6),(10.6,22.3),(-0.5,22.3)]),")
lines.append(" ('woods',[(11.8,13.6),(17.6,13.6),(18.4,22.3),(11.8,22.3)]),")
lines.append(" ('hills',[(12.6,5.3),(21.5,5.3),(21.5,12.0),(16.4,12.8),(12.6,11.4)])]")
lines.append("REGION_LABELS=[('Leverhelven',1.4,13.4,0,'o_inn'),('The forest',4.2,21.6,0,'o_ambush'),('The river',12.0,21.2,0,'o_ford'),('Castle Heydrich',16.4,6.4,0,'o_base')]")
ins=[]
for p in ['g_','u_','v_']:
  x0,y0,x1,y1=I[p]; ins.append((round(x0,2),round(y0,2),round(x1,2),round(y1,2),TIT[p],p))
lines.append("INSETS="+repr(ins))
lines.append("EXTENT=[(-1.2,-0.4),(%.2f,%.2f)]"%(max(i[2] for i in ins)+0.8, max(i[3] for i in ins)+0.8))
src=open('/tmp/ff35/map/place.py').read(); lines.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(lines)+'\n')

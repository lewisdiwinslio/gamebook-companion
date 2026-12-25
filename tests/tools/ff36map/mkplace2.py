import json,os
L=json.load(open('layout.json')); pos=L['pos']; I=L['I']; TIT=L['TIT']
G=json.load(open('graph.json')); P=G['P']
ADJ={'f_fang':(1.6,15.2),'r_ship':(3.4,15.6),'r_raid':(6.0,15.6),'r_log':(8.8,15.4),'r_north':(11.2,15.2),'r_anchor':(13.6,15.4),'r_pirates':(18.4,15.4),'g_twisted':(43.2,17.6),'g_rope':(44.0,21.6),'g_slab':(44.4,23.4)}
pos.update(ADJ)
KFIX={'marsh':'pondsm','river':'boat','water':'log','light':'crystal'}
lines=["# Armies of Death, laid out from the book's own directions. The march begins at the east gate of Fang on the River Kok;",
"# the Flying Toucan sails upriver while the land road keeps to the north bank past the marsh, the cages wood and the fork",
"# where the north branch leads up to Claw. Zengis stands upriver; Karn and the Starstone Caves lie south across the Pagan",
"# Plain; the Forest of Fiends, the chasm and its bridges lead east to the plain where the Army of Death waits.",
"# Zengis and the Starstone Caves are plans beside the map.",
"TITLE='Armies of Death'","STYLE='island'","LANDLOCK=True","GRID_PRE=('d_','v_')","U=56","PAD=0.6","P={}"]
for k,v in P.items():
  x,y=pos[k]; kd=KFIX.get(v[3],v[3])
  lines.append(f"P[{k!r}]=({v[0]!r},{x},{y},{kd!r},{v[4]!r})")
R=[]
for a,b in L['ROADS']:
  if a[:2] in ('d_','v_'): kd='lane'
  elif a[:2]=='r_' and b[:2]=='r_' or {a,b}=={'f_fang','r_ship'}: kd='sail'
  else: kd='path'
  R.append(('',[a,b],kd))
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
lines.append("LANDW=54.6; LANDH=31.6")
lines.append("COAST=[(-0.6,2.6),(LANDW,2.6),(LANDW,LANDH),(-0.6,LANDH)]")
lines.append("LAKES=[]")
RV=[(-0.5,15.6),(1.6,15.9),(3.4,16.0),(6.0,16.0),(8.8,15.8),(11.2,15.6),(13.6,15.8),(15.4,15.7),(18.4,15.8),(21.0,15.6),(22.0,15.0)]
NB=[(15.4,15.7),(15.8,13.2),(16.1,10.6),(17.6,8.4),(18.8,6.0),(19.6,3.0)]
lines.append("RIVERS="+repr([(RV,0.34),(NB,0.22)]))
lines.append("REGIONS=[('grass',[(-0.5,2.7),(LANDW-0.1,2.7),(LANDW-0.1,LANDH-0.1),(-0.5,LANDH-0.1)]),")
lines.append(" ('peaks',[(12.0,2.7),(24.0,2.7),(24.0,4.4),(19.6,5.2),(14.2,4.8),(12.0,4.2)]),")
lines.append(" ('marsh',[(5.8,10.2),(8.4,10.0),(9.2,11.6),(8.2,12.4),(6.0,12.4)]),")
lines.append(" ('woods',[(10.2,12.0),(12.4,11.8),(12.6,13.6),(10.4,13.8)]),")
lines.append(" ('rift',[(42.6,14.6),(43.8,14.6),(44.9,24.4),(43.7,24.4)]),")
lines.append(" ('woods',[(25.8,14.4),(47.2,14.4),(47.2,24.6),(35.4,24.6),(30.6,21.6),(25.8,20.6)])]")
lines.append("REGION_LABELS=[('The River Kok',7.6,17.6,0,'r_log'),('The Forest of Fiends',33.4,15.0,0,'g_forest'),('The Pagan Plain',19.4,25.0,0,'k_plain'),('The Icefinger Mountains',18.0,3.4,0,'f_claw'),('Fang',1.4,13.4,0,'f_fang'),('The plain of the Army of Death',51.6,22.4,0,'p_plain')]")
ins=[]
for p in ['d_','v_']:
  x0,y0,x1,y1=I[p]; ins.append((round(x0,2),round(y0,2),round(x1,2),round(y1,2),TIT[p],p))
lines.append("INSETS="+repr(ins))
lines.append("EXTENT=[(-1.2,2.0),(%.2f,32.2)]"%(max(i[2] for i in ins)+0.8))
src=open('/tmp/ff35/map/place.py').read(); lines.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(lines)+'\n')

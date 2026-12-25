import json
L=json.load(open('layout.json')); pos=L['pos']; I=L['I']; TIT=L['TIT']
G=json.load(open('graph.json')); P=G['P']


ADJ={'s_thieves':(38.0,25.0),'s_rock':(47.6,27.6),'s_base':(45.8,29.0),'m_necro':(50.4,14.0),'d_rise':(36.2,20.8),'r_horde':(21.8,30.2),'k_slaves':(18.4,36.8)}
for k in list(pos):
  if k.startswith('m_') and k not in ('m_plain','m_necro'): pos[k]=(pos[k][0],round(pos[k][1]+0.8,3))
pos.update(ADJ)
KFIX={'peaks':'hill','marsh':'pondsm','woods':'copse','htable':'table','slope':'chute'}
lines=[]
lines.append("# Daggers of Darkness, laid out from the book's own directions where it gives them. The adventure begins in the snows")
lines.append("# below Drago's Gate, with the storm-swept Ilkhan track and the Yigenik lands to the west. The forests, the grassy plain")
lines.append("# and the Bogomil settlement lie between them and the roads east; Torrez and the Uruz lie to the south-west. Sharrabbas")
lines.append("# stands walled in the north-east with the mountains south of it, as the book says, and Korkut keeps its harbor on the")
lines.append("# southern bay. The Mazes and the Fortress are plans beside the map, drawn from their own directions.")
lines.append("TITLE='Daggers of Darkness'")
lines.append("STYLE='island'")
lines.append("LANDLOCK=True")
lines.append("GRID_PRE=('f_','g_','c_','z_')")
lines.append("U=56")
lines.append("PAD=0.6")
lines.append("P={}")
for k,v in P.items():
  x,y=pos[k]; kd=KFIX.get(v[3],v[3])
  lines.append(f"P[{k!r}]=({v[0]!r},{x},{y},{kd!r},{v[4]!r})")

R=[]
for a,b in L['ROADS']:
  kd='lane' if a[:2] in ('f_','g_','c_','z_','s_') else 'path'
  if {a,b}=={'r_horde','r_knights'}: R.append(('',['r_horde','pW','pS1','pS2','r_knights'],'path')); continue
  if {a,b}=={'n_stream','w_edge'}: R.append(('',['n_stream','n_bandits','w_edge'],'path')); continue
  R.append(('',[a,b],kd))
def isect(p1,p2,p3,p4):
  x1,y1=p1;x2,y2=p2;x3,y3=p3;x4,y4=p4;d=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4);t=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/d
  return (round(x1+t*(x2-x1),3),round(y1+t*(y2-y1),3))
PTS={}
for nm,(a,b),(c,d) in [('pC',('s_guilds','s_open'),('s_alley','s_stone')),('pN',('n_obelisks','p_road'),('n_bandits','w_edge'))]:
  PTS[nm]=isect(pos[a],pos[b],pos[c],pos[d])
  R2=[]
  for r in R:
    ch=r[1]
    for u,v in [(a,b),(c,d)]:
      for i in range(len(ch)-1):
        if {ch[i],ch[i+1]}=={u,v}: ch=ch[:i+1]+[nm]+ch[i+1:]; break
    R2.append((r[0],ch,r[2]))
  R=R2
lines.append("POINTS="+repr({'pW':(22.6,46.4),'pS1':(31.0,46.4),'pS2':(37.4,44.8),**PTS}))
lines.append("ROADS="+repr(R))
lines.append("WALK_EXITS="+repr(L['EXITS']))
lines.append("LABEL_OFF=24")
import os
LP=json.load(open("labpos.json")) if os.path.exists("labpos.json") else {}
lines.append("LABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
lines.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}")
lines.append("WHERE={}")
lines.append("WALL=[(37.2,15.0),(49.0,15.0),(49.0,28.2),(37.2,28.2)]")
lines.append("GATES=[(37.2,20.8)]")
lines.append("LANDW=54.6; LANDH=48.0")
lines.append("COAST=[(-8.4,7.0),(LANDW,7.0),(LANDW,LANDH),(-8.4,LANDH)]")
lines.append("LAKES=[[(31.0,40.6),(33.6,40.2),(35.4,41.4),(35.2,43.4),(33.0,44.2),(31.0,43.4)]]")
lines.append("RIVERS=[]")
lines.append("REGIONS=[('grass',[(-8.3,7.1),(LANDW-0.1,7.1),(LANDW-0.1,LANDH-0.1),(-8.3,LANDH-0.1)]),")
lines.append(" ('snow',[(-8.3,7.2),(14.6,7.2),(14.6,15.6),(9.6,15.6),(6.4,21.6),(3.8,23.0),(2.4,29.4),(2.4,34.0),(-8.3,34.0)]),")
lines.append(" ('peaks',[(-8.3,34.0),(3.0,34.0),(3.0,38.6),(-8.3,38.6)]),")
lines.append(" ('woods',[(4.2,23.0),(12.4,22.6),(12.4,33.8),(4.2,33.8),(2.6,31.6),(2.6,29.6)]),")
lines.append(" ('woods',[(20.8,12.8),(24.0,12.8),(24.0,16.0),(20.8,16.0)]),")
lines.append(" ('woods',[(25.6,24.0),(28.8,24.0),(28.8,27.2),(25.6,27.2)]),")
lines.append(" ('peaks',[(29.4,30.6),(34.4,28.9),(44.6,29.0),(50.2,31.0),(50.6,36.0),(44.0,38.6),(35.6,38.8),(33.4,36.4),(29.4,34.6)]),")
lines.append(" ('marsh',[(25.6,35.6),(28.6,35.6),(28.6,38.0),(25.6,38.0)]),")
lines.append(" ('marsh',[(11.6,16.4),(14.0,16.4),(14.0,18.6),(11.6,18.6)])]")
lines.append("REGION_LABELS=[('Kazan',22.0,9.4,0,'p_road'),('Sharrabbas',43.0,14.4,0,'s_crowd'),('The Ilkhan mountains',40.0,39.6,0,'m_hut'),('The snows below Drago\u2019s Gate',2.6,8.2,0,'n_obel'),('The bay of Korkut',33.2,44.8,0,'k_harbor'),('Brassino-Dendro',8.0,34.4,0,'w_owl')]")
ins=[]
for p in ['f_','g_','c_','z_']:
  x0,y0,x1,y1=I[p]; ins.append((round(x0,2),round(y0,2),round(x1,2),round(y1,2),TIT[p],p))
lines.append("INSETS="+repr(ins))
lines.append("EXTENT=[(-9.0,6.4),(%.2f,48.6)]"%(max(i[2] for i in ins)+0.8))
lines.append(open('/tmp/ff34/map/place.py').read().split('def build_secs')[1].join(['def build_secs','']) if False else '')
src=open('/tmp/ff34/map/place.py').read(); lines.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(lines)+'\n')

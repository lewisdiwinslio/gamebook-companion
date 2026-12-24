import json,sys,importlib,os
sys.path.insert(0,'/tmp/wot1/map')
import coords, assign; importlib.reload(coords); importlib.reload(assign)
from coords import C,POINTS
A=assign.A
pe=[tuple(e) for e in json.load(open('/tmp/wot1/map/pedges.json'))]
pre=lambda k:k[:2] if k[:2] in ('d_','a_','q_') else ''
# real jumps: the misprinted turn in section 244 (a ruling) from Fiendil to the arena
import roads as RD; importlib.reload(RD)
roads=list(RD.ROADS)
KIND={'city':'village','dgate':'arch','dtemple':'temple','dchapel':'hut','dbarr':'bighouse','dinn':'tavern','dhall':'hallx','grass':'mark','aplat':'platform','agrass':'tiger','aice':'pondsm','aswamp':'slime','amoat':'water','adesert':'person','acastle':'battlem','atower':'tower','peak':'hill','slope':'hill','marsh':'pond','qgate':'arch','qyard':'court','qhide':'hole','qmoat':'water','qtower':'tower','qtunnel':'manhole','qcave':'den','qtort':'htort','qhall':'hhall','qstair':'stairs','qroof':'court','qturret':'tower'}
LP=json.load(open('/tmp/wot1/map/labelpos.json')) if os.path.exists('/tmp/wot1/map/labelpos.json') else {}
L=open('/tmp/wot1/map/head.txt').read().splitlines()
L.append("TITLE='Avenger'\nSTYLE='island'\nFLOURISH=False\nGRID_PRE=('q_',)\nU=46\nPAD=0.7\nP={}")
L.append("def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)")
for k,(name,kind,secs) in A.items():
    x,y=C[k]; L.append(f"pl({k!r},{name!r},{x},{y},{KIND.get(kind,kind)!r},{secs!r})")
L.append("POINTS="+repr(POINTS)); L.append("ROADS="+repr(roads))
L.append("LABEL_OFF=24\nLABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}")
L.append("import sys\nsys.path.insert(0,'/tmp/wot1/map')")
L.append(open('/tmp/wot1/map/tail.txt').read())
open('/tmp/hand/wot1_place.py','w').write('\n'.join(L)+'\n')
print(len(roads),'roads')

import json,sys,importlib,os
sys.path.insert(0,'/tmp/cr1/map')
import coords, assign; importlib.reload(coords); importlib.reload(assign)
from coords import C,POINTS
A=assign.A
import roads as RD; importlib.reload(RD)
roads=list(RD.ROADS)
KIND={}
LP=json.load(open('/tmp/cr1/map/labelpos.json')) if os.path.exists('/tmp/cr1/map/labelpos.json') else {}
L=open('/tmp/cr1/map/head.txt').read().splitlines()
L.append("TITLE='Bloodfeud of Altheus'\nSTYLE='island'\nFLOURISH=False\nGRID_PRE=('p_','d_')\nU=40\nPAD=0.7\nP={}")
L.append("def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)")
for k,(name,kind,secs) in A.items():
    x,y=C[k]; L.append(f"pl({k!r},{name!r},{x},{y},{KIND.get(kind,kind)!r},{secs!r})")
L.append("POINTS="+repr(POINTS)); L.append("ROADS="+repr(roads))
L.append("LABEL_OFF=24\nLABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}")
L.append(open('/tmp/cr1/map/tail.txt').read())
open('/tmp/hand/cr1_place.py','w').write('\n'.join(L)+'\n')
print(len(roads),'roads')

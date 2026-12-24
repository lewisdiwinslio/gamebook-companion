import json,sys,importlib,os
sys.path.insert(0,'/tmp/fl1/map')
import coords, assign; importlib.reload(coords); importlib.reload(assign)
from coords import C,POINTS
A=assign.A
import roads as RD; importlib.reload(RD)
roads=list(RD.ROADS)
KIND={'scrubm':'bush','marshm':'pondsm','sand':'rocks','sign':'sign','hutr':'hutr','spire':'spire','stones':'stones','sail':'sail'}
LP=json.load(open('/tmp/fl1/map/labelpos.json')) if os.path.exists('/tmp/fl1/map/labelpos.json') else {}
L=open('/tmp/fl1/map/head.txt').read().splitlines()
L.append("TITLE='The War-Torn Kingdom'\nSTYLE='island'\nFLOURISH=False\nGRID_PRE=('w_',)\nU=40\nPAD=0.7\nP={}")
L.append("def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)")
for k,(name,kind,secs) in A.items():
    x,y=C[k]; L.append(f"pl({k!r},{name!r},{x},{y},{KIND.get(kind,kind)!r},{secs!r})")
L.append("POINTS="+repr(POINTS)); L.append("ROADS="+repr(roads))
L.append("LABEL_OFF=24\nLABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}")
L.append("import sys\nsys.path.insert(0,'/tmp/fl1/map')")
L.append(open('/tmp/fl1/map/tail.txt').read())
open('/tmp/hand/fl1_place.py','w').write('\n'.join(L)+'\n')
print(len(roads),'roads')

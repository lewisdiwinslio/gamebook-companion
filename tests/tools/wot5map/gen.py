import json,sys,importlib,os
sys.path.insert(0,'/tmp/wot5/map')
import coords, assign; importlib.reload(coords); importlib.reload(assign)
from coords import C,POINTS
A=assign.A
pe=[tuple(e) for e in json.load(open('/tmp/wot5/map/pedges.json'))]
pre=lambda k:k[:2] if len(k)>2 and k[1]=='_' else ''
# real jumps: the misprinted turn in section 244 (a ruling) from Fiendil to the arena
import roads as RD; importlib.reload(RD)
roads=list(RD.ROADS)
KIND={'qroof':'court','qtower':'tower','qstair':'stairs','qhall':'hhall','qtort':'htort','qcave':'den','qtunnel':'manhole','qmoat':'water','peak':'hill','gfire':'camp','grock':'boulder','gdoor':'arch','gtun':'chasm','grat':'beast','gpool':'pondsm','gcrown':'chest','gslime':'slime','gblob':'blob','tree':'bigtree','scoral':'rocks','swhale':'beast','sclam':'casket','dinn':'tavern','dlane':'mark','dgate':'arch','danchor':'anchor','woods':'copse','crypt':'stones','sky':'fly','mill':'spire','street':'mark','ditch':'fence','ford':'river','road':'sign','hgate':'gate','hcart':'cart','hcellar':'roomx','hnil':'idol','city':'village','dtemple':'temple','grass':'mark','keep':'fortbattle','proom':'roomx','pcourt':'fountain','proof':'square','pdoor':'arch','pduel':'tiger'}
LP=json.load(open('/tmp/wot5/map/labelpos.json')) if os.path.exists('/tmp/wot5/map/labelpos.json') else {}
L=open('/tmp/wot5/map/head.txt').read().splitlines()
L.append("TITLE='Warbringer'\nSTYLE='island'\nFLOURISH=False\nGRID_PRE=()\nU=46\nPAD=0.7\nP={}")
L.append("def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)")
for k,(name,kind,secs) in A.items():
    x,y=C[k]; L.append(f"pl({k!r},{name!r},{x},{y},{KIND.get(kind,kind)!r},{secs!r})")
L.append("POINTS="+repr(POINTS)); L.append("ROADS="+repr(roads))
L.append("LABEL_OFF=24\nLABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}")
L.append("import sys\nsys.path.insert(0,'/tmp/wot5/map')")
L.append(open('/tmp/wot5/map/tail.txt').read())
open('/tmp/hand/wot5_place.py','w').write('\n'.join(L)+'\n')
print(len(roads),'roads')

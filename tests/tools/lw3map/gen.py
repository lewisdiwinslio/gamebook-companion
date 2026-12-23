import json,sys,importlib,os
sys.path.insert(0,'/tmp/lw3/map')
import coords, assign; importlib.reload(coords); importlib.reload(assign)
from coords import C,POINTS
A=assign.A
pe=[tuple(e) for e in json.load(open('/tmp/lw3/map/pedges.json'))]
pre=lambda k:k[:2] if k[:2] in ('c_','i_') else ''
# real jumps: the fall from the crevasse maze (195) onto the ledge where the other route's sledge was lost (21)
JUMP=[{'maze','crack'}]
# long moves the book makes through places already joined: lit along the roads instead of drawn across them
ROUTED=[{'i_106','i_63'},{'i_97','i_50'},{'i_97','i_69'},{'i_104','i_97'},{'i_104','i_69'},{'i_292','i_332'},{'i_297','i_92'},{'i_254','i_kit'}]
STAIR=[{'i_323','i_2'},{'i_323','i_76'},{'i_97','i_332'},{'i_330','i_104'}]
roads=[]
for a,b in pe:
    if pre(a)!=pre(b) or set((a,b)) in JUMP or set((a,b)) in ROUTED: continue
    p=pre(a); k='path' if p=='' else 'bore' if p=='c_' else ('stair' if set((a,b)) in STAIR else 'lane')
    roads.append(("",[a,b],k))
# Loi-Kymar's secret passages from his cell up to the kitchens
roads.append(("",['i_254','sp1','sp2','i_kit'],'bore'))
KIND={}
LP=json.load(open('/tmp/lw3/map/labelpos.json')) if os.path.exists('/tmp/lw3/map/labelpos.json') else {}
L=open('/tmp/lw3/map/head.txt').read().splitlines()
L.append("TITLE='The Caverns of Kalte'\nSTYLE='island'\nFLOURISH=False\nGRID_PRE=('c_',)\nU=46\nPAD=0.7\nP={}")
L.append("def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)")
for k,(name,kind,secs) in A.items():
    x,y=C[k]; L.append(f"pl({k!r},{name!r},{x},{y},{KIND.get(kind,kind)!r},{secs!r})")
L.append("POINTS="+repr(POINTS)); L.append("ROADS="+repr(roads))
L.append("LABEL_OFF=24\nLABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}")
L.append(open('/tmp/lw3/map/tail.txt').read())
open('/tmp/hand/lw3_place.py','w').write('\n'.join(L)+'\n')
print(len(roads),'roads')

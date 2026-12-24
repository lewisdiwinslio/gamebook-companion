import json,sys,importlib,os
sys.path.insert(0,'/tmp/gd1/map')
import coords, assign; importlib.reload(coords); importlib.reload(assign)
from coords import C,POINTS
A=assign.A
pe=[tuple(e) for e in json.load(open('/tmp/gd1/map/pedges.json'))]
pre=lambda k:k[:2] if k[:2] in ('h_','c_') else ''
ROUTED=[{'c_barb','c_186'},{'c_chess','c_242'},{'c_38','c_255'},{'c_38','c_33'},{'c_cauld','c_bats'},{'c_gems','c_bats'},{'c_chapel','c_gall'},{'c_witch','c_219'},{'h_lib','h_pass'},{'h_up','h_pass'},{'h_closet','h_monk'},{'h_pass','h_steps'},{'c_cauld','c_gems'},{'c_132','c_idol'},{'h_closet','h_steps'},{'h_lib','h_up'},{'c_chim','c_219'}]
JUMP=[{'c_gems','c_hound'},{'c_193','c_255'}]
roads=[]
for a,b in pe:
    if pre(a)!=pre(b) or set((a,b)) in ROUTED or set((a,b)) in JUMP: continue
    p=pre(a); k='path' if p=='' else 'lane' if p=='h_' else 'bore'
    roads.append(("",[a,b],k))
roads+=[("",['c_barb','c_186'],'bore'),("",['c_180','c_gems'],'bore'),("",['h_pass','h_monk','h_steps'],'lane'),("",['c_bow','cx4b','c_285'],'bore')]
seen=set(); R2=[]
for n,seq,k in roads[::-1]:
    key=tuple(sorted((seq[0],seq[-1])))
    if key in seen: continue
    seen.add(key); R2.append((n,seq,k))
roads=R2[::-1]
LP=json.load(open('/tmp/gd1/map/labelpos.json')) if os.path.exists('/tmp/gd1/map/labelpos.json') else {}
L=open('/tmp/gd1/map/head.txt').read().splitlines()
L.append("TITLE='Crypt of the Vampire'\nSTYLE='island'\nFLOURISH=False\nGRID_PRE=('c_',)\nU=40\nPAD=0.7\nP={}")
L.append("def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)")
for k,(name,kind,secs) in A.items():
    x,y=C[k]; L.append(f"pl({k!r},{name!r},{x},{y},{kind!r},{secs!r})")
L.append("POINTS="+repr(POINTS)); L.append("ROADS="+repr(roads))
L.append("LABEL_OFF=24\nLABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}")
L.append(open('/tmp/gd1/map/tail.txt').read())
open('/tmp/hand/gd1_place.py','w').write('\n'.join(L)+'\n')
print(len(roads),'roads')

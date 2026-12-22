import json,sys,importlib
sys.path.insert(0,'/tmp/lw1/map')
import coords, assign; importlib.reload(coords); importlib.reload(assign)
from coords import C,POINTS
A=assign.A
R=json.load(open('/tmp/lw1/map/road.json'))
KIND={'woods':'copse','grass':'mark','slope':'rocks','marsh':'pondsm','pond':'pondsm'}
HWY=['sbridge','road157','wagon','eve200','caravan','dawn64','hw143','night149','hw224','view']
hw=set(frozenset((HWY[i],HWY[i+1])) for i in range(len(HWY)-1))
roads=[("",HWY,'road')]
for a,b in R:
    if frozenset((a,b)) in hw or 'F' in (a,b): continue
    roads.append(("",[a,b],'path'))
roads+=[("",['x42','F','road157'],'path'),("",['bridge70','F','p28'],'path'),("",['view','gy_ridge'],'path'),("",['gy_ridge','gy_yard'],'path')]
for a,b in [('h_cit','h_court'),('h_cit','h_east'),('h_cit','h_guild'),('h_cit','h_street'),('h_court','h_east'),('h_court','h_king'),('h_east','h_guild'),('h_gate','h_street'),('h_healer','h_king'),('h_shop','h_street')]: roads.append(("",[a,b],'lane'))
roads+=[("",['h_roof','h_street'],'path'),("",['h_roof','h_court'],'path'),("",['h_roof','h_shop'],'path'),("",['h_gate','hp1','hp2','h_king'],'bore'),("",['h_guild','h_king'],'bore')]
for a,b in [('g_cor','g_skull'),('g_cor','g_throne'),('g_cor','g_tomb'),('g_hall','g_skull'),('g_hall','g_throne'),('g_skull','g_throne')]: roads.append(("",[a,b],'lane'))
LP=json.load(open('/tmp/lw1/map/labelpos.json')) if __import__('os').path.exists('/tmp/lw1/map/labelpos.json') else {}
L=open('/tmp/lw1/map/head.txt').read().splitlines()
L.append("TITLE='Flight from the Dark'\nSTYLE='island'\nLANDLOCK=True\nGRID_PRE=('g_',)\nU=52\nPAD=0.7\nP={}")
L.append("def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)")
for k,(name,kind,secs) in A.items():
    x,y=C[k]; L.append(f"pl({k!r},{name!r},{x},{y},{KIND.get(kind,kind)!r},{secs!r})")
L.append("POINTS="+repr(POINTS)); L.append("ROADS="+repr(roads))
L.append("LABEL_OFF=24\nLABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}")
L.append("LANDW=28.6; LANDH=44.8\nCOAST=[(-0.2,-0.6),(LANDW,-0.6),(LANDW,LANDH),(-0.2,LANDH)]")
L.append(open('/tmp/lw1/map/tail.txt').read())
open('/tmp/hand/lw1_place.py','w').write('\n'.join(L)+'\n')
print(len(roads),'roads')

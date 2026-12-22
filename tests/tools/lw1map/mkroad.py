import json,sys
sys.path.insert(0,'/tmp/lw1/map')
from assign import A
P={str(s):k for k,(n,kd,ss) in A.items() for s in ss}
E=json.load(open('/tmp/lw1/map/edges.json'))
JUMP=set(tuple(sorted(j)) for j in [('soldiers','drag'),('soldiers','fall243'),('drag','fall243'),('fb83','h_healer'),('g_yard','g_tomb')])
INS=lambda k:k.startswith('h_') or k.startswith('g_')
pe=sorted(set(tuple(sorted((P[a],P[b]))) for a,b in E if P[a]!=P[b]))
json.dump(pe,open('/tmp/lw1/map/pedges.json','w'))
road=[e for e in pe if e not in JUMP and not INS(e[0]) and not INS(e[1])]
HWY=['sbridge','road157','wagon','eve200','caravan','dawn64','hw143','night149','hw224','view']
cov=set(tuple(sorted((HWY[i],HWY[j]))) for i in range(len(HWY)) for j in range(i+1,len(HWY)))
R=[e for e in road if tuple(sorted(e)) not in cov]+[(HWY[i],HWY[i+1]) for i in range(len(HWY)-1)]
ROUTED=[{'meadow','night149'},{'wagon','field320'},{'cavalry','farm'},{'cavalry','alema'},{'wagon','battle'},{'x86','cavalry'}]
R=[e for e in R if set(e) not in ROUTED]+[('meadow','hw143')]
STREAM=[{'p28','bridge70'}]
json.dump(R,open('/tmp/lw1/map/road2.json','w')); json.dump([e for e in R if set(e) not in STREAM],open('/tmp/lw1/map/road3.json','w')); print(len(R))

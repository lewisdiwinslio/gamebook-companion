import json,sys,importlib,os
sys.path.insert(0,'/tmp/gq1/map')
import coords, assign; importlib.reload(coords); importlib.reload(assign)
from coords import C,POINTS
A=assign.A
pe=[tuple(e) for e in json.load(open('/tmp/gq1/map/pedges.json'))]
pre=lambda k:k[:2] if k[:2] in ('f_','u_','a_','d_') else ''
# long walks the book makes through places already joined: lit along the roads instead of drawn across them
ROUTED=[{'clear','abbey'},{'f_carts','f_c2'},{'u_71','u_45'},{'u_67','u_75'},{'u_46','u_44'},{'a_138','a_107'},{'a_130','a_107'},{'a_149','a_107'},{'a_125','a_96'},
 {'f_court','f_walls'},{'f_c2','f_walls'},{'f_carts','f_walls'},{'u_57','u_62'},{'u_63','u_75'},{'u_101','u_62'},{'u_71','u_76'},{'u_71','u_74'},{'u_76','u_74'},{'a_85','a_107'},{'a_89','a_107'},{'a_143','a_105'},{'a_136','a_127'}]
# real jumps: falls through trapdoors and pits, and the Lady of the Lake's magic
JUMP=[{'u_45','u_46'},{'u_62','u_75'}]
roads=[]
SKIP=set()
for a,b in pe:
    if pre(a)=='d_' or pre(a)!=pre(b) or set((a,b)) in ROUTED or set((a,b)) in JUMP: continue
    p=pre(a); k='path' if p=='' else 'lane' if p=='f_' else 'bore'
    roads.append(("",[a,b],k))
# the walks the book describes that the section graph does not join directly
roads+=[("",['fork','clear'],'path'),("",['fork','abbey'],'path'),
 ("",['f_court','fw1','f_walls'],'lane'),("",['f_carts','fw1'],'lane'),("",['f_court','f_c2'],'lane'),("",['f_c2','fe1','fe2','fw2','f_walls'],'lane'),
 ("",['u_54','u37a','u37b','u_37'],'bore'),("",['u_44','ucur','u_49'],'bore'),("",['u_45','u_46'],'bore'),
 ("",['u_63','u_57'],'sail'),("",['u_57','u_60'],'path'),("",['u_60','u_62'],'path')]
MAN={tuple(sorted((q[0],q[-1]))) for n,q,k in roads if len(q)>2 or k!='bore' and k!='lane' and k!='path'}
MAN|={tuple(sorted(q)) for n,q,k in roads[-12:]}
seen=set(); R2=[]
for n,seq,k in roads[::-1]:
    key=tuple(sorted((seq[0],seq[-1])))
    if key in seen: continue
    seen.add(key); R2.append((n,seq,k))
roads=R2[::-1]
KIND={}
LP=json.load(open('/tmp/gq1/map/labelpos.json')) if os.path.exists('/tmp/gq1/map/labelpos.json') else {}
L=open('/tmp/gq1/map/head.txt').read().splitlines()
L.append("TITLE='The Castle of Darkness'\nSTYLE='island'\nFLOURISH=False\nGRID_PRE=('u_','a_')\nU=40\nPAD=0.7\nP={}")
L.append("def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)")
for k,(name,kind,secs) in A.items():
    x,y=C[k]; L.append(f"pl({k!r},{name!r},{x},{y},{KIND.get(kind,kind)!r},{secs!r})")
L.append("POINTS="+repr(POINTS)); L.append("ROADS="+repr(roads))
L.append("LABEL_OFF=24\nLABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}")
L.append(open('/tmp/gq1/map/tail.txt').read())
open('/tmp/hand/gq1_place.py','w').write('\n'.join(L)+'\n')
print(len(roads),'roads')

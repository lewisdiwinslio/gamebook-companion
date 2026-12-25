import json,os
G=json.load(open('graph.json')); P=G['P']
H=json.load(open('c/hand_ins.json'))
OS=2.2
pos={k:(round(v[1]*OS,2),round((v[2]+0.0)*OS,2)) for k,v in P.items() if k[:2]=='o_'}
SC={}
def place(pre,ox,oy,s,pad=(4.0,3.2,4.4,2.4)):
  d={k:v for k,v in H.items() if k[:2]==pre}
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  SC[pre]=(ox-min(xs)*s,oy-min(ys)*s,s)
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,2),round(oy+(v[1]-min(ys))*s,2))
  x2=ox+(max(xs)-min(xs))*s+pad[2]; x1=ox-pad[0]
  if x2-x1<10.0: x2=x1+10.0
  return (round(x1,2),round(oy-pad[1],2),round(x2,2),round(oy+(max(ys)-min(ys))*s+pad[3],2))
X1=30.0
I={}
I['g_']=place('g_',X1+4.0,4.0,2.6)
I['d_']=place('d_',X1+4.0,I['g_'][3]+4.0,2.6)
I['k_']=place('k_',X1+4.0,I['d_'][3]+4.0,2.6)
X2=max(I[p][2] for p in I)+1.4
I['c_']=place('c_',X2+4.0,4.0,2.8)
I['u_']=place('u_',X2+4.0,I['c_'][3]+4.0,3.0)
TIT={'g_':'The Council Hall of Grimmund','d_':'The Dwarf mine under the pass','k_':'The tomb of Khornu Wych','c_':'Corianthus’s castle on Harn Cloud','u_':'The Dark Elves’ city beneath Harn Cloud'}
POINTS={}
LANES={'g_':[('recess','council')],'d_':[('shaft','hall'),('hall','ramparts')],'k_':[('crypt','hoard')],
 'c_':[('roof','lib'),('lib','games'),('lib','lab'),('lib','obs'),('games','obs'),('roof','games')],
 'u_':[('tunnel','walk'),('walk','balcony'),('walk','slaves'),('balcony','oval'),('balcony','slaves'),('oval','slaves')]}
OVER=[('grim','harbor'),('harbor','river1'),('harbor','forktrail'),('grim','beetle'),('beetle','forktrail'),('forktrail','ashcl'),('ashcl','tomb'),('ashcl','ftrail'),('ashcl','river1'),('river1','bridge2'),('bridge2','marsh'),('ashcl','bridge2'),
 ('marsh','ccot'),('ccot','ctrack'),('ctrack','road'),('ftrail','gwinir'),('gwinir','lake'),('gwinir','road'),('lake','freeze'),('gwinir','freeze'),('road','valley'),('freeze','valley'),
 ('valley','tribj'),('valley','pass'),('valley','spire'),('pass','corrie'),('corrie','tribj'),('tribj','harn'),('tribj','freeze'),('pass','spire'),('ftrail','svale'),('svale','harn'),('svale','freeze'),('ctrack','gwinir'),('marsh','gwinir'),('bridge2','tomb'),('river1','tomb'),('ashcl','marsh'),('bridge2','ctrack')]
ROADS=[('',['o_'+a,'o_'+b],'path') for a,b in OVER]
for pre,ls in LANES.items():
  for a,b in ls: ROADS.append(('',[pre+a,pre+b],'lane'))
EXITS=[]
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b])
L=["# Siege of Sardath. The overland map follows the book's words: Grimmund in the Forest of Night in the south, the river and the Elf-paths",
"# north through the Forest to Gwinir's Bridge and Sardath on Lake Sardmere, the Fangthane Road east, the Freezeblood Wall and Mountains",
"# north of the lake with Harn Cloud, the huge isolated mountain, to the west and Storm Mountain, the spire, to the north-east.",
"TITLE='Siege of Sardath'","FLOURISH=False","STYLE='island'","LANDLOCK=True","GRID_PRE=('d_','k_','u_','c_')","U=46","PAD=0.6","REACH_LIM=9","P={}"]
for k,v in P.items():
  x,y=pos[k]; L.append(f"P[{k!r}]=({v[0]!r},{x},{y},{v[3]!r},{v[4]!r})")
L.append("POINTS="+repr(POINTS))
L.append("ROADS="+repr(ROADS))
L.append("WALK_EXITS="+repr(EXITS))
L.append("LABEL_OFF=22")
LP=json.load(open("labpos.json")) if os.path.exists("labpos.json") else {}
L.append("LABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}")
L.append("WHERE={}"); L.append("WALL=[]"); L.append("GATES=[]")
S=lambda pts:[(round(x*OS,2),round((y+0.0)*OS,2)) for x,y in pts]
L.append("COAST="+repr(S([(0.6,0.8),(13.4,0.8),(13.4,18.6),(0.6,18.6)])))
L.append("ISLES=[]"); L.append("LAKES=[]"); L.append("RIVERS=[]")
REG=[('woods',[(1.4,11.0),(10.8,11.0),(10.8,18.2),(1.4,18.2)]),('hills',[(3.4,1.4),(10.2,1.4),(10.2,7.2),(3.4,7.2)]),('peaks',[(0.9,1.4),(3.6,1.4),(3.6,5.0),(0.9,5.0)]),('peaks',[(10.0,1.4),(13.0,1.4),(13.0,5.0),(10.0,5.0)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('The Forest of Night',9.6,15.6,0,'o_ashcl'),('The Freezeblood Mountains',6.8,1.9,0,'o_pass'),('Lake Sardmere',2.4,10.2,0,'o_lake'),('The Fangthane Road',11.4,10.4,0,'o_road')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round((y+0.0)*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(8.3,17.9,'g_','village'),(8.9,3.0,'d_','village'),(5.9,13.4,'k_','village'),(1.4,2.4,'c_','village')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round((y+0.0)*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
L.append("INSET_SHAPES={}")
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),18.6*OS)+0.8))
src=open('/tmp/ff16/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',{p:I[p] for p in I})

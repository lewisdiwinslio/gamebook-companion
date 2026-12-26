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
X1=33.0
I={}
def col(pres,x,y,s=2.6):
  for p in pres:
    I[p]=place(p,x,y,s); y=I[p][3]+4.0
col(['l_','s_'],X1+4.0,4.0)
X2=max(I[p][2] for p in I)+1.4
col(['m_','c_'],X2+4.0,4.0)
X3=max(I[p][2] for p in I)+1.4
col(['b_','t_'],X3+4.0,4.0)
X4=max(I[p][2] for p in I)+1.4
col(['d_','e_'],X4+4.0,4.0)
X5=max(I[p][2] for p in I)+1.4
col(['f_'],X5+4.0,4.0,2.2)
TIT={'l_':'The lighthouse','s_':'The wrecked ship in the bay','m_':'The Monastery of Hamaskis','b_':'The barrows in the circle of stones','t_':'The black tower','c_':'Under the chute','d_':'The first dungeon level','e_':'The second dungeon level','f_':'The deepest dungeon levels'}
POINTS={}
LANES={'l_':[('base','top'),('base','cellar')],
 's_':[('deck','hold'),('deck','mess'),('mess','fore'),('mess','symbol'),('mess','cabin')],
 'm_':[('entry','kitchen'),('entry','cells'),('entry','tj'),('kitchen','cellar'),('tj','study'),('tj','smashed'),('tj','stairs'),('stairs','dorm'),('stairs','sanctum'),('dorm','sanctum')],
 'b_':[('central','left'),('central','right'),('central','ante')],
 't_':[('quad','upper'),('upper','belfry')],
 'c_':[('tunnel','cavern'),('tunnel','pent')],
 'd_':[('passage','appr'),('passage','store'),('store','crypt')],
 'e_':[('main','rose'),('main','air'),('main','brown'),('brown','earth'),('main','black'),('black','circle'),('black','pwdoor'),('air','elements')],
 'f_':[('hub','charred'),('hub','rune'),('hub','tank'),('hub','side'),('side','grotto'),('side','brass'),('brass','lab'),('hub','left'),('left','water'),('left','stair366'),('water','waters'),('stair366','deep'),('deep','spider'),('deep','cosy'),('deep','sealed'),('spider','wizstudy'),('sealed','corridor'),('corridor','fire')]}
OVER=[('shore','coast'),('coast','cliffwreck'),('cliffwreck','lightdoor'),('lightdoor','shipshore'),('shore','woods'),('shore','moor'),('moor','lightdoor'),('moor','outcrop'),('outcrop','hillock'),('hillock','monastery'),('monastery','lightdoor'),('woods','fungi'),('woods','southfork'),('southfork','hermit'),('hermit','arch'),('woods','arch'),('arch','circle'),('woods','hillock'),('hillock','marsh'),('marsh','swtrail'),('marsh','ropebridge'),('marsh','setrail'),('swtrail','swborder'),('swborder','cliffs'),('swborder','plain'),('plain','shrineout'),('shrineout','shrine'),('shrineout','ash'),('ash','towernear'),('setrail','seside'),('seside','towernear'),('seside','ash'),('plain','ash')]
ROADS=[('',['o_'+a,'o_'+b],'path') for a,b in OVER]
for pre,ls in LANES.items():
  for a,b in ls: ROADS.append(('',[pre+a,pre+b],'lane'))
EXITS=[]
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b])
L=["# Island of the Undead. Overland from the book's words: the north-west shore, the lighthouse north-east, the monastery by a bay,",
"# the hillock in the middle, woods west, marshes south, the Plain of Swords and the shrine south-west, the black tower south-east.",
"# Inside buildings and dungeons the rooms follow the book's lefts and rights.",
"TITLE='Island of the Undead'","FLOURISH=False","STYLE='island'","LANDLOCK=False","GRID_PRE=('d_','e_','f_','c_','b_')","U=46","PAD=0.6","REACH_LIM=9","P={}"]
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
L.append("COAST="+repr(S([(1.6,0.2),(4.2,0.6),(6.8,0.2),(9.6,0.6),(11.8,1.4),(12.4,3.4),(12.0,6.0),(12.4,8.4),(12.0,11.0),(11.0,12.6),(8.4,13.6),(5.2,14.0),(1.2,14.2),(0.4,12.0),(1.0,10.6),(0.4,8.4),(0.4,5.4),(1.0,3.0)])))
L.append("ISLES=[]"); L.append("LAKES=[]"); L.append("RIVERS=[]")
REG=[('woods',[(1.2,3.8),(5.2,3.8),(5.2,8.8),(1.2,8.8)]),('marsh',[(5.2,8.2),(10.4,8.2),(10.4,10.4),(5.2,10.4)]),('hills',[(5.6,2.8),(8.6,2.8),(8.6,5.6),(5.6,5.6)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('The moorland',7.4,3.0,0,'o_moor'),('The woods',2.2,4.2,0,'o_woods'),('The marshes',8.6,9.0,0,'o_marsh'),('The Plain of Swords',5.4,12.8,0,'o_plain'),('The Ocean of Tempests',13.2,7.0,90,'o_towernear')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round((y+0.0)*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(9.4,1.2,'l_','tower'),(11.0,1.6,'s_','shipw'),(11.4,4.4,'m_','temple'),(4.2,8.6,'b_','stonering'),(11.4,11.8,'t_','tower')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round((y+0.0)*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
L.append("INSET_SHAPES={}")
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),14.4*OS)+0.8))
src=open('/tmp/ff16/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',{p:I[p] for p in I})

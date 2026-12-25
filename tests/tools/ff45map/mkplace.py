import json,os
G=json.load(open('graph.json')); P=G['P']
H=json.load(open('c/hand_ins.json'))
OS=2.2
pos={k:(round(v[1]*OS,2),round(v[2]*OS,2)) for k,v in P.items() if k[:2]=='o_'}
SC={}
def place(pre,ox,oy,s,pad=(1.8,3.0,1.8,1.6)):
  d={k:v for k,v in H.items() if k[:2]==pre}
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  SC[pre]=(ox-min(xs)*s,oy-min(ys)*s,s)
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,2),round(oy+(v[1]-min(ys))*s,2))
  x2=ox+(max(xs)-min(xs))*s+pad[2]; x1=ox-pad[0]
  if x2-x1<10.0: x2=x1+10.0
  return (round(x1,2),round(oy-pad[1],2),round(x2,2),round(oy+(max(ys)-min(ys))*s+pad[3],2))
def at(pre,x,y): ox,oy,s=SC[pre]; return (round(ox+x*s,2),round(oy+y*s,2))
X1=33.0
I={}
# column 1: the Ziggurat World's own plans, then the maze
I['t_']=place('t_',X1+2.2,3.8,2.6)
I['v_']=place('v_',I['t_'][2]+2.4,3.8,2.6)
I['m_']=place('m_',X1+5.2,I['t_'][3]+4.4+1.2*2.3,2.3,pad=(4.8,3.0,6.4,1.6))
# column 2 and 3: the other worlds the Aleph reaches
X2=max(I[p][2] for p in I)+1.4
def row(pres,y,s=3.0,x0=None):
  x=X2+2.2 if x0 is None else x0
  for p in pres:
    I[p]=place(p,x,y,s,pad=(4.6,3.2,5.0,2.4)); x=I[p][2]+2.4
  return max(I[p][3] for p in pres)
y=3.6
y=row(['k_','n_','s_'],y)+4.0
y=row(['l_','g_'],y)+4.0
y=row(['f_','h_','d_'],y)+4.0
y=row(['c_','w_','b_'],y)+4.0
y=row(['z_','e_','q_'],y)+0.0
TIT={'t_':'The Grand Tower and the tunnel beneath it','v_':'The Vitreous Citadel','m_':'The Seven Courtyards of Semeion',
 'k_':'Khul: the forest near Neuburg','n_':'Khul, four hundred years later','s_':'The study of Metron the Mapmaker','l_':'The Library in Limbo',
 'g_':'The survey ship','f_':'The world of the Feliti','h_':'The Hunt of the Gods','d_':'The desert of Mayrek the Potter','c_':'The haunted castle',
 'w_':'The Conjuror’s town','b_':'Glund’s battlefield','z_':'Zwinia','e_':'The Elves’ cavern city','q_':'The field of pawns'}
POINTS={'o_foot':(round(6.0*OS,2),round(10.9*OS,2))}
LANES={'t_':[('stair','top'),('stair','door'),('top','crypt'),('crypt','tunnel'),('tunnel','fungus'),('fungus','doors'),('doors','necro'),('doors','bats'),('necro','monster'),('monster','steps'),('bats','steps'),('bats','necro')],
 'v_':[('cellar','hall'),('hall','cube'),('hall','dark'),('cube','dark'),('dark','throne')],
 'k_':[('road','fall'),('fall','dell')],
 'n_':[('road','door'),('door','hall'),('hall','room')],
 'l_':[('desk','cross'),('cross','lost'),('cross','wiz'),('cross','office'),('cross','class'),('class','rang'),('lost','cellar'),('lost','wiz'),('wiz','exit'),('wiz','office'),('office','wayland'),('office','exit'),('cellar','vault'),('wayland','vault'),('exit','vault')],
 'm_':[('cliff','tunnel'),('tunnel','fork'),('fork','bats'),('fork','spider'),('spider','vault'),('spider','tree'),('spider','bats'),('bats','boulder'),('bats','junction'),('boulder','flint'),('boulder','junction'),('boulder','arrow'),
  ('junction','vault'),('vault','tree'),('tree','statues'),('tree','camp'),('statues','camp'),('statues','fountain'),('statues','skeleton'),('camp','fountain'),('camp','end'),('fountain','cocoon'),('fountain','deadend'),
  ('cocoon','flint'),('cocoon','arrow'),('cocoon','end'),('flint','end'),('flint','arrow'),('deadend','dog'),('dog','court'),('court','seat'),('seat','library'),('library','telop'),('telop','court'),('library','court')],
 's_':[('rods','study')],
 'f_':[('garden','plain'),('plain','castle')],
 'h_':[('cave','town')],
 'd_':[('market','dunes'),('market','avenue'),('avenue','cave')],
 'c_':[('gorge','court'),('court','stair'),('stair','room')],
 'w_':[('stage','wagon'),('stage','square'),('square','wagon'),('wagon','road')],
 'b_':[('skull','mouth'),('mouth','pit'),('mouth','maze')],
 'z_':[('forest','road'),('forest','pass'),('pass','road'),('pass','citadel')]}
OVER=[('meadow','clearing'),('meadow','peak'),('clearing','peak'),('clearing','woods'),('woods','peak'),('peak','forest'),('peak','cliffwalk'),('forest','shore'),('shore','dome'),('dome','sea'),('sea','shore'),
 ('cliffwalk','plains'),('ledge','crags'),('ledge','escarp'),('crags','smalltower'),('crags','lithogen'),('lithogen','valley'),('escarp','gully'),('gully','ophwall'),('ophwall','eyrie'),('gully','cliff3'),('eyrie','cliff3'),
 ('cliff3','parapet'),('parapet','serpent'),('parapet','flowers'),('serpent','moat'),('flowers','moat')]
ROADS=[('',['o_'+a,'o_'+b],'path') for a,b in OVER]
ROADS+=[('',['o_forest','*o_foot'],'path'),('',['o_shore','*o_foot'],'path'),('',['o_cliffwalk','*o_foot'],'path'),('',['*o_foot','o_ledge'],'path')]
ROADS=[(a,[x[1:] if x[0]=='*' else x for x in seq],k) for a,seq,k in ROADS]
for pre,ls in LANES.items():
  for a,b in ls:
    ROADS.append(('',[pre+a,pre+b],'lane'))
EXITS=[]
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b])
L=["# Spectral Stalkers. The Ziggurat World is laid out from the book's words: the lowest tier of woods, meadows and plains in the south with",
"# the sea to the west (the hero, facing away from the cliffs, has the sea on his right); the first great cliff and its zig-zag path; the",
"# second tier of crags, ravines and Black Shadow towers with the Grand Tower, and the escarpments of the Silica Serpents and Ophidians to",
"# the west; the curtain of cliffs; the Crystal Garden and the Vitreous Citadel on the topmost tier in the north. The other worlds the Aleph",
"# reaches are separate plans beside it; Semeion's maze follows the diagram printed in the book.",
"TITLE='Spectral Stalkers'","FLOURISH=False","STYLE='island'","LANDLOCK=False","GRID_PRE=('t_','m_','l_')","U=46","PAD=0.6","REACH_LIM=9","P={}"]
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
S=lambda pts:[(round(x*OS,2),round(y*OS,2)) for x,y in pts]
L.append("COAST="+repr(S([(0.2,0.4),(13.6,0.4),(13.6,16.4),(2.6,16.4),(2.2,15.2),(2.4,13.8),(2.0,12.0),(2.3,10.8),(0.2,10.4)])))
L.append("ISLES=[]"); L.append("LAKES=[]")
L.append("RIVERS=[]")
REG=[('woods',[(3.0,11.6),(9.4,11.8),(9.8,16.2),(2.8,16.2),(2.6,14.0)]),
 ('peaks',[(2.4,9.3),(13.4,9.3),(13.4,10.5),(2.4,10.6)]),
 ('scrub',[(0.4,3.6),(4.6,3.6),(4.8,9.0),(0.4,9.0)]),
 ('hills',[(5.0,3.6),(13.4,3.6),(13.4,9.0),(5.0,9.0)]),
 ('peaks',[(0.4,2.5),(13.4,2.5),(13.4,3.4),(0.4,3.4)]),
 ('ice',[(0.4,0.5),(13.4,0.5),(13.4,2.3),(0.4,2.3)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('The lowest tier',4.2,15.6,0,'o_forest'),('The sea',0.9,11.4,0,'o_sea'),('The plains',12.2,15.4,0,'o_plains'),('The second tier',11.6,5.0,0,'o_smalltower'),
 ('The Crystal Garden',10.4,1.2,0,'o_flowers'),('The great cliff',11.8,9.9,0,'o_ledge'),('The curtain of cliffs',10.2,2.95,0,'o_cliff3')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round(y*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(5.4,4.4,'t_','village'),(6.9,0.3,'v_','village')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round(y*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
L.append("INSET_SHAPES={}")
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),16.4*OS)+0.8))
src=open('/tmp/ff16/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',{p:I[p] for p in I})

import json,os
G=json.load(open('graph.json')); P=G['P']
H=json.load(open('c/hand_ins.json'))
OS=2.2
pos={k:(round(v[1]*OS,2),round((v[2]+6.6)*OS,2)) for k,v in P.items() if k[:2]=='o_'}
SC={}
def place(pre,ox,oy,s,pad=(4.0,3.2,4.4,2.4)):
  d={k:v for k,v in H.items() if k[:2]==pre}
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  SC[pre]=(ox-min(xs)*s,oy-min(ys)*s,s)
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,2),round(oy+(v[1]-min(ys))*s,2))
  x2=ox+(max(xs)-min(xs))*s+pad[2]; x1=ox-pad[0]
  if x2-x1<10.0: x2=x1+10.0
  return (round(x1,2),round(oy-pad[1],2),round(x2,2),round(oy+(max(ys)-min(ys))*s+pad[3],2))
X1=43.0
I={}
I['s_']=place('s_',X1+4.0,4.0,3.0)
I['t_']=place('t_',X1+4.0,I['s_'][3]+4.0,2.6)
I['x_']=place('x_',X1+4.0,I['t_'][3]+4.0,2.6)
X2=max(I[p][2] for p in I)+1.4
I['p_']=place('p_',X2+4.0,4.0,2.4)
I['c_']=place('c_',X2+4.0,I['p_'][3]+4.0,2.8)
X3=max(I[p][2] for p in I)+1.4
def col(pres,x,y,s=2.8):
  for p in pres:
    I[p]=place(p,x,y,s); y=I[p][3]+4.0
col(['h_','r_','b_','k_'],X3+4.0,4.0)
X4=max(I[p][2] for p in I)+1.4
col(['a_','g_','w_'],X4+4.0,4.0)
TIT={'s_':'Inside the Sphere','t_':'The Tower of Destruction','x_':'Aliades’ study','p_':'The Ice Palace','c_':'The Ice Crypts',
 'h_':'The Tower of Shielding','r_':'The Tower of Rainbow Ice','b_':'The Tower of Black Ice','k_':'The Ice Cathedral',
 'a_':'The Tower of Airy Light','g_':'The Great Tower','w_':'The workshops'}
POINTS={}
LANES={'s_':[('junc','sphch'),('junc','golem'),('junc','round'),('round','landing'),('round','hot'),('landing','demon'),('sphch','slabs'),('slabs','throne'),('throne','cell'),('hot','gallery')],
 'p_':[('court','gate'),('court','shield'),('court','rainbow'),('court','black'),('court','airy'),('court','cath'),('cath','great'),('court','works'),('court','homes'),('court','stores')],
 'h_':[('stair','rooms'),('rooms','tomb')],
 'r_':[('land','left'),('land','right'),('land','top')],
 'b_':[('cellar','dome')],
 'a_':[('mid','herb'),('top','gallery')],
 'g_':[('base','mid'),('mid','top')],
 'k_':[('nave','organ'),('nave','tombs'),('organ','tombs')],
 'w_':[('armor','jewel'),('jewel','weapon'),('weapon','dark')],
 'c_':[('ramp','tunnel'),('tunnel','cross'),('cross','steps'),('steps','elok'),('cross','left'),('left','ante'),('ante','anvil'),('cross','path'),('path','haunt'),('path','grave'),('haunt','grave')],
 't_':[('door','pass'),('pass','guard'),('pass','open'),('pass','steps'),('guard','steps'),('open','steps'),('steps','golem'),('golem','steep'),('steep','webs'),('webs','heart'),('heart','golemway'),('golemway','race'),('heart','race'),('race','harness')]}
OVER=[('village','snow'),('snow','fork'),('fork','leftpines'),('fork','owlpines'),('leftpines','owlpines'),('leftpines','trail'),('owlpines','trail'),('owlpines','cabin'),('cabin','trail'),('cabin','flats'),
 ('flats','peak'),('trail','peak'),('peak','scrub'),('peak','cave'),('scrub','cave'),('scrub','camp'),('camp','cave'),('cave','dragon'),('dragon','burnt'),('dragon','vale'),('burnt','vale'),('vale','spherefield'),
 ('rocks','mtn'),('mtn','valley'),('mtn','highpath'),('highpath','valley'),('highpath','moose'),('valley','moose'),('moose','drycave'),('drycave','tundra'),('tundra','bear'),('tundra','icedemon'),('icedemon','plateau'),
 ('bear','plateau'),('plateau','wall'),('wall','gates'),('gates','sky'),('spherefield','rocks')]
ROADS=[('',['o_'+a,'o_'+b],'path') for a,b in OVER]
for pre,ls in LANES.items():
  for a,b in ls: ROADS.append(('',[pre+a,pre+b],'lane'))
EXITS=[]
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b])
L=["# Tower of Destruction. The overland journey is laid out from the book's words: the burned village in the south, the trail of the Sphere north",
"# through the pines, Tasrin's log house in the valley to the east, the smoky valley where the Sphere lies, then north-east over the Icefinger",
"# Mountains and the ice tundra to the plateau of the Ice Palace. The Palace is a rectangle with the gatehouse in the middle of one long wall,",
"# a tower at each corner and the Great Tower in the middle of the other long wall; facing the gatehouse, the Tower of Shielding is to the right.",
"TITLE='Tower of Destruction'","FLOURISH=False","STYLE='island'","LANDLOCK=True","GRID_PRE=('s_','t_','c_','h_','r_','b_','a_','g_','k_','w_','x_')","U=46","PAD=0.6","REACH_LIM=9","P={}"]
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
S=lambda pts:[(round(x*OS,2),round((y+6.6)*OS,2)) for x,y in pts]
L.append("COAST="+repr(S([(0.6,-7.2),(18.8,-7.2),(18.8,16.4),(0.6,16.4)])))
L.append("ISLES=[]"); L.append("LAKES=[]"); L.append("RIVERS=[]")
REG=[('woods',[(3.4,11.6),(9.6,11.6),(9.6,13.0),(3.4,13.0)]),
 ('hills',[(1.2,7.2),(9.8,7.2),(9.8,10.6),(1.2,10.6)]),
 ('peaks',[(9.4,-0.4),(13.0,-0.4),(13.0,4.2),(9.4,4.2)]),
 ('ice',[(10.6,-7.0),(18.6,-7.0),(18.6,-0.8),(10.6,-0.8)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('The Icefinger Mountains',13.0,1.2,0,'o_highpath'),('The ice tundra',15.8,-1.2,0,'o_bear'),('The pine woods',3.6,13.2,0,'o_fork'),('The Frozen Plateau',16.0,-3.0,0,'o_crash'),('The smoky valley',4.0,5.0,0,'o_vale')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round((y+6.6)*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(14.4,-4.9,'p_','village'),(6.4,3.9,'s_','village'),(17.2,-7.0,'t_','village')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round((y+6.6)*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
L.append("INSET_SHAPES={}")
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),23.0*OS)+0.8))
src=open('/tmp/ff16/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',{p:I[p] for p in I})

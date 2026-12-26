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
def col(pres,x,y,s=2.6):
  for p in pres:
    I[p]=place(p,x,y,s); y=I[p][3]+4.0
col(['b_','r_','i_'],X1+4.0,2.0)
X2=max(I[p][2] for p in I)+1.4
col(['x_','g_'],X2+4.0,2.0)
X3=max(I[p][2] for p in I)+1.4
col(['d_','m_','l_'],X3+4.0,2.0)
X4=max(I[p][2] for p in I)+1.4
col(['c_','z_'],X4+4.0,2.0)
X5=max(I[p][2] for p in I)+1.4
col(['n_'],X5+4.0,2.0,2.2)
TIT={'b_':'Port Blacksand','r_':'Rentarn','i_':'Ismater','x_':'Carnex','g_':'The camp of the Frost Giants','d_':'Under Slate Peak','m_':'The deep mines','l_':'The Loremaster','c_':'The Mist Crypts','z_':'The Dreamtime','n_':'The Night Dragon’s mountain'}
POINTS={}
LANES={'b_':[('start','market'),('start','wharf'),('market','harbour'),('harbour','wharf')],
 'r_':[('gate','market'),('market','tavern'),('market','docks'),('tavern','room'),('room','street'),('room','jail'),('jail','street'),('street','docks'),('street','shop'),('shop','docks')],
 'i_':[('gate','square'),('square','emporium'),('emporium','nevill'),('square','nevill'),('square','taverns'),('taverns','backyard')],
 'x_':[('outside','gate'),('outside','leave'),('outside','sewer'),('gate','streets'),('streets','towers'),('towers','tower'),('streets','graves'),('graves','crypt'),('streets','gardens'),('streets','brewery'),('brewery','den'),('sewer','streets')],
 'g_':[('valley','camp'),('camp','cabin'),('camp','edge'),('edge','cabin')],
 'd_':[('statue','junction'),('junction','smithy'),('junction','guardroom'),('junction','lower'),('junction','dining'),('junction','landing'),('landing','hall')],
 'm_':[('junction','north'),('junction','south'),('junction','west'),('junction','east'),('north','basilisk'),('east','basilisk')],
 'l_':[],
 'c_':[('stairs','ante'),('ante','ghoul'),('ante','tombs'),('ante','well'),('well','portc'),('portc','ante'),('well','oval'),('oval','mistdoor'),('oval','ledge'),('tombs','throne')],
 'z_':[('chamber','mirrors'),('chamber','bower'),('chamber','white'),('chamber','cloud'),('chamber','grey'),('chamber','black'),('chamber','maze'),('black','dragon')],
 'n_':[('entry','cross'),('cross','room86'),('cross','stairs'),('cross','pipes'),('pipes','skel389'),('skel389','hall228'),('hall228','furnace'),('pipes','ante183'),('ante183','lab'),('pipes','serpents'),('serpents','slope'),('slope','valve'),('valve','duct'),('duct','bones'),('duct','maze'),('bones','maze'),('maze','dome'),('maze','core'),('dome','core'),('core','lairdoor'),('lairdoor','cavern')]}
OVER=[('marzail','pilgrims'),('marzail','cabin'),('pilgrims','road'),('cabin','road'),('road','sharndale'),('sea','floe'),('pass','trail23'),('trail23','conclave'),('conclave','cx288'),('conclave','cx217'),('conclave','fork'),('cx288','cryptmount'),('cryptroad','cryptmount'),('cx186','cryptmount'),('cx186','highpeaks'),('cx217','highpeaks'),('fork','foothills'),('giants219','cryptroad'),('giants219','fork'),('wastes','slaves'),('wastes','arrive'),('slaves','tunnelcamp'),('tunnelcamp','lair')]
ROADS=[('',['o_'+a,'o_'+b],'path') for a,b in OVER]
for pre,ls in LANES.items():
  for a,b in ls: ROADS.append(('',[pre+a,pre+b],'lane'))
EXITS=[]
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b])
L=["# Night Dragon. Overland from the book: Port Blacksand south-west, the coast road north to Rentarn on Corpse Bay, Stormdrake Pass and the Conclave,",
"# Ismater north-east, Carnex west of the Conclave, the Mist Crypts south-west, Slate Peak north-west, the Frost Giants east, the Night Dragon north.",
"TITLE='Night Dragon'","FLOURISH=False","STYLE='island'","LANDLOCK=False","GRID_PRE=('d_','m_','c_','n_')","U=46","PAD=0.6","REACH_LIM=9","P={}"]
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
L.append("COAST="+repr(S([(0.4,-1.6),(14.4,-1.6),(14.4,17.6),(3.0,17.6),(3.2,16.6),(2.8,15.2),(3.4,14.2),(4.4,13.0),(5.2,12.0),(6.4,11.3),(7.0,10.8),(6.2,10.4),(4.6,10.5),(3.0,10.4),(1.6,10.6),(0.6,10.2),(0.2,6.0),(0.3,2.0)])))
L.append("ISLES=[]"); L.append("LAKES=[]"); L.append("RIVERS=[]")
REG=[('peaks',[(0.8,2.6),(3.4,2.6),(3.4,5.0),(0.8,5.0)]),('peaks',[(5.6,0.4),(9.4,0.4),(9.4,1.8),(5.6,1.8)]),('hills',[(10.8,7.6),(13.2,7.6),(13.2,11.2),(10.8,11.2)]),('snow',[(5.0,2.6),(9.4,2.6),(9.4,5.2),(5.0,5.2)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('The Icefinger Mountains',7.4,0.5,0,'o_lair'),('The frozen north',8.2,5.3,0,'o_wastes'),('The lands of the Frost Giants',12.0,7.3,0,'o_foothills'),('The Western Ocean',1.4,13.4,0,'o_sea'),('Corpse Bay',5.2,11.1,0,'o_sea'),('The Dragon Reaches',8.0,6.4,0,'o_conclave')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round((y+0.0)*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(3.8,15.4,'b_','tower'),(7.4,11.0,'r_','village'),(9.4,9.0,'i_','village'),(3.4,7.0,'x_','tower'),(12.4,10.2,'g_','tent'),(1.6,3.6,'d_','statue'),(2.0,9.6,'c_','bones'),(7.6,0.9,'n_','cave')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round((y+0.0)*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
L.append("INSET_SHAPES={}")
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),16.4*OS)+0.8))
src=open('/tmp/ff16/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',{p:I[p] for p in I})

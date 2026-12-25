import json,os
G=json.load(open('graph.json')); P=G['P']
H=json.load(open('c/hand_ins.json'))
OS=2.2
pos={k:(round(v[1]*OS,2),round(v[2]*OS,2)) for k,v in P.items() if k[:2]=='o_'}
def place(pre,ox,oy,s,pad=(1.6,3.0,1.6,1.4)):
  d={k:v for k,v in H.items() if k[:2]==pre}
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,2),round(oy+(v[1]-min(ys))*s,2))
  return (round(ox-pad[0],2),round(oy-pad[1],2),round(ox+(max(xs)-min(xs))*s+pad[2],2),round(oy+(max(ys)-min(ys))*s+pad[3],2))
X1=28.4
I={}
I['e_']=place('e_',X1+1.6,3.2,2.8)
I['s_']=place('s_',X1+1.6,I['e_'][3]+3.4,3.0)
I['u_']=place('u_',X1+1.6,I['s_'][3]+3.4,2.6)
I['w_']=place('w_',X1+1.6,I['u_'][3]+3.4,2.6)
X2=max(I[p][2] for p in I)+1.2
I['r_']=place('r_',X2+1.6+0.8*2.4,3.2,2.4)
I['c_']=place('c_',X2+1.6,I['r_'][3]+3.4,2.6)
I['h_']=place('h_',I['c_'][2]+3.0,I['r_'][3]+3.4,2.6)
I['k_']=place('k_',X2+1.6,max(I['c_'][3],I['h_'][3])+3.4,2.6)
I['i_']=place('i_',I['k_'][2]+3.0,max(I['c_'][3],I['h_'][3])+3.4,2.4)
I['n_']=place('n_',X2+1.6,max(I['k_'][3],I['i_'][3])+3.4,2.6)
TIT={'e_':'The fortress of Enraki','s_':'The shrine up the river from Assur','u_':'Beneath the stony hills','w_':'The wreck and the Krell\u2019s cave',
     'r_':'The Roc','c_':'Calah','h_':'Shurrupak','k_':'Kazallu','n_':'Nippur','i_':'The Kish Isthmus'}
POINTS={'wp1':(round(5.4*OS,2),round(8.6*OS,2))}
LANES=[('tak','lagash'),('tak','enrakin'),('tak','landing'),('landing','enrakin'),('landing','assursea'),('enrakin','assursea'),('enrakin','lagash'),
 ('lagash','parine'),('lagash','rivers'),('assursea','enrakis'),('enrakis','rivers'),('enrakis','inland'),('inland','rivers'),('rivers','wreck'),('inland','wreck'),
 ('assursea','assur'),('assursea','kirkuk'),('kirkuk','martu'),('kirkuk','cliffs'),('kirkuk','shoals'),('assursea','shoals'),('shoals','inland'),
 ('village','landing'),('dunes','village'),('shoals','reefs'),('reefs','inland'),('reefs','trystasea'),('trystasea','inland'),('trystasea','wreck'),('wreck','marad'),
 ('trystasea','unknown'),('unknown','marad'),('reefs','trysta'),('trysta','castle'),('shoals','*wp1'),('*wp1','cliffs'),('*wp1','strait'),('cliffs','strait'),
 ('strait','straite'),('straite','marad'),('straite','trystasea'),('strait','rocsea'),('rocsea','southsea'),('southsea','delta'),('goth','marad'),('goth','southsea'),
 ('southsea','ice'),('ice','sisters'),('sisters','neat'),('sisters','volcanic'),('sisters','palm'),('neat','volcanic'),('volcanic','palm'),('volcanic','nipsea'),('nipsea','nippur'),
 ('rivers','gullies'),('rivers','hills')]
LAND={('village','landing'),('dunes','village'),('kirkuk','martu'),('kirkuk','cliffs'),('rivers','gullies'),('rivers','hills'),('trysta','castle')}
nm=lambda x: x[1:] if x[0]=='*' else 'o_'+x
ROADS=[]
for a,b in LANES: ROADS.append(('',[nm(a),nm(b)],'path' if (a,b) in LAND else 'sail'))
EXITS=[];seen=set()
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b]); continue
  if a[:2]=='o_': continue
  key=tuple(sorted((a,b)))
  if key in seen: continue
  seen.add(key); ROADS.append(('',[a,b],'lane'))
L=["# Seas of Blood, laid out from the book's own map of the Inland Sea and the Southern Sea: Tak in the north, Lagash on the",
"# Eastern Rim, Calah, Assur and Kirkuk down the western shore, Enraki and the Shoals of Trysta in the middle, Kish and its isthmus,",
"# the Roc and the Isle of Volcanoes at the narrows, the Channel of Goth to Shurrupak, and Kazallu, the Three Sisters and Nippur",
"# out in the Southern Sea. Sea lanes are the courses the Banshee sails between waters the book names; where courses meet,",
"# the book's own choices of heading join them. The places ashore that have rooms of their own are plans beside the map.",
"TITLE='Seas of Blood'","FLOURISH=False","STYLE='island'","LANDLOCK=False","GRID_PRE=('u_','w_','s_')","U=46","PAD=0.6","REACH_LIM=9","P={}"]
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
COAST=[(0.2,0.2),(11.8,0.2),(11.8,15.8),(10.0,16.0),(9.6,15.2),(9.5,14.3),(9.55,13.4),(9.6,12.4),(9.75,11.2),(9.9,10.3),(9.9,9.3),(10.0,8.2),(9.95,7.0),(10.05,5.9),(9.95,4.6),(9.9,3.4),(9.7,2.4),(9.0,1.7),(7.8,1.1),(6.7,0.95),(5.4,0.8),(4.3,0.9),(3.8,1.5),(3.85,2.6),(3.95,3.8),(4.0,5.0),(3.9,6.2),(3.75,7.0),(3.6,8.0),(3.7,9.0),(3.4,9.6),(3.2,10.0),(5.3,9.45),(5.65,10.9),(3.6,11.3),(3.4,11.9),(3.9,12.8),(4.8,13.7),(5.4,14.5),(4.9,15.1),(3.2,14.9),(1.6,15.6),(0.2,15.4)]
L.append("COAST="+repr(S(COAST)))
ISL=[[(6.35,3.35),(7.1,3.3),(7.15,4.0),(6.9,4.75),(6.45,4.7),(6.5,4.0)],
 [(6.0,8.85),(7.1,8.8),(7.15,9.9),(6.1,10.0)],
 [(6.45,10.7),(7.6,10.55),(8.9,10.5),(8.85,11.75),(7.6,11.65),(6.5,11.8)],
 [(5.0,11.2),(5.5,11.25),(5.55,11.85),(5.05,11.9)],
 [(8.25,9.0),(8.75,8.98),(8.8,9.45),(8.3,9.5)],
 [(5.0,16.35),(5.65,16.3),(5.7,16.85),(5.05,16.9)],
 [(7.05,16.7),(7.55,16.65),(7.55,17.1),(7.05,17.15)],
 [(7.85,17.25),(8.35,17.2),(8.4,17.75),(7.9,17.8)],
 [(8.65,16.75),(9.15,16.7),(9.2,17.25),(8.7,17.3)],
 [(5.8,18.55),(6.9,18.5),(6.95,19.3),(5.85,19.35)]]
L.append("ISLES="+repr([S(p) for p in ISL])); L.append("LAKES=[]")
RIV=[([(9.7,2.4),(10.6,1.8),(11.8,1.3)],0.2),([(10.0,5.4),(10.8,5.5),(11.8,5.2)],0.2),([(3.95,3.8),(2.8,4.15),(0.3,4.45)],0.18),
 ([(4.0,5.6),(2.6,5.45),(0.3,5.1)],0.18),([(3.45,12.35),(2.4,12.1),(1.5,11.6),(0.3,11.5)],0.26),([(9.9,9.5),(10.9,10.2),(11.8,10.4)],0.18)]
L.append("RIVERS="+repr([(S(p),w) for p,w in RIV]))
REG=[('sand',[(0.3,0.3),(3.7,0.3),(3.7,3.6),(0.3,3.9)]),('sand',[(10.1,6.7),(11.8,6.7),(11.8,9.0),(10.1,9.0)]),('peaks',[(1.2,6.0),(3.4,6.0),(3.4,6.9),(1.2,6.9)]),
 ('woods',[(1.4,7.0),(3.5,7.0),(3.5,8.4),(1.4,8.4)]),('hills',[(10.15,4.1),(11.8,4.1),(11.8,6.6),(10.15,6.6)]),('marsh',[(2.6,11.8),(3.8,11.8),(3.9,12.8),(2.6,12.7)]),
 ('scrub',[(0.3,12.9),(4.6,13.6),(5.2,14.5),(0.3,15.3)]),('grass',[(3.4,9.7),(5.3,9.5),(5.6,10.9),(3.6,11.2)]),('scrub',[(10.1,9.2),(11.8,9.2),(11.8,15.7),(9.7,15.7)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('Scythera Desert',1.9,1.2,0,'o_dunes'),('Inland Sea',8.2,4.4,0,'o_inland'),('Sea of Fire',10.9,7.4,0,'o_wreck'),('Eastern Rim',11.3,11.6,90,'o_marad'),
 ('Lagash',10.55,2.25,0,'o_lagash'),('Calah',3.0,4.6,0,'c_wharf'),('Mt Martu-Amurru',2.3,6.3,0,'o_martu'),('Kish',2.7,10.4,0,'o_cliffs'),
 ('Marad',10.55,9.75,0,'o_marad'),('Enraki',7.75,4.15,0,'o_enrakin'),('Trysta',7.65,9.35,0,'o_trysta'),('Isle of Volcanoes',7.65,11.15,0,'o_strait'),('The Roc',4.6,12.25,0,'o_rocsea'),
 ('Channel of Goth',9.45,11.2,78,'o_goth'),('Southern Sea',7.4,12.9,0,'o_southsea'),('Shurrupak',10.75,13.9,0,'h_harbor'),('Kazallu',5.35,17.25,0,'k_beach'),
 ('The Three Sisters',8.2,18.25,0,'o_sisters'),('Nippur',6.4,19.75,0,'o_nippur'),('Rivers of the Dead',10.9,3.9,0,'o_rivers'),('Barbarians',1.8,14.0,0,'o_delta'),('Dead City',1.4,11.0,0,'o_delta')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round(y*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(3.85,3.8,'c_','village'),(6.8,4.05,'e_','temple'),(2.1,5.3,'s_','temple'),(11.25,5.55,'u_','cave'),(9.6,7.8,'w_','whirl'),(5.27,11.55,'r_','top'),(9.8,13.9,'h_','village'),(5.35,16.6,'k_','house'),(6.4,19.05,'n_','top')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round(y*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
ie,ic,ih=I['e_'],I['c_'],I['h_']
L.append("INSET_SHAPES="+repr({'c_':[('blocks',ic[0]+0.6,ic[1]+1.0,ic[2]-0.6,ic[3]-0.6)],'h_':[('blocks',ih[0]+0.6,ih[1]+1.0,ih[2]-0.6,ih[3]-0.6)]}))
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),16.0*OS*1.23)+0.8))
src=open('/tmp/ff41/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',{k:v for k,v in I.items()})

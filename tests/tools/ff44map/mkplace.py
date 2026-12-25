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
  return (round(ox-pad[0],2),round(oy-pad[1],2),round(ox+(max(xs)-min(xs))*s+pad[2],2),round(oy+(max(ys)-min(ys))*s+pad[3],2))
def at(pre,x,y): ox,oy,s=SC[pre]; return (round(ox+x*s,2),round(oy+y*s,2))
X1=31.0
I={}
I['r_']=place('r_',X1+2.4,4.0,2.6,pad=(2.6,3.6,2.6,2.4))
I['u_']=place('u_',X1+2.2,I['r_'][3]+4.0,2.6)
X2=max(I[p][2] for p in I)+1.4
I['g_']=place('g_',X2+2.2,3.6,2.4)
I['h_']=place('h_',I['g_'][2]+2.6,3.6,2.4)
R2=max(I['g_'][3],I['h_'][3])+0.6
I['s_']=place('s_',X2+2.2,R2+3.4,2.4)
R3=I['s_'][3]+0.6
I['c_']=place('c_',X2+2.2,R3+3.4,2.4)
I['f_']=place('f_',I['c_'][2]+2.8,R3+3.4,2.4)
TIT={'r_':'Royal Lendle','u_':'Beneath the Witchtooth Line: the Dark Elves’ temple','g_':'Gornt','h_':'Hustings','s_':'Shattuck and the Circus of Dreams',
     'c_':'Cumbleside','f_':'The Forbidden Caves'}
POINTS={}
LANES={'r_':[('tavern','market'),('market','west'),('market','east'),('west','jail'),('market','bstreet'),('market','courtyard'),('jail','beggars'),('beggars','deadend'),
  ('beggars','street'),('street','sanctum'),('sanctum','culdesac'),('culdesac','temple'),('culdesac','path'),('temple','path'),('path','eastgate'),('cart','eastgate'),
  ('courtyard','lane'),('lane','up22'),('up22','tattoo'),('up22','ranters'),('ranters','cart'),('bstreet','house'),('house','roof'),('roof','horse'),('horse','hovel'),
  ('horse','masonic'),('masonic','ladder'),('masonic','temple'),('beggars','southgate'),('lane','sewer'),('sewer','ladder'),('east','tattoo'),('bstreet','beggars'),('southgate','path'),('tattoo','ranters')],
 'g_':[('ngate','streets'),('streets','alley'),('alley','street'),('street','wall'),('street','sgate'),('alley','sgate')],
 'h_':[('town','barricade'),('town','armory'),('armory','barricade')],
 's_':[('bridge','camp'),('camp','wagon'),('camp','bigtop'),('camp','hall'),('camp','square'),('square','stores'),('square','taverns'),('taverns','stores')],
 'c_':[('edge','tower')],
 'f_':[('mouth','junction'),('junction','snakes'),('junction','door'),('junction','statues')],
 'u_':[('smegg','cross'),('cross','hall'),('hall','sanctum'),('hall','library'),('hall','storeroom'),('hall','dorm'),('sanctum','bridge'),('sanctum','dark'),
  ('bridge','wire'),('dark','wire'),('dorm','wire')]}
OVER=[('meet','pass'),('pass','passexit'),('passexit','north11'),('passexit','bridge'),('bridge','well'),('well','hermit'),('well','weirtown'),('hermit','weirtown'),('weirtown','fork'),
 ('weirtown','field'),('fork','bridge'),('fork','hustroad'),('field','mound'),('mound','copse'),('mound','hustroad'),('copse','hustroad'),('hustroad','bog'),('bog','marsh'),
 ('marsh','moor'),('moor','disc'),('marsh','disc'),('disc','pinnacle'),('pinnacle','hustsouth'),('marsh','pinnacle'),('hustsouth','line'),('line','hollow'),('glade','hollow'),('glade','cave'),('hollow','cave'),
 ('hollow','shaft'),('shaft','karn'),('hollow','orcs'),('orcs','karn'),('arch','karn'),('karn','plains'),('fork2','narbury'),('narbury','east132'),('east132','cauldroad'),('narbury','heather'),
 ('east132','heather'),('heather','shelter'),('shelter','circus'),('heather','circus'),('cauldroad','fork2'),('cauldroad','circus'),
 ('mtn','dig'),('rapids','dig'),('dig','karn')]
ROADS=[('',['o_'+a,'o_'+b],'path') for a,b in OVER]
for pre,ls in LANES.items():
  for a,b in ls:
    f=lambda x: x[1:] if x[0]=='*' else pre+x
    ROADS.append(('',[f(a),f(b)],'lane'))
EXITS=[]
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b])
L=["# Legend of the Shadow Warriors, laid out from the book's own map and words: Royal Lendle in the north-west; the Main Trade Route",
"# south through Magyaar Pass to Gornt, Cauldon Ring and Shattuck; east over the bridge to the Weirtown road, the Wizard's Well and the",
"# hermit; south-east across Hustings Moor to Hustings and its pinnacle; Narbury in the west; Cumbleside and the Witchtooth Line in the",
"# south, with Karnstein and the Battle Plains beyond it. Towns and the caverns under the Line are plans beside the map.",
"TITLE='Legend of the Shadow Warriors'","FLOURISH=False","STYLE='island'","LANDLOCK=True","GRID_PRE=('u_','f_')","U=46","PAD=0.6","REACH_LIM=9","P={}"]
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
L.append("COAST="+repr(S([(0.2,0.4),(13.6,0.4),(13.6,16.4),(0.2,16.4)])))
L.append("ISLES=[]"); L.append("LAKES=[]")
RIV=[([(0.3,11.2),(2.0,11.5),(3.4,11.6),(4.8,11.9),(5.8,12.3),(6.4,12.9),(7.0,12.5)],0.22)]
L.append("RIVERS="+repr([(S(p),w) for p,w in RIV]))
REG=[('grass',[(0.3,0.5),(13.5,0.5),(13.5,16.3),(0.3,16.3)]),
 ('peaks',[(5.9,1.2),(7.4,0.9),(7.8,2.4),(6.9,3.4),(6.2,3.2)]),
 ('hills',[(7.6,1.0),(9.8,0.9),(10.0,2.8),(9.2,3.9),(7.6,3.0)]),
 ('marsh',[(10.8,6.8),(13.2,6.8),(13.3,9.0),(11.0,9.2),(10.4,8.4)]),
 ('peaks',[(2.2,10.8),(6.6,10.9),(8.2,10.8),(11.6,10.4),(13.2,10.6),(13.2,13.4),(10.6,14.0),(8.6,12.2),(6.4,13.6),(4.8,12.0),(3.0,12.8),(2.2,12.4)]),
 ('woods',[(9.8,5.0),(11.1,5.0),(11.0,6.0),(9.9,6.1)]),
 ('scrub',[(1.0,9.2),(3.4,9.2),(3.4,10.4),(1.0,10.8)]),
 ('sand',[(7.0,14.9),(9.4,14.8),(9.6,16.1),(7.0,16.1)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('Gallantaria',2.2,2.0,0,'o_meet'),('The Witchtooth Line',8.2,10.95,0,'o_cave'),('Hustings Moor',12.0,6.5,0,'o_moor'),('River Tass',1.4,11.0,0,'o_rapids'),
 ('Royal Lendle',3.0,1.0,0,'r_market'),('Gornt',3.4,6.5,0,'g_streets'),('Hustings',11.6,9.6,0,'h_town'),
 ('Narbury',1.0,7.9,0,'o_narbury'),('The Forbidden Caves',2.2,13.2,0,'f_mouth')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round(y*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(3.5,1.6,'r_','village'),(4.6,6.8,'g_','village'),(11.2,8.9,'h_','village'),(4.4,11.0,'s_','village'),(11.4,11.8,'c_','village'),(3.0,12.7,'f_','cave'),(8.8,13.9,'u_','cave')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round(y*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
L.append("INSET_SHAPES="+repr({'r_':[('wall',*at('r_',0.0,0.0),*at('r_',9.0,7.9))]}))
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),16.4*OS)+0.8))
src=open('/tmp/ff16/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',I)

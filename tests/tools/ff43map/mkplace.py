import json,os
G=json.load(open('graph.json')); P=G['P']
H=json.load(open('c/hand_ins.json'))
OS=2.2
pos={k:(round(v[1]*OS,2),round(v[2]*OS,2)) for k,v in P.items() if k[:2]=='o_'}
SC={}
def place(pre,ox,oy,s,pad=(1.6,3.0,1.6,1.4)):
  d={k:v for k,v in H.items() if k[:2]==pre}
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  SC[pre]=(ox-min(xs)*s,oy-min(ys)*s,s)
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,2),round(oy+(v[1]-min(ys))*s,2))
  return (round(ox-pad[0],2),round(oy-pad[1],2),round(ox+(max(xs)-min(xs))*s+pad[2],2),round(oy+(max(ys)-min(ys))*s+pad[3],2))
def at(pre,x,y): ox,oy,s=SC[pre]; return (round(ox+x*s,2),round(oy+y*s,2))
X1=28.8
I={}
I['f_']=place('f_',X1+4.0,6.6,2.4,pad=(4.4,6.4,4.4,2.6))
I['l_']=place('l_',X1+1.8,I['f_'][3]+3.6,2.3)
X2=max(I[p][2] for p in I)+1.2
I['n_']=place('n_',X2+2.6,3.2,2.5,pad=(1.8,3.6,1.8,2.2))
I['t_']=place('t_',I['n_'][2]+3.0,3.2,2.5)
R2=max(I['n_'][3],I['t_'][3])+0.6
I['b_']=place('b_',X2+2.6,R2+3.4,2.5)
I['p_']=place('p_',I['b_'][2]+3.0,R2+3.4,2.5)
R3=max(I['b_'][3],I['p_'][3])+0.6
I['g_']=place('g_',X2+3.0,R3+3.4,2.0,pad=(2.4,3.0,4.4,1.6))
TIT={'f_':'Bloodrise Keep','l_':'Keladon, its cove and the Merciless','n_':'The Dead Men Inn and the cemetery','t_':'The Temple of Lhyss in the quarry',
     'b_':'Benari and the tunnels beneath','p_':'Port Borgos','g_':'Beyond the tor'}
POINTS={'kb':at('f_',2.8,6.3),'lsw':at('l_',5.0,3.1),'bh':at('b_',-0.6,2.8)}
OVER=[('siltport','northroad'),('northroad','menela'),('menela','trail'),('menela','tomb'),('menela','hills'),('hills','northroad'),('tomb','hills'),
 ('siltport','pass'),('pass','quarry'),('wood','clearing'),('wood','westwood'),('westwood','tor'),('wood','kroad'),('clearing','kroad'),('wood','gibbet'),
 ('gibbet','borgos'),('borgos','keep'),('battle','borgos'),('battle','keep'),('keep','dam')]
CROSS={('wood','gibbet'),('clearing','kroad'),('wood','clearing'),('wood','westwood'),('westwood','tor'),('menela','tomb'),('menela','trail'),('menela','hills'),('hills','northroad'),('tomb','hills'),('battle','borgos'),('battle','keep'),('keep','dam')}
ROADS=[('',['o_'+a,'o_'+b],'path') for a,b in OVER]
LANES={'f_':[('moat','gatehouse'),('gatehouse','*kb'),('*kb','stables'),('*kb','barracks'),('*kb','entrance'),('entrance','inner'),('entrance','wcorr'),('wcorr','armory'),
  ('armory','wstair'),('wstair','guard'),('guard','wroof'),('wstair','batt'),('entrance','ecorr'),('ecorr','store'),('ecorr','gateroom'),('ecorr','bend'),('bend','chapeldoor'),
  ('chapeldoor','chapel'),('chapeldoor','vest'),('vest','estair'),('estair','cell'),('estair','landing'),('landing','gallery'),('gallery','dark'),('dark','batt'),
  ('landing','top'),('top','apart'),('batt','top')],
 'l_':[('gate','streets'),('streets','hall'),('streets','temple'),('streets','bungalow'),('streets','house'),('streets','stables'),('gate','cove'),('cove','gangway'),
  ('gangway','deck'),('gangway','store'),('store','hold'),('deck','hold'),('deck','poop'),('poop','cabin'),('cove','*lsw'),('*lsw','chain'),('chain','poop')],
 'n_':[('out','common'),('common','room'),('out','cmid'),('room','cmid'),('cmid','cnw'),('cmid','cne'),('cmid','csw'),('cmid','cse')],
 't_':[('cave','left'),('cave','mid'),('cave','right'),('left','altar'),('mid','altar'),('right','altar')],
 'b_':[('village','cellar'),('cellar','left'),('cellar','mid'),('cellar','right'),('left','*bh'),('mid','*bh'),('*bh','village')],
 'p_':[('beach','gate'),('gate','house'),('gate','well')],'g_':[]}
for pre,ls in LANES.items():
  for a,b in ls:
    f=lambda x: x[1:] if x[0]=='*' else pre+x
    ROADS.append(('',[f(a),f(b)],'lane'))
EXITS=[];seen=set()
for a,b in G['pairs']:
  if a[:2]!=b[:2] and not {a,b}&{'g_sand'}: EXITS.append([a,b])
L=["# The Keep of the Lich-Lord, laid out from the book's own words: Siltport on the west coast; the road north to Menela with the crags",
"# on its right and the tomb of Mortis up a ravine beyond; south from Siltport and east over a pass between two peaks to the old quarry",
"# and the three-way crossroads at the Dead Men Inn, which overlooks the cemetery; from there northeast to the gibbet, where the road forks",
"# south to Benari and on to Port Borgos, and the River Scort up into the hills to Bloodrise Keep and the dam above it; south through",
"# Shamdabag Wood to Keladon and its cove, with Whistlestone Tor a short way west of the clearing. Places with rooms of their own are plans.",
"TITLE='The Keep of the Lich-Lord'","FLOURISH=False","STYLE='island'","LANDLOCK=False","GRID_PRE=('b_',)","U=46","PAD=0.6","REACH_LIM=9","P={}"]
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
COAST=[(0.4,0.6),(12.6,0.6),(12.6,13.6),(0.4,13.6)]
ISL=[[(1.1,1.6),(2.0,0.9),(3.4,0.5),(5.0,0.4),(6.6,0.7),(7.6,1.6),(8.2,2.6),(9.0,2.9),(10.2,2.7),(11.4,2.5),(12.1,3.2),(12.0,4.6),(11.6,5.8),(11.2,7.1),(10.6,8.4),
  (9.6,9.3),(8.4,9.9),(7.6,10.8),(7.0,11.7),(6.4,12.5),(5.2,12.7),(4.2,12.1),(3.2,11.4),(2.0,10.9),(1.2,9.8),(0.9,8.3),(1.0,6.9),(0.95,5.8),(0.7,4.6),(0.8,3.0)]]
L.append("COAST="+repr(S(ISL[0])))
L.append("ISLES=[]"); L.append("LAKES=[]")
RIV=[([(11.4,3.2),(10.5,4.0),(9.5,3.9),(8.9,3.6),(8.8,2.9)],0.2)]
L.append("RIVERS="+repr([(S(p),w) for p,w in RIV]))
REG=[('hills',[(3.0,0.9),(4.9,0.8),(5.9,1.4),(6.2,2.6),(5.4,3.6),(4.2,3.9),(3.0,3.3)]),('hills',[(1.9,6.0),(3.3,5.9),(3.6,6.5),(3.0,7.4),(2.0,7.3)]),
 ('hills',[(9.8,3.0),(11.8,3.0),(11.8,4.4),(10.8,4.0),(9.8,3.7)]),('woods',[(3.6,8.6),(6.0,8.4),(7.4,8.9),(7.2,10.0),(5.0,10.2),(3.6,10.1)]),('grass',[(8.8,6.8),(10.4,6.8),(10.4,8.4),(8.8,8.4)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('Stayng Island',5.0,5.3,0,'o_siltport'),('River Scort',9.6,3.35,0,'o_borgos'),
 ('The Inland Hills',4.6,2.6,0,'o_hills'),('Keladon',5.0,12.0,0,'l_cove'),('Port Borgos',8.7,2.4,0,'o_borgos'),('Benari',8.3,8.1,0,'b_village')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round(y*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(5.4,7.3,'n_','house'),(3.95,7.75,'t_','cave'),(7.6,7.9,'b_','village'),(8.2,3.6,'p_','village'),(5.6,11.6,'l_','village')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round(y*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
SH={'f_':[('moat',*at('f_',-1.45,-1.45),*at('f_',9.05,7.35)),('wall',*at('f_',-1.15,-1.15),*at('f_',8.75,6.9)),('keep',*at('f_',-0.7,-0.7),*at('f_',8.3,5.85))],
    'l_':[('ring',*at('l_',-0.7,-0.5),*at('l_',3.3,4.4)),('water',*at('l_',4.7,-0.9),*at('l_',8.7,3.5)),('room',*at('l_',5.0,-0.65),*at('l_',8.3,2.35),'the Merciless')],
    'n_':[('box',*at('n_',-0.6,0.85),*at('n_',3.0,3.3))],
    'p_':[('blocks',*at('p_',0.4,-0.6),*at('p_',3.4,1.6))],
    'b_':[]}
L.append("INSET_SHAPES="+repr(SH))
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),13.6*OS)+0.8))
src=open('/tmp/ff16/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',{k:v for k,v in I.items()})

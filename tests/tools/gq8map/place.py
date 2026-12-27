# Legion of the Dead (GrailQuest 8), laid out from the book's own maps and directions.
# North of the river (the map at 8): the cliffs west where Cody's door lets you out, the brimstone lake north, the painted
# cavern east and the weird rock formation beyond it, a chasm further east, the black yurts north of the river.
# South of the river (the picture at 36): the landing, a forest east with the Fisher King's castle at its heart, the two
# hills, the cliff west with its cave, the valley south forking to the plain (the village east under the northern hills,
# the horses south-east, the carved cliffs west) and, far south, Loch Ness with the Legion's headquarters beyond it.
# The castle from its map (page 41), the dungeon from its map (page 45), the village from its map (page 51); the painted
# cave, the cave complex in the cliff and the Legion's headquarters on squared paper; the Dreamtime.
TITLE='Legion of the Dead'
STYLE='island'
FLOURISH=False
U=46
PAD=0.7
REACH_LIM=30
P={}
POINTS={}
def pl(k,name,x,y,kind,secs): P[k]=(name,round(x,3),round(y,3),kind,[str(s) for s in secs])
def pt(k,x,y): POINTS[k]=(round(x,3),round(y,3))
G={}
def link(*ks):
    for a,b in zip(ks,ks[1:]):
        G.setdefault(a,set()).add(b); G.setdefault(b,set()).add(a)

# ---------------- Scotland (o_): north of the river, then south of it, to Loch Ness
pl('o_10','Cody\u2019s door, under the cliffs',1.0,4.6,'gate',['start',1,2,3,4,10,6])
pl('o_8','The brimstone plain',3.4,5.0,'sign',[8])
pl('o_5','The brimstone lake, and the rowboat',3.8,1.0,'water',[5,7,9])
pl('o_35','The hillside above the lake',6.0,1.6,'hill',[35])
pl('o_12','The painted cavern entrance',6.4,4.6,'cave',[12,16,18,21])
pl('o_17','The weird rock formation',9.6,4.4,'rocks',[17,11,13,38])
pl('o_29','The Gate of HADES, in the formation',9.6,5.9,'arch',[29,37,24,32])
pl('o_15','Beyond the formation: the chasm',12.6,4.4,'chasm',[15,19,25])
pl('o_22','The black yurts',3.6,7.6,'tent',[22,20,26])
pl('o_70','A featureless plain: Knar',1.2,7.8,'person',[70,81,88])
pl('o_27','The north bank of the river',5.0,9.4,'shore',[27,30,34,40])
pl('o_36','The south bank: the landing',5.0,11.8,'shore',[36,39,45,47])
pl('o_54','The cliff to the west, and its cave',1.6,12.4,'cave',[54,43])
pl('o_50','The hills',4.0,14.0,'hill',[50])
pl('o_41','The edge of the pine forest',8.2,11.6,'bigtree',[41])
pl('o_48','The fork in the forest trail',10.0,12.0,'cross',[48])
pl('o_42','Out of the forest on the river bank',10.4,10.0,'shore',[42])
pl('o_52','The clearing with a pool, and a wolf',10.2,14.2,'pond',[52,44,49,51])
pl('o_62','The clearing of the dark castle',12.4,12.0,'fortbattle',[62,57,65,69,76,168,80])
pl('o_59','The old river valley',5.0,16.0,'pass',[59])
pl('o_63','The south-eastern fork: landslides',6.8,17.6,'rocks',[63])
pl('o_55','The plain beyond the south-western pass',3.6,18.6,'grass',[55,77])
pl('o_68','The cliffs with the carved face',1.0,19.4,'rocks',[68])
pl('o_61','The road to Ochnatoberlochnaburry',6.2,18.8,'village',[61,66,73,84,78])
pl('o_72','The wild horses',6.0,20.8,'barn',[72,83])
pl('o_90','The northern bank of Loch Ness',5.6,23.2,'shore',[90,94,112,109,117,132,158,171,103])
pl('o_123','The southern shore: the skull-shaped opening',5.6,26.0,'skull',[123,128,152,190])
for k,(x,y) in {'r1':(5.0,10.6),'f1':(9.2,11.6),'v1':(5.0,15.0),'p1':(4.6,17.8),'l1':(5.8,24.6)}.items(): pt('o_'+k,x,y)
link('o_10','o_8','o_5','o_35'); link('o_8','o_12','o_17','o_15'); link('o_17','o_29'); link('o_8','o_22','o_27'); link('o_8','o_27')
link('o_27','o_r1','o_36'); link('o_36','o_41','o_f1','o_48','o_62'); link('o_48','o_42'); link('o_48','o_52'); link('o_36','o_54'); link('o_36','o_50')
link('o_36','o_v1','o_59','o_63'); link('o_59','o_p1','o_55','o_68'); link('o_55','o_61'); link('o_55','o_72'); link('o_72','o_90','o_l1','o_123'); link('o_22','o_70')

# ---------------- the painted cave (p_), two-dimensional passages
PX,PY=18.5,0.6
for k,nm,x,y,kd,ss in [('23','In two dimensions',2,4,'mark',[23,28,31,33])]:
    pl('p_'+k,nm,PX+x,PY+y,kd,ss)

# ---------------- the cave complex in the cliff (c_), on squared paper
CX,CY=32.1,0.8
def C(k,nm,x,y,kd,ss): pl('c_'+k,nm,CX+x*1.2,CY+y*1.1,kd,ss)
C('46','The cave with a feline reek',0,6,'cave',[46,91])
C('53','The left crawlspace: the wildcat',-1.8,4.0,'mark',[53])
C('58','The water-lily door',-1.8,2.0,'doorx',[58])
C('75','The treasure chamber: the jade statue',-1.8,0.0,'chest',[75,85,95,105,110,120,129])
C('60','The bone corridor',2.0,4.0,'bones',[60])
C('64','The iron-clad door: the Poetic Fiend',4.6,4.0,'doorx',[64,67,74,79,89,99,111,121,140])
C('56','The bone staircase, and the skeleton guards',0.6,2.0,'stairs',[56,71])
C('82','The magic door at the top',0.6,0.4,'doorx',[82])
C('100','The barracks',2.8,0.4,'roomx',[100,115])
for k,(x,y) in {'j53':(-1.8,6),'j60':(2.0,6),'s56':(0.6,4.0)}.items(): pt('c_'+k,CX+x*1.2,CY+y*1.1)
link('c_46','c_j53','c_53','c_58','c_75'); link('c_46','c_j60','c_60','c_64'); link('c_60','c_s56','c_56','c_82','c_100')

# ---------------- the castle of Regnum Piscator (k_): its map on page 41
KX,KY=19.0,15.0
def K(k,nm,x,y,kd,ss): pl('k_'+k,nm,KX+x*1.45,KY+y*1.25,kd,ss)
K('92','The open courtyard',4.0,8.2,'court',[92,86,104,124])
K('97','The stables',1.4,8.2,'barn',[97])
K('97e','The stables (east)',6.6,8.2,'barn',[])
K('107','The groom\u2019s room',3.4,6.4,'roomx',[107])
K('101','The hay store',5.8,6.4,'store',[101,116])
K('113','The inner courtyard',1.6,5.4,'court',[113,130])
K('118','The waiting room',1.2,3.6,'roomx',[118,137])
K('125','The palace nerd',3.0,3.6,'roomx',[125,145,154,173])
K('138','The loo',3.0,5.0,'pool',[138,167])
K('133','The Audience Chamber of the Fisher King',2.2,2.2,'hhall',[133])
K('144','The conservatory',3.6,0.6,'garden',[144])
K('164','The king\u2019s bedchamber',5.6,3.0,'hbed',[164,186,195,199,209])
K('156','The dressing room',5.6,4.8,'hdress',[156])
K('170','The Light Tower',7.4,0.0,'tower',[170,187])
K('181','The Dark Tower',0.0,0.0,'tower',[181,197,204,210,212,215,218,223,226])
K('150','The guard post',4.4,4.0,'gate',[150])
for k,(x,y) in {'g2':(7.0,4.0),'gate':(4.0,9.8)}.items(): pt('k_'+k,KX+x*1.45,KY+y*1.25)
link('k_92','k_97'); link('k_92','k_97e'); link('k_92','k_107'); link('k_92','k_101'); link('k_92','k_113'); link('k_113','k_118','k_125','k_133','k_144','k_181'); link('k_144','k_170')
link('k_113','k_138'); link('k_113','k_150','k_164'); link('k_150','k_156'); link('k_150','k_g2','k_170'); link('k_92','k_gate')

# ---------------- the dungeon under the castle (d_): its map on page 45
DX,DY=37.0,15.5
def D(k,nm,x,y,kd,ss): pl('d_'+k,nm,DX+x*1.2,DY+y*1.2,kd,ss)
D('102','The torture chamber, and the skeleton',2.0,0.0,'tortx',[102,122,142])
D('98','The rickety stairs',2.0,1.6,'stairs',[98])
D('87','Where you fell in',2.0,3.0,'pitx',[87,93])
D('96','The crossroads, and its T-shaped pit trap',2.0,5.0,'cross',[96])
D('108','The chamber of the barred pit',0.0,5.6,'pitx',[108,127,148,157,165,176,183])
D('135','The heap of rubble',-1.4,4.0,'ruin',[135,159])
D('114','The passage of six cells',4.4,5.0,'cellx',[114,131,136,141,147,149,153,160,161,166,175,179,193])
D('119','The stairs to daylight',2.0,7.0,'stairs',[119,139])
link('d_102','d_98','d_87','d_96'); link('d_96','d_108','d_135'); link('d_96','d_114'); link('d_96','d_119')

# ---------------- Ochnatoberlochnaburry (v_): the village map on page 51
VX,VY=49.4,16.0
def V(k,nm,x,y,kd,ss): pl('v_'+k,nm,VX+x*1.45,VY+y*1.3,kd,ss)
V('106','The village street',3.0,5.6,'plaza',[106,207,231])
V('200','The Pogolfit field',0.4,0.0,'arena',[200,206,228])
V('214','The cavern under the field, and the egg',-0.6,1.6,'cave',[214,221,224,229,233])
V('208','The haggis farm',3.4,0.4,'barn',[208,213,219])
V('216','The moonshine distillery',6.6,0.0,'tavern',[216,225])
V('126','The blacksmith\u2019s forge',2.6,2.4,'house',[126,146,155,174])
V('230','The general store',4.4,2.6,'house',[230])
V('180','The tavern',6.4,2.6,'tavern',[180,196,203,201])
V('134','The duckpond',0.2,3.6,'pond',[134,162,169,177])
V('163','The thatched cottages',4.0,4.2,'house',[163,185])
V('151','The Wee Kirk and its graveyard',1.0,6.8,'temple',[151,182,191,198,205,211,217,222])
V('189','Castle MacHoot',5.0,7.2,'hut',[189,202])
for k,(x,y) in {'s1':(3.0,3.4),'s2':(3.0,1.4),'s3':(5.2,3.4)}.items(): pt('v_'+k,VX+x*1.45,VY+y*1.3)
link('v_106','v_s1','v_s2','v_200','v_214'); link('v_s2','v_208'); link('v_s2','v_126'); link('v_s1','v_230'); link('v_s1','v_s3','v_180'); link('v_s3','v_216'); link('v_s1','v_134'); link('v_106','v_163'); link('v_106','v_151'); link('v_106','v_189')

# ---------------- the Legion's headquarters (h_), on squared paper
HX,HY=44.7,1.4
def Hq(k,nm,x,y,kd,ss): pl('h_'+k,nm,HX+x*1.4,HY+y*1.1,kd,ss)
Hq('143','The square chamber of bones',2.4,0.6,'chamber',[143])
Hq('192','The statue: OUR FOUNDER',2.4,1.6,'statue',[192])
Hq('178','The western door: the orc in his hammock',0.0,0.6,'roomx',[178])
Hq('184','The eastern door: a spent spear trap',4.8,0.6,'doorx',[184])
Hq('172','The guarded crossroads: the armored mummy',2.4,3.8,'cross',[172,188,194,227,234])
Hq('232','The corridor of horrid wrongness',2.4,6.0,'mark',[232])
Hq('235','The Legion of the Dead, and Merlin',2.4,8.0,'hhall',[235,236,237])
link('h_143','h_192','h_172','h_232','h_235'); link('h_143','h_178'); link('h_143','h_184')

# ---------------- the Dreamtime (z_)
ZX,ZY=57.5,1.6
for i,(nm,kd) in zip(range(2,13),[('The elephantine chihuahua','pig'),('The barn dance','tent'),('Insomnia','whirl'),('The savage chickens','fly'),('The Fountain of Youth','fountain'),('The Astral Ninjas','person'),('The giant chessboard','square'),('The red dye','light'),('The alphabet soup','pondsm'),('Pennies from heaven','coins'),('The Roman Legion','camp')]):
    pl('z_d%d'%i,'%d: %s'%(i,nm),ZX+((i-2)%3)*4.8,ZY+((i-2)//3)*2.3,kd,['d%d'%i])
pl('z_220','220: the limbo of man-eating dinosaurs',ZX+4.8,ZY+8.8,'dark',[220])

import json as _j, heapq
_SP=_j.load(open('/tmp/dm/gq8.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
XY=lambda k: POINTS[k] if k in POINTS else P[k][1:3]
def route(a,b):
    D_={a:0}; prev={}; Q=[(0,a)]
    while Q:
        d,u=heapq.heappop(Q)
        if u==b: break
        if d>D_.get(u,1e9): continue
        for v in G.get(u,()):
            if v!=b and v in P and v!=a and not v[:2] in ('k_','d_','v_','c_','h_','o_','p_'): continue
            (x1,y1),(x2,y2)=XY(u),XY(v); nd=d+((x1-x2)**2+(y1-y2)**2)**.5
            if nd<D_.get(v,1e9): D_[v]=nd; prev[v]=u; heapq.heappush(Q,(nd,v))
    if b not in prev: return None
    r=[b]
    while r[-1]!=a: r.append(prev[r[-1]])
    return list(reversed(r))
# jumps: Cody's door, the painted cave's exits (you come out somewhere else), the gate to Hades, the undertow and the
# blows that knock you out, the cabers that drive you into the cavern, the dragon's flight, the Fisher King's castle
# vanishing round you, Merlin's light, waking in the tavern, the limbo at 220
JUMPS=set()
_IN=set(); _EX=set(); CHAIN={}
TELE={('45','36'),('47','8'),('206','214'),('229','233'),('236','57'),('203','189'),('203','200'),('203','151'),('203','55'),('158','123'),('103','123'),('128','123'),('133','48'),('168','57'),('190','123'),('84','71')}
for a,b in _SP['edges']:
    if a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if (a,b) in TELE: JUMPS.add((a,b)); continue
    if a=='14' or b.startswith('d') or a.startswith('d') or b=='220' or a=='220': JUMPS.add((a,b)); continue
    if A[:2]!=B[:2]:
        _EX.add(tuple(sorted((A,B)))); continue
    r=route(A,B)
    if r is None: JUMPS.add((a,b)); continue
    _IN.add(tuple(sorted((A,B)))); CHAIN[tuple(sorted((A,B)))]=r if A<B else list(reversed(r))
FORCE_JUMPS=set(JUMPS)
ROADS=[]
for a,b in sorted(_IN):
    k='road' if a.startswith('o_') else 'pass'
    ROADS.append(('',CHAIN[(a,b)],k))
DEDUP_STRETCH=True
WALK_EXITS=[list(x) for x in sorted(_EX)]
LANDLOCK=False
RAVINES=[]
REGIONS=[('woods',[(7.6,10.8),(13.8,10.6),(14.0,15.2),(8.0,15.4)]),('hills',[(2.6,13.0),(6.4,13.0),(6.4,15.2),(2.6,15.2)]),('marsh',[(2.4,-0.2),(5.4,-0.2),(5.4,2.2),(2.4,2.2)]),('grass',[(2.2,17.6),(7.6,17.6),(7.6,21.8),(2.2,21.8)])]
REGION_LABELS=[]
LABEL_OFF=24
LABEL_POS={'z_d8':(0,62,'middle'),'z_d11':(0,52,'middle'),'z_220':(0,52,'middle'),'o_12':(0,28,'middle'),'o_17':(14,-10,'start'),'o_15':(0,28,'middle'),'o_29':(14,5,'start'),'o_10':(-8,-16,'start'),'o_8':(-14,5,'end'),'o_48':(0,28,'middle'),'o_62':(0,-20,'middle'),'o_41':(0,28,'middle'),'o_42':(14,5,'start'),
 'c_75':(0,-18,'middle'),'c_53':(0,-18,'middle'),'c_82':(14,5,'start'),'c_60':(0,28,'middle'),'c_64':(0,-18,'middle'),'k_107':(0,28,'middle'),'k_164':(0,28,'middle'),'k_133':(0,-20,'middle'),
 'v_214':(0,-18,'middle'),'v_126':(0,28,'middle'),'h_178':(0,28,'middle'),'h_143':(0,-18,'middle'),'h_184':(0,28,'middle'),'z_d2':(0,26,'middle'),'z_d3':(0,26,'middle')}
EXTENT=[(70.6,32.0)]
_TT={'o_':'Scotland (the maps at 8 and 36)','p_':'The painted cave','c_':'The cave complex in the cliff','k_':'The Castle of Regnum Piscator (the map at 86)','d_':'The dungeon under the castle (the map at 93)','v_':'Ochnatoberlochnaburry (the map at 106)','h_':'The Legion of the Dead\u2019s headquarters','z_':'The Dreamtime'}
_PADL={'c_':1.7,'h_':1.9,'z_':0.9,'v_':1.7,'k_':0.2}
_PADR={'o_':1.6,'c_':0.8,'h_':0.9}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]+[v[0] for k,v in POINTS.items() if k.startswith(_p_)]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]+[v[1] for k,v in POINTS.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-1.8-_PADL.get(_p_,0),2),round(min(_ys)-1.6,2),round(max(_xs)+2.4+_PADR.get(_p_,0),2),round(max(_ys)+1.6,2),_t,_p_))
GRID_PRE=('c_','d_','h_','p_')
COAST=[]
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
def build_secs(key):
    import json
    S_=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4]] for k,v in P.items()}
    seen={}
    for k,ss in secs.items():
        for s in ss:
            if s in seen: print('TWICE',s,seen[s],k)
            seen[s]=k
    miss=[s for s in S_['sections'] if s not in seen and s not in S_.get('stay',[])]
    if miss: print('UNPLACED',miss)
    extra=[s for s in seen if s not in S_['sections']]
    if extra: print('NOSUCH',extra)
    return secs
if __name__=='__main__':
    build_secs('gq8')
    print('places',len(P),'inside',len(_IN),'exits',len(_EX),'jumps',len(JUMPS))
    for i in INSETS: print(' inset',i[:4],i[5])
    import itertools
    def segs():
        for _,ch,_k in ROADS:
            pts=[XY(p) for p in ch]
            for i in range(len(pts)-1): yield (ch[i],ch[i+1],pts[i],pts[i+1])
    def X(p1,p2,p3,p4):
        d=lambda a,b,c:(c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0])
        return d(p3,p4,p1)*d(p3,p4,p2)<0 and d(p1,p2,p3)*d(p1,p2,p4)<0
    S2=list({tuple(sorted((a,b))):(a,b,p,q) for a,b,p,q in segs()}.values())
    n=0
    for s,t in itertools.combinations(S2,2):
        if {s[0],s[1]}&{t[0],t[1]}: continue
        if X(s[2],s[3],t[2],t[3]): n+=1; print('X',s[0],s[1],'|',t[0],t[1])
    print('crossings',n)
    print('jumps',sorted(JUMPS))
    print('exits',sorted(_EX))

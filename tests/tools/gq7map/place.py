# Tomb of Nightmares (GrailQuest 7), laid out from the book's own map and directions.
# Cornwall from Merlin's map (page 26): the sea to the west, the false keep at the end of its promontory, Strangulation
# Forest to the north with Honeysuckle Cottage east of its road, Doomglug Swamp to the east, and Grott's tomb to the south,
# its four entrances in a south-facing cliff (every passage inside runs north from them). Merlin's roc egg sits off the
# coast at the end of its causeway.
# The tomb on squared paper, from the directions in each section: the hexagonal chamber north of the second entrance; the
# corridor east and south from it to the chamber at the fourth (18 and 46 are one corridor, 25 and 30 one chamber); the
# gallery north of the hexagonal chamber with the blue metal room east of it; the dark archway to the fork at 48; the
# chambers of the Poetic Fiend's corridor, the Fish Temple, and the lizard den with its secret passages.
# The statue level (down the steps from the green passage) as its own sheet; the corridor under the Fish Temple; the Dreamtime.
TITLE='Tomb of Nightmares'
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

# ---------------- Cornwall (o_), from Merlin's map on page 26
pl('o_egg','Merlin\u2019s roc egg',1.0,3.4,'casket',['start',1,2,3,4,26,45])
pl('o_47','Landward of the promontory: you are here',7.0,6.0,'sign',[47])
pl('o_13','The road west',4.8,6.3,'road',[13])
pl('o_77','The keep vanishes',3.2,6.5,'mark',[77])
pl('o_60','The false keep (there is none)',1.4,6.7,'ruin',[60])
pl('o_65','The coast road north',7.0,3.8,'road',[65])
pl('o_9','Strangulation Forest: the battered signpost',7.0,2.0,'sign',[9])
pl('o_40','Deeper in Strangulation Forest',7.0,0.4,'bigtree',[40])
pl('o_71','Honeysuckle Cottage, in a sea of nettles',10.0,2.0,'ruin',[71,83])
pl('o_56','Doomglug Swamp',11.4,6.2,'quick',[56,19,31])
pl('o_36','The signpost: GROTT\u2019S TOMB, and the cliff with four entrances',7.4,12.2,'sign',[36,215])
pl('o_164','The top of the shaft, beside the winding road',10.4,10.2,'shaft',[164])
for k,(x,y) in {'c1':(3.0,4.2),'c2':(5.2,5.2),'r1':(7.6,8.4),'r2':(9.0,10.6),'r3':(8.6,12.0)}.items(): pt('o_'+k,x,y)
link('o_egg','o_c1','o_c2','o_47'); link('o_47','o_13','o_77','o_60'); link('o_47','o_65','o_9','o_40'); link('o_9','o_71'); link('o_47','o_56')
link('o_47','o_r1','o_r2','o_r3','o_36'); link('o_r2','o_164')

# ---------------- the tomb (t_), on squared paper: x east, y south; the cliff at the bottom
TX,TY=0.0,16.0
def T(k,nm,x,y,kd,ss): pl('t_'+k,nm,TX+(x+5)*1.15,TY+y*1.1,kd,ss)
def Tp(k,x,y): pt('t_'+k,TX+(x+5)*1.15,TY+y*1.1)
T('o1','Outside the first entrance',2,31,'cave',[8,74])
T('o4','Outside the fourth entrance: the gargoyle knocker',16,31,'arch',[16,51,11])
T('7','The first passage: the lever, and the slab',2,27,'roomx',[7,53,44,24,68,86])
T('17','The second passage: DEATH LURKS BEYOND THIS PORTAL',6,28,'doorx',[17])
T('62','The hexagonal chamber of bones, and its spear doors',6,25,'chamber',[62,52,6,20,12])
T('22','The third entrance: the sealed doors, and the spear',10,28,'doorx',[22,33,80])
T('18','The corridor east, then south',12,25,'mark',[18,46])
T('30','The chamber at the fourth entrance: the brass-bound doors',16,28,'roomx',[30,25,5,10,15])
T('32','The gallery: portraits and graveyards',6,20,'hhall',[32,58,21,27,38,50,69])
T('23','The blue metal-lined room',11,20.4,'roomx',[23,72])
T('67','The corridor west from the gallery',2.6,21.6,'mark',[67])
T('43','The corridor with steps down to the east',15,17.6,'stairs',[43])
T('28','The corridor of gas',18,17.6,'mark',[28,66])
T('49','The open grave: Screaming Green Mummies',21,17.6,'pitx',[49,37])
T('29','The zombies\u2019 chamber',24,17.6,'cellx',[29,34])
T('41','The vampires\u2019 chamber',24,20.8,'cellx',[41,35])
T('55','The budgie perches, and the dragon',27.6,23.0,'chamber',[55,39,42])
T('64','GROTT\u2019S TREASURE ROOM (so it says)',27.6,20.0,'chest',[64])
T('48','The fork beyond the dark archway',6,14,'cross',[48,82])
T('73','The pit, and the dead end',6,10.6,'pitx',[73])
T('122','The green passage, descending west',3.4,9.4,'mark',[122])
T('54','The square chamber of insect powder',0.8,12.4,'roomx',[54,70,79,61])
T('57','The corridor west from the square chamber',-2.6,12.4,'mark',[57])
T('75','The corridor south',0.8,15.4,'mark',[75])
T('85','The crypt of the Poetic Fiend',3.0,17.2,'cellx',[85,137,126,132,128,139,155,166])
T('100','The short corridor',-2.2,15.4,'mark',[100])
T('117','The corridor east-west',-2.2,18.0,'mark',[117])
T('150','The room of bats',-0.6,16.7,'roomx',[150])
T('88','North-south corridor',-5.0,16.7,'mark',[88])
T('93','The secret passage west',-8.0,16.7,'mark',[93])
T('59','The damp corridor',0.8,9.0,'mark',[59])
T('76','The chamber full of water',0.8,6.6,'poolx',[76,81,92])
T('107','The underwater steps, and the swollen door',0.8,4.6,'doorx',[107,'107x'])
T('89','The Fish Temple',0.8,2.4,'temple',[89,114,133,111])
T('99','Behind the curtain: Fishface, and the altar of Fin Squandrago',0.8,0.2,'haltar',[99,108,118,125,135])
T('94','The granite demon, and the trapdoor',4.4,2.4,'statue',[94,104])
T('63','The lizard on the north-east corridor',11.6,10.6,'beast',[63])
T('78','The lizard den',14.6,10.6,'den',[78,84,112])
T('96','The crawlspace',14.6,8.0,'mark',[96])
T('87','The diamond chamber of cables, and the gemstone',14.6,5.4,'crystal',[87,103,130,124,91,101,98,116,106])
T('127','The three buttons',14.6,13.6,'roomx',[127,136,157,145])
T('143','The corridor to the cave',18.0,10.6,'mark',[143])
T('153','The natural cavern, and the pit of demons',21.4,10.6,'cave',[153,168,177,190,185,197])
T('206','The fissure beyond the pit',24.8,10.6,'chasm',[206])
for k,(x,y) in {'d72':(11,25),'g58':(6,20.4),'g38':(7.0,18.4),'e23':(15,20.4),'w48':(2,12.4),'s28':(21,17.6),'r41':(24,23.0),'k63':(10,10.6),'n122':(6,9.4),'j75a':(0.8,13.8),'j100':(0.8,15.4),'j117':(0.8,18.0),'w88n':(-5.0,15.4),'w88s':(-5.0,18.0),'h18':(16,25),'sw53':(4,26.4),'se33':(8,26.6)}.items(): Tp(k,x,y)
link('t_o1','t_7'); link('t_17','t_62','t_32'); link('t_62','t_sw53','t_7'); link('t_62','t_se33','t_22'); link('t_62','t_18','t_d72','t_h18','t_30','t_o4')
link('t_d72','t_23'); link('t_23','t_g58'); link('t_32','t_g58'); link('t_32','t_67'); link('t_32','t_g38','t_43'); link('t_23','t_e23','t_43')
link('t_43','t_28','t_s28','t_49','t_29','t_41','t_r41','t_55','t_64')
link('t_32','t_48','t_73','t_n122','t_122'); link('t_48','t_w48','t_54','t_57'); link('t_54','t_j75a','t_75','t_j100','t_150','t_j117','t_85')
link('t_j100','t_100','t_w88n','t_88','t_w88s','t_117','t_j117'); link('t_88','t_93'); link('t_75','t_85')
link('t_54','t_59','t_76','t_107','t_89','t_99'); link('t_89','t_94')
link('t_48','t_k63','t_63','t_78'); link('t_78','t_96','t_87'); link('t_78','t_127'); link('t_78','t_143','t_153','t_206')

# ---------------- under the Fish Temple (l_): the trapdoor steps and the corridor south
LX,LY=27.0,0.6
for k,nm,x,y,kd,ss in [('120','The damp corridor at the foot of the steps, and a looted storeroom',0,0,'stairs',[120,110]),
 ('134','The mold corridor: the intelligent penicillin',0,3,'fungus',[134,146,158]),('167','The third storeroom: the silver sword',0,6,'storex',[167,175]),
 ('186','The steps up to the trapdoor',0,9,'stairs',[186])]:
    pl('l_'+k,nm,LX+x,LY+y*1.1,kd,ss)
link('l_120','l_134','l_167','l_186')

# ---------------- the statue level (s_): down the green passage\u2019s steps, on squared paper
SX,SY=44.0,20.0
def Sx(k,nm,x,y,kd,ss): pl('s_'+k,nm,SX+(x+7)*1.2,SY+(y+2)*1.15,kd,ss)
def Sp(k,x,y): pt('s_'+k,SX+(x+7)*1.2,SY+(y+2)*1.15)
Sx('90','Grott\u2019s statue chamber',6,8,'statue',[90,97])
Sx('95','The passage north: the fizzling fireball',6,5.4,'mark',[95,105,115])
Sx('123','The three coffins: Find the Lady Vampire',3.4,2.6,'cellx',[123,140,154,148,129])
Sx('141','The garlic store: the werewolf, and the Golden Garlic',3.4,0.4,'roomx',[141,151,163])
Sx('173','The metal-lined room: PULL',3.4,-1.6,'roomx',[173,208])
Sx('131','The levitation shaft',8.6,2.6,'shaft',[131,142,149,152,162,174,180])
Sx('102','The passage south: the limp lightning bolt',6,10.6,'mark',[102,109,119])
Sx('138','The red sandstone slab, the pits, and the pearl',4.0,12.6,'pitx',[138,147,159,170,179,191,201,203])
Sx('161','The Troll\u2019s chamber',3.0,14.6,'roomx',[161,172,183])
Sx('195','The crystal cube and its bees',2.0,17.0,'crystal',[195,223,212])
Sx('211','The cupboard: the Crystal Bee Training System',-0.6,17.0,'hbox',[211])
Sx('144','The corridor of vampires, and the ring',8.2,12.6,'skull',[144,160,171])
Sx('181','The red door: GROTT\u2019S PRIVATE QUARTERS',10.4,15.0,'doorx',[181])
Sx('192','The red corridor that tilts, to the vortex',12.0,16.6,'slide',[192,220])
Sx('113','The dart, and the fork',3.6,8.0,'mark',[113,121])
Sx('156','Fido\u2019s cage, the slot machine and the Punk Nerd',1.6,6.0,'hcage',[156,176,184,194,196,187,198,205,169])
Sx('178','The gallery of mirrors',-0.6,4.0,'hmirror',[178,200,210,188])
Sx('199','The bottomless pit behind the middle mirror',-3.0,2.6,'pitx',[199])
Sx('207','The metal-lined room behind the right-hand mirror',-3.0,5.2,'roomx',[207])
Sx('165','The Lounge Lizard, at the corner',1.6,10.0,'beast',[165,189,182])
Sx('202','The silver pillars of lightning',-1.0,10.6,'poles',[202,216])
Sx('193','The metal door with the six-pointed star',-3.6,10.6,'doorx',[193,213])
Sx('217','The wide cold corridor, and the Golden Vampire',-5.2,1.4,'casket',[217,214,218])
Sx('219','The antechamber of the ghastly skull',-5.2,-1.0,'skull',[219,221])
Sx('204','Grott\u2019s treasure room',-8.0,-1.0,'chest',[204,222,209,224])
for k,(x,y) in {'f115':(6,4.0),'f119':(6,12.0),'f121':(3.6,9.2),'c165':(1.6,10.6)}.items(): Sp(k,x,y)
link('s_90','s_95','s_f115','s_123','s_141','s_173'); link('s_f115','s_131'); link('s_90','s_102','s_f119','s_138','s_161','s_195','s_211'); link('s_f119','s_144','s_181','s_192')
link('s_90','s_113','s_f121','s_156','s_178','s_199','s_207'); link('s_178','s_207'); link('s_f121','s_165','s_c165','s_202','s_193'); link('s_217','s_219','s_204')

# ---------------- the Dreamtime (z_)
ZX,ZY=44.0,1.6
for i,(nm,kd) in zip(range(2,13),[('The Lost Treasure of Llandudno','coins'),('The center of the earth','chasm'),('The jungle fruit','bush'),('The Rubik Cube','crystal'),('The manticore','beast'),('The Mystic Banana','whirl'),('The faulty wand','light'),('Fifty feet of rope','sack'),('The hologram','mirror'),('The gem in the maze','whirl'),('Dreaming you are dreaming','whirl')]):
    pl('z_d%d'%i,'%d: %s'%(i,nm),ZX+((i-2)%2)*7.0,ZY+((i-2)//2)*2.2,kd,['d%d'%i])

import json as _j, heapq
_SP=_j.load(open('/tmp/dm/gq7.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
XY=lambda k: POINTS[k] if k in POINTS else P[k][1:3]
def route(a,b):
    D={a:0}; prev={}; Q=[(0,a)]
    while Q:
        d,u=heapq.heappop(Q)
        if u==b: break
        if d>D.get(u,1e9): continue
        for v in G.get(u,()):
            if v!=b and v in P and v!=a and not v[:2] in ('t_','s_','l_','o_'): continue
            (x1,y1),(x2,y2)=XY(u),XY(v); nd=d+((x1-x2)**2+(y1-y2)**2)**.5
            if nd<D.get(v,1e9): D[v]=nd; prev[v]=u; heapq.heappush(Q,(nd,v))
    if b not in prev: return None
    r=[b]
    while r[-1]!=a: r.append(prev[r[-1]])
    return list(reversed(r))
# jumps: the metal-lined rooms and other magic that carry you to the blue room (23), the cube to the statue, the teleport
# into the Golden Vampire's corridor, and the corridors that "deposit you" at 23 from too far away to draw
JUMPS=set()
_IN=set(); _EX=set(); CHAIN={}
TELE={('129','23'),('205','23'),('208','23'),('207','23'),('220','23'),('145','23'),('57','23'),('67','23'),('93','23'),('212','90'),('213','217'),('186','48'),('45','36')}
for a,b in _SP['edges']:
    if a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if (a,b) in TELE: JUMPS.add((a,b)); continue
    if A[:2]!=B[:2]:
        if a=='14' or b.startswith('d') or a.startswith('d'): JUMPS.add((a,b)); continue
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
REGIONS=[('woods',[(1.6,-0.6),(9.0,-0.6),(11.6,1.0),(11.0,3.0),(5.6,3.0),(1.6,1.6)]),('marsh',[(9.8,4.8),(13.4,4.8),(13.4,7.8),(9.8,7.8)]),('hills',[(5.0,10.8),(11.8,10.8),(11.4,13.6),(5.2,13.6)])]
REGION_LABELS=[('Strangulation Forest',3.4,1.5,0,'o_9'),('Doomglug Swamp',11.6,8.4,0,'o_56')]
LABEL_OFF=24
LABEL_POS={'z_d3':(0,-22,'middle'),'z_d2':(-34,42,'start'),'o_13':(0,28,'middle'),'o_77':(0,-14,'middle'),'o_60':(4,28,'start'),'o_47':(12,-12,'start'),'o_56':(0,26,'middle'),'o_egg':(-6,28,'start'),'o_65':(12,5,'start'),'o_9':(12,5,'start'),'o_40':(12,5,'start'),
 't_88':(14,5,'start'),'t_93':(0,26,'middle'),'t_100':(0,-14,'middle'),'t_117':(0,24,'middle'),'t_54':(14,-14,'start'),'t_57':(0,-14,'middle'),'t_43':(-14,-14,'end'),'t_28':(0,28,'middle'),'t_49':(0,-18,'middle'),'t_17':(-14,5,'end'),'t_7':(-16,5,'end'),
 't_143':(0,26,'middle'),'t_153':(0,-20,'middle'),'t_78':(-12,24,'end'),'t_63':(0,-16,'middle'),'t_73':(16,5,'start'),'t_122':(0,-14,'middle'),'t_150':(0,30,'middle'),'t_85':(16,5,'start'),'t_75':(14,-12,'start'),
 's_123':(16,-14,'start'),'s_178':(16,26,'start'),'s_199':(0,-18,'middle'),'s_207':(0,28,'middle'),'s_204':(0,28,'middle'),'s_219':(16,-12,'start'),'s_217':(16,8,'start'),'s_161':(-16,5,'end'),'s_181':(-16,-14,'end'),
 's_195':(0,30,'middle'),'s_211':(0,-18,'middle'),'s_156':(-16,5,'end'),'s_165':(0,-16,'middle'),'s_202':(0,26,'middle'),'s_193':(0,-16,'middle')}
EXTENT=[(70.2,54.0)]
_TT={'o_':'Cornwall: Merlin\u2019s map (page 26)','t_':'Grott\u2019s Tomb','l_':'Under the Fish Temple','s_':'The statue level, down the green passage\u2019s steps','z_':'The Dreamtime'}
_PADL={'t_':0.5,'l_':0.8,'s_':0.3}
_PADR={'o_':0.9,'l_':9.6,'s_':0.3}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]+[v[0] for k,v in POINTS.items() if k.startswith(_p_)]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]+[v[1] for k,v in POINTS.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-1.8-_PADL.get(_p_,0),2),round(min(_ys)-1.6,2),round(max(_xs)+2.4+_PADR.get(_p_,0),2),round(max(_ys)+1.6,2),_t,_p_))
GRID_PRE=('t_','s_','l_')
COAST=[(-0.6,y) for y in range(-1,15,2)]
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
    build_secs('gq7')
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
    print('jumps',sorted(JUMPS)[:60])
    print('exits',sorted(_EX))

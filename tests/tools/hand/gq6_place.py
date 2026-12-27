# Realm of Chaos (GrailQuest 6), laid out from the book's own maps and directions.
# Avalon: Glastonbury Village from the map on page 202 (printed sideways, with north to the left: turned here so north is up),
# the Road to Tor leaving it to the north-west, and the lonely road of 13 (Glastonbury to the south-east, the marsh and the
# rounded hill of the Tor to the north-west). Cadbury Hill and Castle Camelot, with Merlin's barrel at its foot: the book
# gives no bearing from Glastonbury, so they sit at the end of the main road out through the Gatehouse.
# The tunnels under Cadbury Hill and Camelot dungeons from every direction the sections give, on squared paper; the Castle
# from the plan on page 204; the Astral Plane from the picture on page 203 (each unlettered sphere placed by its paths).
TITLE='Realm of Chaos'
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

# ---------------- Avalon (o_): the village from page 202, the Tor, Cadbury Hill
# page 202, turned so north is up: x = 6 + (east px - 180)/60, y = 10 + (south px - 100)/60, from the page's own pixels
def V(ox,oy): return (6+((1500-oy)-180)/60, 10+(ox-100)/60)
def plv(k,nm,ox,oy,kd,ss): x,y=V(ox,oy); pl(k,nm,x,y,kd,ss)
pl('o_stones','The standing stones on the Tor, and the misty door',1.6,1.8,'stones',[121,107,141,188])
pl('o_church','The little wooden church on the Tor',4.2,1.2,'temple',[150])
pl('o_99','The winding path up Glastonbury Tor',2.6,4.0,'hill',[99])
pl('o_marsh','The Great Marsh: the Guardian Wyrm',3.8,6.3,'quick',[32,55,76,92,79,87,94])
pl('o_13','The lonely road',5.0,8.4,'sign',[13])
plv('o_v34','Glastonbury, in the fog',520,1110,'sign',[34])
plv('o_nick','Glastonbury Nick (the building furthest west)',505,1250,'jail',[18,29,52,35,21,24])
plv('o_v30','30: market square',440,990,'plaza',[30])
plv('o_v5','5: the village well',505,935,'well',[5,64,45,37,56,73,12])
plv('o_v51','51: the Marketmaster\u2019s house',410,880,'house',[51])
plv('o_v54','54: the Town Hall',315,1025,'hall',[54,15,19,27])
plv('o_v42','42: the Almshouse',290,860,'guild',[42,8])
plv('o_v38','38: Glastonbury Abbey',330,700,'temple',[38,25,31,48])
plv('o_v62','62: the Abbey House, fallen',265,570,'ruin',[62])
plv('o_v47','47: Acton\u2019s Farm',480,320,'barn',[47,70,9])
plv('o_v58','58: the stockyard',650,465,'store',[58,4,11])
plv('o_v67','67: the cattle-pen',705,620,'kennel',[67,23])
plv('o_v20','20: the duckpond',690,935,'pond',[20,63,3,28,40,6,16,'16b',39])
plv('o_v7','7: the Gatehouse',790,1265,'gate',[7])
pl('o_barrel','Merlin\u2019s barrel, at the foot of Cadbury Hill',3.0,23.4,'barrel',['start',1,2,10,22,50])
pl('o_17','Castle Camelot: the moat, and the drawbridge raised',1.6,27.0,'fortbattle',[17,26,43])
pl('o_60','The cave on the secret way',7.4,26.8,'cave',[60])
for k,(ox,oy) in {'q1':(355,1080),'n0':(355,850),'q2':(355,760),'q3':(640,760),'q4':(640,1080),'e1':(380,560),'e2':(360,450),'e3':(420,300),'e4':(430,130),'n1':(100,690),'tr1':(250,1180),'tr2':(110,1300),'sw1':(650,1050),'sw2':(700,1200),'sw4':(800,1430)}.items(): pt('o_'+k,*V(ox,oy))
pt('o_hill',2.2,25.2); pt('o_wood',5.6,24.8)
link('o_q1','o_n0','o_q2','o_q3','o_q4','o_q1'); link('o_q2','o_e1','o_e2','o_e3','o_e4'); link('o_n0','o_n1')
link('o_q1','o_tr1','o_tr2','o_13','o_marsh','o_99','o_stones','o_church','o_99')
link('o_q4','o_sw1','o_sw2','o_v7','o_sw4','o_barrel','o_hill','o_17'); link('o_sw4','o_wood','o_60')
link('o_v34','o_q1'); link('o_v34','o_q4'); link('o_v34','o_nick'); link('o_v30','o_q1'); link('o_v5','o_q3'); link('o_v51','o_n0'); link('o_v54','o_q1')
link('o_v42','o_n0'); link('o_v38','o_q2'); link('o_v62','o_e1'); link('o_v47','o_e3'); link('o_v58','o_e2'); link('o_v67','o_q3'); link('o_v20','o_q3')

# ---------------- the tunnels under Cadbury Hill (t_), on squared paper, from the directions in each section
TX,TY=0.0,34.0
for k,nm,x,y,kd,ss in [
 ('36','36: the tunnel mouth, a tridentine fork',6,18,'cross',[36]),('33','33: another tridentine fork',6,14,'cross',[33]),('41','41: a blank wall to the north-west',4,16,'mark',[41]),
 ('46','46: a blank wall to the north-east',8,16,'mark',[46]),('53','53: a blank wall to the north-east',8,12,'mark',[53]),('44','44: a crossroads',6,10,'cross',[44]),
 ('65','65: a blank wall to the west',3.8,10,'mark',[65]),('71','71: a blank wall to the east',8.2,10,'mark',[71]),('49','49: a small open chamber',3,12,'roomx',[49]),
 ('57','57: the chamber with the lever (pull)',6,7,'roomx',[57]),('86','86: the passage with a pit, to a dead end',6,4,'pitx',[86,66]),
 ('59','59: the angle, and the crawlspace',3,20,'cross',[59]),('80','80: the angle north and west',13,21,'cross',[80]),('61','61: the chamber with the lever (up or down)',13,18,'roomx',[61]),
 ('101','101: the passage with a pit, to a dead end',13,13.6,'pitx',[101,74]),('90','90: the passage with a pit, to a blank wall',16,18,'pitx',[90,72]),
 ('97','97: a passage',11.4,16.4,'mark',[97]),('77','77: the fork',10.4,14.8,'cross',[77]),('83','83: the passage with a pit, to a blank wall',9.4,13.4,'pitx',[83,69]),
 ('93','93: the passage with a pit, and its secret passage',11.6,13.0,'pitx',[93,88])]:
    pl('t_'+k,nm,TX+x,TY+y,kd,ss)
for a,b in [('36','33'),('36','41'),('36','46'),('33','44'),('33','49'),('33','53'),('44','57'),('44','65'),('44','71'),('57','86'),('49','59'),('59','36'),('59','80'),('80','61'),('61','101'),('61','97'),('61','90'),('97','77'),('77','83'),('77','93')]:
    link('t_'+a,'t_'+b)

# ---------------- Camelot dungeons (c_), on squared paper
CX,CY=21.0,40.0
for k,nm,x,y,kd,ss in [
 ('95','95: the cell where the secret passage comes in',9.2,7,'cellx',[95,104]),('68','68: the north-south corridor',6,7,'mark',[68]),('75','75: the block of six cell doors',6,3.4,'mark',[75]),
 ('c1','Cell 1: Fungoid Zombies',1.2,1.4,'cellx',[89,84,85,103,105,130,112,123,142,153]),('c2','Cell 2: empty',3.2,1.4,'cellx',[98]),('c3','Cell 3: a corpse',5.2,1.4,'cellx',[108,114]),
 ('c4','Cell 4: the Healing Wand',7.2,1.4,'cellx',[117,106]),('c5','Cell 5: the Wizard Kran',9.2,1.4,'cellx',[126,160,167,174]),('c6','Cell 6: the Great Hairy Thing',11.2,1.4,'cellx',[139,109]),
 ('115','The cupboard, and the endless steps up',12.4,3.6,'stairs',[115]),('91','91: the corridor to the steps down',6,10,'mark',[91]),('81','The torture chamber, and FREDA the Iron Maiden',6,13,'tortx',[81,96,78,134]),
 ('100','100: the fungoid guards',3.2,7,'roomx',[100]),('82','82: the stairs going up',0.8,7,'stairs',[82])]:
    pl('c_'+k,nm,CX+x*1.25,CY+y*1.15,kd,ss)
for k,(x,y) in {'cb':(6,2.4)}.items(): pt('c_'+k,CX+x*1.25,CY+y*1.15)
link('c_68','c_95'); link('c_68','c_75'); link('c_68','c_91','c_81'); link('c_68','c_100','c_82'); link('c_75','c_cb'); link('c_75','c_115')
for i in range(1,7): link('c_cb','c_c%d'%i)

# ---------------- Camelot: the floor above the dungeons (u_), on squared paper
UX,UY=38.0,41.5
for k,nm,x,y,kd,ss in [
 ('102','102: the open hallway at the top of the stairs',14,14,'hallx',[102]),('136','136: the blocked corridor, and the chute',14,17,'chute',[136,197]),
 ('145','145: the corridor west to a door',10.6,14,'mark',[145]),('177','DANGER KEEP OUT: the spear trap',7.6,14,'doorx',[177]),
 ('128','128: the long torch-lit corridor',14,8,'mark',[128]),('131','131: the gloomy steps down',14,2,'stairs',[131]),('195','The pit-chamber of fungus: the Table Round',16.6,1.0,'fungus',[195,157,203]),
 ('113','113: the corridor east, to steps down',17.2,5,'mark',[113]),('175','175: the narrow corridor, and its blank wall',20.4,5,'stairs',[175,186]),
 ('148','148: the corridor west, turning north',11.5,12,'mark',[148]),('110','110: the corridor west, turning south',11.5,4,'mark',[110]),('154','154: west to a T-junction',11.5,8,'mark',[154]),
 ('171','171: the west corridor',5,8,'mark',[171]),('163','163: the middle north-south corridor',9,10,'mark',[163]),('111','111: the short corridor',7,6,'mark',[111]),
 ('180','The room of the purse (page 205)',7,8.2,'roomx',[180,140,165,116,135,193,169,183]),
 ('119','The two-headed dog, and the chest',7,11,'kennel',[119,191,155,200,206])]:
    pl('u_'+k,nm,UX+x*1.2,UY+y*1.1,kd,ss)
for k,(x,y) in {'j128s':(14,12),'j128m':(14,8.0),'j128n':(14,4),'j113':(14,5),'nw':(5,4),'sw':(5,12),'j163n':(9,4),'j163s':(9,12),'j154':(9,8),'j111w':(5,6),'j111e':(9,6),'d180':(8.2,8),'d119':(8.2,11)}.items(): pt('u_'+k,UX+x*1.2,UY+y*1.1)
link('u_102','u_136'); link('u_102','u_145','u_177'); link('u_102','u_j128s','u_128')
link('u_j128s','u_148','u_j163s','u_sw','u_171'); link('u_128','u_154','u_j154'); link('u_128','u_j113','u_j128n','u_131','u_195'); link('u_j113','u_113','u_175')
link('u_j128n','u_110','u_j163n','u_nw','u_171'); link('u_171','u_j111w','u_111','u_j111e'); link('u_j163n','u_j111e','u_j154','u_163','u_j163s'); link('u_j154','u_d180','u_180'); link('u_163','u_d119','u_119')

# ---------------- the Castle Plan (page 204) (k_)
KX,KY=27.5,1.2
for k,nm,x,y,kd,ss in [
 ('118','118: the Throne Room',5,2.6,'hhall',[118]),('208','The north-west door: a caved-in corridor',1.8,1.2,'ruin',[208]),('212','The west door: the kitchens of poisoned soup',1.8,4.2,'hkitchen',[212]),
 ('176','176: the King\u2019s anteroom (robing room)',8.4,1.2,'hdress',[176]),('164','164: the Waiting Room',5,5.6,'roomx',[164]),('172','172: the Guardroom',5,8.2,'roomx',[172]),
 ('221','The Guardroom\u2019s west door: a pit',1.8,8.2,'pitx',[221]),('217','The Guardroom\u2019s east door: a pit',8.2,8.2,'pitx',[217]),('179','179: the Courtyard',5,11.2,'court',[179]),
 ('185','The west Stables, and the trapdoor',1.8,11.2,'barn',[185]),('190','The east Stables',8.2,11.2,'barn',[190]),('199','199: the entrance and exit passage, and the drawbridge',5,14.2,'gate',[199]),
 ('216','Under the stables: the room of rubbish, and Uther\u2019s case',-0.6,6.6,'hbox',[216])]:
    pl('k_'+k,nm,KX+x*1.35,KY+y*1.15,kd,ss)
for a,b in [('118','164'),('118','208'),('118','212'),('118','176'),('164','172'),('172','179'),('172','221'),('172','217'),('179','185'),('179','190'),('179','199'),('185','216'),('216','118')]:
    link('k_'+a,'k_'+b)

# ---------------- the Astral Plane (page 203) (a_): x = 40 + px/28, y = 1.5 + px/28 from the picture
AX,AY=44.0,1.5
SPH=[('120','A: the golden dome of the Crawman',520,340,'beast'),('125','The asteroid floating in space',230,400,'boulder'),('122','B: the Pondifilous Maximus on his throne',405,440,'chair'),
 ('133','The gothic gateway: the Guardian Spooks and the chest',690,475,'chest'),('192','An empty dome',165,545,'circle'),('146','The sphere of sheer pleasure',285,545,'rainbow'),
 ('124','C: the fern garden of the Kootbraker',400,565,'garden'),('138','An empty dome',560,570,'circle'),('156','The plateau: the old lady with the trombone',755,610,'spire'),
 ('159','The plateau: the old man with the bagpipes',105,660,'spire'),('202','The sphere with the forcefield',230,660,'circle'),('127','D: the slime of the Squand',405,680,'pondsm'),
 ('170','The bubbles of the Fire-Eating Nomart',650,720,'circle'),('151','The Weather Machine (DEAD ( ) FORWARD)',280,780,'crystal'),('129','E: the lake of the Hoopberk',400,810,'water'),
 ('181','The Weather Machine (NONE ( ) OUT)',520,830,'crystal'),('143','H: the cage of the Giant Squackdiddle',680,870,'hcage'),('137','G: the wood of the Ghast',170,855,'copse'),
 ('198','The barren infinity (west)',275,915,'rocks'),('132','F: the webs of the Ratchbacked Mervillion',405,960,'fly'),('184','The barren infinity (east)',530,930,'rocks'),
 ('215','Rain, and Merlin with his crystal ball (west)',175,990,'water'),('205','Rain, and Merlin with his crystal ball (east)',565,1030,'water'),('178','The golden dome of the Namwarc',405,1065,'beast')]
EXTRA={'120':[],'125':[],'122':[173,147,161,201,158,182],'133':[168],'151':[166,187,194],'181':[209,214,220]}
for k,nm,px,py,kd in SPH:
    pl('a_'+k,nm,AX+(px-60)/24,AY+(py-300)/24,kd,[k]+EXTRA.get(k,[]))
pl('a_162','The plain of paths, below the unclimbable cliff',AX+(405-60)/24,AY+(1140-300)/24,'floor',[162])
pl('a_144','Merlin\u2019s miniature castle over the horizon',AX+(110-60)/24,AY+(330-300)/24,'tower',[144,196,149,204])
pl('a_152','The chamber of the Helm of Morgref, down the tunnel',AX+(260-60)/24,AY+(290-300)/24,'hmirror',[152,207,189,213])
pl('a_210','The Curse Factory, inside the forcefield',AX+(300-60)/24,AY+(612-300)/24,'hlab',[210,211,218,219,'win'])
PATHS=[('120','125'),('120','133'),('122','133'),('122','138'),('124','138'),('124','146'),('125','146'),('146','192'),('146','127'),('127','181'),('181','129'),('129','151'),('151','159'),('151','202'),('151','132'),
 ('132','178'),('178','215'),('178','205'),('205','184'),('184','143'),('143','170'),('170','156'),('170','138'),('156','133'),('192','202'),('192','159'),('159','137'),('137','198'),('137','215'),('198','215')]
for a,b in PATHS: link('a_'+a,'a_'+b)
link('a_125','a_144'); link('a_125','a_152'); link('a_202','a_210')

# ---------------- the Dreamtime (z_)
ZX,ZY=65.0,42.0
for i,(nm,kd) in zip(range(2,13),[('Falling from the cliff','chasm'),('The Voodoo doll','idol'),('The dream within a dream','whirl'),('The scrambled dragon\u2019s egg','casket'),('The swamp of Lizard Men','croc'),('The Borgia banquet','table'),('Merlin\u2019s perpetual motion spell','whirl'),('Three fireballs','light'),('SPIELUNKER','whirl'),('The fungoid forest','fungus'),('The warthog','pig')]):
    pl('z_d%d'%i,'%d: %s'%(i,nm),ZX+((i-2)%2)*7.6,ZY+((i-2)//2)*2.0,kd,['d%d'%i])

import json as _j, os as _os, heapq
_SP=_j.load(open('/tmp/dm/gq6.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
XY=lambda k: POINTS[k] if k in POINTS else P[k][1:3]
def route(a,b):
    """the shortest way along the drawn roads, corridors and paths"""
    D={a:0}; prev={}; Q=[(0,a)]
    while Q:
        d,u=heapq.heappop(Q)
        if u==b: break
        if d>D.get(u,1e9): continue
        for v in G.get(u,()):
            if v!=b and v in P and v!=a and not v[:2] in ('t_','c_','u_'): continue   # through corridors only
            (x1,y1),(x2,y2)=XY(u),XY(v); nd=d+((x1-x2)**2+(y1-y2)**2)**.5
            if nd<D.get(v,1e9): D[v]=nd; prev[v]=u; heapq.heappush(Q,(nd,v))
    if b not in prev: return None
    r=[b]
    while r[-1]!=a: r.append(prev[r[-1]])
    return list(reversed(r))
def route_o(a,b):
    """in Avalon the roads pass by other places (the Gatehouse on the main road, the farm lanes)"""
    D={a:0}; prev={}; Q=[(0,a)]
    while Q:
        d,u=heapq.heappop(Q)
        if u==b: break
        if d>D.get(u,1e9): continue
        for v in G.get(u,()):
            if v in P and v not in (a,b) and v not in ('o_v7','o_13','o_marsh','o_99','o_barrel','o_v34'): continue
            (x1,y1),(x2,y2)=XY(u),XY(v); nd=d+((x1-x2)**2+(y1-y2)**2)**.5
            if nd<D.get(v,1e9): D[v]=nd; prev[v]=u; heapq.heappush(Q,(nd,v))
    if b not in prev: return None
    r=[b]
    while r[-1]!=a: r.append(prev[r[-1]])
    return list(reversed(r))
# jumps: the levers that teleport, the pill, the Helm that vanishes you, the mystic word, rolls on the Key, and the rulings' printed numbers
JUMPS=set()
_IN=set(); _EX=set(); CHAIN={}
TELE={('57','41'),('61','57'),('61','71'),('8','13'),('42','13'),('183','118'),('213','143')}
for a,b in _SP['edges']:
    if a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if (a,b) in TELE: JUMPS.add((a,b)); continue
    if A[:2]!=B[:2]:
        if (a,b) in {('163','189'),('178','164'),('183','118'),('141','162'),('188','162')} or a in ('14',): JUMPS.add((a,b)); continue
        _EX.add(tuple(sorted((A,B)))); continue
    r=(route_o if A.startswith('o_') else route)(A,B)
    if r is None: JUMPS.add((a,b)); continue
    _IN.add(tuple(sorted((A,B)))); CHAIN[tuple(sorted((A,B)))]=r if A<B else list(reversed(r))
FORCE_JUMPS=set(JUMPS)
ROADS=[]
for a,b in sorted(_IN):
    k='lane' if a.startswith('o_v') or b.startswith('o_v') or a=='o_nick' or b=='o_nick' else 'road' if a.startswith('o_') else 'path' if a.startswith('a_') else 'lane' if a.startswith('k_') else 'pass'
    ROADS.append(('',CHAIN[(a,b)],k))
DEDUP_STRETCH=True
WALK_EXITS=[list(x) for x in sorted(_EX)]
LANDLOCK=False
RAVINES=[]
REGIONS=[('marsh',[(3.2,5.6),(7.4,5.8),(7.6,8.8),(3.0,8.6)]),('hills',[(0.6,0.4),(6.4,0.4),(6.0,6.0),(0.8,5.8)]),('woods',[(6.6,22.4),(10.2,22.6),(10.0,25.0),(6.6,24.8)]),
 ('grass',[(9.0,19.6),(14.0,20.0),(14.0,22.6),(9.6,22.4)]),('hills',[(0.2,23.6),(4.4,24.0),(4.2,28.6),(0.2,28.6)])]
REGION_LABELS=[]
LABEL_OFF=24
LABEL_POS={'o_v30':(-12,-10,'end'),'o_v54':(-14,5,'end'),'t_36':(-14,5,'end'),'t_83':(-14,5,'end'),'c_68':(12,-14,'start'),'u_177':(0,-16,'middle'),'k_190':(14,5,'start'),'k_179':(16,26,'start'),'a_181':(0,28,'middle'),'t_93':(12,24,'start'),'t_65':(-14,5,'end'),'c_100':(0,-18,'middle'),'c_82':(0,28,'middle'),'u_180':(0,30,'middle'),'u_154':(0,26,'middle'),'u_113':(0,-14,'middle'),'a_202':(0,28,'middle'),'u_175':(0,28,'middle'),'a_159':(-14,5,'end'),'c_c1':(0,-20,'middle'),'c_c3':(0,-20,'middle'),'c_c5':(0,-20,'middle'),'c_c2':(0,26,'middle'),'c_c4':(0,26,'middle'),'c_c6':(0,26,'middle')}
EXTENT=[(80.0,63.0)]
_TT={'o_':'Avalon: Glastonbury Village (the map on page 202), the Tor and Cadbury Hill','t_':'The tunnels under Cadbury Hill','c_':'Camelot dungeons','u_':'Camelot: the floor above the dungeons',
     'k_':'Castle Camelot (the plan on page 204)','a_':'The Astral Plane (the picture on page 203)','z_':'The Dreamtime'}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]+[v[0] for k,v in POINTS.items() if k.startswith(_p_)]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]+[v[1] for k,v in POINTS.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-1.8,2),round(min(_ys)-1.6,2),round(max(_xs)+2.4,2),round(max(_ys)+1.6,2),_t,_p_))
GRID_PRE=('t_','c_','u_')
COAST=[(x,-1.6) for x in range(-3,83,4)]+[(82.0,y) for y in range(-2,66,4)]+[(x,64.0) for x in range(82,-4,-4)]+[(-3.0,y) for y in range(66,-2,-4)]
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
    build_secs('gq6')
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
    nj={}
    for a,b in JUMPS: nj[_W[a][:2]]=nj.get(_W[a][:2],0)+1
    print('jumps by group',nj); print(sorted([j for j in JUMPS if not _W[j[0]].startswith('a_') and not j[0].startswith('d')]))

# Voyage of Terror (GrailQuest 4), laid out from the book's own Sea Chart (inside the back cover), Plan 1 (the Argo below
# decks), Plan 2 (the cottage at 160), the cave diagram at 48 and the directions in the text. North up. The chart holds the
# Argo at sea and every island the book names, with the six islands of Cross-Eyed Navigation off its edges; plans show
# the ship, Avalon, each island's interior, the cottage and the Dreamtime.
TITLE='Voyage of Terror'
import math
STYLE='island'
FLOURISH=False
U=46
PAD=0.7
REACH_LIM=30
P={}
POINTS={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,[str(s) for s in secs])
def group(pre,ox,oy,sx,sy,rows):
    for k,nm,(x,y),kd,ss in rows: pl(pre+k,nm,round(ox+x*sx,3),round(oy+y*sy,3),kd,ss)
def pt(name,ox,oy,sx,sy,x,y): POINTS[name]=(round(ox+x*sx,3),round(oy+y*sy,3))
# ---------------- the Sea Chart (positions from the chart, 17 px to a unit)
group('o_',0.0,0.0,1.0,1.0,[
 ('sea','The Argo at sea',(29.0,16.0),'ship',['sea']),
 ('dem','Demondim Isle',(17.0,22.6),'peaks',[12,19,'at12']),
 ('skull','Skull Island',(22.4,9.7),'skull',[109,'at109']),
 ('dragon','Dragon Island',(11.2,14.4),'peaks',[128,'at128']),
 ('lost','Lost Island',(21.5,18.4),'wall',[122,'at122']),
 ('maiden','Maiden Call',(34.4,13.5),'rocks',[118,'at118']),
 ('wreck','Shipwreck Island',(40.6,19.4),'shipw',[137,49,37,'at137']),
 ('f85','The Five Fingers: 85',(35.6,5.4),'isle',[85,'at85']),
 ('f102','The Five Fingers: 102',(40.6,2.2),'isle',[102,161,194,'at102']),
 ('f79','The Five Fingers: 79, Pinkie Island',(45.4,5.6),'isle',[79,'at79']),
 ('f142','The Five Fingers: 142, Long John Silver',(39.4,9.8),'isle',[142,133,163,'at142']),
 ('f147','The Five Fingers: 147, the warrior at the stake',(43.6,9.6),'isle',[147,165,182,155,200,171,'at147']),
 ('ce1','Off course: the mist-enshrouded island',(3.0,3.0),'isle',['ce1']),
 ('ce2','Off course: the cannibals\u2019 coral island',(2.5,20.0),'isle',['ce2']),
 ('ce3','Off course: the rocky island of mosquitos',(48.0,26.0),'isle',['ce3']),
 ('ce4','Off course: the volcanic island',(26.0,2.0),'isle',['ce4']),
 ('ce5','Off course: the Cricri birds\u2019 sanctuary',(48.6,14.0),'isle',['ce5']),
 ('ce6','Off course: the purple spinach and the Kimono Dragon',(30.0,29.0),'isle',['ce6']),
])
pt('o_hub',0,0,1,1,41.0,6.0)
ISLES=[]
import math
def blob(cx,cy,rx,ry,n=14,j=0.18,seed=1):
    out=[]
    for i in range(n):
        a=2*math.pi*i/n; r=1+j*math.sin(3*a+seed)+0.5*j*math.cos(5*a+2*seed)
        out.append((round(cx+rx*r*math.cos(a),2),round(cy+ry*r*math.sin(a),2)))
    return out
COAST=blob(20.2,23.4,6.4,1.5,20,0.12,3)
for k,(rx,ry,sd) in {'skull':(1.4,1.2,1),'dragon':(2.4,1.3,2),'lost':(1.5,1.3,4),'maiden':(1.8,1.1,5),'wreck':(1.9,1.4,6),'f85':(0.8,0.9,7),'f102':(0.7,0.9,8),'f79':(0.8,0.8,9),'f142':(0.8,0.8,10),'f147':(0.8,0.8,11),
    'ce1':(1.0,0.8,12),'ce2':(1.0,0.8,13),'ce3':(1.0,0.8,14),'ce4':(1.0,0.8,15),'ce5':(1.0,0.8,16),'ce6':(1.0,0.8,17)}.items():
    x,y=P['o_'+k][1:3]; ISLES.append(blob(x,y+0.15,rx,ry,14,0.16,sd))
# ---------------- the Argo, below decks (Plan 1) and the upper deck
AX,AY,AS=59.4,4.0,2.05
group('a_',AX,AY,AS,AS,[
 ('room','The little room where you wake',(1.0,0.6),'room',[40,50,60,70,22,35,44,54]),
 ('corr','The wooden corridor',(1.25,2.0),'hdark',[8]),
 ('47','Section 47',(2.4,0.6),'hstore',[47]),
 ('18','Section 18: the locked door and the weapon store',(4.0,0.6),'hbox',[18,105,139,150]),
 ('57','Section 57',(5.6,0.6),'roomx',[57]),
 ('67','Section 67: the barred cells',(7.2,0.6),'hcells',[67,95]),
 ('52','Section 52',(9.0,0.4),'hbox',[52,6]),
 ('13','Section 13: the large cabin',(11.0,0.7),'hbed',[13,7,24,'24b',9,62,72,'72b',17]),
 ('20','Section 20: casks and barrels',(1.0,3.4),'barrel',[20,77,125,90]),
 ('64','Section 64',(2.4,3.4),'hfood',[64]),
 ('26','Section 26: the galley',(4.4,3.5),'hkitchen',[26,4]),
 ('74','Section 74: the gear store',(6.9,3.5),'hstore',[74]),
 ('31','Section 31: the sleeping quarters',(9.4,3.4),'hbed',[31,3,16,100,82,145,135]),
 ('5','Section 5: stairs at the stern',(-0.6,2.0),'stairs',[5]),
 ('11','Section 11: stairs at the bow',(12.6,2.0),'stairs',[11]),
 ('deck','The upper deck',(6.0,-1.6),'ship',[113,10]),
])
ROOMX={'room':1.0,'47':2.4,'18':4.0,'57':5.6,'67':7.2,'52':9.0,'13':11.0,'20':1.0,'64':2.4,'26':4.4,'74':6.9,'31':9.4}
for k,x in ROOMX.items():
    if k!='room': pt('a_d'+k,AX,AY,AS,AS,x,2.0)
pt('a_s5',AX,AY,AS,AS,-0.6,-1.6); pt('a_s11',AX,AY,AS,AS,12.6,-1.6)
# ---------------- Avalon
group('m_',60.0,18.4,1.5,1.5,[
 ('well','Merlin\u2019s bubble under the well in Glastonbury market square',(0.0,0.0),'well',['start',1,15,30]),
 ('camelot','The Treasure Room at Camelot',(4.4,0.0),'keep',[2]),
])
# ---------------- the Dreamtime
DZ=[('d2','The edge of the world','whirl'),('d3','The lake of the Ferryman','water'),('d4','A drunken brawl','tavern'),('d5','The crystal casket','chest'),('d6','The Crypt of the Poetic Fiend','casket'),('d7','The GNURLBASH spell','stars'),
    ('d8','The bowl of sago','pond'),('d9','The well of your left leg','well'),('d10','The stake','person'),('d11','The coffin','casket'),('d12','The fog','dark')]
group('z_',72.0,18.4,1.0,1.0,[(k,n,((3.4+3.2*math.cos(2*math.pi*i/10-math.pi/2)) if k!='d12' else 3.4,(3.4+3.0*math.sin(2*math.pi*i/10-math.pi/2)) if k!='d12' else 3.4),kd,[k]) for i,(k,n,kd) in enumerate(DZ)])
# ---------------- Demondim Isle
group('d_',1.0,35.0,1.45,1.45,[
 ('reef','The reefs across the western inlet',(0.0,10.0),'rocks',[23,53,63]),
 ('sinlet','The southern inlet of the sea serpent',(6.0,12.6),'water',[33]),
 ('shore','The rocky shore',(2.6,11.2),'shore',[21,73]),
 ('valley','The dead-end valley',(6.0,9.6),'valley',[38,86,92]),
 ('climb','The cliff below the crack of a cave',(6.0,8.1),'slope',[131,25]),
 ('fis','The fork in the fissure, and the diagram',(6.0,6.6),'cave',[48]),
 ('nw','The cavern of stalactites (north-west)',(3.6,5.0),'cave',[27]),
 ('ne','The large cavern (north-east)',(8.4,5.0),'cave',[66,151,28]),
 ('shaft','The fungus over the shaft',(8.4,2.8),'pit',[36]),
 ('lava','The lava pool',(10.8,3.4),'sulph',[55]),
 ('arena','The arena of the Demondim',(11.4,6.8),'arena',[34,58,71,45,148,141,143,103]),
 ('mouth','The cave mouth in the cliff face',(1.2,4.6),'cave',[32]),
 ('north','The sandy shore and the rowboat',(1.2,1.0),'shore',[68]),
 ('crater','Vulcan\u2019s crater',(1.2,8.0),'sulph',[107,29,144]),
])
# ---------------- Shipwreck Isle
group('s_',22.4,35.0,1.45,1.45,[
 ('beach','The white sand beach',(0.0,6.0),'shore',[39,159]),
 ('mansion','The mansion by the shore',(-0.6,9.6),'bighouse',[51,96,78]),
 ('castle','The castle on the hill, a haunted ruin',(5.0,1.2),'ruin',[61,126,84,173]),
 ('farm','The farm',(5.2,4.7),'barn',[112,132,140,123]),
 ('village','The village, really a pigsty',(9.6,5.6),'pig',[65,76]),
 ('cottage','The cottage with a moat',(9.6,9.2),'house',[120,87]),
 ('well','The well beyond the quicksand',(2.4,2.6),'well',[97,41,56]),
 ('lake','The still, dark lake',(9.4,1.6),'water',[88,46,69,43,59,42,75]),
 ('cell','The darkened cell',(3.0,11.8),'jail',[114]),
])
# ---------------- the cottage (Plan 2)
group('c_',39.6,35.6,1.9,1.9,[
 ('106','106: the kitchens',(0.4,2.6),'hkitchen',[106]),
 ('149','149: the dining room',(2.4,0.8),'htable',[149,174]),
 ('138','138: the living room',(6.0,0.8),'roomx',[138]),
 ('110','110: the glass cases',(4.2,2.0),'hdark',[110,198,180,190]),
 ('136','136: the study',(2.4,3.2),'hbooks',[136,158,195]),
 ('80','80: the Amazons\u2019 hall',(4.9,3.2),'hhall',[80]),
 ('89','89: the blue temple',(6.6,3.2),'haltar',[89,176,130]),
 ('152','152: the loo',(1.2,5.0),'room',[152]),
 ('146','146: the cloakroom',(2.2,5.0),'room',[146]),
 ('160','160: the marble hall',(3.6,5.0),'hhall',[160]),
 ('104','104: the fuel store',(7.2,5.2),'hstore',[104,94]),
 ('up','Upstairs (98): the King\u2019s Bedchamber',(5.8,4.2),'hbed',[98,197]),
])
# ---------------- Maiden Call
group('n_',58.6,35.0,1.45,1.45,[
 ('shore','The harbor, and the singing',(4.0,10.0),'jetty',[111,116]),
 ('south','The south coast',(4.0,7.6),'shore',[127]),
 ('north','The trees of the two little birds (north)',(4.0,2.4),'woods',[81,99,157,181]),
 ('west','The western coast and the black boat',(0.4,5.0),'boat',[93]),
 ('rock','A tiny rock in the fog, not on the chart',(0.4,1.0),'rocks',[166]),
 ('east','The great stone head (east)',(8.0,5.0),'statue',[170,178,186,202]),
])
# ---------------- Lost Island
group('l_',74.6,35.0,1.5,1.5,[
 ('corr','The giant corridor of green arrows',(0.0,2.0),'hhall',[153]),
 ('left','The left-hand tunnel',(0.0,4.6),'hdark',[119]),
 ('dark','The magical darkness',(2.8,5.6),'dark',[192,187]),
 ('plain','The grassy plain and the pyramid',(3.8,1.0),'temple',[196]),
 ('crypt','The crypt in the pyramid',(6.6,1.0),'casket',[203]),
])
# ---------------- Dragon Island
group('r_',3.6,58.0,1.5,1.5,[
 ('dwarves','The cavern of the dwarven miners',(2.2,6.0),'bones',[199]),
 ('manure','The cavern of monster manure',(5.2,6.0),'cave',[162,154]),
 ('gold','The mined cavern of gold nuggets',(5.2,3.4),'cave',[183]),
 ('dead','The dead end of the rainbow rhyme',(7.8,4.2),'cave',[177]),
 ('thern','The propped cavern of the Rock Thern',(0.0,4.0),'cave',[169]),
 ('echo','The cavern that whispers \u2018Go back\u2019',(0.0,1.6),'cave',[191]),
 ('rex','The Tyrannosaurus cavern',(2.8,0.2),'beast',[101]),
 ('moss','The cavern of apple-mint moss',(5.4,0.2),'fungus',[115,156]),
 ('egg','The crystalline cavern of the egg',(8.0,1.0),'crystal',[83,108,121,134,164,175,188]),
])
# ---------------- Skull Island
group('k_',22.4,58.0,1.5,1.5,[
 ('rocks','The twisted rock formations',(0.0,2.0),'rocks',[117,172]),
 ('cave','The cave that smells of old socks',(2.8,2.0),'cave',[124]),
 ('snake','The sleepy snake\u2019s cave (right-hand tunnel)',(5.6,0.6),'cave',[167,193]),
 ('cyclops','The lair of the Cyclops (left-hand tunnel)',(5.6,3.6),'cave',[189,184]),
])
# ---------------- the Five Fingers: the islands with more than a beach
group('f_',37.6,58.0,1.5,1.5,[
 ('well','85: the old well in the north-west',(0.0,1.0),'well',[129,201]),
 ('fort','79: the ring fort and the Hydra',(4.0,0.0),'stonering',[179,168]),
 ('tri','79: the trilithon and its blue light',(4.0,2.6),'stones',[91,185]),
])
JUMPS={('30','40'),('92','34'),('68','34'),('103','at12'),('185','at79'),('195','at137'),('182','114'),('132','114'),('138','114'),('174','114'),('190','114'),('93','166'),('166','at118')}
for t in ['51','112','65','120','97','88']: JUMPS.add(('173',t))
FORCE_JUMPS=set(JUMPS)
import json as _j
_SP=_j.load(open('/tmp/dm/gq4.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W or (a,b) in JUMPS: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
CHAIN={}
FING=['o_f85','o_f102','o_f79','o_f142','o_f147']
def seaway(a,b):
    """sailing: every island is reached from the Argo at sea; the Five Fingers through the channel among them"""
    def leg(x): return [x,'o_hub'] if x in FING else [x]
    if a=='o_sea': return ['o_sea']+list(reversed(leg(b)))
    if b=='o_sea': return leg(a)+['o_sea']
    if a in FING and b in FING: return [a,'o_hub',b]
    return leg(a)+['o_sea']+list(reversed(leg(b)))
def argo_route(a,b):
    """below decks: from a room's door along the corridor to another room's door"""
    def door(k):
        r=k[2:]
        if r=='room': return 'a_corr'
        if r in ROOMX: return 'a_d'+r
        return k
    pos=lambda k: (POINTS[k] if k in POINTS else P[k][1:3])[0]
    if a in ('a_deck',) or b in ('a_deck',):
        o=b if a=='a_deck' else a; s={'a_5':['a_5','a_s5','a_deck'],'a_11':['a_11','a_s11','a_deck']}.get(o)
        if s: return s if a==o else list(reversed(s))
        r=['a_deck','a_s5']+argo_route('a_5',o)
        return r if a=='a_deck' else list(reversed(r))
    da,db=door(a),door(b)
    stops=sorted([k for k in list(POINTS)+['a_corr'] if (k.startswith('a_d') or k=='a_corr') and min(pos(da),pos(db))<pos(k)<max(pos(da),pos(db))],key=pos)
    if pos(da)>pos(db): stops=list(reversed(stops))
    seq=[a]+([da] if da!=a else [])+stops+([db] if db!=b else [])+[b]
    out=[]
    for x in seq:
        if not out or out[-1]!=x: out.append(x)
    return out
CH_={('n_north','n_shore'):['n_north','n_west','n_shore'],('k_cyclops','k_snake'):['k_cyclops','k_cave','k_snake'],('l_left','l_plain'):['l_left','l_corr','l_plain'],
 ('c_160','c_up'):['c_160','c_80','c_up']}
for a,b in sorted(_IN):
    if a.startswith('o_') and b.startswith('o_'): CHAIN[(a,b)]=seaway(a,b)
    elif a.startswith('a_'): r=argo_route(a,b); CHAIN[(a,b)]=r if r else [a,b]
    elif (a,b) in CH_: CHAIN[(a,b)]=CH_[(a,b)]
ROADS=[]
for a,b in sorted(_IN):
    k='sail' if a.startswith('o_') else 'road' if a[:2] in ('d_','s_','n_','r_','k_','f_','m_') else 'lane'
    ROADS.append(('',CHAIN.get((a,b),[a,b]),k))
DEDUP_STRETCH=True
WALK_EXITS=[list(x) for x in sorted(_EX)]
LANDLOCK=False
LAKES=[]
RIVERS=[]
RAVINES=[]
REGIONS=[]
REGION_LABELS=[('The Sea Chart',6.0,27.4,0,'o_ce2')]
LABEL_OFF=24
LABEL_POS={'o_dem':(0,-24,'middle'),'a_5':(-14,6,'end'),'a_corr':(16,-12,'start'),'z_d12':(0,30,'middle'),'c_136':(-16,6,'end'),'c_80':(0,-18,'middle'),'c_152':(-14,6,'end'),'c_146':(0,-18,'middle'),'c_160':(0,30,'middle'),'r_thern':(0,30,'middle'),'k_rocks':(0,30,'middle'),'r_dead':(0,-22,'middle'),'c_up':(16,6,'start')}
EXTENT=[(90.0,72.0)]
_TT={'a_':'The Argo: Plan 1 below decks, and the upper deck','m_':'Avalon','z_':'The Dreamtime','d_':'Demondim Isle','s_':'Shipwreck Island, with Jason','c_':'The cottage: Plan 2 (Section 160)','n_':'Maiden Call',
 'l_':'Lost Island, behind the great wall','r_':'The caves of Dragon Island','k_':'Skull Island','f_':'The Five Fingers: the islands of 85 and 79'}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]+[v[0] for k,v in POINTS.items() if k.startswith(_p_)]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]+[v[1] for k,v in POINTS.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-2.2,2),round(min(_ys)-1.6,2),round(max(_xs)+2.4,2),round(max(_ys)+1.3,2),_t,_p_))
GRID_PRE=('a_','c_','l_')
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
    build_secs('gq4')
    print('places',len(P),'inside',len(_IN),'exits',len(_EX))
    for i in INSETS: print(' inset',i[:4],i[5])

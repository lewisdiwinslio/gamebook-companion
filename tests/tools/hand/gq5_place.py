# Kingdom of Horror (GrailQuest 5), laid out from the book's own maps and directions: the Map of Fairy Kingdom
# (page 217: World's Edge to the north, the Mountains of Madness in the north-west, the Great Stones and Tingletaste
# Lake in the middle, the Undine Flow from the mountains past Ravendark Lake to Scroghollow City in the east, the
# Witchwood in the north-east, the Giant's Wall along the south), the City Plan of Scroghollow (page 219), the plan
# of the Giant's Dance (page 221), and every direction the Wilderness sections give. North up. Avalon: Merlin's new
# house on Llaldoggogwent Tor, and the Roman road on Salisbury Plain.
TITLE='Kingdom of Horror'
import math
STYLE='island'
_cw,_ch=76.4,42.0
COAST=[(x,-1.2) for x in range(-1,77,4)]+[(_cw+1.2,y) for y in range(-1,43,4)]+[(x,_ch+1.2) for x in range(77,-1,-4)]+[(-1.2,y) for y in range(43,-1,-4)]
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
# ---------------- the Fairy Kingdom (the map on page 217, 1 unit = about a hundredth of its width, times 3.2)
FX,FY,FS=0.0,0.0,3.2
group('f_',FX,FY,FS,FS,[
 ('edge','The World\u2019s Edge',(6.2,0.9),'chasm',[87,147]),
 ('19','Wilderness: the Barbarians\u2019 ride',(6.6,1.7),'bush',[19,65]),
 ('11','Wilderness: hungry going',(6.3,2.35),'bush',[11]),
 ('ring','The Great Stones: the megalithic ring',(6.3,3.05),'stonering',[58]),
 ('48','Desert dunes',(5.3,2.45),'hill',[48]),
 ('35','The bog',(7.3,2.4),'pondsm',[35]),
 ('24','The metal cube',(7.4,3.05),'mark',[24,94,89]),
 ('67','Ben the Warrior Dwarf on his rock',(7.25,3.75),'boulder',[67,36,42]),
 ('17','The Sand Dragon\u2019s tracks',(6.3,3.75),'beast',[17]),
 ('34','The Sand Dragon\u2019s lair',(5.75,4.05),'cave',[34]),
 ('80','The giant anthill',(5.3,3.7),'hill',[80,74,49]),
 ('92','Wilderness: the Vron pack (west)',(5.25,3.05),'bush',[92]),
 ('103','The Sage on the basalt pillar',(4.3,2.05),'spire',[103,27,30,12,25,44,57,69,84]),
 ('13','The Mountains of Madness',(2.4,2.5),'hill',[13]),
 ('73','The scorpion',(3.6,3.25),'bush',[73]),
 ('32','The wolf in the shrub',(3.3,4.15),'bush',[32]),
 ('20','The Wolf\u2019s lair',(3.85,4.4),'den',[20]),
 ('lake','Tingletaste Lake: the salt flats',(6.4,4.55),'pond',[38,82,96]),
 ('47','The Vron pack (south-east)',(7.6,4.45),'bush',[47]),
 ('116','The Vron pack (north-east)',(8.05,2.3),'bush',[116]),
 ('59','Rocky ground',(8.6,3.55),'rocks',[59]),
 ('71','Wilderness: much the same',(9.55,3.25),'bush',[71]),
 ('29','The Witchwood notice',(9.9,2.45),'sign',[29]),
 ('wood','The Witchwood',(10.6,1.55),'woods',[45]),
 ('witch','The witches\u2019 clearing',(8.7,1.5),'bigtree',[78,97]),
 ('76','The walled city, with no way in',(10.6,4.25),'hall',[76]),
 ('53','The Undine Flow: the north bank',(5.6,5.35),'shore',[53]),
 ('39','On the raft: the narrows',(7.6,5.55),'sail',[39,77]),
 ('91','The fishing nets under the bridge',(10.9,5.45),'bridge',[91]),
 ('101','The waterfall over the edge of the world',(12.5,5.6),'whirl',[101]),
 ('40','The Undine Flow: the south bank',(5.3,6.05),'shore',[40]),
 ('81','The south bank, below the city',(8.7,6.1),'shore',[81]),
 ('99','The Giant\u2019s Wall',(5.7,6.8),'mark',[99]),
 ('54','The toll bridge',(9.6,5.85),'bridge',[54]),
 ('64','Ravendark Lake: the ferry',(3.4,5.85),'boat',[64,108]),
 ('isle','The island in Ravendark Lake: the tower',(2.6,6.45),'tower',[114,86,106,88]),
])
# small hand nudges (under a third of a step) that untangle the Wilderness trails: nudge_fk.json
import json as _jn
for _k,(_x,_y) in _jn.load(open(__file__.rsplit('/',1)[0]+'/nudge_fk.json')).items():
    _n,_,_,_kd,_ss=P[_k]; P[_k]=(_n,round(_x*FS,3),round(_y*FS,3),_kd,_ss)
RIVERS=[([(2.75*FS,4.7*FS),(3.4*FS,5.45*FS),(5.4*FS,5.6*FS),(7.0*FS,5.65*FS),(8.6*FS,5.55*FS),(10.9*FS,5.55*FS),(12.6*FS,5.65*FS)],0.35)]
LAKES=[[(5.7*FS,4.3*FS),(6.4*FS,4.15*FS),(7.1*FS,4.35*FS),(7.0*FS,4.85*FS),(6.3*FS,4.95*FS),(5.75*FS,4.8*FS)],
       [(2.0*FS,5.6*FS),(3.0*FS,5.45*FS),(3.9*FS,5.7*FS),(3.6*FS,6.6*FS),(2.6*FS,6.85*FS),(1.9*FS,6.4*FS)]]
# ---------------- Avalon: Merlin's new house on the Tor, and the Roman road on Salisbury Plain
AX,AY,AS=46.0,1.6,2.0
group('m_',AX,AY,AS,AS,[
 ('call','Merlin calling: the Net Spell',(0.0,0.0),'whirl',['start',1,2]),
 ('hamper','The wrecked room with the wicker hamper',(0.0,2.2),'roomx',[3,23,46,75,55,60,33]),
 ('door','The broken door',(2.6,2.2),'gate',[66]),
 ('plat','The plateau, and the path down the Tor',(2.6,4.4),'hill',[83,7]),
 ('inside','Merlin\u2019s house, put to rights',(0.0,4.4),'roomx',[28]),
])
SX,SY,SS=46.0,14.4,2.0
group('a_',SX,SY,SS,SS,[
 ('gorge','The gorge, and the rockfall',(3.0,0.0),'chasm',[41,79]),
 ('4','The Roman road north: the beggar',(3.0,1.6),'person',[4,63]),
 ('fork','The fork in the road, and the gibbet',(3.0,3.2),'cross',[50,10,18,150]),
 ('37','The road ends in a cattle track',(4.4,4.6),'track',[37]),
 ('cows','The herd of cows',(5.4,5.8),'barn',[21,100,140]),
 ('70','The peasants with pitchforks',(1.4,4.9),'village',[70]),
 ('111','The signpost in code',(0.6,5.8),'sign',[111]),
])
GX,GY,GS=26.0,26.0,2.0
group('g_',GX,GY,GS,GS,[
 ('5','5: Camilla\u2019s stone',(3.0,0.0),'stones',[5,52,68,31,90,61]),
 ('16','16: the Slaughter Stone',(3.0,1.7),'stones',[16,8,128]),
 ('15','15: a mound (west)',(0.8,3.4),'hill',[15,51]),
 ('56','56: the trilithon Gateway',(3.0,3.4),'arch',[56,132,144]),
 ('72','72: the altar',(3.0,4.7),'table',[72,120,6,43]),
 ('26','26: a mound (south-east)',(5.2,5.0),'hill',[26,62]),
 ('c15','The chamber under the mound of 51',(0.8,6.4),'chamber',[105,135,22]),
 ('c26','The chamber under the mound of 62',(5.2,6.9),'chamber',[95,156,9]),
])
# ---------------- Scroghollow City (the City Plan on page 219)
CX,CY,CS=0.0,24.4,1.6
group('c_',CX,CY,CS,CS,[
 ('104','104: the Municipal Music Hall',(2.2,0.6),'hallx',[104,139,122,151,159]),
 ('115','115: the Municipal Museum',(1.6,2.4),'guild',[115,155,164]),
 ('130','130: a quiet tavern',(5.0,2.6),'tavern',[130]),
 ('127','127: the boatyard',(4.2,3.9),'store',[127,162,131,146,170,175]),
 ('93','93: the Guard Tower (north)',(6.6,3.9),'tower',[93,107,119]),
 ('121','121: the Police Station',(8.6,0.5),'jail',[121,143,154]),
 ('142','142: Blagwort Keep',(7.6,2.0),'hall',[142,163,166,179,167]),
 ('102','102: the temple of Dackworth',(10.2,1.0),'temple',[102,133,110,158,141,161,177]),
 ('124','124: the barracks',(12.2,2.3),'bighouse',[124]),
 ('98','98: the shoe workshop (north)',(9.6,3.6),'shop',[98,109,117,123,113]),
 ('85','85: the bridge',(6.2,5.4),'bridge',[85]),
 ('136','136: the boatyard, closed',(4.4,6.6),'store',[136]),
 ('145','145: the Guard Tower (south)',(6.4,6.6),'tower',[145,134,126]),
 ('112','112: a merry tavern',(5.2,7.8),'tavern',[112,137,149,152]),
 ('118','118: the shoe workshop (south)',(9.4,7.2),'shop',[118,148,125]),
 ('157','157: the canteen',(1.6,8.4),'bighouse',[157]),
 ('153','153: Blogwort Keep',(7.6,8.6),'hall',[153,173,165,169,172,176,178,181,168,174,171]),
 ('138','138: the end of the street',(11.6,8.8),'square',[138,129,160,180]),
])
# streets: the north sector's ring road and the south sector's long street, joined by the bridge
for n,(x,y) in {'cN1':(3.4,1.6),'cN2':(6.2,1.4),'cN3':(9.0,1.9),'cN4':(11.2,2.9),'cN5':(8.2,3.1),'cN6':(6.2,3.2),'cN7':(3.2,3.0),'cS1':(6.2,6.0),'cS2':(3.2,7.2),'cS3':(6.4,7.6),'cS4':(9.6,8.0)}.items(): pt('c_'+n,CX,CY,CS,CS,x,y)
CSTREET={'c_cN1':['c_cN2','c_cN7','c_104','c_115'],'c_cN2':['c_cN1','c_cN3','c_cN6','c_121','c_142'],'c_cN3':['c_cN2','c_cN4','c_102'],'c_cN4':['c_cN3','c_cN5','c_124'],'c_cN5':['c_cN4','c_cN6','c_98'],
  'c_cN6':['c_cN5','c_cN7','c_cN2','c_93','c_85'],'c_cN7':['c_cN6','c_cN1','c_130','c_127'],'c_85':['c_cN6','c_cS1'],'c_cS1':['c_85','c_cS2','c_cS3','c_145','c_136'],'c_cS2':['c_cS1','c_157','c_112'],'c_cS3':['c_cS1','c_cS4','c_153'],'c_cS4':['c_cS3','c_118','c_138']}
# ---------------- Merlin's House by the die, and the Dreamtime
HX,HY,HS=42.0,30.4,2.6
group('h_',HX,HY,HS,HS,[
 ('1','1: under the house, in the basalt',(0.0,0.0),'boulder',['mh1']),
 ('2','2: the equipment store',(2.2,0.0),'store',['mh2']),
 ('3','3: the magic store',(4.4,0.0),'crystal',['mh3']),
 ('4','4: the bedroom',(0.0,2.0),'room',['mh4']),
 ('5','5: the wicker room',(2.2,2.0),'roomx',['mh5']),
 ('6','6: through the roof, into the bathroom',(4.4,2.0),'whirl',['mh6']),
])
ZX,ZY,ZS=59.4,29.6,2.3
group('z_',ZX,ZY,ZS,ZS,[('d%d'%i,'Dreamtime %d'%i,((i-2)%4*2.0,(i-2)//4*1.8),k,['d%d'%i]) for i,k in zip(range(2,13),['whirl','boat','tavern','casket','chamber','beast','pond','well','circle','chamber','dark'])])
JUMPS={('28','50'),('22','58'),('132','72'),('144','72'),('88','71'),('89','29'),('89','50'),('89','87'),('89','13'),('147','29'),('147','76'),('147','13'),('147','99'),('147','58'),('101','29'),('101','76'),('101','13'),('101','99'),('101','58'),('45','76'),('45','78'),('45','87'),('35','87')}
for t in ['87','29','76','99','38']:
    for a in ['17','19']: JUMPS.add((a,t))
for a in ['113','123','149','177']: JUMPS.add((a,'85'))
import json as _j, os as _os
_SP=_j.load(open('/tmp/dm/gq5.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
# the Fairy Kingdom shifts: 'retracing your steps will not necessarily return you to the place you have just come from'.
# A Wilderness move whose destination does not lie the way the book points (more than 60 degrees off) is drawn as a shift.
SHIFTS=set()
for a,b,(dx,dy) in _SP.get('dirs',[]):
    if a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if not (A.startswith('f_') and B.startswith('f_')) or A==B: continue
    ax,ay=P[A][1:3]; bx,by=P[B][1:3]; vx,vy=bx-ax,by-ay; L=(vx*vx+vy*vy)**.5; M=(dx*dx+dy*dy)**.5
    lin=bool({A,B}&{'f_edge','f_53','f_13','f_99','f_76'})
    if L and ((vx*dx+vy*dy)/(L*M)<0.5 or (not lin and L/FS>float(_os.environ.get('SHL','2.4')))): SHIFTS.add((a,b))
JUMPS|=SHIFTS
FORCE_JUMPS=set(JUMPS)
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W or (a,b) in JUMPS: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
def street(a,b):
    """the shortest way along the streets of Scroghollow"""
    from collections import deque
    Q=deque([[a]]); seen={a}
    while Q:
        r=Q.popleft()
        if r[-1]==b: return r
        for n in CSTREET.get(r[-1],[])+[k for k,v in CSTREET.items() if r[-1] in v]:
            if n not in seen: seen.add(n); Q.append(r+[n])
    return [a,b]
import os as _os
RAILS={'f_53':[(x,5.2) for x in (3.4,4.2,5.0,5.6,6.2,6.9,7.6,8.4)],'f_edge':[(x,1.05) for x in (3.2,4.3,5.3,6.2,6.9,7.7,8.6,9.6,10.6)],'f_13':[(2.9,y) for y in (2.0,2.5,3.0,3.5,4.0,4.6)]}
for _r,_L in RAILS.items():
    for i,(x,y) in enumerate(_L): pt('%s_r%d'%(_r,i),FX,FY,FS,FS,x,y)
def rail(a,b):
    t,o=(a,b) if a in RAILS else (b,a)
    ox,oy=P[o][1]/FS,P[o][2]/FS; tx,ty=P[t][1]/FS,P[t][2]/FS; L=RAILS[t]; vert=t=='f_13'
    key=lambda i:abs((L[i][1] if vert else L[i][0])-(oy if vert else ox)); ti=lambda i:abs((L[i][1] if vert else L[i][0])-(ty if vert else tx))
    i0=min(range(len(L)),key=key); i1=min(range(len(L)),key=ti); st=1 if i1>=i0 else -1
    r=[o]+['%s_r%d'%(t,i) for i in range(i0,i1+st,st)]+[t]
    return r if o==a else list(reversed(r))
DANCE_RING=[(3.0,1.0),(1.6,2.0),(1.2,3.4),(1.8,4.8),(3.0,5.6),(4.4,5.4),(5.0,4.0),(4.4,2.0)]
for i,(x,y) in enumerate(DANCE_RING): pt('g_ring%d'%i,GX,GY,GS,GS,x,y)
GSTREET={'g_ring%d'%i:['g_ring%d'%((i+1)%len(DANCE_RING))] for i in range(len(DANCE_RING))}
GSTREET.update({'g_5':['g_ring0'],'g_16':['g_ring0'],'g_15':['g_ring2'],'g_c15':['g_15'],'g_26':['g_ring5'],'g_c26':['g_26'],'g_56':['g_ring6','g_ring2'],'g_72':['g_ring4']})
def gpath(a,b):
    from collections import deque
    nb=lambda k:GSTREET.get(k,[])+[x for x,v in GSTREET.items() if k in v]
    Q=deque([[a]]); seen={a}
    while Q:
        r=Q.popleft()
        if r[-1]==b: return r
        for n in nb(r[-1]):
            if n not in seen: seen.add(n); Q.append(r+[n])
    return [a,b]
AROAD={'a_gorge':['a_4'],'a_4':['a_fork'],'a_37':['a_fork','a_cows'],'a_70':['a_fork','a_111']}
def apath(a,b):
    from collections import deque
    nb=lambda k:AROAD.get(k,[])+[x for x,v in AROAD.items() if k in v]
    Q=deque([[a]]); seen={a}
    while Q:
        r=Q.popleft()
        if r[-1]==b: return r
        for n in nb(r[-1]):
            if n not in seen: seen.add(n); Q.append(r+[n])
    return [a,b]
CHAIN={}
for a,b in sorted(_IN):
    if a.startswith('c_'): CHAIN[(a,b)]=street(a,b)
    elif a.startswith('g_'): CHAIN[(a,b)]=gpath(a,b)
    elif a.startswith('a_'): CHAIN[(a,b)]=apath(a,b)
    elif (a in RAILS or b in RAILS) and _os.environ.get('RAIL')=='1': CHAIN[(a,b)]=rail(a,b)
ROADS=[]
for a,b in sorted(_IN):
    k='lane' if a[:2] in ('c_','m_','h_','z_') else 'sail' if {a,b}&{'f_39','f_91','f_101'} or {a,b}=={'f_64','f_isle'} else 'path' if a.startswith('f_') else 'road'
    ROADS.append(('',CHAIN.get((a,b),[a,b]),k))
DEDUP_STRETCH=True
WALK_EXITS=[list(x) for x in sorted(_EX)]
LANDLOCK=False
RAVINES=[]
F_=lambda L:[(x*FS,y*FS) for x,y in L]
REGIONS=[('rift',F_([(1.2,-0.2),(13.2,-0.2),(13.2,0.85),(1.2,0.85)])),
 ('peaks',F_([(1.2,0.85),(2.75,0.85),(2.75,4.9),(1.2,5.2)])),
 ('woods',F_([(9.4,0.85),(12.6,0.85),(12.6,2.2),(11.0,2.3),(9.6,1.9)])),
 ('sand',F_([(4.6,2.0),(6.0,2.0),(6.2,2.8),(4.8,2.9)])),
 ('scrub',F_([(2.75,0.85),(9.4,0.85),(9.6,1.9),(11.0,2.3),(12.6,2.2),(12.6,5.1),(2.75,5.1)])),
 ('grass',F_([(1.2,5.2),(2.75,5.1),(12.6,5.1),(12.6,7.3),(1.2,7.3)]))]
REGION_LABELS=[('The Fairy Kingdom: the Wilderness of Karn',8.4*FS,0.6*FS,0,'f_edge')]
LABEL_OFF=24
LABEL_POS={'h_6':(0,30,'middle'),'h_5':(0,-22,'middle'),'a_37':(16,6,'start'),'a_70':(-16,6,'end')}
EXTENT=[(76.0,41.0)]
_TT={'m_':'Avalon: Merlin\u2019s new house on Llaldoggogwent Tor','a_':'Avalon: the Roman road on Salisbury Plain','g_':'The Giant\u2019s Dance (the plan on page 221)','c_':'Scroghollow City (the City Plan on page 219)','h_':'Merlin\u2019s House, by the die','z_':'The Dreamtime'}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]+[v[0] for k,v in POINTS.items() if k.startswith(_p_)]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]+[v[1] for k,v in POINTS.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-2.2,2),round(min(_ys)-1.6,2),round(max(_xs)+2.8,2),round(max(_ys)+1.8,2),_t,_p_))
GRID_PRE=('m_','h_')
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
    build_secs('gq5')
    print('places',len(P),'inside',len(_IN),'exits',len(_EX))
    for i in INSETS: print(' inset',i[:4],i[5])
    import itertools
    def segs():
        for _,ch,_k in ROADS:
            pts=[(POINTS[p] if p in POINTS else P[p][1:3]) for p in ch]
            for i in range(len(pts)-1): yield (ch[i],ch[i+1],pts[i],pts[i+1])
    def X(p1,p2,p3,p4):
        d=lambda a,b,c:(c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0])
        return d(p3,p4,p1)*d(p3,p4,p2)<0 and d(p1,p2,p3)*d(p1,p2,p4)<0
    S2=list({tuple(sorted((a,b))):(a,b,p,q) for a,b,p,q in segs()}.values())
    n=0
    for s,t in itertools.combinations(S2,2):
        if {s[0],s[1]}&{t[0],t[1]}: continue
        if X(s[2],s[3],t[2],t[3]): n+=1; print('X',s[0],s[1],'|',t[0],t[1])
    print('crossings',n,'shifts',len(SHIFTS))

# Moonrunner, laid out from the book's own text, north up.
# Blackhaven stands on the Border River in the Badlands. The river comes down from the north past Penkhull and the ruin
# of Hope's End, runs along the east side of the city past the docklands (the Last Octopus, Hook Lane, the Muddslamp
# Fishmarket by Angmellyn Bridge) and bends west under the city's south side, where Southgate Bridge crosses it to the
# Wayside Shrine of Belthegor. Weathern Mill stands on a low hill over the shanty town on the city's southern edge;
# Sanger's Beacon, the highest part of the city, is a grassy hill. Penkhull lies four kilometres north of the city
# ("you head north out of the city"); Hope's End is a desolate spot six kilometres from Penkhull along the river, and
# the road to Royal Lendle (whose East Gate you reach three days later) runs west across the desert.
# Plans show the streets of Blackhaven, the Last Octopus with the temple beneath it, the Rohmer Theatre, Craven Asylum,
# Meinster Cemetery and its tomb, Weathern Mill, Penkhull, and the Tower of Inquisition at Hope's End.
# Moves between places in one plan that are not next to each other run along its streets, through the junction drawn
# for them, so no two roads cross.
TITLE='Moonrunner'
STYLE='island'
FLOURISH=False
U=62
PAD=0.6
REACH_LIM=24
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
def group(pre,ox,oy,sx,sy,rows):
    for k,nm,(x,y),kd,ss in rows: pl(pre+k,nm,round(ox+x*sx,3),round(oy+y*sy,3),kd,S(ss))
POINTS={}
def pt(name,ox,oy,sx,sy,x,y): POINTS[name]=(round(ox+x*sx,3),round(oy+y*sy,3))
# ---------------- the Badlands (main map): Hope's End to the north, the road west to Royal Lendle
group('o_',0.0,0.0,1.0,1.0,[
 ('lendle','The East Gate of Royal Lendle',(2.4,40.0),'gate','99'),
 ('patrol','The rise where the Gallantarian patrol waits',(8.4,25.0),'hill','169 388 240 310 372 267'),
 ('trek','The road west out of Penkhull',(13.0,10.0),'road','342'),
 ('sludge','The sludge pits below Hope\u2019s End',(48.0,20.0),'slime','164'),
 ('hill','The road below the hill, a kilometre from Hope\u2019s End',(54.0,20.4),'hill','19 280'),
 ('rocks','The rocks on the hillside',(60.4,19.8),'rocks','215'),
])
# ---------------- Hope's End: the plain, the supply enclosure and the Tower of Inquisition
HX,HY,HS=47.0,2.0,1.8
group('h_',HX,HY,HS,HS,[
 ('plain','The plain before the tower, among the Zombie slaves',(5.0,7.0),'sand','29 298 265 69 59 103 349 224'),
 ('tort','The torture chamber over the spike-filled pit',(0.6,6.0),'htort','153'),
 ('encl','The supply enclosure',(9.4,5.8),'store','90 325'),
 ('gates','The two gates into the tower',(5.0,4.6),'gate','132'),
 ('hall','The great hall of the Cabal',(2.6,3.0),'hhall','114 83 304 237 105 122'),
 ('balc','The balcony and the Ethereal Projector',(2.6,0.6),'platform','208 249 300 335 67 242 257 356 273 217 321 188'),
 ('court','The courtyard of the magic circle',(7.6,3.0),'circle','199 400'),
 ('yard','The small courtyard and the horses',(0.0,1.6),'court','30 147'),
])
# ---------------- Penkhull: the square with its bonfire and bell-tower, three houses round it, the stone hut outside
KX,KY,KS=21.0,2.6,1.8
group('k_',KX,KY,KS,KS,[
 ('square','The square and the bonfire',(4.6,3.6),'plaza','369 21 88 244'),
 ('tower','The bell-tower',(4.6,0.6),'bell','397 381'),
 ('red','The house with the red cross',(1.0,1.6),'house','48'),
 ('kris','Kriswell the Moneylender\u2019s',(8.2,1.6),'house','286 317 327 259'),
 ('rose','The door with the rose-shaped handle',(1.0,5.6),'door','158 65 101'),
 ('chamb','The chamber of the Cabal',(0.0,7.8),'htable','272 76'),
 ('hut','The stone hut outside the village',(8.6,6.8),'hut','35 118 129 234 181'),
])
# ---------------- Blackhaven: the streets, laid out as a plan of blocks; the river runs down the east side
BX,BY,BS=2.0,50.0,2.0
group('b_',BX,BY,BS,BS,[
 ('attic','Silas Entador\u2019s attic',(3.2,0.0),'roomx','87 167 379 268'),
 ('malt','Malt Lane: the tenement stairs',(5.8,1.2),'house','207 184 353 146 297 239 324 9 46 398'),
 ('guard','The Guard Post: Marshal Bennet\u2019s room',(9.0,1.0),'tower','start 1 12 33 55 319 189 149 107 360 223 124 278 336 80'),
 ('street','The street below the Guard Post',(12.0,1.0),'road','377 252 292 328'),
 ('carr','Aboard the black carriage',(16.8,0.6),'cart','68 115 211 266 163 396 346 137 89 180'),
 ('chase','The chase through the night streets',(16.0,4.0),'alley','41 236 60 143 20 5 155 281 195'),
 ('priest','Priestsgate: Alcham Lugosh\u2019s door',(0.0,3.6),'door','64 97'),
 ('pit','The drowning pit beneath Lugosh\u2019s door',(-1.2,5.4),'pitx','6 140 391 170 256'),
 ('cross','The Cross Keys square',(11.4,4.2),'square','301 383 121'),
 ('horror','Gustav Hollmann\u2019s Chamber of Horrors',(8.0,4.2),'hall','10 341 130 78 154 106 50 198 314 295 269'),
 ('kien','Kiennar\u2019s Curiosity Shop, near Newham Market',(3.6,8.4),'shop','340 258 109 235 288 221 367'),
 ('beacon','Sanger\u2019s Beacon, the obelisk on the hill',(0.0,7.6),'spire','380 112 15 138 299 279 91 43 62 182'),
 ('gallows','Gallows Square',(8.0,7.8),'square','245 14 37 329 26 148 359 395 263 160 204 371 110'),
 ('fingers','The Three Broken Fingers',(12.4,7.6),'tavern','61 11 390 72 174'),
 ('queen','The slum on Queen Street',(12.4,11.2),'mudhut','85'),
 ('hook','Hook Lane in the docklands',(20.0,7.4),'alley','86 173 307 331 194 290 345 131'),
 ('search','Carter Street, Dog Lane and Wayland Court',(20.6,2.4),'alley','73'),
 ('docks','The docklands by the Last Octopus',(21.0,4.6),'jetty','57 23 2 44 205 309 363'),
 ('asylum','Craven Asylum',(1.6,0.0),'jail','393 332 382 183'),
 ('mill','Weathern Mill on its hill above the shanty town',(16.4,14.6),'ruin','93 320 150'),
 ('cem','The gates of Meinster Cemetery',(-0.8,10.6),'gate','28 374 364 315 186 151 303'),
 ('dead','The dead-end alley and the manhole',(21.4,9.0),'manhole','357'),
 ('sewer','The sewers beneath the docklands',(21.4,11.0),'sewer','378 144 156'),
 ('harbour','Harbour Row: Professor Van Heldenghast\u2019s lodgings',(16.0,11.0),'house','200 75'),
 ('temple','The disused temple by Angmellyn Bridge',(20.2,13.6),'temple','139 74 178 95 231 306 366 40 25 283 125'),
 ('divil','Divil\u2019s Lane: the Necromancer\u2019s door',(3.2,14.2),'door','344 176'),
 ('sanct','Mawn Pretoragus\u2019s sanctum',(3.2,16.4),'necro','284 228 190 134'),
 ('dexter','Dexter Street',(0.0,16.4),'road','53'),
 ('gaol','The ruins of the Olde Gaol',(8.0,11.2),'jail','385 305 22 66 254 322 127 222 294 81'),
 ('south','Southgate Bridge',(10.2,14.4),'bridge','334'),
 ('shrine','The Wayside Shrine of Belthegor',(10.2,16.6),'ruin','210 358 159 323 31 248'),
])
# the street plan: four streets across and five down; every place opens on to one junction
COLS=[1.6,5.8,10.2,14.4,18.4]; ROWS=[2.6,5.8,9.6,12.8]
GJ={}
for ci,x in enumerate(COLS):
    for ri,y in enumerate(ROWS):
        if (ci,ri) in ((4,3),): continue
        GJ[(ci,ri)]=f'g{ci}{ri}'; pt(f'g{ci}{ri}',BX,BY,BS,BS,x,y)
DOOR={'b_attic':None,'b_malt':(1,0),'b_guard':(2,0),'b_street':(3,0),'b_carr':(4,0),'b_chase':(4,1),'b_priest':(0,1),'b_pit':None,'b_cross':(2,1),'b_horror':(2,1),
 'b_kien':(1,2),'b_beacon':(0,2),'b_gallows':(2,2),'b_fingers':(3,2),'b_queen':(3,3),'b_hook':(4,2),'b_search':(4,0),'b_dead':None,'b_sewer':None,'b_harbour':(4,2),
 'b_temple':None,'b_divil':(1,3),'b_docks':(4,1),'b_asylum':(0,0),'b_mill':(3,3),'b_cem':(0,3),'b_sanct':None,'b_dexter':None,'b_gaol':(2,3),'b_south':(2,3),'b_shrine':None}
NEARB={('b_attic','b_malt'),('b_pit','b_priest'),('b_dead','b_hook'),('b_dead','b_sewer'),('b_divil','b_sanct'),('b_dexter','b_divil'),('b_shrine','b_south'),
 ('b_guard','b_street'),('b_carr','b_street'),('b_harbour','b_temple'),('b_sewer','b_temple')}
OWNER={'b_attic':'b_malt','b_pit':'b_priest','b_dead':'b_hook','b_sewer':'b_hook','b_sanct':'b_divil','b_dexter':'b_divil','b_shrine':'b_south','b_temple':'b_harbour'}
def _sp(a,b):
    import heapq
    nb=lambda k:[(k[0]+dx,k[1]+dy) for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)) if (k[0]+dx,k[1]+dy) in GJ]
    D={a:0}; pr={}; q=[(0,a)]
    while q:
        d,k=heapq.heappop(q)
        if k==b: break
        for n in nb(k):
            nd=d+abs(COLS[n[0]]-COLS[k[0]])+abs(ROWS[n[1]]-ROWS[k[1]])
            if nd<D.get(n,1e9): D[n]=nd; pr[n]=k; heapq.heappush(q,(nd,n))
    out=[b]
    while out[-1]!=a: out.append(pr[out[-1]])
    return [GJ[k] for k in reversed(out)]
def city_route(a,b):
    ra=[a]; rb=[b]
    while DOOR.get(ra[-1]) is None: ra.append(OWNER[ra[-1]])
    while DOOR.get(rb[-1]) is None: rb.append(OWNER[rb[-1]])
    return ra+_sp(DOOR[ra[-1]],DOOR[rb[-1]])+list(reversed(rb))
# ---------------- the Last Octopus on the wharf, and the temple of the Rosy Chalice beneath it
TX,TY,TS=49.0,24.0,1.8
group('t_',TX,TY,TS,TS,[
 ('alley','The alleyway near the Last Octopus',(5.6,0.0),'alley','343 34 250 185 375 119 227'),
 ('tav','The Last Octopus',(3.0,2.2),'tavern','399 387 13 145 233 351 168 289 361 135 192 157 177 274 261 212 243 70 330 82 102 311 120'),
 ('out','The street outside the Last Octopus',(0.0,2.2),'road','92 126 392 282'),
 ('wharf','The wharf and the rowing boat',(6.0,4.4),'jetty','197 218 108 384 337 251 52 277 253 376 362 54 219 276 8'),
 ('dark','The darkened tavern at midnight',(1.0,4.6),'roomx','96'),
 ('corr','The secret corridor and the stairs',(1.0,7.0),'stairs','230 206 296 191'),
 ('temple','The temple of the Rosy Chalice',(3.4,8.8),'temple','313 42 63 142 333 116 179'),
])
# ---------------- the Rohmer Theatre in Cross Keys
RX,RY,RS=49.0,46.0,1.8
group('r_',RX,RY,RS,RS,[
 ('side','The side door into the dark',(0.4,0.6),'door','394'),
 ('dark','The pitch-black corridors',(0.4,3.4),'hallx','316 355 166 373'),
 ('pipe','The drainpipe at the back',(7.0,0.6),'mark','213 247'),
 ('props','The room of theatrical props',(7.0,3.0),'roomx','71'),
 ('back','Backstage: the kitchen, the costumes and the office',(5.0,5.8),'hrooms','3 291 339 84'),
 ('stage','The main hall and the stage',(2.0,5.8),'hhall','260 32 271 225 133 51 104 175 94'),
])
# ---------------- Craven Asylum: every door opens off the hall
AX,AY,AS=19.4,21.6,1.6
group('a_',AX,AY,AS,AS,[
 ('office','Maxillon Crabb\u2019s study, past Wipefeet',(0.4,1.4),'hbooks','232 36 152 58 318 348 246 128'),
 ('hall','The hall of five doors',(4.0,3.0),'hallx','18'),
 ('vault','Big Laffs: the inmates\u2019 vault',(7.6,3.0),'hcells','220 203 264 7'),
 ('grave','Fat Maggots: the asylum graveyard',(7.0,5.6),'skull','117'),
 ('trub','Big Trubbull',(0.4,4.4),'door','287 162 365 193 47 77'),
 ('cell','Nosh: Matra Ouspenskaya\u2019s cell',(4.0,5.8),'cellx','275'),
 ('lab','The dark room and the laboratory',(1.4,7.0),'hlab','172 302'),
])
# ---------------- Meinster Cemetery and the tomb below the unmarked grave
CX,CY,CS=19.4,37.2,1.5
group('c_',CX,CY,CS,CS,[
 ('grave','The unmarked grave',(4.6,7.0),'casket','38 98 202 354 161 123 285 113 338'),
 ('north','The room of skeletons behind the north door',(4.6,2.2),'bones','386 56 100'),
 ('west','The little dark room behind the west door',(1.0,4.4),'roomx','17 45 368 347 255 326'),
 ('east','The vault of the Skull of Mora Tao behind the east door',(8.0,4.4),'statue','141 171 196 216 238 270 79'),
 ('sarc','The broken sarcophagus',(8.6,1.0),'casket','226'),
])
pt('jc',CX,CY,CS,CS,4.6,4.4)
# ---------------- Weathern Mill above the shanty town
MX,MY,MS=49.0,64.0,1.7
group('m_',MX,MY,MS,MS,[
 ('ground','The ground floor',(3.2,2.2),'hhay','39'),
 ('loft','The loft',(3.2,0.0),'roomx','201 16 111 214 4 308 350 293 165'),
 ('balc','The balcony and the sails',(6.6,0.0),'platform','370'),
 ('cellar','The cellar and the gargoyle',(0.0,2.2),'statue','389 262 241 229 27'),
])
JUMPS=set()
FORCE_JUMPS=JUMPS
import json as _j
_SP=_j.load(open('/tmp/dm/ff48.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W or (a,b) in JUMPS: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
# the moves between places: straight between neighbours, otherwise along the streets or through the room they pass
CHAIN={}
for a,b in sorted(_IN):
    pre=a[:2]
    if pre=='b_':
        if (a,b) in NEARB or (b,a) in NEARB: continue
        r=city_route(a,b); CHAIN[(a,b)]=r
    elif pre=='k_' and 'k_square' not in (a,b): CHAIN[(a,b)]=[a,'k_square',b]
    elif pre=='a_' and 'a_hall' not in (a,b): CHAIN[(a,b)]=[a,'a_hall',b]
    elif pre=='c_':
        T={'c_north','c_west','c_east'}
        if 'c_sarc' in (a,b): pass
        elif len({a,b}&T)==2: CHAIN[(a,b)]=[a,'jc',b]
        elif len({a,b}&T)==1:
            r=[x for x in (a,b) if x in T][0]; o=[x for x in (a,b) if x not in T][0]
            path=[r,'jc','c_grave']
            CHAIN[(a,b)]=path if a==r else list(reversed(path))
    elif pre=='h_' and {a,b}=={'h_encl','h_tort'}: CHAIN[(a,b)]=[a,'h_plain',b]
    elif pre=='h_' and {a,b}&{'h_hall','h_court'} and 'h_gates' not in (a,b) and {a,b}!={'h_hall','h_balc'} and {a,b}!={'h_hall','h_court'}:
        CHAIN[(a,b)]=[a,'h_gates',b]
    elif pre=='h_' and {a,b}=={'h_hall','h_court'}: CHAIN[(a,b)]=['h_court','h_gates','h_hall']
    elif pre=='m_' and 'm_ground' not in (a,b) and {a,b}!={'m_loft','m_balc'}: CHAIN[(a,b)]=[a,'m_ground',b]
PATHS=set()
SAIL=set()
ROADS=[]
for a,b in sorted(_IN):
    k='road' if a.startswith('o_') else 'lane'
    if (a,b) in SAIL or (b,a) in SAIL: k='sail'
    ROADS.append(('',CHAIN.get((a,b),[a,b]),k))
WALK_EXITS=[list(x) for x in sorted(_EX)]
_o=lambda x,y:(round(x*2.2,3),round(y*2.2,3))
COAST=[(-1.0,-1.0),(68.0,-1.0),(68.0,86.6),(-1.0,86.6)]
LANDLOCK=True
ISLES=[]
LAKES=[]
RIVERS=[([(42.6,-0.6),(42.2,8.0),(43.6,18.0),(45.0,30.0),(45.4,44.0),(45.2,60.0),(45.6,76.0),(45.0,85.6),(36.0,86.2)],0.3)]
RAVINES=[]
REGIONS=[('scrub',[(-0.6,-0.6),(16.6,-0.6),(16.6,47.6),(-0.6,47.6)])]
REGION_LABELS=[('The Border River',43.4,21.6,0,'o_rocks'),('The desert road to Royal Lendle',8.0,33.0,0,'o_patrol')]
LABEL_OFF=24
LABEL_POS={'r_back':(0,-24,'middle'),'c_west':(0,34,'middle'),'c_east':(0,40,'middle')}
EXTENT=[(68.0,86.6)]
_TT={'h_':'Hope\u2019s End: the Tower of Inquisition','k_':'Penkhull','b_':'The streets of Blackhaven','t_':'The Last Octopus and the temple beneath it','r_':'The Rohmer Theatre','a_':'Craven Asylum','c_':'Meinster Cemetery and the tomb','m_':'Weathern Mill'}
INSETS=[]
for _p_,_t in _TT.items():
    _pg=lambda n:"b_" if n[0]=="g" else "c_" if n=="jc" else ""
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]+[p[0] for n,p in POINTS.items() if _pg(n)==_p_]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]+[p[1] for n,p in POINTS.items() if _pg(n)==_p_]
    INSETS.append((round(min(_xs)-2.4,2),round(min(_ys)-1.7,2),round(max(_xs)+2.4,2),round(max(_ys)+1.3,2),_t,_p_))
GRID_PRE=('c_','h_')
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
    build_secs('ff48')

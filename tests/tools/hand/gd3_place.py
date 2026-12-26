# The Lord of Shadow Keep, laid out from the book's own text, north up.
# The road leaves the forest into moonlit fields with the crag ahead; bushes and a barrow lie beside it. The road
# comes to an oily black river: the ferry straight ahead, the bridge 200 metres to the right. Beyond the river the
# causeway runs through the swamp to the Knight's Rest, and the steep path climbs from the Inn to the gate of Shadow
# Keep on the crag. Inside the gate lies the moonlit courtyard, with the obelisk to the left and the tower ahead; the
# tower's iron, gold and wooden doors each lead by their own way to the vestibule, whose left-hand stairs go down
# to the graveyard and right-hand stairs to the terrace. Both ways come to the small chamber by the snowy window,
# and from there to the long corridor running east and west through the upper Keep: west past the Lizard Man's
# hall to the stone block, the Witch's room and the Dwarf's library with its three stairways up to Darkrobe's
# apartments; east past the laboratory to the Ogre's room and the labyrinth, whose tunnels end at the library grille.
TITLE='The Lord of Shadow Keep'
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
# ---------------- the land: the forest road, the river, the swamp, the Inn and the crag
group('o_',0.0,0.0,1.0,1.0,[
 ('road','The moonlit road out of the forest',(8.0,54.0),'road','1 161 9 191 271 279 211'),
 ('barrow','The bushes and the barrow by the road',(2.6,50.4),'stones','58 73 268 123'),
 ('bank','The bank of the River of Death',(8.0,46.6),'shore','27 278 204'),
 ('bridge','The toll bridge',(15.6,44.0),'bridge','50 177 25 258 103 120'),
 ('landing','The ferry landing on the far bank',(7.0,41.4),'jetty','221'),
 ('swamp','The causeway through the swamp',(11.4,36.6),'marsh','69 64 234 202'),
 ('bog','The bog off the causeway',(4.4,33.8),'slime','18 190'),
 ('inn','The Knight\u2019s Rest',(10.6,28.6),'inn','121 47 51 63 72 86 169 251 214 41 80 230 284 55 184 15'),
 ('gate','The gate of Shadow Keep',(10.6,19.6),'gate','78 240 130 140 255'),
])
# ---------------- the courtyard, the three ways from the tower, the vestibule, the graveyard and the terrace
KX,KY,KS=24.3,12.6,1.5
group('k_',KX,KY,KS,KS,[
 ('court','The moonlit courtyard',(6.0,23.0),'court','244'),
 ('obel','The obelisk of demons',(1.4,22.0),'spire','276 295'),
 ('tower','The tower and its three doors',(6.0,19.6),'tower','6 170 227 246'),
 ('statues','The hall of lifelike statues',(1.4,16.4),'statue','4 109 283'),
 ('basil','The Basilisk\u2019s chamber',(1.4,13.2),'beast','137 183 122'),
 ('long','The long chamber of the cowled figure',(1.4,10.0),'hmirror','206 178 235 29 238'),
 ('cavern','The Dragon\u2019s cavern',(1.4,6.8),'cave','136 142 129 262 79 222 113 299'),
 ('ledge','The ledge over the vestibule',(3.8,5.4),'mark','286'),
 ('chapel','The chapel of the evil dagger',(6.0,16.0),'haltar','96 143 175 200'),
 ('gems','The heap of gems under the archway',(6.0,12.6),'crystal','225 100 269'),
 ('lady','The tiger-skinned lady\u2019s room',(6.0,9.2),'tiger','87 10 125 2 203 263 151 194 245'),
 ('halb','The corridor of halberds',(10.6,13.0),'hallx','106 54 220 16 76 162 94'),
 ('vest','The vestibule and its two stairs',(7.6,5.4),'hhall','65'),
 ('grave','The graveyard',(3.6,2.4),'skull','292 132 104 288 242'),
 ('ivy','The ivy-choked doorway',(3.6,-0.6),'doorx','186 223 39'),
 ('terr','The terrace and the crushing tree',(11.6,4.0),'bigtree','83 291 145 49 81 36'),
 ('drain','The drainage tunnel',(12.4,1.0),'shaft','239 252 134'),
 ('kitch','The kitchen cellar',(10.6,-1.6),'hkitchen','257 289 89 48 114 71'),
 ('cham','The small chamber by the arched window',(7.0,-3.4),'roomx','153 192 231'),
 ('fount','The hidden room of the fountain',(3.0,-5.8),'fountain','38 149 42 35 56'),
 ('empty','The room beyond the dog\u2019s door',(7.0,-6.6),'room','53'),
 ('sill','The snowy ledge outside the Keep',(11.0,-5.6),'snow','98 158 124 243'),
])
# ---------------- the upper Keep: the long corridor, the library and Darkrobe's apartments
UX,UY,US=51.0,15.5,1.3
group('u_',UX,UY,US,US,[
 ('corr','The long corridor east and west',(10.0,21.0),'hallx','37'),
 ('hall','The small hall of the banqueting table',(5.0,21.0),'htable','128 179 201 182'),
 ('pass','The corridor by the alcove',(1.6,19.0),'hdark','95 159'),
 ('alc','The old man\u2019s alcove',(-1.4,17.0),'hsheet','3 226 138 117 208 152 70 181 147 62'),
 ('dark','The dark passage',(1.6,15.0),'dark','107 59 116 93 46 209'),
 ('bend','The bend and the locked door',(1.6,12.0),'door','290 24'),
 ('bronze','The room of the bronze chest',(-1.6,10.0),'chest','108 260 163 176 168 67'),
 ('block','The stone block and its lever',(1.6,8.0),'blocks','150 264 275 118 197 249 259 45 126 146'),
 ('guard','The Zombies\u2019 guardroom',(5.2,8.0),'hrooms','8 195 219 207 173 164 127 282 14 155'),
 ('wood','The wood-panelled corridor',(1.6,5.0),'hline','254 88'),
 ('witch','The Witch\u2019s bedroom',(5.0,4.4),'hbed','172 23 237 92 274'),
 ('panel','The panel into the library',(1.6,2.0),'doorx','43 285'),
 ('lib','The Dwarf\u2019s library',(6.0,0.4),'hbooks','66 233 90 7 187 199 74 32 97 12 101 296 280 198 84'),
 ('grille','The library grille',(10.4,1.6),'hcage','91 5 52 266 213'),
 ('stair','The dark stair passage',(2.0,-3.0),'stairs','148 216 165'),
 ('dish','The hall of the covered dish',(6.0,-3.4),'hfood','205 13'),
 ('vamp','The Vampires\u2019 lounge',(10.4,-3.0),'chair','256 11 294 166 33 265 82 77 188'),
 ('feast','The Ghouls\u2019 feast',(2.0,-6.4),'htable','247 102 57 241 189 115'),
 ('recep','The reception room of the apartment',(6.0,-6.6),'hwin','270 287 210 30 217 112 68 180'),
 ('lord','The hall of Arkayn Darkrobe',(6.0,-9.8),'haltar','267 61 224 277 21 232 139 119 281 272 99 157 298 160 110 154 248 300'),
 ('east','The corridor east',(13.4,21.0),'hdark','20'),
 ('lab','The alchemist\u2019s laboratory',(16.6,22.6),'hlab','105 253 17'),
 ('ogre','The Ogre\u2019s room',(16.6,18.0),'hfood','34 167 193 236 141 19 111 40'),
 ('junc','The junction of three tunnels',(16.6,14.4),'cross','174 261'),
 ('young','The chamber of the chained young man',(13.0,12.0),'cellx','250 171 44 215 85 26'),
 ('mino','The Minotaur\u2019s lair',(16.6,10.0),'beast','218 228 131 293'),
 ('rat','The lost tunnels',(20.0,11.0),'den','185 297 135 31 156'),
 ('net','The tunnel under the overhang',(13.0,7.2),'hdark','75 22 273 212 133 144 60 28 229 196'),
])
JUMPS=set()
FORCE_JUMPS=JUMPS
import json as _j
_SP=_j.load(open('/tmp/dm/gd3.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W or (a,b) in JUMPS: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
CHAIN={}
# going back from one door's way to another runs through the tower
TOWERWAYS={'k_statues','k_chapel','k_halb'}
for a,b in sorted(_IN):
    if a in TOWERWAYS and b in TOWERWAYS: CHAIN[(a,b)]=[a,'k_tower',b]
    # 'back to the library' between the rooms up its three stairways
    UP={'u_stair','u_dish','u_vamp','u_feast'}
    if a in UP and b in UP and {a,b} not in ({'u_stair','u_feast'},):
        x,y=a,b
        r=[x]+(['u_stair'] if x=='u_feast' else [])+['u_lib']+(['u_stair'] if y=='u_feast' else [])+[y]
        CHAIN[(a,b)]=r
    # back through the labyrinth to the hall, or lost in its tunnels
    LAB={'u_young','u_mino','u_net','u_rat'}
    for x,y in ((a,b),(b,a)):
        if x in LAB|{'u_junc','u_ogre'} and y=='u_hall':
            r=[x]+(['u_junc'] if x in LAB else [])+(['u_ogre'] if x!='u_ogre' else [])+['u_east','u_corr','u_hall']
            CHAIN[(a,b)]=r if x==a else list(reversed(r))
        if x in {'u_young','u_mino'} and y=='u_rat':
            r=[x,'u_junc','u_rat']; CHAIN[(a,b)]=r if x==a else list(reversed(r))
ROADS=[]
SAIL={('o_bank','o_landing')}
for a,b in sorted(_IN):
    k='road' if a.startswith('o_') else 'lane'
    if (a,b) in SAIL or (b,a) in SAIL: k='sail'
    ROADS.append(('',CHAIN.get((a,b),[a,b]),k))
WALK_EXITS=[list(x) for x in sorted(_EX)]
COAST=[(-1.0,-1.0),(81.0,-1.0),(81.0,58.6),(-1.0,58.6)]
LANDLOCK=True
ISLES=[]
LAKES=[]
RIVERS=[([(-0.8,44.2),(4.0,44.6),(9.0,44.0),(13.0,44.4),(18.0,43.8),(21.6,44.2)],0.4)]
RAVINES=[]
REGIONS=[('woods',[(-0.6,51.0),(21.6,51.0),(21.6,57.6),(-0.6,57.6)]),('marsh',[(-0.6,31.0),(21.6,31.0),(21.6,40.0),(-0.6,40.0)]),('peaks',[(-0.6,14.0),(21.6,14.0),(21.6,24.0),(-0.6,24.0)])]
REGION_LABELS=[('The forest',15.0,56.0,0,'o_road'),('The River of Death',3.0,45.6,0,'o_bank'),('The swamp',17.0,34.0,0,'o_swamp'),('The crag of Shadow Keep',16.4,17.0,0,'o_gate')]
LABEL_OFF=24
LABEL_POS={'u_east':(0,-24,'middle')}
EXTENT=[(81.0,58.6)]
_TT={'k_':'Shadow Keep: the courtyard, the three ways in and the lower Keep','u_':'Shadow Keep: the upper Keep'}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-2.4,2),round(min(_ys)-1.7,2),round(max(_xs)+2.4,2),round(max(_ys)+1.3,2),_t,_p_))
GRID_PRE=('k_','u_')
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
    build_secs('gd3')
    print('places',len(P),'inside moves',len(_IN),'exits',len(_EX))
    for e in sorted(_EX): print(' exit',e)

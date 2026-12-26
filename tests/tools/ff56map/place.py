# Knights of Doom, laid out from the book's own map of Ruddlestone, north up. The Citadel lies north; the road runs south
# past the copse where you camp to Wendeford on the River Wende, with Herluin's cell in the woods to the west and Cleeve
# Manor to the south-east by the Forest of Lein. Havalok stands where the roads cross; the west road leads to Torrin's
# forge and Ennox, with the gibbet, the crone's cave and the Cockatrice's caves in the hills about it and the Cairns of
# Dunar beyond on the moors. South of Havalok the road skirts the forest to Assart, with ruined Myrton to its west, then
# Carass; Harnwatch and the ancient battlefield lie at the foot of the Banarask Hills before Caer Skaal. The Shrine of the
# Templars stands on a barren peak past the eastern forest. Havalok, Myrton, the Cairns, the Shrine, the Beast Men's camp,
# the Juggernaut and Caer Skaal are plans beside the map.
TITLE='Knights of Doom'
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
# ---------------- Ruddlestone (the main map)
group('o_',0.0,0.0,1.4,1.4,[
 ('citadel','The Citadel of the Knights of Telak',(11.0,-1.0),'bighouse','start 1 57 145 105 303 255'),
 ('armoury','The Citadel’s armory',(12.6,-1.4),'house','356 9 32 71 91 177 230 336 389'),
 ('prophets','The road south: the Prophets of Doom',(11.0,0.6),'road','80 197 114 154 183 298 64 261 348'),
 ('copse','The copse off the road',(10.2,1.8),'copse','200 75 228 141 43 373 211'),
 ('wendeford','Wendeford and the Bristling Boar',(11.2,3.2),'inn','285 317 362 268 134'),
 ('track','The track into the western woods',(9.4,2.8),'path','102'),
 ('cell','Herluin’s cell',(8.0,2.6),'hut','26 99 166 15 274 305 52 111 161 232 119 203 66 13 223 237 321 128 392'),
 ('mill','The Wendemill on the River Wende',(12.6,3.4),'barn','74 187 25 370 106 235 179 83 354 377 160'),
 ('moor49','The moorland road south of Wendeford',(11.2,4.6),'road','49 147'),
 ('cleeve','Cleeve Manor',(14.4,4.8),'bighouse','325 341 244 68 281 40 258 17 288 158 206 82'),
 ('fork','The fork in the forest track',(15.0,6.4),'cross','125 309'),
 ('lefttrack','The left track',(14.0,7.4),'path','385'),
 ('mushrooms','The clearing of orange mushrooms',(13.6,8.4),'fungus','87 250 266 174 132 8 216'),
 ('righttrack','The right track',(15.8,7.4),'path','291 30'),
 ('statue','The statue of Candraz',(16.8,8.0),'statue','112 55'),
 ('chase','The chase through the forest',(15.6,8.8),'path','353 343 209'),
 ('boar','The clearing of the Great Boar',(14.8,9.6),'beast','256 86'),
 ('chanting','The clearing of the green-robed priest',(13.6,10.2),'circle','365 352 312 394 264 46'),
 ('havcopse','The copse by the road to Havalok',(10.8,6.0),'copse','191 38 346 293 3 170 156 121 253'),
 ('havgate','The gates of Havalok',(10.0,7.0),'gate','241'),
 ('westroad','The west road across the moorland',(7.6,7.6),'road','283 65 181'),
 ('forge','Torrin’s forge',(6.0,8.4),'house','85 295 19 310 375 398 359 115 24'),
 ('cave','The crone’s cave in the hills',(6.4,6.8),'cave','327 292 135 51 12 217'),
 ('ennox','Ennox',(5.0,9.8),'village','379 150 133 73 168 221'),
 ('caves','The Cockatrice’s caves',(6.6,10.6),'cave','182 126 252 300 27 90'),
 ('maiden','The Maiden stone',(3.6,11.0),'stones','323 380'),
 ('centaurs','The moors east of the Cairns',(5.4,12.2),'hill','60'),
 ('southroad','The road skirting the Forest of Lein',(10.4,9.4),'road','130 78 205 246'),
 ('assart','Assart',(8.8,12.4),'village','332 148 224 5 319 374'),
 ('hut','The woodman’s hut',(10.2,11.4),'hut','371'),
 ('carass','Carass',(6.8,17.0),'village','48 98 201 382 269 347 50 146 4 178 101 233'),
 ('harnwatch','Harnwatch',(9.0,18.4),'ruin','306 184 67 254 149 236 35 302 322 207 355'),
 ('hills','The road into the Banarask Hills',(11.2,19.4),'hill','23 10 88 173 2 159'),
 ('wicker','The Wicker Man',(12.2,20.4),'fortbattle','338 284 171 104 192 84 265 399'),
 ('field','The ancient battlefield',(7.0,20.6),'battlem','296 351'),
 ('connor','Where Connor lies dying',(15.8,11.6),'person','308 378 267 72 397'),
 ('wolves','The Wolf-Riders’ trail',(16.6,12.6),'path','37'),
 ('grove','The grove of the Guardian Elves',(17.4,13.4),'garden','136 315 194'),
 ('forest','The ancient woodland by the river',(15.8,14.6),'copse','278 69 324 297 76 18 140 349 368 92 280 33'),
 ('gorge','The bridge over the gorge',(16.8,16.2),'bridge','169 245 257'),
])
# ---------------- Havalok (plan)
group('h_',29.0,-1.0,1.5,1.2,[
 ('market','The market of Havalok',(1.0,0.0),'shop','334 248'),
 ('mind','The Mind’s Eye',(0.0,1.0),'house','367 123 36 164 277'),
 ('alchemist','Aureus Pyritees, Alchemist',(2.2,1.0),'hlab','193 227 34'),
 ('guild','The Mercenaries’ Guild',(3.4,1.6),'guild','139 53 22 117'),
 ('square','The square of the mummers',(1.2,2.2),'square','314 188 208 328 387'),
 ('alley','The narrow back-street',(0.2,2.8),'alley','62 301 152'),
 ('southgate','The South Gate',(2.2,3.4),'gate','45 219'),
 ('temple','The temple of the Clerics of Lein',(3.6,3.0),'temple','77 93 172 307 225'),
 ('hall','The hall of the Darkthorn',(4.8,3.4),'hhall','97 59 279 108 143 239 260 28 41'),
 ('secret','The secret passage to the forest',(5.4,4.6),'hallx','157 364 287 89 272 185 213'),
])
# ---------------- Myrton (plan)
group('y_',29.0,8.0,1.5,1.2,[
 ('edge','The road to Myrton',(3.0,0.0),'road','275 358'),
 ('square','The centre of Myrton',(2.0,1.0),'square','31'),
 ('lockup','The lock-up',(3.4,1.2),'jail','44'),
 ('meeting','The Elders’ Meeting House',(0.6,1.2),'house','215'),
 ('bell','The bell-tower',(2.0,0.0),'tower','195 234'),
 ('grave','The graveyard',(0.6,2.4),'skull','381 337'),
 ('steps','The steps of the sepulchre',(1.8,2.8),'stairs','94 376 190 249 7'),
 ('carvings','The carved passage below',(1.8,3.7),'hallx','289 153'),
 ('chamber','The square chamber of three archways',(1.8,4.8),'roomx','243 16'),
 ('crypt','The crypt of broken coffins',(3.2,4.8),'roomx','361 214 131'),
 ('vault','The vault of desecrated coffins',(2.2,6.0),'roomx','109 304 63'),
 ('bones','The chamber of bones',(0.2,4.8),'roomx','391 320'),
 ('door','The door of skulls',(0.2,6.2),'door','42'),
 ('tomb','Cadaver’s tomb',(0.2,7.4),'chamber','270 116 56 199'),
])
# ---------------- the Cairns of Dunar (plan)
group('d_',-7.0,9.6,2.2,1.6,[
 ('ring','The ring of stones',(1.5,1.5),'circle','263 316 202 137 163'),
 ('north','The northern mound',(1.5,0.0),'hill','95 21 231'),
 ('south','The southern mound',(1.5,3.0),'hill','175 103 345 383'),
 ('east','The eastern mound',(3.0,1.5),'hill','339'),
 ('west','The western mound',(0.0,1.5),'hill','350'),
])
# ---------------- the Beast Men's camp (plan)
group('b_',-6.0,18.5,1.5,1.3,[
 ('stockade','Outside the stockade',(1.0,0.0),'camp','340 326 151 226 393 386'),
 ('hall','The wooden hall',(1.0,1.2),'hhall','247 342 331 39'),
 ('inside','Murgrim’s hall',(1.0,2.4),'hhall','110 242'),
])
# ---------------- the Juggernaut (plan)
group('j_',29.0,24.0,1.5,1.2,[
 ('ladder','The ladder under the Juggernaut',(0.0,0.0),'stairs','124 220'),
 ('boiler','The boiler-room',(1.2,0.0),'hfire','311 61'),
 ('guard','The guardroom',(1.2,1.2),'roomx','357 390'),
])
# ---------------- the Shrine of the Templars (plan)
group('s_',-6.0,-1.0,1.5,1.3,[
 ('doors','The doors of the Shrine',(1.0,0.0),'door','330'),
 ('chamber','The circular chamber',(1.0,1.2),'chamber','366 273 165 222 113 58 286'),
 ('sanctum','The inner sanctum',(1.0,2.4),'haltar','344 369 395 81 186'),
])
# ---------------- Caer Skaal (plan)
group('c_',-9.0,25.0,1.5,1.2,[
 ('gate','The gatehouse',(1.0,0.0),'gate','363'),
 ('esc','The cave in the eastern escarpment',(3.0,0.0),'cave','142 167'),
 ('pit','The pit of the Reptilian',(3.0,1.2),'pitx','294'),
 ('corridor','The corridor of the Iron-Eater',(3.0,2.4),'hallx','329 47'),
 ('courtyard','The inner courtyard',(1.0,1.2),'square','384'),
 ('torture','The torture-chamber',(2.0,3.4),'htort','155 240 198 335 313 212 259 372'),
 ('lab','Savant’s laboratory',(4.2,3.4),'hlab','6 70 189'),
 ('keep','The keep',(1.0,2.4),'hallx','100 271'),
 ('feast','The feast-hall',(0.0,3.4),'htable','54 122 14 204 29 290 388'),
 ('throne','Belgaroth’s throne room',(0.8,4.6),'hhall','129 196 180 229 276 138 107 218 118 262 299 79 20 162 251 238 360 96 127 210'),
 ('battlements','The battlements',(0.8,5.8),'tower','176 120 333 282 318 396 11 144 400'),
])
POINTS={}
L=lambda pre,pairs:[('',[pre+a,pre+b],'lane') for a,b in pairs]
R=lambda pre,pairs,k='road':[('',[pre+a,pre+b],k) for a,b in pairs]
ROADS=[]
ROADS+=R('o_',[('citadel','prophets'),('prophets','copse'),('copse','wendeford'),('wendeford','moor49'),('moor49','havcopse'),('havcopse','havgate'),('havgate','southroad'),('southroad','assart'),('assart','carass'),('carass','harnwatch'),('harnwatch','hills'),('hills','wicker'),('havgate','westroad'),('westroad','forge'),('forge','ennox')])
ROADS+=R('o_',[('citadel','armoury'),('wendeford','track'),('track','cell'),('wendeford','mill'),('moor49','cleeve'),('cleeve','fork'),('fork','lefttrack'),('fork','righttrack'),('lefttrack','mushrooms'),('righttrack','statue'),('righttrack','chase'),('chase','boar'),('mushrooms','chase'),('boar','chanting'),('westroad','cave'),('ennox','caves'),('ennox','maiden'),('maiden','centaurs'),('centaurs','assart'),('assart','hut'),('hut','connor'),('connor','wolves'),('wolves','grove'),('grove','forest'),('connor','forest'),('forest','gorge'),('harnwatch','field'),('hills','field')],'path')
ROADS+=L('h_',[('market','mind'),('market','alchemist'),('alchemist','guild'),('market','square'),('square','alley'),('square','southgate'),('southgate','temple'),('temple','hall'),('hall','secret')])
ROADS+=L('y_',[('edge','square'),('square','lockup'),('square','meeting'),('square','bell'),('square','grave'),('grave','steps'),('steps','carvings'),('carvings','chamber'),('chamber','crypt'),('chamber','vault'),('chamber','bones'),('bones','door'),('door','tomb')])
ROADS+=L('d_',[('ring','north'),('ring','south'),('ring','east'),('ring','west')])
ROADS+=L('b_',[('stockade','hall'),('hall','inside')])
ROADS+=L('j_',[('ladder','boiler'),('boiler','guard')])
ROADS+=L('s_',[('doors','chamber'),('chamber','sanctum')])
ROADS+=L('c_',[('gate','courtyard'),('esc','pit'),('pit','corridor'),('corridor','torture'),('courtyard','keep'),('torture','lab'),('keep','feast'),('torture','keep'),('feast','throne'),('throne','battlements')])
import json as _j
_SP=_j.load(open('/tmp/dm/ff56.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
JUMPS={('333','396'),('242','296'),('120','333')}
_EX=set()
for a,b in _SP['edges']:
    if (a,b) in JUMPS or a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
WALK_EXITS=[list(x) for x in sorted(_EX)]
FORCE_JUMPS=JUMPS
COAST=[(2.6,-4.0),(14.0,-4.4),(26.0,-4.0),(26.4,15.0),(26.0,31.0),(14.0,31.4),(2.6,31.0),(2.2,15.0)]
LANDLOCK=True
ISLES=[]; LAKES=[]; RIVERS=[([(22.4,2.0),(18.2,4.4),(16.0,5.0),(14.0,8.0),(15.4,12.0),(16.4,16.0),(15.8,20.0),(15.0,26.0)],0.3)]
REGIONS=[('forest',[(17.0,7.0),(21.4,7.4),(22.0,15.0),(21.6,24.0),(17.8,24.4),(17.4,15.0),(16.4,9.6)]),('hills',[(9.0,26.2),(22.0,26.0),(22.4,30.4),(9.4,30.6)])]
REGION_LABELS=[('Forest of Lein',20.2,16.0,0,'o_grove'),('Banarask Hills',20.0,30.0,0,'o_hills')]
LABEL_OFF=24
LABEL_POS={'o_track':(0,-22,'middle'),'y_chamber':(0,30,'middle'),'y_carvings':(24,-6,'start'),'y_bones':(-24,6,'end'),'d_east':(0,34,'middle'),'d_west':(0,34,'middle'),'d_ring':(0,34,'middle'),'o_wicker':(24,8,'start'),'o_hut':(24,-10,'start'),'c_torture':(0,30,'middle'),'o_assart':(-24,6,'end')}
_TT={'h_':'Havalok','y_':'Myrton and the Necromage’s sepulchre','d_':'The Cairns of Dunar','b_':'The Beast Men’s camp','j_':'The Juggernaut at Carass','s_':'The Shrine of the Templars','c_':'Caer Skaal, the Fortress of the Skull'}
INSETS=[]
for _p,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p)]; _ys=[v[2] for k,v in P.items() if k.startswith(_p)]
    INSETS.append((round(min(_xs)-2.6,2),round(min(_ys)-1.7,2),round(max(_xs)+3.6,2),round(max(_ys)+1.3,2),_t,_p))
GRID_PRE=('y_','j_','c_')
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
def build_secs(key):
    import json
    S_=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4] if not s.endswith('x')] for k,v in P.items()}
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

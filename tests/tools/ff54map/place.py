# Legend of Zagor, laid out from the book's own directions, north up. King Inan's city of Sanctuary lies east across the
# sea; the Glory of Amarillia sails west to Tower Island, where a straight road runs north from the shore between ruined
# buildings to the gates of Castle Argent. Inside, the entrance hall runs west to the doors at its end: a north passage
# to the kitchens, smithy and guest rooms, and the long west passage with its library, garden, temple and the northern
# side-passage, turning north at its west end past the tunnel to the Heartfires, two doors and the grille of the jail
# stair. The great stone stairway climbs from the guardians' chamber to the castle level above: a junction north of the
# stair, the Passage of Hawks east to west, the crossroads and the trapped passage north to the Orc barracks and the
# Argent Knights, the Hellhorn guards and Thulu's Throne Room, and beyond it the Bronze Stride with the east and west
# wings and the Dragon doors to the Great Tower. The jails, the caverns over the Heartfires and the Great Tower are
# plans beside the map.
TITLE='Legend of Zagor'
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
# ---------------- Tower Island (the main map) and the sea
group('o_',0.0,0.0,1.0,1.0,[
 ('gates','The gates of Castle Argent',(4.0,1.4),'gate','192 6'),
 ('west','The ruins west of the road',(2.4,3.4),'ruin','369'),
 ('east','The ruins east of the road',(5.6,3.0),'ruin','331'),
 ('well','The Well of Visions',(6.4,4.0),'well','240'),
 ('shore','The shore of Tower Island',(4.0,5.4),'shore','75'),
 ('ship','The Glory of Amarillia',(7.6,6.6),'ship','220 98 44'),
])
# ---------------- Sanctuary (plan)
group('s_',11.0,1.4,1.9,1.35,[
 ('palace','King Inan’s palace',(1,0),'bighouse','start 1'),
 ('market','The markets of Sanctuary',(0,1),'shop','56'),
 ('sage','Yondale’s chambers',(2,1),'house','154 382'),
 ('tavern','The seaboard taverns',(0,2.2),'tavern','32'),
 ('streets','The rough streets by the taverns',(1,2.6),'alley','173'),
 ('docks','The docks',(2,2.2),'anchor','206 256'),
])
# ---------------- the castle level inside the gates (plan)
group('l_',-3.2,9.6,1.25,1.0,[
 ('hall','The great entrance hall',(19,9),'hallx','103 265'),
 ('barracks','The barracks off the entrance hall',(19,7.6),'roomx','20 53 132 227'),
 ('drill','The drill hall',(19,10.4),'roomx','318 394'),
 ('end','The doors at the end of the entrance hall',(17,9),'hallx','376'),
 ('feast','The Feast Hall',(15,8.2),'htable','359 215 61 162'),
 ('kitchen','The kitchen',(15.6,6.9),'hkitchen','38 27 279'),
 ('npass','The north passage',(17,7.0),'hallx','116 141'),
 ('smithy','The smithy',(16.0,5.4),'roomx','347'),
 ('turn','Where the north passage turns east',(17,5.2),'hallx','155'),
 ('armoury','The master-armorer’s room',(17.8,4.2),'roomx','105'),
 ('guest','The guest chamber',(19.2,4.2),'hbed','269 2 33'),
 ('steps','The secret stone steps',(16.6,3.8),'stairs','171 386 110 23'),
 ('darkelf','The Dark Elf’s chamber',(16.6,2.6),'roomx','339 306 258 289 231 94 198'),
 ('west','The long west passage',(13,10.4),'hallx','3'),
 ('library','The library',(12.6,11.7),'hbooks','320 373 212'),
 ('secret','The secret passage below the library',(14.2,13.0),'hallx','131 30'),
 ('impden','The Imps’ end-chamber',(13.0,13.9),'roomx','86'),
 ('crawl','The crawlway to the Imps’ den',(14.8,11.6),'hallx','355 242'),
 ('junction','The junction by the thieves’ hideout',(15.8,12.4),'hallx','271'),
 ('thieves','The thieves’ hideout',(17.0,12.4),'hbed','13 59 100 160'),
 ('side','The north side-passage',(11.4,9.0),'hallx','218 344'),
 ('latrine','The castle latrines',(10.2,8.6),'roomx','398 301'),
 ('dwarfs','The room of the Dwarf skeletons',(10.2,7.6),'roomx','107 333'),
 ('merchant','The merchant’s treasure-trove',(11.4,6.6),'shop','65 384 90 168 127 194 16 267'),
 ('rune','The rune door',(10.4,11.7),'roomx','144 42 388'),
 ('looted','The looted room with the glyph',(10.4,12.9),'roomx','203 71 253 89 182 397'),
 ('wizard','The wizard’s chambers',(10.4,14.1),'hlab','229'),
 ('garden','The king’s indoor garden',(8.0,11.7),'garden','378 18'),
 ('fountain','The fountain in the garden',(8.0,12.9),'fountain','47'),
 ('temple','The temple of Shandalla',(8.0,9.1),'temple','196 138'),
 ('templedoors','Behind the doors on the dais',(8.0,7.9),'roomx','283 362 35 177 201'),
 ('wend','The west end of the long passage',(5.6,10.4),'hallx','357'),
 ('shade','The bare room by the first door',(4.4,9.5),'roomx','225'),
 ('zombies','The guardians of the stone stairway',(4.4,8.4),'stairs','28 234'),
 ('grille','The door with the grille',(5.6,7.6),'door','51'),
 ('tunnel','The tunnel to the Heartfires',(3.6,10.4),'chasm','77 136 335 14 310 400'),
])
# ---------------- the jails (plan)
group('j_',4.0,27.6,1.8,1.35,[
 ('stairs','The stairs down into the jails',(1,0),'stairs','x'),
 ('rest','The jailer’s rest-room',(2,0.8),'roomx','158'),
 ('mungus','The door of Mungus the jailer',(2,1.8),'jail','184 263 83'),
 ('torture','The torture chamber',(2,2.8),'roomx','281 303'),
 ('iron','The iron-shod doors',(0,1.8),'door','118'),
 ('cells','The first cell-block',(-1,1.0),'jail','70 380 342 322'),
 ('block2','The second cell-block',(-1,2.8),'bones','210 4 25'),
])
# ---------------- the caverns over the Heartfires (plan)
group('h_',14.0,27.6,1.8,1.35,[
 ('main','The main cavern beyond the chasm',(0,1),'cave','295 186'),
 ('pool','The cavern of the Pool of Gold',(1.6,0),'poolx','10'),
 ('triangle','The cavern of the blue triangle',(1.6,2),'cave','208 40 114 371 188 57 147 175 245'),
])
# ---------------- the upper level of the castle (plan)
group('u_',22.0,6.4,1.5,1.18,[
 ('stairtop','The top of the great stone stairway',(10,12.2),'stairs','298 222 60'),
 ('junction','The junction above the stairway',(10,11),'hallx','399'),
 ('office','The castellan’s office',(11.4,12.2),'roomx','367'),
 ('green','The door with the green crystal lock',(12.6,12.2),'door','337'),
 ('priests','The hall of embalmed priests',(12.6,13.2),'casket','254 309 285 80 50'),
 ('guard','The guardroom by the stair',(8.6,12.2),'roomx','238 251 329'),
 ('e139','The passage past the gallery',(13.6,10.2),'hallx','139'),
 ('dwarfhall','The old Hall of Dwarfs',(14.8,10.8),'roomx','73 122'),
 ('secretdw','The secret chamber of the Dwarfs',(16.0,10.8),'chest','164'),
 ('gallery','The king’s art gallery',(14.8,9.2),'roomx','363 151'),
 ('npass','The north-facing passage',(7.4,10.4),'hallx','134'),
 ('south','The passage south to the stair',(7.4,9.4),'hallx','72'),
 ('heroes','The Hall of Heroes',(6.2,10.0),'roomx','343 381'),
 ('davian','Sir Davian’s hiding place',(5.0,10.0),'roomx','236 29 129 178 250 202'),
 ('hawks','The Passage of Hawks',(10,8),'hallx','5 111'),
 ('plant','The chamber behind the green door',(11.6,9.0),'garden','287'),
 ('white','The room behind the white door',(8.8,9.0),'roomx','224'),
 ('powder','The powder-room',(6.0,9.0),'roomx','275 15'),
 ('north','The north passage off the Passage of Hawks',(6.0,7.0),'hallx','385 97 37 64'),
 ('onyx','The chamber behind the onyx door',(7.0,6.4),'circle','78 143 190 217'),
 ('barracks','The shield-door barracks',(6.0,5.6),'roomx','259 12 45'),
 ('statuary','The Royal Statuary',(5.0,4.8),'statue','327 126 170 293'),
 ('yellow','The room behind the yellow door',(7.0,4.8),'roomx','205'),
 ('cross','The crossroads',(13.6,8),'hallx','92'),
 ('trap','The trapped passage',(13.6,7.0),'hallx','389 354'),
 ('pit','The pit traps',(13.6,6.0),'pitx','268 191 84 305 366 26'),
 ('npass2','Beyond the pits',(13.6,5.2),'hallx','280'),
 ('elf','The ceramic plaque door',(12.4,5.2),'roomx','112 87 140 315 9 66 22 108 176 392 351 81 257 311 239 157 195'),
 ('lab','The alchemists’ laboratory',(11.2,5.2),'hlab','130 58 365 167 48 76 101 156 199 387 302'),
 ('piglet','The caged beast',(14.8,5.2),'hcage','55 88 374 358 104 193 163 145 214'),
 ('ew','The east–west passage',(13.6,4.2),'hallx','43'),
 ('orcbar','The Orc barracks',(14.8,3.2),'hrooms','204 352 226 284'),
 ('knights','The Argent Knights’ rooms',(15.8,4.4),'hrooms','67 395 117 159 237 266 330 128'),
 ('bethel','Sir Bethel’s chambers',(17.0,4.4),'roomx','312'),
 ('bend','Where the passage bends north',(11.6,3.8),'hallx','368'),
 ('hhguard','The Hellhorns’ black door',(11.6,2.8),'door','341 11 174'),
 ('hhchamber','The chamber of the Hellhorn guards',(11.6,1.8),'roomx','99'),
 ('hag','Grizzell’s chamber',(10.4,1.2),'roomx','68 109 290 233 375 247 270 360 336 209'),
 ('iron','The wrought-iron door',(11.6,0.8),'door','197'),
 ('throne','Thulu’s Throne Room',(11.6,-0.6),'hhall','300 19 39 82 125 211 8'),
 ('cell','The healer’s cell',(10.2,-0.6),'jail','390 149 232'),
 ('bed','The bedchamber of the kings',(10.6,-1.8),'hbed','282'),
 ('chancel','The Chancellery',(12.6,-1.8),'chest','244 17 34'),
 ('stride','The Bronze Stride',(11.6,-3.2),'hallx','41 91 7'),
 ('medit','The Chamber of Meditation',(10.0,-4.4),'chair','216 62'),
 ('ante','The Dragon doors',(11.6,-4.4),'roomx','332 113 135 165'),
 ('knight','The Dark Knight’s chamber',(12.9,-4.4),'roomx','314 241 189 46 396'),
 ('ewing','The east wing',(15.8,-3.2),'hallx','361 52'),
 ('hatch','The War Dragon hatchery',(15.2,-4.4),'roomx','95 325'),
 ('mauso','The Dragon mausoleum',(16.4,-4.4),'bones','345 370 119 183'),
 ('warn','The warning sign',(15.2,-2.0),'door','221 79'),
 ('explor','Moranes’s Exploratorium',(15.2,-1.0),'hlab','146 307'),
 ('grab','The room of the Grabber',(16.4,-2.0),'roomx','137'),
 ('etower','The east tower',(17.8,-3.2),'tower','166 69 96 123 172 252 393 377 246 200'),
 ('wwing','The west wing',(7.4,-3.2),'hallx','248 36'),
 ('heads','The trophy-room',(7.2,-4.4),'skull','274 24 308 323 228'),
 ('templar','The Grand Templar’s rooms',(5.8,-4.4),'roomx','124 372 348 142'),
 ('hchamp','The Hellhorn Champion’s lair',(7.2,-2.0),'roomx','185 223 150 120 353'),
 ('round','The Round Table chamber',(5.8,-2.0),'htable','152 276 338'),
])
# ---------------- the Great Tower (plan)
group('t_',22.4,1.8,1.6,1.25,[
 ('stair','The great wooden stairway',(0,4.4),'stairs','277'),
 ('fear','The Corridor of Fear',(0,3.3),'hallx','296 317 261 356 379 288 286'),
 ('middle','The middle chamber of the Great Tower',(0,2.2),'chamber','180 49 63 272 334 346 364 292 260 326 102'),
 ('platform','The War Dragon’s platform',(0,1.1),'platform','313 262 106 181 291 328 243 213 121 161'),
 ('ledge','The circular ledge before the Z door',(0,0),'door','350 294 304 321'),
 ('throne','Zagor’s throne',(0,-1.1),'hhall','391 299 93 169 249 278 319 115 349 31 383 207 133 153 187 230 273 74 264 54 340 148 235 179 324 297 85'),
])
P['j_stairs']=('The stairs down into the jails',P['j_stairs'][1],P['j_stairs'][2],'stairs',[])
# the jail stair takes the grille's section: you stand at the stairs when you read 51
P['l_grille']=(P['l_grille'][0],P['l_grille'][1],P['l_grille'][2],'door',[])
P['j_stairs']=(P['j_stairs'][0],P['j_stairs'][1],P['j_stairs'][2],'stairs',['51'])

POINTS={}
L=lambda pre,pairs:[('',[pre+a,pre+b],'lane') for a,b in pairs]
ROADS=[('',['o_gates','o_west','o_shore'],'road'),('',['o_gates','o_east','o_shore'],'road'),('',['o_east','o_well'],'path'),('',['o_shore','o_ship'],'sail')]
ROADS+=L('s_',[('palace','market'),('palace','sage'),('market','tavern'),('tavern','streets'),('streets','docks'),('docks','sage'),('market','streets')])
ROADS+=L('l_',[('hall','barracks'),('hall','drill'),('hall','end'),('end','feast'),('end','npass'),('npass','kitchen'),('npass','turn'),('turn','smithy'),('turn','armoury'),('armoury','guest'),('turn','steps'),('steps','darkelf'),
  ('end','west'),('west','library'),('west','side'),('west','rune'),('west','garden'),('west','temple'),('west','wend'),('library','secret'),('secret','impden'),('secret','junction'),('junction','thieves'),('junction','crawl'),
  ('side','latrine'),('side','dwarfs'),('side','merchant'),('rune','looted'),('looted','wizard'),('garden','fountain'),('temple','templedoors'),('wend','tunnel'),('wend','shade'),('shade','zombies'),('wend','grille')])
ROADS+=L('j_',[('stairs','rest'),('stairs','iron'),('rest','mungus'),('mungus','torture'),('iron','cells'),('iron','block2')])
ROADS+=L('h_',[('main','pool'),('main','triangle'),('pool','triangle')])
ROADS+=L('u_',[('stairtop','junction'),('junction','office'),('office','green'),('green','priests'),('junction','guard'),('junction','e139'),('e139','dwarfhall'),('dwarfhall','secretdw'),('e139','gallery'),('e139','cross'),
  ('junction','npass'),('npass','heroes'),('heroes','davian'),('npass','south'),('south','hawks'),('hawks','plant'),('hawks','white'),('hawks','cross'),('south','powder'),('south','north'),('north','onyx'),('north','barracks'),('barracks','statuary'),('barracks','yellow'),
  ('cross','trap'),('trap','pit'),('pit','npass2'),('npass2','elf'),('elf','lab'),('npass2','piglet'),('npass2','ew'),('ew','orcbar'),('ew','knights'),('knights','bethel'),('ew','bend'),('bend','hhguard'),('hhguard','hhchamber'),('hhchamber','hag'),('hhchamber','iron'),('iron','throne'),
  ('throne','cell'),('throne','bed'),('throne','chancel'),('throne','stride'),('stride','medit'),('stride','ante'),('ante','knight'),('stride','ewing'),('ewing','hatch'),('ewing','mauso'),('ewing','warn'),('warn','explor'),('ewing','grab'),('ewing','etower'),
  ('stride','wwing'),('wwing','heads'),('wwing','templar'),('wwing','hchamp'),('wwing','round')])
ROADS+=L('t_',[('stair','fear'),('fear','middle'),('middle','platform'),('platform','ledge'),('ledge','throne')])
import json as _j
_SP=_j.load(open('/tmp/dm/ff54.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
JUMPS={('229','298'),('395','41'),('309','399'),('309','268'),('309','78')}
_EX=set()
for a,b in _SP['edges']:
    if (a,b) in JUMPS or a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
WALK_EXITS=[list(x) for x in sorted(_EX)]
FORCE_JUMPS=JUMPS
COAST=[(1.2,0.6),(3.2,0.2),(5.6,0.4),(7.0,1.4),(7.2,3.2),(6.8,4.8),(5.6,5.9),(4.0,6.2),(2.4,5.8),(1.2,4.6),(0.6,2.6)]
ISLES=[]; LAKES=[]; RIVERS=[]
REGIONS=[('hills',[(1.4,1.0),(3.0,0.8),(3.2,2.2),(1.6,2.6)])]
REGION_LABELS=[('Tower Island',1.8,5.0,0,'o_shore'),('The sea',8.6,5.6,0,'o_ship')]
LABEL_OFF=24
LABEL_POS={'u_white':(0,-26,'middle'),'u_south':(24,-14,'start'),'u_plant':(24,6,'start'),'u_elf':(0,-24,'middle'),'u_lab':(0,30,'middle'),'u_npass2':(22,-14,'start'),'u_piglet':(24,24,'start'),
 'u_medit':(0,-24,'middle'),'u_heads':(0,-22,'middle'),'u_ante':(0,34,'middle'),'u_knight':(6,-24,'start'),'u_etower':(0,38,'middle'),'u_ewing':(0,-24,'middle'),'u_ew':(22,-16,'start'),
 'l_end':(0,34,'middle'),'l_feast':(-24,-8,'end'),'l_side':(0,-24,'middle')}
_TT={'s_':'Sanctuary','l_':'Castle Argent: the level inside the gates','j_':'The jails','h_':'Over the Heartfires','u_':'Castle Argent: the level above','t_':'The Great Tower'}
INSETS=[]
for _p,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p)]; _ys=[v[2] for k,v in P.items() if k.startswith(_p)]
    INSETS.append((round(min(_xs)-2.6,2),round(min(_ys)-1.7,2),round(max(_xs)+3.6,2),round(max(_ys)+1.3,2),_t,_p))
GRID_PRE=('l_','j_','h_','u_','t_')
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

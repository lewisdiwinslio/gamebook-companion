# Howl of the Werewolf, laid out from the book's own text, north up. The main map is the principality of Lupravia.
# You are attacked by the wolf pack in the forests on its western boundary, where Ulrich's shack and Grandmother
# Zekova's cottage stand; Strigoiva lies in the valley to the east of them. From Strigoiva the road splits three ways:
# north across the moors past the Gibbet Tree inn (Fenmoor and the shrine of Saint Crucius lie north and west, and
# the road goes on to Balci); east to the gamekeeper's ruined cottage and on to Maun under its tower; and a track
# north-east into the forest past the Drowning Pool to the crossroads whose signpost points to Balci in the north-west,
# Strigoiva in the south-west, Vargenhof in the north-east and Maun in the south-east. Vereticus's estate lies in the
# forest south-east of Balci. The road north from Maun passes the ruins (west) and the Abbey of the Black Monks (east)
# on its way to Vargenhof; the Bauer farm is in the wooded hills east of Vargenhof and the crags of Sundered Peak are
# to the north. The road north from Vargenhof runs through the pinewoods, over the bridge across the chasm and along
# Garou Gorge to Wulfenstein and Castle Wulfen. Plans below the map show the Carnivale, the Gibbet Tree, Vereticus's
# estate, the ruins, the windmill, the Tower of Maun, the Abbey, the caves under Sundered Peak and Castle Wulfen.
TITLE='Howl of the Werewolf'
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
# ---------------- Lupravia (the main map)
group('o_',0.0,0.0,1.55,1.25,[
 ('shack','Ulrich’s shack',(0.8,9.4),'hut','111 139 290'),
 ('wolves','Where the wolf pack attacks you',(2.6,10.6),'den','start 1 43 66 147 191 254 271'),
 ('hunt','The forest path where the Black Werewolf strikes',(0.8,12.0),'beast','32 124 229 35 107 200'),
 ('herb','The glades where the belladonna grows',(2.8,12.8),'bush','195 12 233'),
 ('cottage','Grandmother Zekova’s cottage',(0.8,14.4),'hut','302 473 440 335 358 382 37 416 457 409 486 289 369 326'),
 ('strig','The village of Strigoiva',(5.6,11.6),'village','116 57 135 268 40 61 109 132 157 179 283 318 339 355 246 202 434 395 407 437'),
 ('fields','The fields south of Strigoiva',(5.6,13.6),'stones','497 175 298 96 276 443'),
 ('keeper','The gamekeeper’s ruined cottage',(9.4,13.2),'ruin','478 465 427 123 311 506 332 379 419 376 398 182'),
 ('pool','The Drowning Pool',(7.4,9.8),'pond','8 161 64 213 388 347 414 431 499'),
 ('cross','The crossroads in the forest',(9.6,8.2),'sign','46 509'),
 ('frost','The frozen wood on the Maun path',(11.6,10.2),'copse','438 103 118 168 218 237 265 287 299 314'),
 ('maun','The village of Maun',(14.0,12.4),'village','250 413 177 296 391 412'),
 ('kafka','Doktor Kafka’s house',(15.6,13.2),'hut','86 73'),
 ('vpath','The woodland way to Vargenhof',(11.2,7.0),'bigtree','490 234'),
 ('elm','The lightning-sundered elm',(12.0,5.8),'bigtree','275'),
 ('gypsies','The Mortani gypsies’ camp',(12.6,8.0),'camp','288 336 323 353 366 378'),
 ('road350','The road north of Maun',(15.0,9.0),'mark','350'),
 ('moth','The beech wood beside the road',(15.4,7.4),'copse','98'),
 ('moorrd','The road north across the moors',(5.6,8.2),'hill','160 511'),
 ('rider','The road where the phantom rider comes',(5.8,6.6),'mark','190 60 462 374 501 411'),
 ('moorcamp','A night out on the moors',(4.0,6.0),'camp','466'),
 ('fen','Fenmoor',(2.4,7.2),'quick','87 363 55 27 84 128 272 222 251'),
 ('shrine','The shrine of Saint Crucius',(1.2,5.6),'temple','342 18 30 99 389 113 367 386 404 425 455 484'),
 ('crows','The hollow where the crows circle',(3.4,4.4),'bush','243'),
 ('balci','The village of Balci',(7.4,3.6),'village','69 90 238 4 26 209 186 29 15'),
 ('balcird','The road east from Balci',(10.2,3.0),'mark','144'),
 ('storm','The track to the windmill',(11.4,2.0),'hill','176 198'),
 ('varg','The town of Vargenhof',(14.4,4.4),'village','500 82 54 170 201 151 456 334 377 453 504 199'),
 ('clearing','The clearing where Katya fights the Beast',(16.2,6.2),'glen','244'),
 ('huntf','The forests north of Vargenhof',(15.0,2.4),'copse','259 410 489'),
 ('crags','The crags under Sundered Peak',(12.6,0.8),'rocks','330 45 331'),
 ('farmtrack','The track up to the Bauer farm',(17.8,5.2),'hill','28 53 483'),
 ('wheat','The blighted wheat-field',(18.6,6.6),'stones','460'),
 ('pasture','The rain-sodden pasture',(19.0,4.0),'pond','392'),
 ('farmyard','The farmyard',(20.2,5.4),'mark','420'),
 ('barn','The barn',(21.4,6.4),'barn','215'),
 ('farmhouse','The Bauers’ farmhouse',(21.4,4.4),'hut','324 270 468 137 493'),
 ('pine','The road north through the pinewoods',(17.0,1.2),'copse','507'),
 ('fork','The fork in the road',(18.6,2.6),'sign','62 48 166 223'),
 ('bridge','The broken bridge over the chasm',(20.2,1.8),'bridge','239 380 502'),
 ('gorge','The road along Garou Gorge',(21.8,2.8),'chasm','112 49 206 351 444 480'),
 ('wulf','The village of Wulfenstein',(23.6,1.4),'village','140 19 172 204 345'),
 ('sewer','The sewer under Wulfenstein',(24.8,2.4),'sewer','59'),
])
# ---------------- the Carnivale (plan)
group('c_',2.4,24.0,2.2,1.6,[
 ('gate','The Carnivale’s entrance',(0.0,0.0),'tent','134'),
 ('fayre','The fayre',(2.0,0.0),'square','167'),
 ('zelda','Madame Zelda’s tent',(2.0,-1.4),'tent','149 224'),
 ('mirrors','The Hall of Mirrors',(3.6,-1.4),'mirror','63 78 92'),
 ('cage','The Cage',(4.0,0.0),'jail','445 458 470 488'),
 ('arrows','Archer’s Arrows',(3.6,1.4),'tent','104 117'),
 ('puppets','The puppet show',(2.0,1.4),'tent','430'),
 ('cabinet','Crookshanks’ Cabinet of Curiosities',(0.4,1.4),'tent','41'),
 ('master','The Master’s great tent',(5.4,-1.4),'tent','281 3 418'),
 ('ropes','Among the guy ropes after dark',(5.4,1.4),'mark','257 294'),
 ('snake','Serpensa’s tent',(7.0,0.6),'tent','370 385 402'),
 ('wagon','The Puppetmaster’s caravan',(7.0,2.2),'cart','316 344 329'),
])
# ---------------- the Gibbet Tree (plan)
group('g_',24.0,24.0,1.8,1.4,[
 ('bar','The bar room',(0.0,0.0),'tavern','6 131 155 188 220'),
 ('room','Your room',(0.0,-1.4),'roomx','258 72 13'),
 ('corr','The upstairs corridor',(1.6,-1.4),'cross','429'),
 ('meg','Meg’s room',(3.2,-1.4),'roomx','449 481'),
 ('stable','The stable yard',(1.6,1.4),'barn','226 205 308 274 115 241 295 93 76'),
])
# ---------------- Vereticus’s estate (plan)
group('v_',15.0,31.2,2.8,1.4,[
 ('gates','The locked gates',(0.0,0.0),'gate','508'),
 ('grounds','The grounds and the chained Wolf-Were',(1.6,0.0),'kennel','487 472 451 436 417'),
 ('lib','Vereticus’s library',(3.2,0.0),'roomx','403 357 371 384 301 313 328 343 165 260 210 178 193'),
])
# ---------------- the ruins (plan)
group('r_',29.0,31.2,2.4,1.4,[
 ('ruins','The tumbledown ruins',(0.0,0.0),'ruin','5 38 83 143'),
 ('vault','The domed vault and its pit',(1.6,0.0),'hole','249 101 33 214'),
 ('pit','The flooded chamber at the foot of the pit',(3.2,0.0),'poolx','24 121 221 174 267 432 154'),
])
# ---------------- the windmill (plan)
group('m_',2.4,31.2,2.3,1.4,[
 ('base','The base of the windmill',(0.0,0.0),'stairs','235 256 279'),
 ('stairs','The staircase',(1.6,0.0),'stairs','163 393 476 495 303'),
 ('lab','Professor Arcanum’s laboratory',(3.2,0.0),'hlab','422 120 454 77 22 152 169 184 197 212 231 253 277 337 291'),
])
# ---------------- the Tower of Maun (plan): the spiral staircase climbs from the crypt to the battlements
group('t_',2.4,46.2,2.2,1.05,[
 ('gate','The gatehouse and the courtyard',(0.0,0.0),'arch','56 71 89 360 397 373 240'),
 ('hall','The entrance hall',(2.0,0.0),'hallx','102 7 346'),
 ('ground','The banqueting hall',(3.8,0.0),'table','126'),
 ('cellar','The wine cellar',(2.0,1.4),'barrel','138 153 171'),
 ('crypt','The crypt',(2.0,2.8),'necro','297 309 320 333'),
 ('first','The corridor of armor',(2.0,-1.4),'roomx','187 278 203'),
 ('second','The room of statues',(2.0,-2.8),'statue','217 232 269'),
 ('third','The third floor and the ravens’ roost',(2.0,-4.2),'roomx','348 361 375 394'),
 ('fourth','The portrait gallery',(2.0,-5.6),'roomx','284'),
 ('fifth','The chapel',(2.0,-7.0),'temple','408 424'),
 ('sixth','The corridor before the Lady’s doors',(2.0,-8.4),'cross','435 448 463'),
 ('lady','The Countess’s chamber',(4.2,-8.4),'hhall','477 10 52 36 68 17 141 192 228 173 245 494 255 286 325'),
 ('coffin','The turret of her last coffin',(6.4,-8.4),'casket','263'),
 ('roof','The battlements',(2.0,-9.8),'battlem','273'),
])
# ---------------- the Abbey of the Black Monks (plan)
group('a_',2.4,54.2,1.6,1.4,[
 ('gate','The Abbey’s gate',(0.0,0.0),'gate','11 23 58'),
 ('herb','The herbalist’s workshop',(2.0,-1.4),'roomx','75 91 108'),
 ('dorm','The pilgrims’ dormitory',(4.0,-1.4),'roomx','129 145 164'),
 ('culvert','The culvert',(0.0,1.4),'sewer','39'),
 ('sump','The flooded sump',(0.0,2.8),'poolx','194 211'),
 ('wet','The waterlogged tunnel',(2.0,2.8),'sewer','227'),
 ('flies','The tunnel of the Giant Flies',(0.0,4.2),'mark','242'),
 ('maggots','The maggots’ cavern',(0.0,5.6),'slime','261 293 307 322'),
 ('grille','The junction past the grille',(2.0,5.6),'cross','341'),
 ('cell','The cell',(4.0,4.2),'jail','16'),
 ('fungus','The fungus room',(2.0,7.0),'fungus','421 446 461 475'),
 ('beetles','The junction of the beetles',(4.0,7.0),'cross','492 505 95'),
 ('leech','The leechworm pit',(6.0,8.2),'pit','136 482'),
 ('torture','The torture chamber',(8.0,7.0),'chamber','181'),
 ('archive','The Abbey’s archive',(8.0,4.2),'roomx','356 401 88'),
 ('cata','The catacombs',(4.0,2.8),'necro','282 362'),
 ('charnel','The charnel house',(6.0,2.8),'skull','406'),
 ('cloister','The cloistered courtyard',(6.0,1.4),'court','44'),
 ('nave','The colonnaded nave',(8.0,1.4),'temple','156 80 439 474 491'),
 ('sanct','The sanctuary of the Abbot-Maggot',(10.0,1.4),'slime','262 94 148 365 426 114'),
])
# ---------------- the caves under Sundered Peak (plan). The tunnels cannot all be drawn flat: the musky tunnel from the
# small cave to the Giant Wolf Spider's cave passes under the web-draped way from the meeting of the tunnels.
group('s_',24.6,38.4,1.4,1.2,[
 ('70','The gallery of coloured quartz',(1.5,3.5),'cave','70'),
 ('9','The small cave of three ways',(0.4,1.0),'cave','9'),
 ('415','The cavern of wonder',(2.2,0.8),'crystal','415'),
 ('14','The hatchery',(4.0,1.4),'den','14'),
 ('159','The low cave where the ways part',(2.0,6.2),'cave','159'),
 ('31','The pool chamber',(4.0,4.0),'poolx','31 185'),
 ('142','The meeting of the tunnels',(4.0,7.2),'cave','142 292 383 514 236'),
 ('97','The chimney-cave',(6.2,4.4),'cave','97'),
 ('122','The dead Dwarf',(6.2,2.0),'cave','122 266'),
 ('368','The webbed chamber of the goblins',(6.4,6.4),'cave','368 85'),
 ('207','The junction of three passages',(8.2,4.8),'cave','207'),
 ('433','The Giant Wolf Spider’s cave',(8.6,6.6),'den','433'),
 ('405','The web-draped passage',(11.0,5.0),'mark','405'),
 ('lair','The Spider-Queen’s crystal lair',(10.2,2.6),'crystal','442 2 219 304 125 67 162 252 364'),
 ('stal','The stalactite tunnel',(8.2,1.8),'mark','498 396'),
])
# ---------------- Castle Wulfen (plan)
group('w_',26.0,64.0,1.8,1.4,[
 ('court','The gatehouse and the entrance hall',(2.0,0.0),'arch','390 510 196 387'),
 ('kitchen','The castle kitchens',(0.0,0.0),'hkitchen','319 65 280 359 183 50 467 119 338'),
 ('passage','The corridor to the right',(4.0,0.0),'cross','340'),
 ('dungeon','The dungeons',(5.6,0.0),'jail','74'),
 ('ante','The antechamber at the top of the stairs',(2.0,-1.4),'roomx','146'),
 ('music','The Music Room',(0.4,-2.8),'chamber','105 225'),
 ('map','The Map Room',(3.6,-2.8),'roomx','180 130'),
 ('turret','The turret corridor and the pendulum',(5.2,-2.8),'mark','512 471 42 447 110'),
 ('wax','The turret room of the black mirror',(6.8,-2.8),'mirror','208 264 34 127'),
 ('corr','The corridor of portraits',(2.0,-4.2),'roomx','321 485'),
 ('junction','The junction of three doors',(2.0,-5.4),'cross','158'),
 ('library','The library',(0.0,-7.0),'roomx','428 100 459'),
 ('workshop','The artificer’s workshop',(2.0,-6.4),'chamber','310 452 317'),
 ('banquet','The banqueting chamber',(4.0,-7.0),'table','496 306 349 312 381'),
 ('count','Count Varcolac’s chamber',(5.8,-7.8),'hhall','352 47 247 441 423 513 79 230 81 315 327 372 450 479 150 503 25 285 189 300 399 133 216 464 21 515'),
])
POINTS={}
L=lambda pre,pairs:[('',[pre+a,pre+b],'lane') for a,b in pairs]
R=lambda pre,pairs,k='road':[('',[pre+a,pre+b],k) for a,b in pairs]
ROADS=[]
ROADS+=R('o_',[('wolves','shack'),('wolves','hunt'),('hunt','cottage'),('hunt','herb'),('herb','cottage'),('wolves','strig'),('strig','fields'),
  ('strig','keeper'),('keeper','maun'),('maun','kafka'),('strig','pool'),('pool','cross'),('cross','frost'),('frost','maun'),('cross','vpath'),('vpath','elm'),('vpath','gypsies'),('elm','varg'),
  ('maun','road350'),('road350','moth'),('moth','varg'),('strig','moorrd'),('moorrd','rider'),('moorrd','fen'),('fen','shrine'),('rider','moorcamp'),('moorcamp','fen'),('shrine','crows'),('crows','balci'),
  ('rider','balci'),('balci','balcird'),('balcird','storm'),('balcird','varg'),('varg','clearing'),('varg','huntf'),('huntf','crags'),('varg','farmtrack'),('farmtrack','wheat'),('farmtrack','pasture'),
  ('wheat','farmyard'),('pasture','farmyard'),('farmyard','barn'),('farmyard','farmhouse'),('barn','farmhouse'),('varg','pine'),('pine','bridge'),('varg','fork'),('fork','bridge'),('bridge','gorge'),('gorge','wulf'),('wulf','sewer'),('balci','cross')],'path')
ROADS+=L('c_',[('gate','fayre'),('fayre','zelda'),('fayre','mirrors'),('fayre','cage'),('fayre','arrows'),('fayre','puppets'),('fayre','cabinet'),('cage','master'),('cage','ropes'),('ropes','snake'),('ropes','wagon'),('snake','wagon'),('master','ropes')])
ROADS+=L('g_',[('bar','room'),('room','corr'),('corr','meg'),('bar','stable'),('corr','stable')])
ROADS+=L('v_',[('gates','grounds'),('grounds','lib')])
ROADS+=L('r_',[('ruins','vault'),('vault','pit')])
ROADS+=L('m_',[('base','stairs'),('stairs','lab')])
ROADS+=L('t_',[('gate','hall'),('hall','ground'),('hall','cellar'),('cellar','crypt'),('hall','first'),('first','second'),('second','third'),('third','fourth'),('fourth','fifth'),('fifth','sixth'),('sixth','roof'),('sixth','lady'),('lady','coffin')])
ROADS+=L('a_',[('gate','herb'),('gate','dorm'),('gate','culvert'),('culvert','sump'),('sump','wet'),('sump','flies'),('flies','maggots'),('maggots','grille'),('wet','grille'),('grille','fungus'),('grille','cata'),('cell','cata'),('cell','fungus'),('fungus','beetles'),('beetles','leech'),('leech','torture'),('beetles','torture'),('torture','archive'),('archive','nave'),('archive','cloister'),('cata','charnel'),('cata','cloister'),('charnel','cloister'),('cloister','nave'),('nave','sanct')])
ROADS+=L('s_',[('70','9'),('70','415'),('70','31'),('70','159'),('9','415'),('415','14'),('14','31'),('14','122'),('31','159'),('31','97'),('31','142'),('159','142'),('97','122'),('97','368'),('97','207'),('122','stal'),('stal','lair'),('368','207'),('368','433'),('207','433'),('433','405'),('405','lair')])
_SL=lambda x,y:(round(24.6+x*1.4,3),round(38.4+y*1.2,3))
POINTS.update({'sp1':_SL(4.0,-0.6),'sp2':_SL(11.0,-0.6),'sp3':_SL(7.0,8.6),'sp4':_SL(-0.8,9.6),'sp5':_SL(8.6,9.6)})
ROADS+=[('',['s_14','sp1','sp2','s_405'],'lane'),('',['s_142','sp3','s_405'],'lane'),('',['s_9','sp4','sp5','s_433'],'lane')]
ROADS+=L('w_',[('court','kitchen'),('court','passage'),('passage','dungeon'),('court','ante'),('ante','music'),('ante','map'),('map','turret'),('turret','wax'),('map','corr'),('music','corr'),('corr','junction'),('junction','library'),('junction','workshop'),('junction','banquet'),('library','workshop'),('workshop','banquet'),('library','banquet'),('banquet','count')])
import json as _j
_SP=_j.load(open('/tmp/dm/ffe29.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
JUMPS=set()
_EX=set()
for a,b in _SP['edges']:
    if (a,b) in JUMPS or a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
WALK_EXITS=[list(x) for x in sorted(_EX)]
FORCE_JUMPS=JUMPS
COAST=[(-1.0,-1.0),(39.6,-1.0),(39.6,19.8),(-1.0,19.8)]
LANDLOCK=True
ISLES=[]
LAKES=[]
RIVERS=[]
_M=lambda pts:[(round(x*1.55,2),round(y*1.25,2)) for x,y in pts]
RAVINES=[_M([(19.9,0.0),(20.2,1.8),(21.4,3.5),(23.2,3.9),(25.6,3.6)])]
REGIONS=[('marsh',_M([(1.2,6.3),(3.7,6.1),(3.7,8.1),(1.2,8.3)])),
 ('woods',_M([(-0.8,8.8),(4.2,8.6),(4.6,15.6),(-0.8,15.6)])),
 ('woods',_M([(6.6,6.8),(7.6,4.8),(9.4,4.6),(13.4,5.2),(13.8,9.0),(12.8,11.4),(9.6,11.0),(6.6,10.8)])),
 ('scrub',_M([(-0.6,3.2),(7.0,2.8),(7.2,8.6),(4.4,9.0),(-0.6,8.6)])),
 ('peaks',_M([(10.6,-0.9),(25.6,-0.9),(25.6,0.5),(19.6,0.6),(13.6,1.4),(10.6,1.4)])),
 ('woods',_M([(14.0,1.6),(18.4,0.8),(19.2,2.0),(17.2,3.4),(14.0,3.4)])),
 ('hills',_M([(16.8,3.6),(22.8,3.4),(22.8,7.4),(16.6,7.4)])),
 ('hills',_M([(13.8,7.6),(17.0,7.6),(17.0,10.6),(13.8,10.6)])),
 ('slope',_M([(19.4,0.8),(25.6,0.6),(25.6,5.0),(19.6,4.8)]))]
REGION_LABELS=[('The western forests',6.4,19.1,0,'o_wolves'),('The moors',5.27,4.0,0,'o_fen'),('The Orsov Mountains',29.76,-0.25,0,'o_wulf'),('The forest',14.88,7.5,0,'o_cross')]
LABEL_OFF=24
LABEL_POS={'s_207':(24,-20,'start'),'s_405':(0,34,'middle'),'w_passage':(0,-28,'middle'),'g_corr':(0,32,'middle'),'g_room':(-26,5,'end'),'a_cata':(0,-30,'middle'),'w_court':(0,34,'middle'),'w_kitchen':(0,-30,'middle'),'o_storm':(0,-30,'middle'),'c_ropes':(0,32,'middle'),'v_grounds':(0,34,'middle'),'r_vault':(0,34,'middle'),'a_charnel':(0,32,'middle'),'a_nave':(0,-30,'middle'),'a_sanct':(0,34,'middle'),'w_turret':(0,-30,'middle')}
EXTENT=[(42.8,-1.4)]
_TT={'c_':'The Carnivale at Balci','g_':'The Gibbet Tree','v_':'Vereticus’s estate','r_':'The ruins','m_':'The windmill','t_':'The Tower of Maun','a_':'The Abbey of the Black Monks','s_':'The caves under Sundered Peak','w_':'Castle Wulfen'}
INSETS=[]
for _p,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p)]+[v[0] for k,v in POINTS.items() if _p=='s_']; _ys=[v[2] for k,v in P.items() if k.startswith(_p)]+[v[1] for k,v in POINTS.items() if _p=='s_']
    INSETS.append((round(min(_xs)-2.4,2),round(min(_ys)-1.7,2),round(max(_xs)+2.4,2),round(max(_ys)+1.3,2),_t,_p))
GRID_PRE=('c_','g_','v_','r_','m_','t_','a_','s_','w_')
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
    build_secs('ffe29')

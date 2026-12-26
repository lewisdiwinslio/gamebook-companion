# Deathmoor, laid out from the book's own directions, north up. Arion, a seaport of Khul, lies in the east: the docks
# below the hill, the taverns of the dockland and Creel-makers' Alley, the market and the royal palace up the hill, and
# Baron den Snau's walled mansion in the grand part of town (its front gate to the north, the garden and rear of the
# house to the south, the west side close against the wall). Three days west along the road you meet Otus; Outpost lies
# north of the ambush and a great forest south. Further west is the scummy river at the edge of Deathmoor: upstream the
# bobbing platforms and the grey-green cloud over the ruined temple, downstream the towpath, the Blackhearts' camp to the
# south-east, the Spit Viper's bend and the ford. Beyond the ridge on the west bank lie the bleak valley with its ruined
# farmhouse, the well to the south and the cliff of the great landslip, the gulley, the hillock with its dolmen, and the
# marsh itself; past its north-western edge the ruined town, the land of the Flintskins, the crows' hill and the door to
# Arachnos' hide-out. The marsh, the ruined town, the Flintskin village, the tunnel in the cliff and the hide-out beneath
# Deathmoor are plans beside the map.
TITLE='Deathmoor'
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
# ---------------- the lands west of Arion (the main map)
group('o_',0.0,0.0,1.5,1.5,[
 ('road','The road west of Arion',(17.6,6.4),'road','200'),
 ('meet','Where Otus meets you',(16.0,6.4),'person','88 231 137 394'),
 ('ambush','The tall grass where Fang-zen strikes',(14.6,6.6),'bush','306 97 187 30'),
 ('outpost','Outpost',(14.4,4.4),'village','52 102 190 313 91 304'),
 ('cottage','The burned-out cottage',(15.6,3.8),'ruin','224 204 62 12 179'),
 ('forest','The edge of the great forest',(14.4,8.6),'copse','165'),
 ('camp','Camp in the open',(12.8,5.6),'camp','278 235 371'),
 ('oaks','The stand of oaks',(11.4,6.2),'copse','216 266'),
 ('upriver','The bobbing platforms upstream',(9.8,4.2),'river','68 269 104'),
 ('cloud','The grey-green cloud',(9.6,2.8),'whirl','169 140 299'),
 ('temple','The ruined temple of the ancients',(9.4,1.6),'temple','13'),
 ('towpath','The towpath downstream',(9.8,8.2),'river','220 45 259 271'),
 ('encamp','The Blackhearts’ encampment',(11.0,9.4),'tent','386'),
 ('bend','Where the Spit Viper waits',(9.6,9.8),'river','373 347 127'),
 ('ford','The ford',(9.5,10.8),'bridge','14'),
 ('milestone','The shattered milestone',(10.0,11.8),'stones','58'),
 ('ridge','The ridge west of the river',(8.0,5.0),'hill','159 277 246'),
 ('mist','The mist on the slope',(6.6,5.8),'whirl','8 295 81'),
 ('valley','The bleak valley',(7.2,3.0),'glen','379 321 124 255 301 362 36 338 78'),
 ('farm','The ruined farmhouse',(6.8,1.8),'ruin','351 391 156'),
 ('slope','The steep slope north of the farmhouse',(6.8,0.6),'hill','263 287'),
 ('well','The well',(7.6,7.0),'well','355 341'),
 ('cliff','The top of the landslip cliff',(7.2,8.8),'rocks','42'),
 ('nest','The Pterolins’ nest',(6.6,9.8),'rocks','285 267 116'),
 ('fork','The fork by the cliff',(5.6,8.9),'cross','368'),
 ('gulley','The gulley of the Cave People',(4.4,9.4),'rocks','25 121 241 133 345 163 249'),
 ('cavemen','Where the cavemen ambush you',(3.6,8.6),'rocks','146'),
 ('nandi','North past the gulley',(5.2,7.8),'rocks','292'),
 ('hillock','The hillock with the dolmen',(4.4,6.8),'hill','382 139 53 106 144'),
 ('demon','The Mist Demon',(5.4,5.4),'whirl','399'),
 ('margin','The margins of the marsh',(3.0,6.4),'water','4 212 236 290 170 89 134 141 288'),
 ('nwedge','The north-western edge of the marsh',(1.4,3.4),'water','281'),
 ('fringe','The toadstools on the fringe of the marsh',(2.6,2.4),'fungus','126 245 136 330'),
 ('cradoc','The Cradoc',(0.6,2.6),'beast','96 79 168 147'),
 ('ruins','The ruins of an ancient town',(1.0,1.4),'ruin','270'),
 ('flint','The land of the Flintskins',(3.2,0.8),'hill','69 166 389'),
 ('crows','The rise above the blasted tree',(4.8,0.2),'hill','16 193 344'),
 ('hollow','The hollow by the lightning-blasted tree',(5.8,-0.4),'bigtree','223 328 336 363 260 309 181 27 57'),
 ('door','The ancient door in the hillside',(5.6,-1.6),'door','289'),
])
# ---------------- Arion (plan)
group('a_',31.6,-2.6,1.4,1.1,[
 ('palace','The royal palace',(2.0,0),'bighouse','start'),
 ('market','The market-place',(2.0,1.2),'shop','150'),
 ('bushel','The Bushel',(0.6,2.4),'inn','211 233 283 17 135 294 369 392 90'),
 ('alley','Creel-makers’ Alley',(1.6,2.8),'alley','222'),
 ('elfbane','The Elfbane Bar',(2.6,2.4),'tavern','189 28'),
 ('guard','The City Guard station',(3.8,2.4),'house','56 95 357 381'),
 ('street','The cobbled street',(3.4,3.4),'alley','10 83 329'),
 ('keel','The Barnacled Keel',(1.6,4.0),'tavern','1 64 75 268 161 132 317 93 87 5 390 353 337 23 48 145 384'),
 ('docks','The docks',(2.6,4.8),'anchor','171 122 364 35 343'),
 ('boat','Your boat at the quay',(3.8,5.0),'boat','388 117'),
 ('copse','The copse of the Gutterlags',(3.6,0.6),'copse','273 310'),
])
# ---------------- Baron den Snau's mansion (plan)
group('b_',33.2,7.6,1.2,1.0,[
 ('gate','The main gate and the porter’s gatehouse',(2.0,0),'gate','125 297 323 202 130 280 251 100 359'),
 ('front','The front door',(2.0,1.0),'door','155 213 340'),
 ('outwall','Outside the western wall',(-0.4,0.8),'roomx','177 50 185'),
 ('wpath','The path between the wall and the house',(0.6,2.0),'hallx','183 114 107 7 327 397 158'),
 ('hall','The entrance-hall and its staircase',(2.0,2.0),'stairs','197 395 225 257 286 72 119 244 264 303 209'),
 ('ballroom','The ballroom',(1.2,3.0),'hhall','77'),
 ('torture','The torture-chamber',(3.0,3.0),'htort','319 227'),
 ('store','The storeroom of the Baron’s files',(3.0,4.0),'hstore','80 20 109 142 261 174 312 218 192 148'),
 ('cellar','The cellar',(2.0,4.0),'roomx','237 3'),
 ('rear','The rear of the house',(2.0,5.0),'hallx','366 38 242 164 229 315 331 32 128'),
 ('shrub','The shrubbery by the west wall of the garden',(0.8,6.0),'bush','308'),
 ('bonfire','The bonfire in the garden',(3.2,6.0),'garden','350 254 206 239 291'),
 ('swall','The southern wall',(2.0,7.0),'roomx','60'),
])
# ---------------- Deathmoor marsh (plan)
group('m_',-15.0,3.6,1.3,1.1,[
 ('village','The stilted village of the Marsh Orcs',(6.0,1.8),'hutr','361 43 149 334 65 296 385 110 6'),
 ('sparse','Where the tussocks grow sparser',(4.0,4.2),'water','34'),
 ('tussocks','The tussocks over open water',(2.6,5.0),'water','221 29 61 387 354 318'),
 ('skiff','The ancient skiff',(1.4,5.8),'boat','279 173 367'),
 ('longship','The royal longship on the lake shore',(0.2,5.0),'shipw','247 232 307 188'),
 ('semerle','The Semerle’s pool',(4.0,3.0),'water','207'),
 ('hargon','Where the Hargon hunts',(3.2,1.8),'beast','24'),
 ('mere','The patch of dense mist',(2.0,1.0),'whirl','311 47 253 178 39 262 332 162 184 333'),
 ('west','The endless marsh, veering west',(0.4,3.4),'water','346'),
 ('bog','The deep bog',(1.8,2.8),'water','73'),
 ('orc','The tussock where the Marsh Orc drinks',(5.2,6.4),'water','99 118 21 186 92 205 265'),
 ('willow','The hollow willow',(4.0,6.8),'bigtree','214 398'),
 ('tendril','The Tendril Grass',(6.0,8.8),'bush','154 226'),
 ('slime','The Slime Monster',(6.8,6.0),'slime','55'),
 ('circles','The familiar pools',(5.0,7.8),'water','365 76'),
 ('flesh','The Flesh-Eater',(3.6,7.8),'beast','195'),
 ('ghosts','The Marsh Ghosts',(3.0,6.6),'whirl','342'),
])
# ---------------- the ruined town (plan)
group('g_',-16.4,-5.2,2.2,1.7,[
 ('street','The deserted main street',(2.0,0),'square','393 219 196'),
 ('hall','The ruined town hall',(2.0,1.2),'hhall','85'),
 ('stair','The collapsing stone stairs',(3.0,1.8),'stairs','138 358 375 293'),
 ('landing','The landing and its hiding-place',(3.0,2.8),'roomx','49 115'),
 ('basement','The flooded basement',(1.6,2.6),'poolx','157 51 108 167 274'),
])
# ---------------- the Flintskin village (plan)
group('f_',-5.4,-9.6,2.0,1.1,[
 ('square','The pole in the village square',(2.0,1.0),'poles','316 37 63 160 101 112 191 129 238 256 230 243 300 31 376'),
 ('elders','The elders’ hut',(3.4,1.0),'hut','352 105 46 180 322 400 120 194'),
 ('outside','Outside the elders’ hut',(3.4,2.2),'hut','360'),
 ('huts','A hut near the edge of the village',(0.8,2.0),'hut','198 250 41 11'),
 ('ravine','The narrow pass out of the ravine',(2.0,3.4),'rocks','302 276 203'),
])
# ---------------- the tunnel in the cliff (plan)
group('c_',-9.4,20.6,2.4,1.1,[
 ('mouth','The tunnel behind the nest',(0,0),'cave','208'),
 ('narrow','Where the tunnel narrows',(1.2,0),'hallx','18 377 175'),
 ('fire','Where the fireball comes',(2.4,0),'hallx','26 113 282 349 86'),
 ('lava','The cavern of the lava pool',(3.6,0),'chasm','199 22 252 215 151 324'),
 ('end','The far end of the tunnel',(4.8,0),'hallx','15'),
])
# ---------------- Arachnos' hide-out beneath Deathmoor (plan)
group('u_',44.2,-2.0,1.8,1.0,[
 ('cave','The cave of the goat statues',(1.0,0),'statue','325'),
 ('spikes','The left-hand passage',(0,0.8),'hallx','383'),
 ('shaft1','The top of the magical hole',(2.0,1.0),'shaft','71'),
 ('hornets','The side tunnel of the hornets',(3.4,1.0),'hallx','372'),
 ('shaft2','Floating down the hole',(2.0,2.0),'shaft','98'),
 ('orc','The side tunnel with the dead Orc',(3.4,2.0),'hallx','172'),
 ('shaft3','Further down the hole',(2.0,3.0),'shaft','210'),
 ('forge','Arachnos’ forge',(3.4,3.0),'hfire','111 348'),
 ('shaft4','The floor looming below',(2.0,4.0),'shaft','234'),
 ('maggots','The tunnel of maggots',(0.6,4.0),'hallx','356'),
 ('shaft5','The last side tunnel',(2.0,5.0),'shaft','9'),
 ('bars','The dead end with the bars',(0.6,5.0),'jail','33 123 258'),
 ('bottom','The tunnel at the foot of the hole',(2.0,6.0),'hallx','67 320 374 380 74 152 182 44 314 240 339'),
 ('tj','The T-junction',(3.4,6.0),'cross','59'),
 ('army','The passage to the army’s cavern',(4.6,4.8),'hallx','176'),
 ('door272','The stout wooden door',(3.4,5.0),'door','272'),
 ('j82','The junction below the magical tunnel',(6.4,5.6),'cross','82'),
 ('lever','The door with the lever',(5.4,7.2),'door','131 228'),
 ('dark','The dark tunnel',(4.0,8.4),'dark','326 94'),
 ('milli','The Giant Millipede’s diversion',(5.4,8.8),'hallx','153 54'),
 ('rats','Where the giant rats come out',(2.8,9.0),'hallx','2 40'),
 ('pool','The lair of the Pool Crawler',(4.0,9.6),'poolx','275 217 201 305'),
 ('net','The corridor of the three doors',(4.0,10.8),'hallx','335 19 396 370 103 66 70 378 248 143 298'),
 ('chambers','Arachnos’ chambers of mirrors',(4.0,12.0),'hmirror','284 84'),
])
POINTS={}
L=lambda pre,pairs:[('',[pre+a,pre+b],'lane') for a,b in pairs]
R=lambda pre,pairs,k='road':[('',[pre+a,pre+b],k) for a,b in pairs]
ROADS=[]
ROADS+=R('o_',[('road','meet'),('meet','ambush')])
ROADS+=R('o_',[('ambush','outpost'),('ambush','forest'),('outpost','cottage'),('outpost','camp'),('ambush','camp'),('camp','oaks'),('oaks','upriver'),('oaks','towpath'),('upriver','cloud'),('cloud','temple'),
  ('towpath','encamp'),('towpath','bend'),('bend','ford'),('bend','milestone'),('upriver','ridge'),('ford','ridge'),('ridge','mist'),('ridge','valley'),('ridge','well'),('mist','valley'),('valley','farm'),('farm','slope'),
  ('well','cliff'),('cliff','nest'),('cliff','fork'),('fork','gulley'),('fork','nandi'),('gulley','cavemen'),('cavemen','hillock'),('nandi','hillock'),('hillock','demon'),('demon','valley'),('hillock','margin'),
  ('nwedge','fringe'),('nwedge','cradoc'),('nwedge','ruins'),('fringe','flint'),('cradoc','ruins'),('ruins','flint'),('slope','flint'),('flint','crows'),('crows','hollow'),('hollow','door')],'path')
ROADS+=L('a_',[('palace','market'),('market','alley'),('alley','bushel'),('alley','elfbane'),('elfbane','guard'),('elfbane','street'),('alley','keel'),('keel','docks'),('docks','boat'),('market','copse')])
ROADS+=L('b_',[('gate','front'),('gate','outwall'),('outwall','wpath'),('wpath','front'),('front','hall'),('hall','ballroom'),('hall','torture'),('torture','store'),('store','cellar'),('cellar','rear'),('ballroom','rear'),('rear','shrub'),('rear','bonfire'),('shrub','swall'),('bonfire','swall')])
ROADS+=L('m_',[('village','orc'),('village','semerle'),('sparse','semerle'),('sparse','tussocks'),('tussocks','skiff'),('skiff','longship'),('longship','west'),('semerle','hargon'),('hargon','mere'),('west','bog'),('bog','hargon'),
  ('orc','willow'),('orc','slime'),('orc','tendril'),('tendril','circles'),('circles','flesh'),('willow','ghosts'),('ghosts','sparse'),('slime','village')])
ROADS+=L('g_',[('street','hall'),('hall','stair'),('stair','landing'),('hall','basement')])
ROADS+=L('f_',[('square','elders'),('elders','outside'),('square','huts'),('square','ravine')])
ROADS+=L('c_',[('mouth','narrow'),('narrow','fire'),('fire','lava'),('lava','end')])
ROADS+=L('u_',[('cave','spikes'),('cave','shaft1'),('shaft1','hornets'),('shaft1','shaft2'),('shaft2','orc'),('shaft2','shaft3'),('shaft3','forge'),('shaft3','shaft4'),('shaft4','maggots'),('shaft4','shaft5'),('shaft5','bars'),('shaft5','bottom'),
  ('bottom','tj'),('tj','door272'),('tj','lever'),('door272','army'),('forge','j82'),('army','j82'),('j82','lever'),('lever','dark'),('dark','milli'),('dark','rats'),('milli','pool'),('rats','pool'),('pool','net'),('net','chambers')])
import json as _j
_SP=_j.load(open('/tmp/dm/ff55.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
JUMPS=set()
_EX=set()
for a,b in _SP['edges']:
    if (a,b) in JUMPS or a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
WALK_EXITS=[list(x) for x in sorted(_EX)]
FORCE_JUMPS=JUMPS
COAST=[(-0.6,-3.2),(13.0,-3.6),(28.0,-3.2),(28.4,8.0),(28.0,19.2),(13.0,19.6),(-0.6,19.2),(-1.0,8.0)]
LANDLOCK=True
ISLES=[]; LAKES=[]; RIVERS=[([(15.0,0.3),(14.85,3.0),(15.15,6.3),(15.3,9.3),(15.15,12.3),(14.85,14.7),(14.25,16.2),(13.5,18.6)],0.4)]
REGIONS=[('marsh',[(0.3,6.9),(3.0,6.6),(5.7,8.4),(5.4,11.4),(2.4,11.7),(0.3,10.2)]),('hills',[(8.4,-1.2),(11.7,-0.9),(11.7,1.8),(8.7,1.5)])]
REGION_LABELS=[('Deathmoor',1.5,7.8,0,'o_margin'),('The road to Arion',27.0,12.0,0,'o_road')]
LABEL_OFF=24
LABEL_POS={'o_road':(0,30,'middle'),'o_meet':(0,-24,'middle'),'o_ambush':(0,32,'middle'),'o_crows':(24,-14,'start'),'o_bend':(-24,6,'end'),'o_fringe':(0,32,'middle'),
 'o_nandi':(24,-12,'start'),'o_fork':(0,30,'middle'),'a_boat':(0,28,'middle'),'a_docks':(-24,6,'end'),'b_gate':(24,-16,'start'),'b_front':(24,-14,'start'),'b_cellar':(-24,6,'end'),'b_store':(24,10,'start'),'b_rear':(24,-12,'start'),
 'f_huts':(-24,6,'end'),'c_mouth':(0,32,'middle'),'c_narrow':(0,-26,'middle'),'c_fire':(0,32,'middle'),'c_lava':(0,-26,'middle'),'c_end':(0,32,'middle'),
 'u_forge':(24,16,'start'),'u_orc':(24,-12,'start'),'u_door272':(0,-24,'middle'),'u_shaft5':(24,20,'start'),'u_bars':(-24,6,'end'),'u_army':(24,14,'start'),'u_j82':(0,30,'middle'),'u_tj':(0,-22,'middle'),'o_cliff':(24,-12,'start'),'o_hollow':(24,10,'start'),'b_wpath':(0,30,'middle'),'b_hall':(24,-2,'start'),'o_cloud':(24,6,'start'),'g_street':(24,-14,'start'),'g_hall':(-24,6,'end'),'g_stair':(24,6,'start'),'g_landing':(24,6,'start'),'m_west':(0,30,'middle'),'m_sparse':(24,-12,'start'),'g_basement':(-24,6,'end'),'u_shaft4':(24,-14,'start'),'u_shaft2':(-24,-4,'end'),'u_shaft3':(-24,14,'end')}
_TT={'a_':'Arion','b_':'The mansion of Baron den Snau','m_':'The marsh of Deathmoor','g_':'The ruined town','f_':'The Flintskin village','c_':'The tunnel in the cliff','u_':'Arachnos’ hide-out beneath Deathmoor'}
INSETS=[]
for _p,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p)]; _ys=[v[2] for k,v in P.items() if k.startswith(_p)]
    INSETS.append((round(min(_xs)-2.6,2),round(min(_ys)-1.7,2),round(max(_xs)+3.6,2),round(max(_ys)+1.3,2),_t,_p))
GRID_PRE=('b_','g_','c_','u_')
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

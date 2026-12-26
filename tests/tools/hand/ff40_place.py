# Dead of Night, laid out from the book's own text and its map of northern Gallantaria (inside the front cover), north up.
# Crowford lies in the south. The main road runs north from it through the Glaydon Forest, with the track to Sharleena's
# cottage in the Horned Hills off to the west, to a crossroads: west to Weddonbridge (the road heads west, then bends north,
# with hills and the Parchment's cave to the right), north past the Hanged Man Inn and the rocky pass to Colton-on-the-Marsh,
# and east towards Astonbury (the caravan, the night camp, the fork by the river where the barge waits, the north-west road
# back towards Colton, and the plague barricade before Astonbury). The River Merton runs west to east north of Colton;
# Axmoor stands on its north bank in the west, Stanford north of the great wooden bridge, Dunningham north again under the
# Cragrock Peaks, and Myurr's tower in the peaks to the north-east, at the end of the forest track.
# The road north from Weddonbridge passes the charred firs, the ridge and the ruined tower before the bridge into Axmoor.
# Plans beside the map show Crowford, Colton and the mill, Weddonbridge, the Land-Blight at Axmoor, Dunningham, the
# Netherworld and Myurr's tower. The rooms of coloured doors in the tower do not agree with each other (the book calls them
# Doors of Teleportation), so they are drawn as a cluster and every move between them is a jump.
# One crossing is drawn on purpose, inside the Land-Blight: the steps up to the short corridor above the hatch (272, 280
# to 364) rise over the dark, cramped way from the corridor under the hatch to the dungeon (385 to 207).
TITLE='Dead of Night'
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
# ---------------- northern Gallantaria (the main map)
group('o_',0.0,0.0,2.2,2.2,[
 ('crow','Crowford',(10.8,16.0),'village','start 1'),
 ('forest','The main road in the Glaydon Forest',(9.6,14.2),'copse','148 368 33'),
 ('shar','Sharleena’s cottage in the Horned Hills',(7.4,13.4),'hut','61 214 345 298 319 241 383 161 190 118 81 10 310'),
 ('cross','The crossroads',(9.2,11.8),'sign','142 4 134 337 200 103 303'),
 ('inn','The Hanged Man Inn',(8.0,10.8),'tavern','72 94 115 202 234 314 145 251 373 393 2 388 301 350'),
 ('room','Your room at the inn',(6.8,10.4),'house','15 180 35 20 399'),
 ('pass','The rocky pass and the force-wall',(8.6,9.4),'pass','76 112 275 43 215'),
 ('csign','The sign to Colton-on-the-Marsh',(7.8,8.4),'sign','9 19 162'),
 ('colt','Colton-on-the-Marsh',(9.2,7.6),'village','153'),
 ('shrine','The fork by the broken shrine',(9.4,6.6),'cross','11 32 225'),
 ('blast','The blasted road to Axmoor',(6.2,6.8),'ruin','21 206 221'),
 ('mbridge','The great wooden bridge over the Merton',(9.6,5.9),'bridge','391'),
 ('rite','The clearing of the Rite of Reanimation',(7.8,4.9),'camp','198 387 104 268 375 65 248 54 49 285 144'),
 ('stan','Stanford',(9.8,4.2),'village','24 143 86 187 228 223'),
 ('farm','Tom Hickson’s farm',(11.6,3.8),'barn','156 193 117 211 129 318 102'),
 ('riders','The tall oak by the north road',(10.6,3.2),'bigtree','362 178 132'),
 ('coach','The overturned coach',(9.6,2.4),'cart','185 342 270 376 322 171 78 257'),
 ('dun','Dunningham',(8.4,1.6),'village','240'),
 ('barge','Aboard Grumont’s barge on the River Merton',(10.6,6.1),'ship','389 17 92 160 261 317 236'),
 ('ax','Axmoor',(3.6,4.8),'village','339'),
 ('raft','The raft on the stream north of Axmoor',(4.8,3.4),'raft','374'),
 ('wagon','The road north to Dunningham',(6.2,2.6),'cart','229 274 95 250 354 147 294 324 155'),
 ('wroad','The road west to Weddonbridge',(6.2,12.0),'road','249'),
 ('cave','The cave in the hills',(5.6,10.6),'cave','150 271 281 121 5 208 371'),
 ('wcross','The roadside cross',(4.2,10.4),'cross','58 306 25 75'),
 ('wed','Weddonbridge',(3.8,9.2),'village','105'),
 ('firs','The charred firs on the north road',(3.4,8.2),'copse','351'),
 ('ridge','The ridge by the north road',(4.6,7.6),'hill','330 140'),
 ('rtower','The ruined tower',(2.8,6.8),'ruin','113 165 282 44 83'),
 ('caravan','The caravan on the Astonbury road',(11.2,11.6),'cart','136 8 42 217 174'),
 ('wolves','The night camp where the wolves come',(12.6,11.0),'camp','63'),
 ('fork','The fork by the river and the barge',(12.8,9.6),'bridge','265 333'),
 ('left','The grassy clearing on the north-west road',(11.0,8.8),'camp','71 204 328 182 122 311 22 357'),
 ('barr','The plague barricade before Astonbury',(14.0,8.6),'gate','295 91'),
 ('lost','Lost in the woods round Astonbury',(13.2,5.8),'copse','127 366'),
 ('track','The forest track to the tower',(11.8,1.6),'copse','245 46 96 331 222'),
 ('tower','Myurr’s tower in the Cragrock Peaks',(13.4,0.6),'tower','98 266 336'),
])
# ---------------- Crowford (plan): the road comes up from the south past the gibbet, the fields to the west
group('c_',18.8,39.0,1.5,1.3,[
 ('gibbet','The gibbet by the road',(3.0,6.0),'skull','107 219 126'),
 ('fields','The fields and Black Jack the scarecrow',(0.4,5.0),'stones','327 205 16'),
 ('home','Your parents’ home',(1.6,3.0),'house','51'),
 ('tavern','The tavern',(3.6,2.0),'tavern','166 289 378 67 244'),
 ('church','The church',(5.6,3.0),'temple','353 181 45'),
 ('grave','The graveyard',(7.4,3.6),'skull','85 31 232 3 277'),
 ('oak','The blasted oak',(3.0,0.0),'bigtree','262 390 341'),
])
# ---------------- Colton-on-the-Marsh (plan): the mill stands on its island at the end of the causeway
group('k_',37.4,1.7,1.5,1.3,[
 ('sky','In the air over Colton',(0.4,0.0),'mark','175'),
 ('barn','The farmyard barn',(0.0,2.0),'barn','57'),
 ('tree','The tall tree',(1.6,3.4),'bigtree','264'),
 ('square','The village square',(3.4,2.6),'plaza','382 60 361 13 97 321'),
 ('marsh','The marsh paths',(5.6,4.8),'quick','131 259 395 100'),
 ('cause','The causeway',(5.6,2.0),'path','335 87'),
 ('mill','The old mill on its island',(7.6,0.8),'ruin','196 349 39 173 28'),
 ('chamb','Magrand’s chamber in the mill',(9.4,0.0),'necro','235 48 243 372 304 293'),
])
# ---------------- Weddonbridge (plan)
group('w_',37.4,11.9,1.5,1.3,[
 ('house','The wooden house',(0.4,0.6),'house','394 90 139 12 192'),
 ('out','The square before the stone hall',(2.6,1.6),'plaza','312 159 38'),
 ('hall','The stone hall',(4.6,1.0),'hall','338 212 110 325 123 230'),
 ('roof','The trapdoor in the roof',(6.6,0.0),'stair','286 359 50 70'),
 ('back','Outside the back door',(6.6,2.2),'door','258'),
])
# ---------------- Axmoor (plan): the wharf and the bridge, the clearing, and the inside of the Land-Blight
group('a_',39.16,18.8,2.2,1.6,[
 ('bridge','The far end of the bridge',(0.0,0.0),'bridge','125 55'),
 ('clear','The clearing round the Land-Blight',(2.0,0.4),'ruin','130 287'),
 ('wharf','The wharf',(4.2,0.0),'jetty','381 299 62 40 291 370 360'),
 ('porch','The porch of the iron door',(-0.2,1.8),'door','141 158 220'),
 ('hole','The hole in the ground',(4.4,1.8),'hole','73'),
 ('far','The far corridor with the hatch',(-0.2,3.4),'hallx','168'),
 ('tube','The organic tube',(5.2,4.2),'shaft','186 197 246 176'),
 ('corr','The broad hot corridor',(3.0,4.6),'hallx','101'),
 ('heart','The chamber of the beating heart',(3.9,5.9),'chamber','254 309 377 93 213 239 315 30'),
 ('below','The corridor under the hatch',(0.8,7.0),'hallx','385'),
 ('steps','The steps up to the wooden hatch',(3.0,7.0),'stairs','272 280'),
 ('tunnel','The small tunnel',(5.2,7.0),'chute','227'),
 ('core','The core: the Death-Stone and the worm-furnace',(-0.8,7.6),'chamber','323 352 233 356 305 164 27 191 69 252 59 52'),
 ('dung','The dungeon of living walls',(3.0,9.4),'jail','207 108 263 346 149 133 332 80'),
 ('exit','The sunlit exit',(-0.8,9.6),'door','116 26'),
 ('hatch','The short corridor above the hatch',(0.8,9.6),'hallx','364'),
])
# ---------------- Dunningham (plan): the watchtower in the middle, the pond, the Temple and the Courthouse to the west
group('d_',38.6,37.24,2.0,1.6,[
 ('top','The top of the watchtower and the Baleful Eye',(4.6,0.6),'tower','253 307 82 138'),
 ('shelter','The ruins below the tower',(2.6,1.2),'ruin','224'),
 ('orcs','The room of the dice players',(6.4,1.6),'table','157 170 334 114 367 179 269'),
 ('store','The storeroom at the foot of the tower',(6.4,3.4),'store','209 290 203 128'),
 ('door','The door of the watchtower',(4.6,3.6),'door','313 242 320 84 260 326 106 369'),
 ('temple','The ruined Temple',(1.0,3.0),'temple','380 146 216'),
 ('court','The Courthouse',(-0.6,4.0),'hall','66'),
 ('pond','The pond',(1.0,5.2),'pond','344 99'),
 ('street','The rubble street and the open square',(6.4,5.4),'square','302'),
 ('ruins','The ruins where the Orcs drink',(4.0,5.6),'ruin','183 172 194 340 276 296 231'),
 ('pool','The pool beneath the Courthouse',(-0.6,6.0),'poolx','358 53 29 397'),
 ('west','Gerard’s way to the west',(2.4,6.8),'mark','119'),
 ('out','The outskirts of Dunningham',(6.4,7.0),'ruin','34 74 283'),
 ('cross','The stone cross',(8.2,7.0),'cross','189 347 88'),
])
# ---------------- the Netherworld
group('n_',2.4,39.6,1.6,1.3,[
 ('plain','The barren plain',(0.0,0.6),'stones','184 151 18 37'),
 ('hall','Your room at the Citadel (an illusion)',(2.2,0.0),'roomx','288'),
 ('feast','The floating banquet',(4.4,0.6),'table','267 255 7 137 237 64 297'),
 ('prison','The Netherworld Sorcerer’s prison',(4.4,2.4),'crystal','386 365 167 201 396 279 79'),
 ('vault','The vault of the sword of Demon-Slaying',(6.6,1.2),'statue','348'),
])
# ---------------- Myurr's tower
group('t_',3.3,51.14,1.5,1.3,[
 ('corr','The black corridor',(0.0,7.6),'hallx','195 154 41'),
 ('circ','The circular chamber',(1.6,6.4),'roomx','292 199'),
 ('pand','The room of the Pandemonium',(0.0,5.0),'bones','392 120'),
 ('vision','The funeral in the Crowford of your youth',(-0.6,2.0),'skull','14 135 218 343'),
 ('knives','The room of floating knives',(3.4,7.6),'roomx','308 256 169 109'),
 ('red','The red room',(3.4,5.6),'roomx','68'),
 ('orange','The orange room',(5.0,5.0),'roomx','47'),
 ('white','The white room',(5.0,6.6),'roomx','300'),
 ('indigo','The indigo room',(6.6,6.6),'roomx','247'),
 ('violet','The violet room',(6.6,5.0),'roomx','316'),
 ('pink','The pink room',(8.2,5.8),'roomx','152'),
 ('blue','The blue room',(8.2,4.2),'roomx','177'),
 ('bleak','The bleak room',(9.6,4.2),'roomx','36'),
 ('yellow','The yellow room',(6.6,3.4),'roomx','379'),
 ('green','The green room',(5.0,3.4),'roomx','124'),
 ('spiral','The room of the spiral staircase',(3.4,3.4),'stairs','363'),
 ('stair','The spiral staircase',(3.4,1.8),'stair','56 6 188 329'),
 ('candles','The room of candles',(3.4,0.2),'light','226 238'),
 ('window','The fall from the window',(1.6,0.2),'mark','23'),
 ('myurr','Myurr’s chamber beyond the mirror',(5.6,0.2),'necro','398 111 284 77 355 210 273 163 89 278 384 400'),
])
POINTS={}
_o0=lambda x,y:(round(x*2.2,3),round(y*2.2,3))
import json as _j
_SP=_j.load(open('/tmp/dm/ff40.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
_TELE={'t_red','t_orange','t_white','t_indigo','t_violet','t_pink','t_blue','t_bleak','t_yellow','t_green','t_spiral'}
JUMPS={('15','9'),('399','9'),('140','175'),('140','100'),('175','57'),('175','264'),('137','98'),('348','98'),('348','245'),('79','245'),('397','245'),('29','184'),
 ('288','267'),('288','18'),('288','37'),('267','386'),('7','386'),('237','386'),('386','365'),('365','167'),('365','386'),('167','201'),('167','386'),('201','396'),('201','386'),('396','279'),('396','386'),('279','79'),('279','386'),
 ('392','14'),('135','199'),('218','199'),('226','398'),('238','398'),('238','23'),('226','23'),('220','346'),('246','346'),('59','287')}
for a,b in _SP['edges']:
    if a in _W and b in _W and _W[a] in _TELE and _W[b] in _TELE and _W[a]!=_W[b]: JUMPS.add((a,b))
FORCE_JUMPS=JUMPS
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W or (a,b) in JUMPS: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
SAIL={('o_barge','o_fork'),('a_wharf','o_barge'),('o_raft','o_stan')}
POINTS.update({'jt':_o0(9.0,13.0),'jc':_o0(5.2,11.6)})
CHAIN={('o_forest','o_shar'):['o_forest','jt','o_shar'],('o_cross','o_shar'):['o_shar','jt','o_cross'],('o_cross','o_forest'):['o_forest','jt','o_cross'],
 ('o_caravan','o_fork'):['o_caravan','o_wolves','o_fork'],('o_cave','o_wroad'):['o_wroad','jc','o_cave'],('o_cave','o_wcross'):['o_cave','jc','o_wcross'],('o_wcross','o_wroad'):['o_wroad','jc','o_wcross']}
PATHS=set()
ROADS=[]
for a,b in sorted(_IN):
    k='road' if a.startswith('o_') else 'lane'
    if (a,b) in SAIL or (b,a) in SAIL: k='sail'
    if (a,b) in PATHS: k='path'
    ROADS.append(('',CHAIN.get((a,b),[a,b]),k))
WALK_EXITS=[list(x) for x in sorted(_EX)]
_o=lambda x,y:(round(x*2.2,3),round(y*2.2,3))
COAST=[(-1.0,-1.0),(58.6,-1.0),(58.6,63.6),(-1.0,63.6)]
LANDLOCK=True
ISLES=[]
LAKES=[[_o(5.4,8.4),_o(6.8,8.0),_o(7.4,8.8),_o(6.6,9.6),_o(5.4,9.4)]]
RIVERS=[([_o(-0.6,5.9),_o(3.6,5.9),_o(6.8,5.9),_o(9.6,5.9),_o(10.8,6.2),_o(11.8,7.8),_o(12.8,9.6),_o(14.8,10.2)],0.22)]
RAVINES=[]
REGIONS=[('peaks',[_o(6.0,-0.6),_o(14.8,-0.6),_o(14.8,1.2),_o(10.4,1.0),_o(6.0,1.0)]),
 ('woods',[_o(7.6,12.6),_o(11.2,12.6),_o(11.6,15.2),_o(8.0,15.2)]),
 ('hills',[_o(6.0,12.6),_o(7.4,12.6),_o(7.8,14.4),_o(6.0,14.4)]),
 ('hills',[_o(4.8,9.8),_o(6.2,9.8),_o(6.4,11.2),_o(4.8,11.2)]),
 ('marsh',[_o(8.2,7.0),_o(10.6,7.0),_o(10.6,8.4),_o(8.2,8.4)]),
 ('woods',[_o(12.6,6.2),_o(14.8,6.2),_o(14.8,7.8),_o(12.6,7.8)]),
 ('scrub',[_o(1.6,6.2),_o(7.2,6.2),_o(7.2,7.4),_o(1.6,7.4)])]
REGION_LABELS=[('The Cragrock Peaks',_o(9.6,0.2)[0],_o(9.6,0.2)[1],0,'o_dun'),('The Glaydon Forest',_o(11.0,13.0)[0],_o(11.0,13.0)[1],0,'o_forest'),('The Horned Hills',_o(6.6,14.2)[0],_o(6.6,14.2)[1],0,'o_shar'),('Fen Lake',_o(6.4,9.0)[0],_o(6.4,9.0)[1],0,'o_csign'),('The River Merton',_o(5.2,5.6)[0],_o(5.2,5.6)[1],0,'o_barge')]
LABEL_OFF=24
LABEL_POS={'o_cross':(0,32,'middle'),'a_steps':(0,-22,'middle'),'a_core':(0,32,'middle'),'a_below':(-18,5,'end'),'d_ruins':(0,30,'middle')}
EXTENT=[(58.6,63.6)]
_TT={'c_':'Crowford','k_':'Colton-on-the-Marsh','w_':'Weddonbridge','a_':'The Land-Blight at Axmoor','d_':'Dunningham','n_':'The Netherworld','t_':'Myurr’s tower'}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]; _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-2.4,2),round(min(_ys)-1.7,2),round(max(_xs)+2.4,2),round(max(_ys)+1.3,2),_t,_p_))
GRID_PRE=('a_','t_')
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
    build_secs('ff40')

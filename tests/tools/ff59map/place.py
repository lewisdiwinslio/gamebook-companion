# Curse of the Mummy, laid out from the book's own text, north up. From Rimon on the Pirate Coast you travel north to
# a night camp, then past the ruined Theatre of the Gods to a fork: the left branch runs north-east towards the temple,
# the right branch east past the Dracon's rocks and a narrow gorge to Spirit Rock in the high peaks. From Spirit Rock a
# track runs north-west to the night's camp below the temple ruins and their oasis. From the temple you go east, by the
# fringe of the Desert of Skulls or by the hills, to the rift with the Tomb of Akharis in its side. The tomb's three
# levels and the Necropolis beyond the Sacred Lake are plans beside the map, with Rimon's streets and markets.
TITLE='Curse of the Mummy'
STYLE='land'
FLOURISH=False
U=62
PAD=0.6
REACH_LIM=24
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
def group(pre,ox,oy,sx,sy,rows):
    for k,nm,(x,y),kd,ss in rows: pl(pre+k,nm,round(ox+x*sx,3),round(oy+y*sy,3),kd,S(ss))
# ---------------- the lands round the Desert of Skulls (the main map)
group('o_',0.0,0.0,1.4,1.4,[
 ('camp1','The first night’s camp north of Rimon',(1.4,10.6),'camp','242 137 345'),
 ('theatre','The ruined Theatre of the Gods',(3.0,8.8),'arena','277 98 366 321 134 237 339 74 128 354 312 224 265 167 389 304 86'),
 ('fork','The fork in the track',(4.6,7.6),'track','8'),
 ('fern','Where Don Huan Fernandez rides up',(5.6,6.2),'path','146 102 10 211 253 342'),
 ('cliffs','Between the steep cliffs and stacks of rock',(6.6,5.0),'rocks','24'),
 ('cyclops','The open space among the boulders',(5.0,4.4),'boulder','372 181 248 52 199 261 96 114'),
 ('camp2','The cold night camp below the temple',(8.0,3.2),'camp','226 83 170 31 375'),
 ('ridge','The ridge above the valley',(8.4,1.8),'hill','5'),
 ('oasis','The poisoned oasis',(7.2,0.8),'pond','164 187'),
 ('temple','The ruined temple',(9.0,0.2),'ruin','346 326 20 222 108 240 302'),
 ('mounds','The Xoroa mounds at the desert’s edge',(11.8,-0.8),'sand','131 39 263 357 139 218 26'),
 ('xoroa','The sand-dunes on the fringe of the Desert of Skulls',(13.6,-0.2),'sand','189 331'),
 ('golem','The narrow path above the precipice',(12.4,1.8),'path','62 143 81 378 308 220 91'),
 ('rift','The edge of the great rift',(14.6,2.4),'rift','183 119 276'),
 ('tombgate','The entrance to the Tomb of Akharis',(15.4,3.6),'temple','306 348 33'),
 ('slab','The great slab of rock',(6.0,8.6),'rocks','79'),
 ('dracon','The boulders where the Dracon lies netted',(6.8,9.8),'boulder','294 37 174 196 21 125 382 61 106 273'),
 ('succulent','The track through the rugged hills',(8.4,8.0),'scrub','250 110'),
 ('gorge','The narrow gorge',(10.0,7.4),'valley','11 310 298 57 123 89 316'),
 ('clifftop','The cliff-tops above the gorge',(10.2,6.0),'hill','387 256 235'),
 ('spiritrock','Spirit Rock and Lopar’s cave',(12.8,6.6),'spire','90 152 391 279 17 93 207 333 47 161 194 150 270 360 400'),
 ('nightrock','The rocks below Spirit Rock',(13.8,7.4),'camp','178 244'),
 ('lair','The Nandibear’s lair',(15.2,8.4),'cave','117 44 380'),
 ('track','The track north-west from Spirit Rock',(13.6,4.6),'track','76 337'),
 ('rasaur','The Rasaur’s cave',(10.0,3.8),'cave','324 282 65 45'),
])
# ---------------- Rimon (plan)
group('r_',-9.0,8.0,1.6,1.3,[
 ('paw','The Monkey’s Paw',(0.0,0.0),'tavern','start'),
 ('street','The narrow back street',(1.6,0.0),'alley','1 68 185 363 55 259 214'),
 ('animal','The animal market',(1.6,1.4),'square','394 28'),
 ('markets','The markets of Rimon',(3.2,0.6),'shop','112 15 41 155 209 291 328'),
])
# ---------------- the tomb, first level (plan)
group('a_',-9.0,-4.0,1.5,1.2,[
 ('entry','The passage into the cliff',(1.4,0.0),'hall','204 307 233'),
 ('hall','The long pillared hall',(1.4,1.2),'hhall','267 335 50 231 158'),
 ('pit','The passage with the pit-trap',(0.4,2.4),'pit','396 201 318'),
 ('bull','The chamber of the bull-headed statue',(0.4,3.6),'statue','43 71 191 340 19 288 314 141 157 104 35 122'),
 ('portal','The serpent-mouth portal',(-1.0,4.6),'whirl','230'),
 ('scarab','The sand-strewn tunnel',(2.4,2.4),'hole','75 172 246 351'),
])
# ---------------- the tomb, second level (plan)
group('b_',0.0,19.0,1.5,1.15,[
 ('decayer','The Decayer’s chamber',(4.2,-0.8),'room','216 135 94 258'),
 ('carved','The carved passage',(4.2,1.4),'hallx','148'),
 ('long','The long passage',(2.6,1.4),'hall','180'),
 ('jetcat','The rooms of the jet cat',(2.6,-0.8),'roomx','228 251'),
 ('side','Where the side-passage joins',(1.2,1.4),'hub','296'),
 ('caved','The caved-in tunnel',(0.4,2.6),'hole','370 385 311'),
 ('scitalis','The room of illusory treasure',(-0.4,1.4),'casket','130 84 3'),
 ('stonedoor','The stone door with no handle',(5.8,1.4),'door','63 198'),
 ('khunam','The Shrine of Khunam',(5.8,-0.8),'idol','6'),
 ('flames','The Path of Flames',(7.4,1.4),'pitx','374 115 300'),
 ('croc','The shrine of the crocodile god',(7.4,-0.8),'croc','14 255 78 275 368'),
 ('painted','The painted chamber',(9.0,1.4),'roomx','284'),
 ('darkwood','The room beyond the darkwood door',(10.4,0.4),'room','177'),
 ('asps','The asps’ nest',(12.0,0.2),'pit','140 22 99 186 200 111'),
 ('j54','The junction beyond the asps',(12.0,1.6),'hub','54'),
 ('kings','The hall of the kings’ statues',(10.4,1.6),'statue','393 356 329'),
 ('lowc','Where the low corridor leaves',(9.0,2.8),'hallx','239'),
 ('reliefs','The passage of carved reliefs',(11.2,2.4),'hall','305'),
 ('pillars','The pillared hall with cedar doors',(11.6,4.0),'hhall','30'),
 ('slope','The slippery slope',(10.6,2.9),'slide','377 343'),
 ('spider','The Death Spider’s cavern',(10.2,3.6),'cave','268 59 120'),
 ('cedar','The featureless tunnel',(11.0,5.6),'hall','87 166 390 227 264'),
 ('rhe','Rhehotep’s chamber',(12.6,5.6),'chamber','319 349 286 101 27 133 334 365 225'),
 ('j154','Another junction',(11.8,6.8),'hub','154'),
 ('corr','The corridor that turns right',(9.8,6.4),'hall','213 113 145'),
 ('hidden','The hidden room',(8.6,6.6),'casket','323 381'),
 ('collapse','The cracked tunnel',(13.2,7.4),'hall','190'),
 ('fangs','The Fangs of Sithera',(9.2,4.6),'room','254 188 66 362'),
 ('t127','The T-junction beyond the Fangs',(7.6,4.6),'hub','127'),
 ('treasure','The marble treasure-room',(6.6,3.6),'coins','315 359 221'),
 ('cobra','The room of the golden cobra',(6.6,5.6),'statue','105 136 72 206'),
 ('chasm','The chasm over the underground river',(6.6,6.8),'chasm','247 292 271 332 353'),
 ('j169','The junction beyond the chasm',(5.0,6.8),'hub','169'),
 ('derelict','The derelict room',(3.4,6.8),'room','40 212 116 36 159'),
 ('steps9','The steps down',(5.0,8.0),'stairs','9'),
])
# ---------------- the tomb, third level (plan)
group('c_',31.0,-4.6,1.3,1.1,[
 ('rubble','The rubble-strewn chamber of the Accursed',(0.0,0.0),'hhall','202 49'),
 ('throne','The throne-room',(0.0,1.2),'hall','153'),
 ('guards23','The beast-headed archway',(1.4,1.2),'bones','23'),
 ('fear','The Path of Fear',(1.4,2.4),'dark','229 70 32'),
 ('guards260','The cat-headed archway',(-1.4,1.2),'bones','260'),
 ('pyramid','The pyramidal chamber',(-1.4,2.4),'crystal','371 283 327 392 341'),
 ('steps16','The steps into the flooded tunnels',(0.0,3.6),'stairs','16 383'),
 ('maze','The flooded maze of tunnels',(0.0,4.8),'water','217 124 195 301 69 162 182 142 369 287'),
 ('croc48','The crocodiles’ passage',(-1.8,5.0),'croc','48'),
 ('snap','The Snapperfish water',(1.8,4.8),'water','272'),
 ('skel','The room of the manacled skeleton',(-1.0,6.0),'bones','249'),
 ('slime','The slime-covered roof',(1.0,6.0),'slime','234'),
 ('flood','The flooded room',(-2.8,6.0),'water','4'),
 ('river','The underground river',(-2.8,7.4),'river','280 386'),
 ('exit','The steps out of the water',(0.0,7.0),'stairs','100'),
 ('store','The store-rooms',(-1.8,8.2),'store','165 210'),
 ('shaft','The tunnel and the shaft',(0.0,8.2),'hall','12 352'),
 ('fake','The false burial chamber',(1.8,8.2),'dungeon','299'),
 ('gallery','The Grand Gallery',(0.0,9.4),'stairs','281 364'),
 ('burial','Akharis’s burial chamber',(0.0,10.6),'casket','34 193 88 376 252 42 109 171 179'),
])
# ---------------- the Necropolis (plan)
group('n_',33.0,18.5,1.4,1.3,[
 ('lake','The Sacred Lake',(0.0,-1.2),'water','290'),
 ('sphinx','The Sphinx’s hall',(0.0,0.0),'hhall','320 175 95 29 13 262 361'),
 ('embalm','The low stone buildings',(-3.0,4.2),'room','56 82 173 219 379 163 25 147'),
 ('village','The workmen’s village',(3.0,4.2),'village','197 67'),
 ('avenue','The processional avenue',(0.0,1.4),'road','92 278'),
 ('tombs','The tombs of the Djaratians',(-0.9,3.2),'necro','149 303 325 269 238 399'),
 ('shrines','The shrines of the gods',(0.9,3.2),'temple','295 317 384 274 53 7 156 205 184 80 243 129 322'),
 ('pyramid','The black pyramid',(0.0,3.2),'temple','395 132 208 77'),
 ('ritual','The great chamber of the Temple of Sithera',(0.0,4.0),'hhall','347 289 388 160 103 241 192 18 51 138 176 338 236 367 121 60 107 151 344 266 309 223 350 397 118 64 330 85 168 38 245 215 293 203 97 257 373 336 144 73 46 2 232 58 313 358 285 126 297'),
])
POINTS={}
L=lambda pre,pairs:[('',[pre+a,pre+b],'lane') for a,b in pairs]
R=lambda pre,pairs,k='road':[('',[pre+a,pre+b],k) for a,b in pairs]
ROADS=[]
ROADS+=R('o_',[('camp1','theatre'),('theatre','fork'),('fork','fern'),('fern','cliffs'),('cliffs','cyclops'),('cliffs','camp2'),('cyclops','camp2'),('camp2','ridge'),('ridge','oasis'),('ridge','temple'),('oasis','temple'),('temple','mounds'),('temple','golem'),('mounds','xoroa'),('xoroa','golem'),('golem','rift'),('rift','tombgate'),
  ('fork','slab'),('slab','dracon'),('slab','succulent'),('dracon','succulent'),('succulent','gorge'),('gorge','clifftop'),('gorge','spiritrock'),('clifftop','spiritrock'),('spiritrock','nightrock'),('nightrock','lair'),('nightrock','track'),('lair','track'),('spiritrock','track'),('track','rasaur'),('track','camp2'),('rasaur','camp2')])
ROADS+=L('r_',[('paw','street'),('street','animal'),('street','markets'),('animal','markets')])
ROADS+=L('a_',[('entry','hall'),('hall','pit'),('hall','scarab'),('pit','bull'),('bull','portal')])
ROADS+=L('b_',[('decayer','carved'),('carved','long'),('carved','stonedoor'),('long','jetcat'),('long','side'),('side','caved'),('side','scitalis'),('scitalis','caved'),('stonedoor','khunam'),('stonedoor','flames'),('khunam','flames'),('flames','croc'),('flames','painted'),('croc','painted'),
  ('painted','darkwood'),('painted','kings'),('painted','lowc'),('darkwood','asps'),('darkwood','j54'),('asps','j54'),('j54','kings'),('j54','lowc'),('kings','darkwood'),('kings','lowc'),('lowc','reliefs'),('lowc','fangs'),('reliefs','pillars'),('reliefs','slope'),('slope','spider'),('spider','pillars'),('spider','fangs'),('pillars','fangs'),('pillars','cedar'),
  ('cedar','rhe'),('cedar','fangs'),('rhe','j154'),('j154','corr'),('j154','collapse'),('corr','fangs'),('corr','hidden'),('hidden','fangs'),('fangs','t127'),('t127','cobra'),('t127','treasure'),('treasure','cobra'),('cobra','chasm'),('chasm','j169'),('j169','derelict'),('j169','steps9'),('derelict','steps9')])
ROADS+=L('c_',[('rubble','throne'),('throne','guards23'),('throne','guards260'),('guards23','fear'),('fear','steps16'),('guards23','guards260'),('guards260','pyramid'),('pyramid','steps16'),('steps16','maze'),('maze','croc48'),('maze','snap'),('maze','skel'),('maze','slime'),('maze','flood'),('maze','exit'),('river','flood'),('exit','store'),('exit','shaft'),('store','shaft'),('shaft','fake'),('shaft','gallery'),('gallery','burial')])
ROADS+=L('n_',[('lake','sphinx'),('sphinx','embalm'),('sphinx','village'),('sphinx','avenue'),('embalm','village'),('embalm','avenue'),('village','avenue'),('avenue','tombs'),('avenue','shrines'),('avenue','pyramid'),('tombs','pyramid'),('shrines','pyramid'),('pyramid','ritual')])
import json as _j
_SP=_j.load(open('/tmp/dm/ff59.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
JUMPS={('159','347'),('230','347'),('358','400')}
_EX=set()
for a,b in _SP['edges']:
    if (a,b) in JUMPS or a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
WALK_EXITS=[list(x) for x in sorted(_EX)]
FORCE_JUMPS=JUMPS
COAST=[]
LANDLOCK=True
ISLES=[]; LAKES=[]; RIVERS=[]
REGIONS=[('desert',[(13.0, -3.6), (24.0, -3.6), (24.0, 1.2), (15.4, 0.6)]),('mountains',[(16.4, 4.4), (23.0, 4.4), (23.0, 14.6), (22.4, 14.6), (16.4, 9.6)])]
REGION_LABELS=[('The Desert of Skulls',20.0,-2.4,0,'o_xoroa'),('The high peaks',23.4,12.0,0,'o_lair')]
LABEL_OFF=24
LABEL_POS={'b_carved': (0, 30, 'middle'), 'b_stonedoor': (0, -24, 'middle'), 'b_cobra': (-24, 4, 'end'), 'b_flames': (0, 30, 'middle'), 'b_kings': (0, -24, 'middle'), 'b_painted': (0, -24, 'middle'), 'b_long': (0, -24, 'middle'), 'b_side': (0, 30, 'middle'), 'b_scitalis': (0, -24, 'middle'), 'b_decayer': (0, 30, 'middle'), 'b_jetcat': (0, -24, 'middle'), 'b_khunam': (0, -24, 'middle'), 'b_croc': (0, 30, 'middle'), 'c_store': (0, 30, 'end'), 'c_shaft': (0, 30, 'start'), 'n_tombs': (-24, 4, 'end'), 'n_shrines': (24, 4, 'start'), 'n_pyramid': (0, 30, 'middle')}
_TT={'r_':'Rimon','a_':'The tomb: first level','b_':'The tomb: second level','c_':'The tomb: third level','n_':'The Necropolis'}
INSETS=[]
for _p,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p)]; _ys=[v[2] for k,v in P.items() if k.startswith(_p)]
    INSETS.append((round(min(_xs)-2.6,2),round(min(_ys)-1.7,2),round(max(_xs)+3.6,2),round(max(_ys)+1.3,2),_t,_p))
GRID_PRE=('a_','b_','c_')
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
if __name__=='__main__':
    build_secs('ff59')

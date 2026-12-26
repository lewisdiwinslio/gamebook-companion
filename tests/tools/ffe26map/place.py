# Bloodbones, laid out from the book's own text, north up. The main map is Bone Island and the sea round it: you are
# washed up on the beach on its western side; the jungle lies east of the beach, a river runs south-west from the
# mountains to a swamp in the south where it meets the sea, the Usai village stands in a clearing south-east of the jungle,
# the lagoon where the Virago anchors is on the eastern side, the Temple of Quezkari is in the mountains to the north-east,
# and the castaway's scrub-covered hills, with Blackscar's caves west of his camp, lie beyond the marsh in the south.
# The Fortune comes in from the north-west of the island, and the last battle on the Virago is fought at sea to the east.
# Plans beside the map show the Port of Crabs, Mallan's Point, the tomb and tunnels under the cemetery, the Virago,
# the Sea Maiden, Blackscar's caves and the Temple of Quezkari.
TITLE='Bloodbones'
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
# ---------------- Bone Island and the sea round it (the main map)
group('o_',0.0,0.0,1.4,1.4,[
 ('adrift','Adrift in the Western Ocean',(-2.0,-1.6),'water','186 54 257'),
 ('fortune','The Fortune under sail',(0.6,-1.6),'ship','90'),
 ('reefs','The Crab Reefs',(3.4,-2.4),'crab','267 370 60 341'),
 ('around','Around the Crab Reefs',(3.4,-0.6),'water','297'),
 ('maiden','Where the Sea Maiden appears',(6.4,-1.6),'ship','168 390 238 153'),
 ('behemoth','Where the Behemoth rises',(9.2,-1.6),'whirl','344'),
 ('beach','The beach where the Fortune is wrecked',(1.0,5.6),'shipw','300 281 387 145 242 325'),
 ('promontory','The sandy promontory to the south',(1.4,8.2),'shore','66 95 358 183 222 246 268'),
 ('cell','Erasmus’s cell',(2.8,9.4),'hut','24 217 154 178 47 5'),
 ('edge','The edge of the jungle',(3.0,5.6),'copse','125'),
 ('jungle','Deep in the jungle',(5.6,5.6),'bigtree','192'),
 ('plants','The Blade Bush and the Tiger Palm',(4.6,4.2),'bush','2'),
 ('chameleon','The Giant Chameleon',(5.6,3.6),'beast','53 133'),
 ('mantis','The tribesman and the Praying Mantis',(6.8,4.2),'fly','320 229 368'),
 ('pirates','Cinnabar’s pirates with machetes',(4.6,7.0),'person','371'),
 ('axebill','The Axebill',(5.6,7.6),'beast','245'),
 ('river','The fast-flowing river',(6.8,7.0),'river','332 256 347'),
 ('sprite','The Rainforest Sprite',(7.6,5.0),'bush','37 348 122 307 384'),
 ('pitcher','The Giant Pitcher-Plant',(7.6,6.2),'fungus','85 343 383'),
 ('clearing','The clearing of the Great Ape and the Terrible Lizard',(6.4,2.6),'glen','198 215 337 304 77 94 330 278 342 386 205'),
 ('spider','The spider-scorpion’s trees',(8.8,5.6),'den','385 84 144 380 292'),
 ('camp','The night’s camp in the jungle',(11.0,6.4),'camp','164 327'),
 ('outskirts','The outskirts of the mud-hut village',(11.2,7.8),'sign','397'),
 ('village','The Usai village',(12.4,8.6),'mudhut','274 56 206 113 224 194 142 23 234 277 290'),
 ('log','The log over the boiling mud',(12.4,10.0),'sulph','50 18 259'),
 ('jaguar','The Jaguar pit',(13.6,9.4),'tiger','34 394'),
 ('lagoon','The escarpment above the lagoon',(15.2,8.6),'hill','10'),
 ('shore','The shore of the lagoon',(16.4,7.4),'shore','352 263'),
 ('foothills','The foothills of the mountains',(11.6,4.2),'hill','115'),
 ('cliffpath','The cliff path',(12.6,3.0),'rocks','335'),
 ('gully','The gully of skulls',(13.6,2.0),'stones','283'),
 ('bridge','The rope bridge over the gorge',(14.6,1.0),'bridge','63 317'),
 ('temple','The skull-mouth of the Temple of Quezkari',(15.6,0.2),'skull','188'),
 ('ruin','The devastated village',(8.6,8.6),'ruin','68 117'),
 ('swamp','The swamp at the river’s delta',(7.2,10.4),'pond','197 299 180 367'),
 ('mire','The easternmost part of the marsh',(9.0,10.8),'quick','279 359'),
 ('hills','Scrimshaw’s camp in the low hills',(4.6,11.4),'hill','262 360 381 41 130 93 172 65 208'),
 ('caves','The cave at the foot of the escarpment',(2.4,11.4),'cave','110'),
 ('battle','The battle on the Virago',(19.2,5.0),'ship','232 128 15 131 298 214 375 102 182 124 152 398 361 106 136 286 302 8 177 345 96 400'),
])
# ---------------- the Port of Crabs (plan)
group('p_',-24.0,-4.0,1.5,1.4,[
 ('docks','The jetties below the harbour wall',(0.0,3.0),'anchor','67 321 230 231 105 340 249 271 159'),
 ('sewers','The sewers under the port',(0.0,5.0),'sewer','355 193 3 171'),
 ('start','The street where Dregg is beaten',(1.8,3.0),'mark','start 1 135 357 74 6 187 328'),
 ('taverns','The taverns of the port',(1.8,1.4),'tavern','150 241 33'),
 ('pits','The Gambling Pits in the Claws',(1.8,6.4),'tavern','303 81 346 260 109 121 294 364 9 32 118 258 223 207'),
 ('donkey','The Silent Donkey, room 101',(0.4,6.8),'tavern','101 244 55 218 25'),
 ('streets','The streets of the port',(3.6,3.0),'square','52 334 16 239 287 309 51 310 163'),
 ('markets','The markets of the Merchant Quarter',(3.6,5.0),'shop','365 351'),
 ('bazaar','The Bazaar',(5.2,5.6),'shop','42 301 170 59 374 165 399 200 227'),
 ('traders','Traders Street and Lobster Alley',(3.6,6.6),'lobster','111 64 143 126 173 213 318 377 282 266'),
 ('mundi','Mundi Pelago’s shop',(5.2,7.2),'shop','17 288 156'),
 ('fort','The Old Fort on the hill',(3.6,0.0),'fortbattle','103 61 22 49 195 236 174 19 254'),
 ('tq','The Temple Quarter',(5.4,2.0),'square','181 137 264 396'),
 ('vinar','The Grand Temple of Vinar',(5.4,0.4),'temple','315 14'),
 ('holies','The Street of Holies',(7.0,1.2),'road','209 270 393 167 98'),
 ('galbo','Madame Galbo’s cottage in Mandrake’s Lane',(7.0,3.0),'hut','100 382 11 160 179 261'),
 ('cemetery','The cemetery outside the city walls',(8.6,4.2),'necro','83 40 27 119 312 175 284 373'),
])
# ---------------- Mallan's Point (plan)
group('m_',-24.0,10.4,1.5,1.3,[
 ('tower','The ruined lighthouse',(0.0,0.0),'tower','146 220 326 296 338'),
 ('light','The Wreckers’ light at the cliff edge',(2.6,1.2),'light','184 369 322 350'),
 ('descent','The climb down the cliff',(2.2,3.4),'rocks','391 114'),
 ('ledge','The ledge into the sea-cave',(0.0,3.4),'rocks','219'),
 ('cave','The Octopus’s sea-cave',(0.0,4.8),'cave','354 161 190 280 46 73 379'),
])
# ---------------- the tomb and the tunnels under the cemetery (plan)
group('h_',-11.4,10.4,1.8,1.3,[
 ('tomb','The old tomb',(0.0,0.0),'necro','247 269 92'),
 ('tj','The T-junction under the cemetery',(0.0,1.4),'hub','129'),
 ('hideout','The pirates’ deserted hideout',(-1.6,1.4),'store','221 305 199 252'),
 ('cat','The Nine-Tails’ room',(1.6,1.4),'roomx','13 162 78 235'),
 ('catcave','The cat’s cave behind the portcullis',(1.6,2.8),'cave','69 120 204 31 243 99'),
 ('door2','The second door',(3.2,1.4),'mark','323'),
 ('shrine','The pirates’ shrine to Quezkari',(3.2,2.8),'temple','70 333 132 158'),
])
# ---------------- the Virago (plan)
group('v_',14.8,22.5,2.0,1.3,[
 ('store','The small storeroom',(0.0,0.0),'store','38'),
 ('corr','The corridor below decks',(1.6,0.0),'cross','233 253'),
 ('galley','The galley in the hold',(1.6,1.4),'hkitchen','211 35 339 285'),
 ('capt','The Captain’s cabin',(3.2,0.0),'roomx','97 349 316 134 29 293'),
 ('lab','Doctor Malefact’s laboratory',(1.6,-1.4),'hlab','141 313'),
 ('malu','Malu’s den',(0.0,-1.4),'roomx','127 44 87 366'),
 ('deck','The deck of the Virago',(3.2,-1.4),'ship','191 79 155 250 107'),
])
# ---------------- the Sea Maiden (plan)
group('s_',18.2,29.0,2.0,1.3,[
 ('deck','The deck of the Sea Maiden',(0.0,0.0),'ship','289 72'),
 ('cold','The freezing cabin',(-1.6,0.0),'roomx','353 389 362 4'),
 ('charts','The room of charts',(1.6,0.0),'roomx','202 116 76'),
 ('hold','The hold',(0.0,1.4),'store','26 395'),
])
# ---------------- Blackscar's caves (plan)
group('c_',-24.0,20.0,2.2,1.3,[
 ('bats','The bats’ chamber',(0.0,0.0),'cave','80 148 43'),
 ('spears','The tunnel of the spear trap',(0.0,1.4),'mark','21 138 196'),
 ('pool','The murky pool at the blank wall',(0.0,2.8),'water','228'),
 ('hoard','Blackscar’s treasure cave',(1.8,2.8),'coins','71 306 251 123'),
])
# ---------------- the Temple of Quezkari (plan)
group('t_',-7.4,19.0,2.0,1.3,[
 ('hall','The square chamber of the three archways',(0.0,6.6),'hhall','166 273 378'),
 ('coffin','The chamber of the flag-draped coffin',(-1.6,6.6),'casket','216 314 36 89 147 108 12 75 189 212 356 276 319 225 58'),
 ('pygmies','The tunnel of the Zombie Pygmies',(0.0,5.2),'mark','392'),
 ('rockfall','The rock fall',(0.0,3.8),'hole','20 140'),
 ('dart','The tunnel of the poison darts',(1.6,6.6),'mark','255 86 157'),
 ('j48','The junction past the darts',(3.2,6.6),'hub','48'),
 ('iguana','The statue of the bronze iguana',(3.2,8.0),'statue','88 176'),
 ('ledge','The ledge over the abyss',(4.8,6.6),'chasm','295 272'),
 ('arch','The archway beyond the cavern',(4.8,5.2),'hub','363'),
 ('cells','The passage of the cells',(6.4,5.2),'jail','91 28 265 169'),
 ('pit','The opening pit',(4.8,3.8),'pit','57 240'),
 ('corr','The rough-hewn corridor',(4.8,2.6),'cross','308'),
 ('semi','The semicircular room',(3.2,2.6),'roomx','149 226 291 372'),
 ('crystal','The crystal room',(1.6,2.6),'crystal','275 203 331 104 376'),
 ('incense','The alcove of incense',(6.4,2.6),'mark','329 39'),
 ('bars','The barred door',(6.4,1.4),'mark','185'),
 ('beasts','The beasts’ room',(8.0,1.4),'roomx','311'),
 ('priest','The Voodoo Priest’s chamber',(6.4,0.2),'hhall','151 45'),
 ('web','The Scarachna’s web-lair',(4.8,0.2),'cave','201 112 336 237 30'),
 ('sanctum','The inner sanctum',(3.2,0.2),'idol','248 82 62 324 139 7 388 210'),
])
POINTS={}
L=lambda pre,pairs:[('',[pre+a,pre+b],'lane') for a,b in pairs]
R=lambda pre,pairs,k='road':[('',[pre+a,pre+b],k) for a,b in pairs]
ROADS=[]
ROADS+=R('o_',[('beach','edge'),('beach','promontory'),('promontory','edge'),('promontory','cell'),('cell','edge'),('edge','jungle'),
  ('jungle','plants'),('jungle','chameleon'),('jungle','mantis'),('jungle','pirates'),('jungle','axebill'),('jungle','river'),('jungle','sprite'),('jungle','pitcher'),('jungle','clearing'),('jungle','spider'),
  ('spider','camp'),('spider','outskirts'),('spider','ruin'),('camp','outskirts'),('outskirts','village'),('village','log'),('village','jaguar'),('camp','foothills'),('camp','lagoon'),('village','camp'),
  ('lagoon','foothills'),('foothills','cliffpath'),('foothills','gully'),('cliffpath','gully'),('gully','bridge'),('bridge','temple'),('temple','shore'),
  ('ruin','swamp'),('swamp','hills'),('hills','caves'),('hills','mire'),('mire','ruin')],'path')
ROADS+=L('p_',[('docks','start'),('docks','sewers'),('start','streets'),('start','taverns'),('taverns','streets'),('streets','fort'),('streets','tq'),('streets','markets'),('markets','bazaar'),('markets','traders'),('traders','mundi'),('bazaar','traders'),
  ('traders','pits'),('pits','donkey'),('tq','vinar'),('vinar','holies'),('tq','holies'),('holies','galbo'),('tq','galbo'),('galbo','cemetery'),('streets','galbo'),('streets','docks')])
ROADS+=L('m_',[('tower','light'),('light','descent'),('descent','ledge'),('ledge','cave')])
ROADS+=L('h_',[('tomb','tj'),('tj','hideout'),('tj','cat'),('cat','catcave'),('cat','door2'),('catcave','door2'),('door2','shrine'),('catcave','shrine')])
ROADS+=L('v_',[('store','corr'),('corr','galley'),('corr','capt'),('corr','lab'),('corr','malu'),('corr','deck'),('malu','deck')])
ROADS+=L('s_',[('deck','cold'),('deck','charts'),('deck','hold')])
ROADS+=L('c_',[('bats','spears'),('spears','pool'),('pool','hoard')])
ROADS+=L('t_',[('hall','coffin'),('hall','pygmies'),('pygmies','rockfall'),('hall','dart'),('dart','j48'),('j48','iguana'),('j48','ledge'),('ledge','arch'),('arch','cells'),('arch','pit'),('cells','pit'),
  ('pit','corr'),('corr','semi'),('semi','crystal'),('corr','incense'),('incense','bars'),('bars','beasts'),('bars','priest'),('beasts','priest'),('priest','web'),('web','sanctum')])
import json as _j
_SP=_j.load(open('/tmp/dm/ffe26.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
JUMPS={('25','158'),('27','158'),('33','158'),('264','158'),('282','158'),('396','158')}
_EX=set()
for a,b in _SP['edges']:
    if (a,b) in JUMPS or a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
WALK_EXITS=[list(x) for x in sorted(_EX)]
FORCE_JUMPS=JUMPS
COAST=[(0.2,1.8),(2.6,0.4),(6.4,0.6),(10.0,1.2),(13.6,0.4),(17.0,-0.9),(20.6,-1.1),(23.2,0.2),(24.6,3.4),(25.0,7.2),(24.6,10.6),(25.2,13.4),(23.6,16.0),(20.2,16.8),(16.4,17.4),(12.8,17.0),(10.4,16.4),(8.2,17.6),(4.6,18.2),(1.4,17.6),(0.0,15.4),(0.6,12.6),(-0.4,10.4),(0.4,8.2),(0.0,5.6),(0.4,3.6)]
LANDLOCK=False
ISLES=[]
LAKES=[[(22.2,11.0),(23.8,10.8),(25.6,11.8),(25.6,13.0),(24.0,13.8),(22.4,13.4)]]
RIVERS=[([(14.8,3.2),(12.2,6.4),(10.2,9.6),(9.6,12.6),(9.6,14.6),(8.6,17.8)],0.2)]
REGIONS=[('jungle',[(3.6,3.0),(13.0,3.0),(16.0,6.0),(16.4,10.4),(13.6,12.6),(6.0,12.0),(3.6,9.6)]),('peaks',[(13.6,0.8),(23.0,-0.4),(24.2,3.4),(19.6,5.6),(15.4,5.0)]),('marsh',[(7.0,13.4),(14.4,13.0),(15.6,16.0),(10.0,16.8),(6.8,16.0)]),('hills',[(1.0,14.4),(7.0,13.6),(7.6,17.4),(1.6,17.4)])]
REGION_LABELS=[('The jungle',6.4,4.0,0,'o_jungle'),('The mountains',22.6,4.0,0,'o_foothills'),('The swamp',12.6,16.2,0,'o_swamp'),('The Western Ocean',19.0,-2.8,0,'o_beach')]
LABEL_OFF=24
LABEL_POS={'o_caves':(0,-24,'middle'),'p_start':(10,-16,'start'),'o_mantis':(0,-22,'middle'),'h_shrine':(0,-30,'middle'),'t_dart':(0,-22,'middle'),'t_j48':(0,34,'middle'),'t_beasts':(0,-22,'middle'),'t_coffin':(0,-28,'middle'),'h_tj':(0,30,'start')}
EXTENT=[(29.6,-4.0)]
_TT={'p_':'The Port of Crabs','m_':'Mallan’s Point','h_':'Under the cemetery','v_':'The Virago','s_':'The Sea Maiden','c_':'Blackscar’s caves','t_':'The Temple of Quezkari'}
INSETS=[]
for _p,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p)]; _ys=[v[2] for k,v in P.items() if k.startswith(_p)]
    INSETS.append((round(min(_xs)-2.6,2),round(min(_ys)-1.7,2),round(max(_xs)+3.6,2),round(max(_ys)+1.3,2),_t,_p))
GRID_PRE=('h_','v_','s_','c_','t_')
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
    build_secs('ffe26')

# Battleblade Warrior, laid out from the book's own directions. Vymorna stands on the north bank of the Vymorn River,
# besieged on every side: the main gate opens north on to the battle-plain, the conduits under the east wall lead into the
# Lizard Men's trenches and their camp, and the ruined docks of the outer city lie on the river below the south wall.
# Up-river the Vymorn sweeps north in a wide curve where the Lizard River joins it from the swamps of Silur Cha to the
# south, then runs east past white-water rapids to the edge of the jungle. Capra stands about half a dozen leagues north
# of the city across the grassy plain; north of Capra are the misty downs, the hill of the Orc funeral and the road to
# Coppertown; east of Capra the misty downs give way to rough rising ground, the Triceratops' depression and the gypsy
# caravan of White-eye. The jungle runs east to the Lion Heights, where Laskar waits above the ravine of Kharnek. The
# ruins beneath Kharnek are a plan beside the map.
TITLE='Battleblade Warrior'
STYLE='island'
LANDLOCK=True
GRID_PRE=('k_',)
U=56
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- Vymorna
pl('v_palace','Queen Perriel\u2019s chamber',1.6,7.4,'tower',S('start 1 13 31 388 361'))
pl('v_gate','The shattered main gate',1.6,4.6,'arch',S('130'))
pl('v_plain','The blood-stained battle-plain',1.6,3.0,'fortbattle',S('220 10 112 172 187 322 382 306 162 333 26 96 166 213 23 288 192 208 65 47 184 144'))
pl('v_barr','The last barricades',3.8,1.8,'poles',S('59 91 260 263'))
pl('v_sky','In the claws of the Pterodactyl',-0.2,1.0,'fly',S('147 270 88 387'))
pl('v_conduit','The conduit under the east wall',4.2,7.6,'shaft',S('93'))
pl('t_left','The left-hand trench',5.4,6.4,'mark',S('296 338 43'))
pl('t_right','The right-hand trench',5.2,8.6,'mark',S('206 231 71'))
pl('t_junc','The junction of the fallen defenders',6.8,8.6,'skull',S('104'))
pl('t_new','The newly dug trench',7.0,6.8,'mark',S('277 123'))
pl('t_steps','The trench to the wooden steps',8.2,7.6,'stairs',S('18 30 62'))
pl('d_lane','The cobbled lane to the quayside',6.4,10.4,'mark',S('380 365'))
pl('d_ware','The ruined warehouse',5.0,11.0,'store',S('234 266 178 159 386 55 379'))
pl('d_docks','The ancient docks of Vymorna',3.4,11.2,'anchor',S('32 261 315 126'))
pl('d_wharf','The makeshift quayside',1.8,11.8,'boat',S('203 313 174 158 131 181'))
# ---------------- the Vymorn River
pl('r_north','Along the north bank',5.8,12.55,'boat',S('314 295'))
pl('r_mid','Mid-stream',5.8,13.0,'ship',S('12 60 6 136'))
pl('r_south','Along the south bank',5.8,13.45,'boat',S('107 359'))
pl('r_bend','Where the Lizard River joins',9.2,12.4,'river',S('376'))
pl('r_boats','Where the Goblin boats attack',11.2,11.4,'boat',S('238 40 339 109 212'))
pl('r_rapids','The white-water rapids',13.0,10.8,'whirl',S('275 241'))
pl('r_whirl','The whirlpool by the bank',14.4,10.4,'whirl',S('317'))
pl('r_shore','The north shore at the jungle\u2019s edge',14.0,9.4,'shore',S('298 364'))
# ---------------- the Lizard Man camp
pl('c_engine','The great catapult',9.0,6.2,'cart',S('294 116 69 193 222'))
pl('c_path','The well-worn path through the camp',10.0,5.6,'camp',S('363 316 134 86 105 283 157 83'))
pl('c_tent','The Lizard Woman\u2019s tent',11.2,6.4,'tent',S('8 254 149 280'))
pl('c_maze','The maze of tents and stores',10.8,4.6,'tent',S('319'))
pl('c_pens','The pens of riding lizards',12.0,3.8,'kennel',S('148 350 237 146'))
pl('c_ptero','The tethered Pterodactyl',12.4,5.2,'fly',S('121 37 368'))
# ---------------- the plain to Capra
pl('p_chase','The grassy plain',8.4,1.8,'mark',S('53 177 347 399 290 201 189 114'))
pl('p_copse','The copse',6.6,0.6,'copse',S('303 341 209 21 98 284 240 79 51 349 262 214 340 36 63 167 16'))
pl('p_road','The road to Capra',7.8,-0.4,'mark',S('120 135'))
pl('p_capra','Capra',6.6,-1.4,'village',S('89 202 141 85 223'))
# ---------------- north of Capra
pl('n_downs','The misty downs north of Capra',6.6,-2.8,'mark',S('300'))
pl('n_hill','The hillock of the Orc funeral',6.6,-4.2,'hill',S('122 369 73 118 100 198 287 163 210 45 392 250 325 360 66 265 343 161'))
pl('n_woods','The end of the woods',8.4,-4.8,'copse',S('230 185 302 145 384 396'))
pl('n_hills','The rough, hilly land',10.2,-5.0,'hill',S('113 103 377 272'))
pl('n_snake','Where the Snakemen ride',12.0,-5.6,'skull',S('358 176 22 24 84 247 309 383 72 227 139'))
# ---------------- east of Capra
pl('e_mist','The mist of the rolling downs',8.6,-1.6,'mark',S('251 354 305 398'))
pl('e_bones','The field of small white bones',10.2,-1.2,'skull',S('102 39 195 7 299 232'))
pl('e_rise','The rough rising ground',11.8,0.4,'rocks',S('257'))
pl('e_tri','The depression of the Triceratops',12.8,-0.8,'beast',S('207 327 81 132 34 76'))
pl('e_caravan','White-eye\u2019s caravan',14.4,-1.4,'cart',S('268 366 61 11 108 285 328 233 391 249 49 129 256 344 389 191 111 156 9'))
# ---------------- the fringes of the jungle
pl('f_north','The fringes of the jungle',13.0,7.8,'copse',S('27'))
pl('f_vult','Where the vultures circle',13.2,6.0,'mark',S('331'))
pl('f_expl','The pinned explorer',14.2,5.0,'skull',S('242'))
pl('f_trek','The march north',13.0,3.8,'mark',S('80'))
pl('f_fruit','The clearing of fruit and flowers',14.0,2.6,'bush',S('54 279'))
# ---------------- the jungle
pl('j_enter','The green darkness of the jungle',15.6,9.0,'bush',S('175'))
pl('j_dark','The hacked path east',16.8,8.4,'bush',S('330'))
pl('j_trap','The Venus Fly-Trap',17.8,7.6,'slime',S('397'))
pl('j_marsh','The marshy depression',17.2,9.6,'pond',S('117'))
pl('j_thick','The tangled undergrowth',18.8,8.6,'bush',S('194 374 169'))
pl('j_tree','The low tree for the night',19.8,7.6,'bigtree',S('218 56 225 143 92 352 252 273 44'))
pl('j_bush','The soft bushes',20.0,9.6,'bush',S('17 219 235 25 370 3 291'))
pl('j_bank','The river-bank',21.2,10.0,'shore',S('356 282'))
pl('j_ruins','The buried stone walls',22.2,9.2,'ruin',S('342'))
pl('j_temple','The overgrown panther temple',22.8,8.0,'temple',S('151 58 245'))
pl('j_krell','The Krells\u2019 clearing',19.4,6.0,'bigtree',S('97 204 307 332 390 20 221'))
pl('j_swamp','The swampy pools',20.4,4.6,'pond',S('94 278 372 348 378'))
pl('j_look','The tall tree above the jungle',21.6,3.8,'bigtree',S('393 150 52 115 180'))
pl('j_path','The jungle path to the hills',22.8,2.8,'bush',S('170 64 320'))
pl('j_plat','The empty platform and rope-bridge',22.4,5.2,'platform',S('33 243 394'))
pl('j_vill','The tree-top village of the Panther Warriors',23.8,5.8,'platform',S('199 292 324 381 75 308 336 142'))
# ---------------- the Lion Heights
pl('h_foot','The foothills of the Lion Heights',24.4,1.6,'hill',S('155 186 99 318 164 164b'))
pl('h_cave','Laskar\u2019s cavern',25.6,0.4,'cave',S('239 236 190'))
pl('h_rim','The rim of the ravine of Kharnek',27.0,1.4,'chasm',S('48 367'))
# ---------------- beneath Kharnek (plan)
KX0,KY0=49.4,-9.4
def K(x,y): return (round(KX0+x*1.7,3),round(KY0+y*1.6,3))
for k,nm,(x,y),kd,ss in [
 ('k_court','The first covered courtyard',(2.0,0.0),'court',S('289')),
 ('k_ante','The antechamber of the Guardians',(4.0,1.0),'statue',S('171 269')),
 ('k_hall','The vast hall of the Giant Slug',(5.0,2.8),'chamber',S('153 124 211 137 329 375 375b 224 362 119 183')),
 ('k_alc1','The first alcove',(6.8,2.2),'roomx',S('68')),
 ('k_alc2','The second alcove',(6.8,3.6),'roomx',S('168 188 215 346')),
 ('k_sun','The chamber of the sun goddess',(0.0,1.0),'chamber',S('267 205')),
 ('k_well','The ancient well',(2.6,2.4),'well',S('246 276 281 304 334 95 355 345 286 258')),
 ('k_cata','The catacombs',(0.0,3.2),'skull',S('14 351 297 323')),
 ('k_stone','The chamber of stone warriors',(-2.2,5.2),'statue',S('125 160')),
 ('k_dead','The rubble dead end',(1.6,5.0),'rocks',S('41 128')),
 ('k_tun','The narrow tunnel',(0.0,5.4),'hallx',S('67')),
 ('k_snake','The room of the snakes',(0.0,6.8),'roomx',S('19 179 110 106')),
 ('k_slabs','The room of stone slabs',(0.8,8.6),'table',S('29 78')),
 ('k_king','The Warrior-king\u2019s door',(2.6,8.8),'arch',S('357 255 259 326 197 226')),
 ('k_fount','The room of the fountain',(4.4,7.8),'fountain',S('2 35 310 50')),
 ('k_tj','The twisted T-junction',(5.2,4.6),'hallx',S('274')),
 ('k_bench','The chamber of the stone bench',(4.2,6.0),'chamber',S('312')),
 ('k_chest','The room of the chest',(6.4,5.8),'chest',S('196 335 101 127')),
 ('k_buck','The buckled passage',(6.0,8.6),'hallx',S('271 154')),
 ('k_stat','The room of toppled statues',(7.4,7.8),'statue',S('311 138 200 5 337')),
 ('k_robes','The dressing-room of robes',(8.4,9.2),'roomx',S('152')),
 ('k_chapel','The chapel of Telak',(7.2,10.4),'temple',S('353 74 165 229 70 15')),
 ('k_stairs','The stairs up to the temple',(8.6,11.4),'stairs',S('87 395 253')),
 ('k_skull','The chamber of skulls',(-0.4,10.0),'skull',S('385')),
 ('k_cells','The corridor of barred cells',(1.4,11.2),'jail',S('182 4 321 264 90 216 38')),
 ('k_fork','The forking passage',(3.4,11.8),'hallx',S('82 244')),
 ('k_temple','The temple of Telak',(8.6,12.8),'temple',S('301 217 140 373 77 133 248 46 57 28 371 228 173 293 400')),
]:
    pl(k,nm,*K(x,y),kd,ss)
SC=1.5
for _k in list(P):
    if not _k.startswith('k_'):
        _v=P[_k]; P[_k]=(_v[0],round(_v[1]*SC,3),round(_v[2]*SC,3),_v[3],_v[4])
WALK_EXITS=[['h_rim','k_court']]
POINTS={}
ROADS=[
 ('',['v_palace','v_gate','v_plain'],'road'),('',['v_plain','v_barr','p_chase'],'path'),('',['v_palace','v_conduit'],'lane'),
 ('',['v_palace','d_wharf'],'lane'),
 ('',['v_conduit','t_left'],'path'),('',['v_conduit','t_right'],'path'),('',['t_left','t_right'],'path'),('',['t_left','t_new'],'path'),
 ('',['t_right','t_junc'],'path'),('',['t_junc','t_new'],'path'),('',['t_junc','t_steps'],'path'),('',['t_new','t_steps'],'path'),
 ('',['t_steps','c_engine'],'path'),('',['t_junc','d_lane','d_ware','d_docks','d_wharf'],'path'),
 ('',['d_wharf','r_north'],'path'),('',['d_wharf','r_mid'],'path'),('',['d_wharf','r_south'],'path'),('',['r_south','r_mid','r_north'],'path'),
 ('',['r_north','r_bend'],'path'),('',['r_mid','r_bend'],'path'),('',['r_south','r_bend'],'path'),
 ('',['r_bend','r_boats','r_rapids','r_whirl','r_shore'],'path'),('',['r_rapids','r_shore'],'path'),
 ('',['c_engine','c_path','c_tent'],'path'),('',['c_path','c_maze'],'path'),('',['c_tent','c_maze'],'path'),('',['c_maze','c_pens','c_ptero'],'path'),
 ('',['c_pens','p_chase','p_copse','p_road','p_capra'],'path'),
 ('',['p_capra','n_downs','n_hill','n_woods','n_hills','n_snake'],'path'),
 ('',['p_capra','e_mist','e_bones','e_rise','e_tri','e_caravan'],'path'),('',['e_mist','n_downs'],'path'),('',['n_snake','e_rise'],'path'),
 ('',['r_shore','f_north','f_vult','f_expl','f_trek'],'path'),('',['f_vult','f_trek','f_fruit','e_rise'],'path'),('',['f_trek','e_rise'],'path'),
 ('',['r_shore','j_enter','j_dark','j_trap','j_thick'],'path'),('',['j_dark','j_marsh','j_thick'],'path'),('',['j_thick','j_tree'],'path'),('',['j_thick','j_bush'],'path'),
 ('',['j_tree','j_bank'],'path'),('',['j_bush','j_bank','j_ruins','j_temple','j_krell'],'path'),('',['j_bank','j_krell'],'path'),
 ('',['e_caravan','j_krell'],'path'),('',['e_caravan','j_swamp'],'path'),('',['j_krell','j_swamp','j_look','j_path'],'path'),('',['j_swamp','j_path'],'path'),
 ('',['j_look','j_plat','j_vill'],'path'),('',['j_vill','h_foot'],'path'),('',['j_path','h_foot','h_cave','h_rim'],'path'),
 ('',['k_court','k_ante','k_hall'],'lane'),('',['k_court','k_sun'],'lane'),('',['k_hall','k_alc1','k_alc2'],'lane'),('',['k_hall','k_alc2'],'lane'),
 ('',['k_hall','k_well','k_sun'],'lane'),('',['k_sun','k_cata'],'lane'),('',['k_cata','k_stone'],'lane'),('',['k_cata','k_dead'],'lane'),('',['k_cata','k_tun'],'lane'),
 ('',['k_dead','k_tun'],'lane'),('',['k_tun','k_snake','k_slabs'],'lane'),('',['k_stone','k_slabs'],'lane'),('',['k_slabs','k_king','k_fount'],'lane'),('',['k_slabs','k_skull'],'lane'),
 ('',['k_hall','k_tj','k_bench','k_fount'],'lane'),('',['k_tj','k_chest','k_bench'],'lane'),('',['k_fount','k_buck','k_stat','k_robes','k_chapel'],'lane'),('',['k_buck','k_chapel'],'lane'),
 ('',['k_stat','k_chapel'],'lane'),('',['k_chapel','k_stairs','k_temple'],'lane'),('',['k_skull','k_cells','k_fork','k_stairs'],'lane'),
]
LABEL_OFF=24
LABEL_POS={'v_palace':(-14,6,'end'),'k_hall':(24,22,'start'),'k_well':(0,-30,'middle'),'k_king':(0,34,'middle'),'k_dead':(24,6,'start'),'k_tun':(-26,6,'end'),'n_woods':(0,-24,'middle'),'j_marsh':(0,34,'middle'),'j_bush':(24,6,'start'),'h_foot':(0,34,'middle'),'h_rim':(0,-26,'middle'),'r_south':(0,34,'middle'),'v_conduit':(20,30,'start')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALL=[(-0.8,4.6),(4.2,4.6),(4.2,10.0),(-0.8,10.0)]
GATES=[(1.6,4.6),(4.2,7.6),(1.7,10.0)]
LANDW=29.4; LANDH=14.8
COAST=[(-2.0,-7.0),(LANDW,-7.0),(LANDW,LANDH),(-2.0,LANDH)]
RIVERS=[([(-1.9,12.9),(4.0,13.0),(8.0,12.9),(9.4,12.2),(11.0,11.2),(13.2,10.8),(16.0,10.6),(19.0,10.8),(21.6,10.6),(24.0,10.2),(26.4,9.4),(28.6,8.8)],1.1),
        ([(9.3,12.4),(9.6,13.4),(9.4,14.0),(9.8,14.7)],0.3)]
REGIONS=[('grass',[(-1.9,-6.9),(LANDW-0.1,-6.9),(LANDW-0.1,LANDH-0.1),(-1.9,LANDH-0.1)]),
 ('marsh',[(7.2,14.0),(14.6,14.0),(14.6,14.7),(7.2,14.7)]),
 ('jungle',[(15.0,2.8),(23.0,2.8),(23.0,11.4),(15.0,11.4)]),
 ('hills',[(23.0,-3.6),(29.3,-3.6),(29.3,3.2),(23.0,3.2)]),
 ('scrub',[(10.8,-2.4),(15.6,-2.4),(15.6,1.4),(10.8,1.4)]),
 ('woods',[(7.6,-5.8),(9.2,-5.8),(9.2,-4.0),(7.6,-4.0)])]
REGION_LABELS=[('Vymorna',1.6,9.4,0,'v_palace'),('The Axehead Plain',2.0,-3.6,0,'v_plain'),('The swamps of Silur Cha',12.0,14.4,0,'r_bend'),
 ('The Lion Heights',26.2,-2.6,0,'h_foot'),('The jungle',18.4,3.6,0,'j_enter'),('The Vymorn River',2.6,14.1,0,'d_wharf'),('Toward Coppertown',11.0,-6.6,0,'n_hills')]
_s=lambda q:(round(q[0]*SC,3),round(q[1]*SC,3))
WALL=[_s(q) for q in WALL]; GATES=[_s(q) for q in GATES]
LANDW*=SC; LANDH*=SC
COAST=[_s(q) for q in COAST]
RIVERS=[([_s(q) for q in r],w*SC) for r,w in RIVERS]
REGIONS=[(n,[_s(q) for q in pts]) for n,pts in REGIONS]
REGION_LABELS=[(n,round(x*SC,3),round(y*SC,3),a,k) for n,x,y,a,k in REGION_LABELS]
EXTENT=[(-3.0,LANDH+0.3),(K(9.4,0)[0],-10.6)]
INSETS=[(K(-3.2,0)[0],K(0,-0.8)[1],K(9.6,0)[0],K(0,13.6)[1],'Beneath Kharnek','k_')]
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

# Stealer of Souls, laid out from the book's own directions. The Petrel sails from Pollua to the Isle of Despair off the
# Island of Scars; you row ashore below a tall white cliff. A trail runs west into the hilly interior to a crossroads:
# north past a skull on a pole to the woods and the cottage of the Hobgoblins, south past bloodied feathers to the
# village of the Kiaraboos, west along the unmarked trail to the grey stone building with its altar and trapdoor. The
# trail north-west climbs to the hills, the lizard's rocks and the Stormbirds' nest, and to the skull-marked entrance of
# the Iron Crypts. The Crypts and Mordraneth's Empire of Illusions are plans beside the map.
TITLE='Stealer of Souls'
STYLE='island'
GRID_PRE=('d_','e_')
U=56
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- the voyage
pl('s_ship','The Petrel at sea',20.0,8.6,'ship',S('start 1 55 127 167 347 223 143'))
pl('s_bay','The rowing-boat off the Isle of Despair',16.4,6.0,'boat',S('249 207 270 22'))
pl('s_beach','The beach below the white cliff',14.4,6.0,'shore',S('102 240 70'))
pl('s_cave','The Sea Giant\u2019s cave',14.4,4.2,'cave',S('328 118 182 182b 301'))
# ---------------- the trail
pl('t_trail','The trail west into the hills',12.4,6.0,'mark',S('257 38'))
pl('t_cross','The crossroads',9.6,6.0,'mark',S('103 250 327'))
pl('t_wood','The woods and the Hobgoblins\u2019 cottage',9.6,3.8,'whitehouse',S('191 87 14 311 135 215 183 71 56 302'))
pl('t_vill','The village of the Kiaraboos',9.6,8.4,'village',S('128 310 168 224 21 208 329 258 144 101 350'))
pl('t_west','The unmarked trail west',7.2,6.0,'mark',S('181 53'))
pl('t_shrine','The grey stone building and its altar',5.6,7.4,'temple',S('379 69 390 37 367 117 237 279 9 192 157 388'))
pl('t_hills','The trail north-west to the peaks',5.6,4.2,'mark',S('349 158 239 338 278 39 103x'))
pl('t_rocks','The lizard\u2019s rocky outcrop',9.4,1.6,'rocks',S('10 360 86 119 378 256 54'))
pl('t_cave','The small cave in the hills',11.6,2.4,'cave',S('238 337 159'))
pl('t_nest','The Stormbirds\u2019 nest',7.6,0.8,'hill',S('206 368 288'))
pl('t_crypt','The skull-marked entrance to the Iron Crypts',3.4,3.0,'skull',S('339'))
# ---------------- the Iron Crypts (plan)
DX0,DY0=24.0,-1.0
def D(x,y): return (round(DX0+x*1.5,3),round(DY0+y*1.35,3))
for k,nm,(x,y),kd,ss in [
 ('d_gates','The iron gates of the Crypt',(0,0),'gate',S('277 40 312 104 88 348 326 157b 85 85b')),
 ('d_gob','The goblins\u2019 room',(1.6,0),'roomx',S('120 300 300b')),
 ('d_store','The storeroom of skulls',(1.6,1.4),'skull',S('267 24')),
 ('d_tj','The T-junction north of the goblins',(1.6,-1.4),'hallx',S('377')),
 ('d_carv1','The passage of the wall-carving',(0,-1.4),'hallx',S('255 216')),
 ('d_wt','The T-junction west of the goblins',(0.2,1.0),'hallx',S('205')),
 ('d_carv2','The faint wall-carving',(-1.2,0.0),'hallx',S('136 303 129')),
 ('d_rat','The Rat Men\u2019s lair',(-1.2,-1.4),'roomx',S('184 6 57 259')),
 ('d_east','The passage east to the lamp-lit chamber',(1.2,-2.6),'hallx',S('72 160')),
 ('d_ogre','The Ogre\u2019s chamber',(3.0,-2.6),'roomx',S('225 20 20b')),
 ('d_snake','The cavern pool of the Cave Snake',(4.6,-2.6),'pond',S('280 330')),
 ('d_stal','The stalagmite and the slim body',(4.6,-1.2),'statue',S('145 266 204 100 241')),
 ('d_t156','The T-junction of the long passage',(4.6,0.2),'hallx',S('156')),
 ('d_tombs','The vaulted chamber of singing tombs',(3.4,1.0),'chamber',S('356 36 193')),
 ('d_crypt','The round chamber of bones',(6.0,0.2),'skull',S('285 335 116 169 236')),
 ('d_statue','The bull-headed statue',(-1.2,2.4),'statue',S('268 366 84 8 323 340 68 286')),
 ('d_pass287','The dark east-west passageway',(-1.2,3.8),'hallx',S('287 106 253 274 154')),
 ('d_two','The two doors by the southern twist',(0.4,4.6),'hallx',S('218 90 210 275 74 138 373x 358 179 195')),
 ('d_south','The dark passage south',(0.4,5.8),'hallx',S('283 131 18 211 242 178 374 227')),
 ('d_orcs1','The room of the two Orcs',(1.8,5.8),'roomx',S('59 98 264')),
 ('d_bed','The cramped bedchamber',(1.8,7.0),'roomx',S('315 147')),
 ('d_s333','The passage south of the Orcs',(3.2,5.8),'hallx',S('333')),
 ('d_ebony','The door opened by the Ebony Key',(3.2,7.2),'roomx',S('34 386 293 171 114')),
 ('d_brass','The room of the brass vessel',(4.6,5.8),'htable',S('364 393 202 11 66 321 187 353 299')),
 ('d_dark','The dark room of skulls and knives',(4.6,7.2),'roomx',S('82')),
 ('d_meal','The small room with the fruit pie',(6.0,5.8),'htable',S('123 50 234 305')),
 ('d_land','The landing of the green flambeau',(6.0,4.4),'stairs',S('27 344 370 219')),
 ('d_guard','The room of the sleeping guard',(7.4,4.4),'roomx',S('107 75 43 357 290 91 163 139')),
 ('d_dine','The dining room',(7.4,3.0),'htable',S('245 324 212 248 3 282 132 196 60 320')),
 ('d_t17','The torch-lit T-junction',(7.4,1.6),'hallx',S('17')),
 ('d_fight','The room of the fighting Orcs',(8.8,1.6),'roomx',S('228 262 148 380 363 65 343 33')),
 ('d_door97','The passage of the bronze door-plaque',(7.4,0.2),'hallx',S('97 172 201 113 294')),
 ('d_chest','The domed room of the Diadrone',(8.8,0.2),'chest',S('392 12 399 164 246 355 81 49 316 233 153')),
 ('d_big','The great chamber of the fountain',(7.4,-1.2),'fountain',S('124 306 177 373')),
 ('d_tort','The torturer\u2019s chamber',(8.8,-1.2),'jail',S('28 92 220 383 76 44 108 289 369 273 140 325 188 61 2 16 133 176 213 295 336')),
 ('d_elves','The room of the Dark Elves',(8.8,-2.6),'roomx',S('281 96')),
 ('d_troll','The Troll\u2019s passage and room',(-2.6,-1.4),'roomx',S('4 226 194 130 260 19 243 146 334 271')),
 ('d_stairs','The long stairs and the trapdoor',(-2.6,0.2),'stairs',S('58 265 375')),
 ('d_orc99','The room of the snoring Orc',(-2.6,1.6),'roomx',S('99 99b 284 304 304b 35 365 170 389 115')),
 ('d_orc209','The Orcs\u2019 gambling room',(-4.0,-1.4),'htable',S('209 25 185 73 346 137 359 105 276 41 291 89 217 180 161 254')),
 ('d_face','The chamber of the stone face',(-4.0,0.2),'statue',S('52 121 376 313')),
 ('d_gap','The gap in the illusory wall',(-4.0,1.6),'hallx',S('203 314 7')),
 ('d_bird','The Birdman\u2019s roost',(-4.0,3.0),'hill',S('354 186 322 67 83 235 292')),
 ('d_fungi','The cavern of grey fungi',(-2.6,3.0),'cave',S('122 345 51 42')),
 ('d_razor','The chamber of the Razorbeak Bird',(-2.6,4.4),'hill',S('385 26 162 155')),
]:
    pl(k,nm,*D(x,y),kd,ss)
# ---------------- the Empire of Illusions (plan)
EX0,EY0=24.0,10.6
def E_(x,y): return (round(EX0+x*1.6,3),round(EY0+y*1.4,3))
for k,nm,(x,y),kd,ss in [
 ('e_grey','The grey chamber of shifting passages',(0,0),'chamber',S('229')),
 ('e_red','The long red chamber',(-1.4,1.0),'light',S('197 32 263')),
 ('e_orange','The orange passage and the eagle',(0,1.8),'fly',S('362 342')),
 ('e_black','The black passage',(1.4,1.0),'dark',S('149 391 200 382')),
 ('e_spectre','The tombs of the Spectre',(2.8,1.0),'skull',S('112 189')),
 ('e_green','The green passage of the flood',(0,3.4),'whirl',S('395 13 165')),
 ('e_sewer','The sewer of plague rats',(1.4,3.4),'manhole',S('387 23 352 80 48 317 64 232 93 251')),
 ('e_fork','The fork at the end of the sewer',(2.8,3.4),'hallx',S('152')),
 ('e_snakes','The yellow-green chamber of snakes',(2.8,4.8),'pit',S('307 221 29 173 109')),
 ('e_rainbow','The rainbow chamber',(4.2,3.4),'light',S('125 398')),
 ('e_ochre','The ochre chamber of moving walls',(4.2,4.8),'chamber',S('77 372 45 396 5 141 298')),
 ('e_azure','The azure bridge',(5.6,3.4),'bridge',S('272')),
 ('e_chasm','The chamber of two chasms',(5.6,4.8),'chasm',S('296 15')),
 ('e_wind','The airy passage of the wind',(7.0,4.8),'mark',S('319 309 62')),
 ('e_charnel','The icy charnel-house',(7.0,3.4),'skull',S('331 134')),
 ('e_square','The square chamber of the statue',(8.4,3.4),'statue',S('247 361 31 397 95 230 381')),
 ('e_dragon','The trapezoidal chamber of the Blue Dragon',(8.4,1.8),'beast',S('261 214 111 341')),
 ('e_spider','The cratered cavern of the Spider',(7.0,1.8),'cave',S('150 371 175 198 394')),
 ('e_hall','Mordraneth\u2019s palatial hall',(7.0,0.4),'keep',S('269 244 94 332 63 199 78 222 174 384 142 351 297 30 47 318 126 190 166 110 231 79 252 151 308 46 400')),
]:
    pl(k,nm,*E_(x,y),kd,ss)
OV={'d_bed': (60.97, 10.46), 'd_big': (50.5, 28.42), 'd_bird': (63.96, 4.48), 'd_brass': (51.99, 16.45), 'd_carv1': (74.43, -1.5), 'd_carv2': (72.94, -3.0), 'd_chest': (53.49, 29.91), 'd_crypt': (75.93, 2.98), 'd_dark': (53.49, 17.94), 'd_dine': (51.99, 19.44), 'd_door97': (53.49, 28.42), 'd_east': (75.93, -3.0), 'd_ebony': (57.98, 13.46), 'd_elves': (49.0, 29.91), 'd_face': (72.94, 4.48), 'd_fight': (51.99, 26.92), 'd_fungi': (62.46, 5.98), 'd_gap': (65.46, 5.98), 'd_gates': (69.94, -0.01), 'd_gob': (71.44, -0.01), 'd_guard': (50.5, 20.94), 'd_land': (49.0, 19.44), 'd_meal': (50.5, 17.94), 'd_ogre': (77.42, -3.0), 'd_orc209': (71.44, 5.98), 'd_orc99': (63.96, 7.47), 'd_orcs1': (59.47, 10.46), 'd_pass287': (60.97, 4.48), 'd_rat': (72.94, -1.5), 'd_razor': (60.97, 7.47), 'd_s333': (56.48, 11.96), 'd_snake': (78.92, -3.0), 'd_south': (59.47, 8.97), 'd_stairs': (66.95, 7.47), 'd_stal': (78.92, -1.5), 'd_statue': (66.95, -0.01), 'd_store': (71.44, 1.49), 'd_t156': (78.92, -0.01), 'd_t17': (53.49, 25.42), 'd_tj': (75.93, -0.01), 'd_tombs': (80.42, 1.19), 'd_tort': (50.5, 29.91), 'd_troll': (69.94, 5.98), 'd_two': (59.47, 5.98), 'd_wt': (71.44, -3.0), 'e_rainbow': (100.52, -3.0), 'e_snakes': (100.52, 18.25), 'e_ochre': (113.52, 9.75), 'e_azure': (102.47, 7.62), 'e_chasm': (104.68, 6.78), 'e_wind': (107.02, 9.55), 'e_charnel': (105.07, 10.17), 'e_square': (106.76, 12.3), 'e_spider': (108.84, 11.88), 'e_dragon': (107.8, 9.75), 'e_hall': (110.4, 11.03), 'e_spectre': (84.92, 7.62), 'e_fork': (98.18, 7.62), 'e_sewer': (95.84, 8.25), 'e_green': (93.5, 9.32), 'e_orange': (92.07, 6.78), 'e_red': (92.72, 4.22), 'e_grey': (90.64, 4.65), 'e_black': (89.08, 7.2)}
for _k,_v in OV.items(): P[_k]=(P[_k][0],_v[0],_v[1],P[_k][3],P[_k][4])
SC=2.3
for _k in list(P):
    if _k[:2] not in ('d_','e_'):
        _v=P[_k]; P[_k]=(_v[0],round(_v[1]*SC,3),round(_v[2]*SC,3),_v[3],_v[4])
WALK_EXITS=[['t_shrine','d_gates'],['t_crypt','d_gob'],['d_elves','e_grey']]
POINTS={}
ROADS=[
 ('',['s_ship','s_bay','s_beach'],'path'),('',['s_beach','s_cave'],'path'),('',['s_beach','t_trail','t_cross'],'path'),
 ('',['t_cross','t_wood'],'path'),('',['t_cross','t_vill'],'path'),('',['t_cross','t_west'],'path'),('',['t_west','t_shrine'],'path'),('',['t_west','t_hills'],'path'),
 ('',['t_trail','t_cave','t_rocks'],'path'),('',['t_rocks','t_nest'],'path'),('',['t_nest','t_hills'],'path'),('',['t_hills','t_crypt'],'path'),('',['t_cave','t_hills'],'path'),
 ('',['d_gates','d_gob'],'lane'),('',['d_gob','d_store'],'lane'),('',['d_gob','d_tj'],'lane'),('',['d_tj','d_carv1'],'lane'),('',['d_tj','d_east'],'lane'),('',['d_gob','d_wt'],'lane'),
 ('',['d_wt','d_carv2'],'lane'),('',['d_wt','d_statue'],'lane'),('',['d_carv2','d_rat'],'lane'),('',['d_carv1','d_rat'],'lane'),('',['d_carv2','d_east'],'lane'),('',['d_carv1','d_east'],'lane'),
 ('',['d_east','d_ogre','d_snake','d_stal','d_t156'],'lane'),('',['d_t156','d_tombs'],'lane'),('',['d_t156','d_crypt'],'lane'),
 ('',['d_statue','d_pass287','d_two','d_south','d_orcs1','d_s333','d_brass','d_meal','d_land'],'lane'),('',['d_orcs1','d_bed'],'lane'),('',['d_s333','d_ebony'],'lane'),('',['d_brass','d_dark'],'lane'),
 ('',['d_land','d_guard','d_dine','d_t17','d_door97','d_big','d_tort','d_elves'],'lane'),('',['d_t17','d_fight'],'lane'),('',['d_door97','d_chest'],'lane'),('',['d_south','d_orcs1'],'lane'),('',['d_meal','d_dine'],'lane'),('',['d_land','d_dine'],'lane'),('',['d_dark','d_meal'],'lane'),
 ('',['d_orc209','d_troll'],'lane'),('',['d_troll','d_stairs','d_orc99','d_fungi','d_razor','d_pass287'],'lane'),('',['d_orc209','d_face'],'lane'),('',['d_orc99','d_gap','d_bird','d_fungi'],'lane'),('',['d_orc99','d_gap'],'lane'),('',['d_fight','d_door97'],'lane'),('',['d_fungi','d_pass287'],'lane'),('',['d_crypt','d_face'],'lane'),('',['d_fight','d_big'],'lane'),('',['d_razor','d_two'],'lane'),('',['d_pass287','d_bird'],'lane'),
 ('',['e_grey','e_red','e_orange'],'lane'),('',['e_grey','e_black','e_spectre'],'lane'),('',['e_grey','e_orange'],'lane'),('',['e_orange','e_green','e_sewer','e_fork','e_snakes'],'lane'),('',['e_black','e_orange'],'lane'),('',['e_fork','e_rainbow'],'lane'),('',['e_spectre','e_rainbow'],'lane'),('',['e_spectre','e_green'],'lane'),('',['e_spectre','e_snakes'],'lane'),
 ('',['e_snakes','e_ochre'],'lane'),('',['e_rainbow','e_ochre','e_chasm'],'lane'),('',['e_rainbow','e_azure','e_chasm','e_wind','e_square'],'lane'),('',['e_snakes','e_azure'],'lane'),('',['e_chasm','e_charnel','e_square'],'lane'),('',['e_square','e_dragon','e_spider','e_hall'],'lane'),('',['e_square','e_spider'],'lane'),('',['e_charnel','e_wind'],'lane'),('',['e_snakes','e_rainbow'],'lane'),
]
LABEL_OFF=24
LABEL_POS={'t_crypt': (26, 6, 'start'), 'd_tj': (0, -30, 'middle'), 'd_snake': (26, 6, 'start'), 'd_tort': (26, 6, 'start'), 'd_elves': (-26, 6, 'end'), 'd_orc99': (0, -30, 'middle'), 'd_razor': (26, 6, 'start'), 'e_fork': (0, -30, 'middle'), 'e_spectre': (0, -30, 'middle'), 'e_hall': (0, 36, 'middle'), 'd_rat': (26, 6, 'start'), 'd_fungi': (0, -30, 'middle'), 'd_t156': (0, 36, 'middle')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
COAST=[(x*SC,y*SC) for x,y in [(1.6,-0.6),(8.0,-1.0),(13.6,0.4),(15.4,3.2),(15.6,7.6),(13.6,10.2),(8.0,10.6),(3.6,9.6),(1.6,6.2)]]
REGIONS=[(n,[(x*SC,y*SC) for x,y in p]) for n,p in [('hills',[(2.0,-0.4),(13.0,-0.4),(13.0,3.0),(2.0,3.0)]),('woods',[(8.2,3.0),(11.0,3.0),(11.0,4.8),(8.2,4.8)])]]
REGION_LABELS=[('The Isle of Despair',6.4*SC,9.6*SC,0,'t_cross'),('The peaks',6.4*SC,-0.2*SC,0,'t_nest')]
INSETS=[(47.6,-4.4,82.22,30.91,'The Iron Crypts','d_'),(83.52,-4.4,116.11999999999999,19.25,'The Empire of Illusions','e_')]
EXTENT=[(0.8*SC,-1.4*SC),(116.32,31.11)]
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

# Beneath Nightmare Castle, laid out from the book's own directions.
# Neuburg lies on the south bank of its river. You wake bound in the cellar under the east gatehouse; the street from
# the gate runs west past the Southern Star inn to the market-square. From the square Bridge Street runs north through
# the Merchants' Quarter to the old stone bridge; Fish Street runs west to the riverside wharves and warehouses; the
# Temple Quarter lies to the south-east, where New Wall Street climbs to the ruined temple of Oiden halfway up Castle
# Hill. The road climbs south up Castle Hill to the gate of Neuburg Keep; a trail to the right winds round the hillside
# under the battlements to the walled garden on the Keep's east side, with a tower at each corner. Inside the outer
# wall the gate passage between two towers opens on a courtyard: the open gate on the left leads to the outer bailey,
# the double doors ahead to the inner bailey, where steps come up from the garden and the Margrave's door stands.
# The Keep's halls and Senyakhaz's rooms, the dungeons and cellars below, and the mirror-world of Xakhaz are plans
# beside the map.
TITLE='Beneath Nightmare Castle'
U=70
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- the town (after the plan nailed up in the market-square)
pl('c_sq','The market-square',0.0,0.0,'square',S('108 137 237'))
pl('c_inn','The Southern Star',-1.0,1.4,'tavern',S('164 301 179 343 372 245'))
pl('c_night','The silent streets at night',-0.2,2.5,'cross',S('106 68 253 8'))
pl('e_temq','The Temple Quarter',3.0,1.0,'temple',S('195'))
pl('e_wall','New Wall Street',4.2,2.0,'cross',S('5'))
pl('c_119','The street from the East Gate',5.6,2.0,'cross',S('119'))
pl('c_gate','The East Gate',7.4,2.0,'gate',S('215 399 41 315'))
pl('c_cellar','The cellar under the gatehouse',7.0,1.1,'jail',S('start 1 130 331 59'))
pl('m_bridge','Bridge Street',0.4,-2.0,'cross',S('32'))
pl('m_groc','The grocery stall',1.8,-2.6,'shop',S('149 383 229 75 186 101 364'))
pl('m_trader','The street-trader',1.4,-1.2,'cross',S('280'))
pl('m_gob','The old Goblin\u2019s hovel',2.6,-0.8,'hutr',S('129 14'))
pl('m_warr','Two robed warriors',-0.8,-3.0,'person',S('171 390'))
pl('m_alley','The alleys of the urchins',-2.0,-3.0,'lane',S('358 156'))
pl('r_fish','Fish Street',-2.0,0.6,'cross',S('90'))
pl('r_back','Leaving the riverside',-2.4,1.8,'cross',S('377'))
pl('r_gap','The gap between the warehouses',-3.6,0.0,'store',S('336'))
pl('r_jetty','The jetty on Shivering Lane',-4.8,-0.8,'anchor',S('78 114'))
pl('r_crate','The last crate on the jetty',-5.8,-0.2,'barrel',S('259 199 294 135 314'))
# ---------------- Castle Hill
pl('h_road','The road up Castle Hill',3.8,-3.0,'path',S('289'))
pl('h_21','The hill path at night',2.6,-3.8,'cross',S('21'))
pl('h_ruin','The ruined temple on the hillside',4.8,0.6,'ruin',S('322 144 47 263'))
pl('h_huw','Huw\u2019s circular hall',4.6,-0.8,'temple',S('398 344 191 86 22 100 368'))
pl('h_tree','The strange white tree',4.6,-1.9,'bigtree',S('54 219 298'))
pl('h_trail','Where the trail meets the garden',9.4,0.1,'path',S('95'))
# ---------------- Neuburg Keep: gate, courtyards and baileys
pl('k_gate','The gate of Neuburg Keep',4.8,-5.0,'gate',S('2 324'))
pl('k_towers','The passage between the gate towers',5.8,-5.0,'tower',S('193 23 99'))
pl('k_yard','The courtyard inside the gate',6.8,-5.0,'court',S('347 397'))
pl('k_outer','The outer bailey',6.8,-6.4,'court',S('242 62 277 188 292 17 210 73'))
pl('k_boxes','The rows of scrabbling boxes',8.4,-7.6,'store',S('139 306'))
pl('k_metal','The courtyard of holes',10.2,-8.0,'court',S('92 157'))
pl('k_holes','Down the holes',10.2,-9.2,'hole',S('244 349 291 15 184'))
pl('k_dbl','The great double doors',8.0,-5.0,'gate',S('159 72 308'))
pl('k_inner','The inner bailey',9.2,-5.0,'court',S('212 355 181 299 37 250 93 132'))
pl('k_door','Baron Tholdur\u2019s front door',10.6,-5.4,'gate',S('311'))
pl('k_ledge','The ledge by the drawbridge',10.6,-4.4,'cross',S('28'))
pl('k_corr','The corridor in the wall',11.6,-6.0,'hallx',S('360'))
pl('k_btower','The tower on the inner wall',12.8,-7.4,'tower',S('31'))
pl('k_batt','The battlements of the inner wall',12.8,-4.6,'battlem',S('282'))
# ---------------- the walled garden
pl('g_275','The south-west corner of the garden',7.8,-0.4,'cross',S('275'))
pl('g_350','The squat tower and its pool',6.8,-0.4,'tower',S('350 66 162 183 297 141 339 20 385'))
pl('g_11','The small barred door',7.8,-2.0,'cross',S('11'))
pl('g_44','The north-east corner of the garden',11.0,-3.6,'cross',S('44'))
pl('g_394','The north-east tower',11.8,-3.6,'tower',S('394 133 209'))
pl('g_dwarf','The gardener\u2019s room at the top of the tower',12.8,-3.6,'roomx',S('51 173 325 116 341 268 185 295 136 67 290 33 235 312 222 3 334 151 225 375'))
pl('g_store','The gardener\u2019s storeroom',12.8,-2.4,'store',S('396 103 327 202 25'))
pl('g_175','The south-east corner of the garden',11.0,-0.4,'cross',S('175'))
pl('g_284','The south-east tower',11.8,-0.4,'tower',S('284 122 317 204 256 353 395 153 330 36 178'))
pl('g_319','The statue in the central clearing',9.4,-2.0,'statue',S('319 111 57 168 380'))
pl('g_232','The overgrown path beyond the statue',10.2,-2.8,'garden',S('232 82 125 303 270'))
# ---------------- inside the Keep (plan)
IX0,IY0=25.0,-14.4
def I(x,y): return (round(IX0+x*2.6,3),round(IY0+y*1.8,3))
for k,nm,(x,y),kd,ss in [
 ('i_hall','The hall inside the front door',(0,0),'hallx',S('205 45 143 74 369')),
 ('i_wait','The waiting-room of tapestries',(1,0),'roomx',S('249 152 393 177')),
 ('i_great','Baron Tholdur\u2019s Great Hall',(2,0),'chair',S('127 392 261 70 217')),
 ('i_87','The corridor near the main door',(0,1),'hallx',S('87 102 39 326')),
 ('i_kitchen','The kitchen',(1,1),'roomx',S('361 24 172')),
 ('i_tray','The Orc\u2019s guard-post',(0,2),'roomx',S('384 267 285 216 304 342 35')),
 ('i_orc','The Orc and the rope',(1,2),'roomx',S('113 69 189 138 236')),
 ('i_potion','The Margrave\u2019s treasury',(2,2),'barrel',S('374 98')),
 ('i_40','The lit corridor of doors',(3,2),'hallx',S('40')),
 ('i_cells','The two prisoners',(3,1),'cellx',S('276 118 50 321 128 254 79 56 163 223 196 354')),
 ('i_228','The spiral staircase',(4,1),'stairs',S('228')),
 ('i_landing','The landing and the stairway down',(4,2),'stairs',S('332 300 376')),
 ('i_155','The corridor of recesses',(4,3),'hallx',S('155 48 71 346 293 126')),
 ('i_banq','The banquet and the wall of fire',(3,3),'htable',S('252 81 218 145')),
 ('i_fire','Through the flames',(2,3),'pit',S('231 352 105')),
 ('i_sante','The antechamber',(5,2),'roomx',S('213')),
 ('i_sstore','The storeroom',(6,2),'store',S('387')),
 ('i_slux','The luxurious chamber',(6,3),'roomx',S('6 76 260 140 371 323')),
 ('i_ssenya','Senya\u2019s reception room',(5,4),'roomx',S('391 238 238b 174 246 208 192 58 121 283 328 198 38')),
 ('i_sinner','Senyakhaz\u2019s inner sanctum',(6,4),'mirror',S('265 115 94 12 89 357 233 160 381 131 42 53 274 288 363 169')),
 ('i_sportal','Worlds beyond the mirror',(7,4),'whirl',S('110 307 220 4 4b 4c 61 148'))]:
    pl(k,nm,*I(x,y),kd,ss)
# ---------------- the dungeons and cellars (plan)
DX0,DY0=27.8,-2.5
def D(x,y): return (round(DX0+x*2.8,3),round(DY0+y*1.8,3))
for k,nm,(x,y),kd,ss in [
 ('d_arr','The dungeons below the Keep',(0,0),'cellx',S('64 117 362 80 264 266')),
 ('d_cell','Your dungeon cell',(1,0),'cellx',S('206 226 29 85 150 340')),
 ('d_hall','The vaulted hallway of cells',(2,0),'cellx',S('281 96 203 203b 165 318 187 187b 63')),
 ('d_cellar','The cellar of barrels',(4,0),'barrel',S('248 166 84 197 197b 366 30 286 286b 239 49 97')),
 ('d_red','The glowing red passage',(1,1),'hallx',S('240 273 359 170 104 382 329 221 158 123 207 200 55 243 147')),
 ('d_arm','The armoury',(2,1),'roomx',S('190 247 120 13 234 176 333 386')),
 ('d_tunnel','The old tunnels',(4,1),'dark',S('388 272 146 296 262')),
 ('d_pool','The cavern of the pool',(0,1),'poolx',S('373 255 287 10 305 230 230b 351 19 112 345 43 224 214 320 26 154')),
 ('d_stair','The dark stairway',(1,2),'stairs',S('7 77 356 258 34 109 379 142 60')),
 ('d_tomb','The tomb of Skarlos',(1,3),'roomx',S('16 52 251 182 337 46 194 367 302 269 309')),
 ('d_shaft','The slimy shaft',(4,2),'shaft',S('65 124 316 9')),
 ('d_gallery','The dark underground gallery',(-1,0),'dark',S('88 161 278 370 227'))]:
    pl(k,nm,*D(x,y),kd,ss)
# ---------------- the mirror-world of Xakhaz (plan)
XX0,XY0=25.0,6.8
def X(x,y): return (round(XX0+x*3.4,3),round(XY0+y*1.8,3))
for k,nm,(x,y),kd,ss in [
 ('x_room','The room of the mirror',(0,0),'mirror',S('335 27 91')),
 ('x_warr','The Luminous Warrior',(1,0),'roomx',S('378 180 241 107 257')),
 ('x_work','Xakhaz\u2019s workroom',(2,0),'roomx',S('279 389 201 310 365 338')),
 ('x_fight','The heap of limbs',(2,1),'blob',S('167 18 134 313 83 211 271')),
 ('x_home','Back through the mirror',(1,1),'mirror',S('400'))]:
    pl(k,nm,*X(x,y),kd,ss)
SC=1.7
for _k in list(P):
    if _k[:2] not in ('i_','d_','i_s','x_'):
        _v=P[_k]; P[_k]=(_v[0],round(_v[1]*SC,3),round(_v[2]*SC,3),_v[3],_v[4])
_S=lambda pts:[(round(x*SC,3),round(y*SC,3)) for x,y in pts]
WALK_EXITS=[['k_door','i_hall'],['k_ledge','i_87'],['k_ledge','d_tunnel'],['k_holes','d_shaft'],['g_store','d_tunnel'],['g_store','d_cellar'],
 ['i_wait','d_shaft'],['i_40','d_shaft'],['i_landing','d_hall'],['i_landing','d_tunnel'],['i_great','d_cellar'],['i_great','d_gallery']]
POINTS=dict(zip(['tp1','tp2','gnw','gstair'],_S([(5.6,-3.2),(6.0,0.2),(7.8,-3.6),(9.4,-3.6)])))
ROADS=[
 ('New Wall Street',['c_sq','e_temq','e_wall','c_119','c_gate'],'street'),
 ('',['c_gate','c_cellar'],'stair'),
 ('',['c_sq','c_inn'],'street'),('',['c_inn','c_night'],'lane'),
 ('Bridge Street',['c_sq','m_bridge','m_warr'],'street'),('',['m_warr','m_alley'],'lane'),('',['m_bridge','m_groc'],'street'),
 ('',['m_groc','m_trader','c_sq'],'street'),('',['m_trader','m_gob'],'lane'),
 ('Fish Street',['c_sq','r_fish','r_gap'],'street'),('Shivering Lane',['r_gap','r_jetty','r_crate'],'lane'),('',['r_fish','r_back'],'lane'),
 ('',['m_trader','h_road','k_gate'],'road'),('',['h_road','h_21'],'path'),
 ('',['e_temq','h_ruin','h_huw','h_tree'],'path'),('',['e_wall','h_ruin'],'path'),
 ('',['h_road','tp1','tp2','h_trail'],'path'),
 ('',['g_275','h_trail','g_175'],'path'),('',['g_275','g_350'],'path'),('',['g_275','g_319'],'path'),('',['g_275','g_11'],'path'),
 ('',['g_11','g_319'],'path'),('',['g_319','g_232'],'path'),
 ('',['g_11','gnw','gstair','g_44'],'path'),('',['gstair','k_inner'],'stair'),
 ('',['g_175','g_44'],'path'),('',['g_175','g_284'],'path'),('',['g_44','g_394'],'path'),('',['g_394','g_dwarf'],'stair'),('',['g_dwarf','g_store'],'path'),
 ('',['g_dwarf','k_batt'],'path'),('',['k_batt','k_btower'],'path'),('',['k_btower','k_corr','k_door'],'path'),('',['k_corr','k_ledge'],'path'),('',['k_btower','k_metal'],'path'),
 ('',['k_gate','k_towers','k_yard','k_dbl','k_inner'],'road'),('',['k_yard','k_outer'],'path'),('',['k_outer','k_boxes','k_metal','k_holes'],'path'),
 ('',['k_inner','k_door'],'path'),('',['k_inner','k_ledge'],'path'),
 ('',['i_hall','i_wait'],'lane'),('',['i_hall','i_87'],'lane'),('',['i_87','i_kitchen'],'lane'),('',['i_87','i_tray'],'lane'),('',['i_kitchen','i_tray'],'lane'),
 ('',['i_87','i_great'],'lane'),('',['i_tray','i_orc','i_potion','i_40'],'lane'),('',['i_40','i_cells','i_228','i_landing'],'lane'),('',['i_40','i_landing'],'lane'),
 ('',['i_landing','i_155'],'lane'),('',['i_landing','i_banq'],'lane'),('',['i_155','i_banq','i_fire'],'lane'),
 ('',['i_155','i_sante'],'lane'),('',['i_155','i_ssenya'],'lane'),('',['i_sante','i_sstore'],'lane'),('',['i_sante','i_slux'],'lane'),('',['i_sstore','i_slux'],'lane'),
 ('',['i_slux','i_sinner'],'lane'),('',['i_slux','i_ssenya'],'lane'),('',['i_ssenya','i_sinner'],'lane'),
 ('',['d_gallery','d_arr','d_cell','d_hall'],'lane'),('',['d_arr','d_red'],'lane'),('',['d_cell','d_red'],'lane'),('',['d_red','d_pool'],'lane'),('',['d_red','d_arm'],'lane'),
 ('',['d_red','d_stair','d_tomb'],'lane'),('',['d_cellar','d_tunnel','d_shaft'],'lane'),
 ('',['x_room','x_warr','x_work','x_fight'],'lane'),
]
LABEL_OFF=26
LABEL_POS={'k_towers':(0,-30,'middle'),'g_44':(-26,6,'end'),'g_175':(0,38,'middle'),'i_tray':(0,-30,'middle'),'i_potion':(0,-30,'middle'),'i_ssenya':(0,38,'middle'),'i_sinner':(0,-30,'middle'),'i_sportal':(0,38,'middle'),'d_pool':(-30,6,'end'),'x_room':(0,38,'middle'),'x_warr':(0,-30,'middle'),'c_sq':(40,-40,'start'),'h_huw':(26,6,'start'),'d_cell':(0,38,'middle'),'d_hall':(0,-30,'middle'),'d_gallery':(0,38,'middle'),'d_arr':(0,-30,'middle'),'k_dbl':(0,-30,'middle'),'k_ledge':(-26,6,'end')}
CITY=_S([(-6.6,-3.4),(3.0,-3.4),(4.4,0.0),(7.8,0.4),(7.8,3.0),(-6.6,3.0)])
WALL_SEGS=[_S([(-6.6,-1.4),(-6.6,3.0),(7.8,3.0),(7.8,0.4)])]
GATES=_S([(7.8,2.0),(-1.0,3.0),(-6.6,0.8)])
RIVER=_S([(1.8,-4.4),(-1.4,-4.0),(-3.6,-3.4),(-5.8,-2.4),(-7.6,-1.8)])
RIVER_W=0.34
INSETS=[(24.0,-15.6,45.2,-4.6,'Inside the Keep','i_'),(24.0,-4.0,40.4,5.0,'The dungeons and cellars','d_'),(24.0,5.4,40.4,9.8,'The mirror-world of Xakhaz','x_')]
GRID_PRE=('d_','i_','i_s')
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

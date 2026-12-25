# Midnight Rogue, laid out from the book's own directions. Port Blacksand: the Thieves' Guild stands in the Noose,
# the poor quarter on the north side of the Market Square, where the Rat and Ferret tavern and Madame Star's cottage
# are. The Merchants' Guild is on the south side of the square, opposite the Noose; an alley runs down one side of it
# to a side-alley, a back door and a drainpipe, and round the building to Key Street. Thread Street leads from the
# square towards the Field Gate; at the corner of Short Street and Field Street, near Lord Azzur's palace, stand two
# houses, the coin-marked one on the right (Brass's) and the oar-marked one on the left. Clock Street and the Singing
# Bridge lie across the town. Outside the Field Gate rises Barrow Hill, with the overgrown garden of the burnt house,
# the statue in its pond, the barrow and its standing stone. The Merchants' Guild, Brass's house and the passages
# under the barrow are plans beside the map.
TITLE='Midnight Rogue'
U=70
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- the Noose
pl('n_guild','The Thieves\u2019 Guild',0.0,-3.6,'tower',S('start 1'))
pl('n_noose','The Noose',0.0,-2.4,'cross',S('203 387'))
pl('n_rat','The Rat and Ferret',-1.6,-2.8,'tavern',S('309 195 278 14 71 199 227 112 28 333 9 258 283 364 66 253 217 332 376'))
pl('n_star','Madame Star\u2019s cottage',1.6,-2.8,'hutr',S('117 64 289'))
pl('n_bargo','Bargo the Wheeler',0.9,-1.8,'person',S('26 234 234b'))
# ---------------- the Market Square and the Merchants' Guild outside
pl('m_sq','The Market Square',0.0,-0.6,'square',S('129 144 284'))
pl('m_trees','The clump of trees in the square',-1.0,-0.2,'copse',S('75 127 358 35 19 230 57 171 313'))
pl('m_front','The great door of the Merchants\u2019 Guild',0.0,0.8,'gate',S('246 74 326 372 38 205 310 131 266 345 101 251 270 337 93 153 262 173 17 356'))
pl('m_alley','The alley beside the Guild',1.6,1.0,'lane',S('210 271 151 96 196 78 166 218 244 72 299'))
pl('m_side','The side-alley and the back door',1.6,2.2,'lane',S('80 386'))
pl('m_pipe','The drainpipe and the Gargoyles',0.4,2.4,'battlem',S('4 15 257 209 225 365 389 48 175 73 125 263 340 232 180 243 395 133 158 319 226'))
# ---------------- across the town
pl('t_thread','Thread Street',3.0,-0.2,'cross',S('156 122 293 149 347 135 162 268 327 44 97 188 224 105'))
pl('t_corner','The corner of Short Street and Field Street',4.8,0.4,'cross',S('177'))
pl('t_silas','The house with the oar (Silas Whitebait\u2019s)',4.2,1.6,'house',S('32 211 211b 103 318'))
pl('t_brass','Brass\u2019s house, the coin on the door-post',5.6,1.6,'house',S('384 108 238 375 116 272'))
pl('t_palace','Lord Azzur\u2019s palace',4.6,-1.8,'tower',S('167 223 36 16 146 18 329 391'))
pl('t_clock','Clock Street',-2.6,0.2,'cross',S('369 322'))
pl('t_bridge','The hut by the Singing Bridge',-2.8,-1.6,'hutr',S('22 307 141 137'))
pl('t_gate','The Field Gate',6.8,-0.4,'gate',S('392'))
# ---------------- Barrow Hill
pl('b_garden','The overgrown garden',8.4,-0.4,'copse',S('77 287 219 371'))
pl('b_statue','The statue in the pond',8.4,-1.8,'statue',S('301 2 8 148 294 346'))
pl('b_house','The site of the burnt house',9.8,0.4,'ruin',S('248 204'))
pl('b_barrow','The barrow and its standing stone',9.8,-1.8,'stones',S('30 132 100 344 206 383'))
# ---------------- inside the Merchants' Guild (plan)
GX0,GY0=20.6,-5.0
def G(x,y): return (round(GX0+x*2.6,3),round(GY0+y*1.7,3))
for k,nm,(x,y),kd,ss in [
 ('g_meet','The meeting-room by the back door',(0,0),'htable',S('159 61 119 330 291 385 298 179')),
 ('g_pass','The passage and the lobby',(1,0),'hallx',S('350 357 354 189 106 398 388 83')),
 ('g_coin','The office with the coin symbol',(2,-1),'roomx',S('3 259 90 377 377b')),
 ('g_fish','The office with the fish symbol',(2,1),'roomx',S('163 187')),
 ('g_strong','The strongroom',(3,-1),'store',S('295 21 120 89 89b 54 349 181'))]:
    pl(k,nm,*G(x,y),kd,ss)
# ---------------- inside Brass's house (plan)
HX0,HY0=20.6,-0.6
def H(x,y): return (round(HX0+x*2.6,3),round(HY0+y*1.7,3))
for k,nm,(x,y),kd,ss in [
 ('h_hall','The marble hallway',(0,0),'hallx',S('276 47 62 147 109 7 170 254 194 336')),
 ('h_serv','The servants\u2019 quarters',(0,1),'roomx',S('255 95 176')),
 ('h_balc','The balcony',(1,0),'hallx',S('368 45 215 110 281')),
 ('h_land','The landing and the bedrooms',(2,0),'roomx',S('325 70 50 60 201 277 396 361 185 261 138 193 315 76 321')),
 ('h_study','Brass\u2019s study',(2,1),'roomx',S('134 242 242b 104 143 143b 165 202 273 124 55 335 306'))]:
    pl(k,nm,*H(x,y),kd,ss)
# ---------------- under the barrow (plan)
BX0,BY0=20.6,3.8
def B(x,y): return (round(BX0+x*2.4,3),round(BY0+y*1.7,3))
for k,nm,(x,y),kd,ss in [
 ('u_stair','The steps down from the barrow',(0,0),'hallx',S('343 286 267 267b')),
 ('u_bats','The low passage of the bats',(1,0),'dark',S('240 363 280')),
 ('u_slab','The great stone slab',(2,0),'hallx',S('43 348 303 56 164 198')),
 ('u_burial','The burial chamber',(3,0),'chamber',S('150 366 233 31 288 288b 102 52 314 212')),
 ('u_ogre','The passage of the sleeping Ogre',(4,0),'hallx',S('300 279 256 37 114 328')),
 ('u_door','The great iron door and the scorpion',(5,0),'roomx',S('342 13 264 305 379 58 139 221')),
 ('u_fork','The passage beyond the door',(5,1),'hallx',S('79')),
 ('u_store','The storeroom of the Poltergeist',(4,1),'store',S('241 282 355 68 121 339 152 59 126 317 317b')),
 ('u_hole','The hole in the floor',(6,1),'hole',S('351 216 297')),
 ('u_dark','The room of magical darkness',(6,2),'dark',S('236 352 24 331 157 157b 245 186 334 174 92 34 228 200 65 161 324')),
 ('u_shadow','The cavern of the torch',(5,2),'cave',S('252 11 154 154b 85 184 5 94 220 249 311 113 67 381 27 373 237')),
 ('u_thief','The dead thief in the passage',(4,2),'hallx',S('191 39 231 302 12 393 82 192 23 142 111')),
 ('u_cage','The room of the iron cage',(3,2),'cellx',S('323 323b 247 6 86 33 229 367')),
 ('u_grubs','The passage of the Grubs',(2,2),'hallx',S('155 25 128')),
 ('u_golem','The door that was a Wood Golem',(1,2),'roomx',S('84 10 140 123 53 98 183')),
 ('u_treasure','The room of treasure',(1,3),'store',S('136 46 168')),
 ('u_spider','The cavern and the shaft of the Giant Spider',(0,2),'cave',S('374 207 304 285 235 312 353 399 320 265 213 290 222 359 274 250 394 239 296 382 341')),
 ('u_mould','The door under the yellow mould',(0,3),'hallx',S('88 197 160 91 40 115 63 172 190 390 51 107 378 42')),
 ('u_maze','The maze of tunnels',(0,4),'dark',S('69 362 81 370')),
 ('u_crystal','The chamber of the Crystal Warriors',(1,4),'chamber',S('178 169 99 360 338 145 118 29 182 41 208 20 49 316')),
 ('u_eye','The Eye of the Basilisk',(2,4),'statue',S('292 87 214 380 308 397 130 269 400'))]:
    pl(k,nm,*B(x,y),kd,ss)
WALK_EXITS=[['m_side','g_meet'],['m_pipe','g_pass'],['m_front','g_coin'],['t_brass','h_hall'],['b_barrow','u_stair'],['m_alley','g_meet']]
POINTS={}
ROADS=[
 ('',['n_guild','n_noose'],'lane'),('',['n_noose','n_rat'],'lane'),('',['n_noose','n_star'],'lane'),('',['n_noose','n_bargo','m_sq'],'lane'),('',['n_noose','m_sq'],'street'),
 ('',['m_sq','m_trees'],'path'),('',['m_sq','m_front'],'street'),('',['m_trees','m_front'],'path'),
 ('',['m_front','m_alley','m_side'],'lane'),('',['m_side','m_pipe'],'lane'),('',['m_alley','m_pipe'],'lane'),
 ('Thread Street',['m_sq','t_thread','t_corner'],'street'),('Field Street',['t_corner','t_gate'],'street'),('',['t_corner','t_silas'],'street'),('',['t_corner','t_brass'],'street'),('',['t_silas','t_brass'],'street'),
 ('Palace Street',['t_thread','t_palace'],'street'),('',['m_sq','t_clock'],'street'),('',['m_sq','t_bridge'],'street'),('',['n_noose','t_bridge'],'lane'),
 ('',['t_gate','b_garden'],'road'),('',['b_garden','b_statue'],'path'),('',['b_garden','b_house'],'path'),('',['b_statue','b_barrow'],'path'),('',['b_house','b_barrow'],'path'),('',['b_statue','b_house'],'path'),
 ('',['g_meet','g_pass'],'lane'),('',['g_pass','g_coin','g_strong'],'lane'),('',['g_pass','g_fish'],'lane'),
 ('',['h_hall','h_serv'],'lane'),('',['h_hall','h_balc','h_land'],'lane'),('',['h_land','h_study'],'lane'),
 ('',['u_stair','u_bats','u_slab','u_burial','u_ogre','u_door','u_fork'],'lane'),('',['u_fork','u_store'],'lane'),('',['u_fork','u_hole','u_dark'],'lane'),
 ('',['u_dark','u_shadow','u_thief','u_cage','u_grubs','u_golem','u_spider'],'lane'),('',['u_golem','u_treasure'],'lane'),
 ('',['u_spider','u_mould','u_maze','u_crystal','u_eye'],'lane'),
]
LABEL_OFF=24
LABEL_POS={'u_stair': (0, -34, 'middle'), 'u_bats': (0, 40, 'middle'), 'u_slab': (0, -34, 'middle'), 'u_burial': (0, 40, 'middle'), 'u_ogre': (0, -34, 'middle'), 'u_dark': (0, -40, 'middle'), 'u_shadow': (0, 40, 'middle'), 'u_thief': (0, -34, 'middle'), 'u_cage': (0, 40, 'middle'), 'u_grubs': (0, -34, 'middle'), 'u_golem': (0, 40, 'middle'), 'u_spider': (-34, -24, 'middle'), 'u_maze': (0, 44, 'middle'), 'u_crystal': (0, -34, 'middle'), 'u_eye': (0, 44, 'middle'), 'u_treasure': (30, 6, 'start'), 'u_mould': (-30, 6, 'end'), 't_silas': (0, 40, 'middle'), 't_brass': (26, 6, 'start'), 'n_star': (0, -30, 'middle'), 'n_noose': (-26, 6, 'end'), 'g_coin': (0, -30, 'middle'), 'g_strong': (0, 40, 'middle'), 'u_store': (-30, 6, 'end'), 'u_fork': (0, -34, 'middle'), 'b_barrow': (0, -30, 'middle'), 'b_statue': (0, 44, 'middle'), 'g_meet': (0, 40, 'middle')}
SC=1.7
for _k in list(P):
    if _k[:2] not in ('g_','h_','u_'):
        _v=P[_k]; P[_k]=(_v[0],round(_v[1]*SC,3),round(_v[2]*SC,3),_v[3],_v[4])
_S=lambda pts:[(round(x*SC,3),round(y*SC,3)) for x,y in pts]
CITY=_S([(-3.6,-4.4),(7.4,-4.4),(7.4,3.2),(-3.6,3.2)])
WALL_SEGS=[_S([(7.4,-4.4),(7.4,3.2)])]
GATES=_S([(7.4,-0.4)])
RIVER=_S([(-3.8,-1.0),(-2.8,-1.2),(-2.0,-2.0),(-1.6,-4.6)])
RIVER_W=0.3
INSETS=[(19.2,-7.8,30.0,-2.4,'Inside the Merchants\u2019 Guild','g_'),(19.2,-1.8,30.0,1.8,'Inside Brass\u2019s house','h_'),(19.2,2.4,37.2,11.4,'Under the barrow','u_')]
GRID_PRE=('g_','h_','u_')
EXTENT=[(-7.0,-8.4),(37.6,11.8)]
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

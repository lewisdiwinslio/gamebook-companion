# Talisman of Death: the world of Orb laid out from the book's own directions. The Rift lies far to the east, under the
# earth; from its lip you go west, through the forest (the She-wolf's Sacred Grove, the Basilisk's trail, the dell with the
# drowning old woman) or across the open ground (the Orcs from the south, the Dark Elves from the north, the hills, the
# valley spring with the Willow Weird, the river), out on to the grey moor where the warrior-women ride, and so to the walled
# city of Greyguilds-on-the-Moor. In the city: Moorgate and Store Street, Smith Street and the armorer, Guard Street and the
# watch-house, Silver Street and the jeweller, Booker's Walk with the library and the Guilds of Learning, the Street of Seven
# Sins and the Red Dragon Inn, Cobbler's Walk and Carriage Street, Merchant Street and Alembic the Alchemist, the temples of
# Fell-Kyrinla, of the All-Mother and of Death, the Thieves' Guild under the streets, and the cemetery with the postern gate.
# From the city three ways run south-east to the Great Plateau: across the moorland, along the old trade road, and over the
# heath to the hills; then the purple mountains of the Roc, the cliff steps and the waterfall, the tunnels behind it, the
# Hogmen of the plateau floor, and Mount Star-reach with the Dragon's lair and the portal on its summit.
TITLE='Talisman of Death'
STYLE='island'
LANDLOCK=True
GRID_PRE=('w_',)
U=52
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- Greyguilds-on-the-Moor (west)
pl('g_gate','Moorgate',9.6,4.0,'gate',S('296 318 334 362 393 376 237 249 268 224'))
pl('g_watch','The watch-house',5.4,1.6,'jail',S('351 78'))
pl('g_store','Store Street',6.2,4.0,'cross',S('357 198 166 212 226 130 179 220 271 375 258 126 248'))
pl('g_allm','The temple of the All-Mother',3.8,2.0,'temple',S('117'))
pl('g_smith','The armorer in Smith Street',8.4,5.4,'shop',S('303 139 160'))
pl('g_minion','The end of Smith Street',7.6,6.6,'cross',S('104 81 96 175'))
pl('g_jewel',"The jeweller's in Silver Street",6.2,7.6,'shop',S('85 245 329 278 309 66 320 286 299 354 364 391 399 381 341'))
pl('g_book',"Booker's Walk",4.6,6.0,'cross',S('243 304 254'))
pl('g_lib','The library',3.0,6.6,'guild',S('346 336 196 279 262'))
pl('g_green','The greenhouse of the Guilds of Learning',6.0,6.5,'garden',S('229 216 182 189 201 158 176'))
pl('g_trap','The man-trap',4.6,7.6,'mark',S('186 162 150 128 107 74'))
pl('g_apoth',"Apothecus's bungalow",3.4,8.2,'hut',S('143 98 92 273 6 131'))
pl('g_crowd','The magician in Store Street',2.8,4.0,'person',S('64 106 383 221 234 255 202'))
pl('g_mort',"Mortphilio's house",7.4,0.8,'redhouse',S('144 396'))
pl('g_death','The temple of Death',8.6,1.4,'temple',S('97 157 165 188'))
pl('g_fell','The temple of Fell-Kyrinla',6.8,2.6,'temple',S('241 217 206 194 251 239 228 283 213 180 140 153 124 113 222 105 132 76 87 59 50 44 54 31 137 16 56 163'))
pl('g_safe','The safe house',8.0,3.0,'house',S('235 45 141 171 244 225 265 301 330 347 284 361 389 292'))
pl('g_drain',"The storm-drain in Trader's Row",2.8,2.8,'manhole',S('183 238 205 242'))
pl('g_coal',"The coal-hole in Hornbeam Road",2.8,5.4,'manhole',S('149'))
pl('g_guild',"The Thieves' Guild",1.8,3.0,'hallx',S('83 252 209 315 276 291 333 349 367 370'))
pl('g_inn','The Red Dragon Inn',1.6,1.4,'tavern',S('264 297 348 208 57 47 32 156 11 3 24 88 19 280 102 119 145 272 281 167 259 236 246 223 169 2 294 305 363 316 368 353 374 340 386 397 337 327 181 200 210 355 342 323 295 312 289'))
pl('g_stable','The empty stable',0.2,0.6,'barn',S('91 193 62 121 250'))
pl('g_ice',"The Ice Demon's house",-0.4,1.4,'whitehouse',S('195 61 49'))
pl('g_trinket','The Silver Trinket inn',-0.6,4.0,'tavern',S('28 15'))
pl('g_alch','Alembic the Alchemist',-0.8,-0.8,'shop',S('394 372 233 266 306 360'))
pl('g_cem','The cemetery',0.6,7.0,'skull',S('261 338 311 288 366 379 325 392 274 343 298'))
pl('g_postern','The postern gate',0.6,8.6,'gate',S('99'))
# ---------------- the moor and the way from the Rift (east)
pl('m_riders','The warrior-women on the moor',12.6,4.0,'camp',S('65 101 73 322 35 95 123 173 191 152 142 155 197 240 257 331'))
pl('m_river','The river',14.6,4.8,'river',S('39 359 253 307 293 344'))
pl('m_spring','The spring and the Willow Weird',16.2,4.4,'pond',S('203 36 319 26 161'))
pl('m_gap','The gap between the hills',17.6,4.2,'hill',S('227'))
pl('m_hill','The hill to the south',18.2,5.6,'hill',S('282 111'))
pl('m_open','The open ground',19.6,4.0,'rocks',S('134 68 214 148 63'))
pl('m_lip','The lip of the Rift',21.4,3.0,'chasm',S('185'))
pl('m_rift','The vaulted chamber in the Rift',23.2,3.0,'cave',S('start 1 17 21 30 41 13 5 60 70 75 247 100 114 125'))
pl('m_grove','The Sacred Grove',19.4,1.6,'glen',S('256 218 52 232 199 177 147 187'))
pl('m_basil',"The Basilisk's trail",17.4,1.8,'beast',S('159 267 135 384'))
pl('m_dell','The dell with the dew pond',15.6,2.6,'pondsm',S('270 230'))
pl('m_valley','The Valley of Death',23.6,-0.9,'skull',S('43 109 23'))
# ---------------- the ways south-east to the plateau
pl('s_hay','The hayrick',11.6,7.4,'barn',S('8'))
pl('s_moor','The dead bracken on the moorland',13.4,8.6,'scrub',S('287 219 207 174'))
pl('s_wraith','The camp of the Wraiths',15.0,9.8,'camp',S('154 138 127 164 388 46'))
pl('s_road','The old trade road',11.6,10.6,'cross',S('300'))
pl('s_dream',"Hawkana's spirit",13.0,13.2,'camp',S('116 108'))
pl('s_heath','The heath',13.4,6.0,'scrub',S('313 94'))
pl('s_purple','Under the purple mountains',15.4,12.6,'fly',S('326 18 27 37'))
pl('s_eyrie',"The Roc's eyrie",14.0,14.4,'hill',S('9 55 84'))
pl('s_forest','The prehistoric rain forest',19.6,13.6,'bigtree',S('86 4 25 40'))
pl('s_foot','The foot of Mount Star-reach',20.4,12.4,'camp',S('14'))
pl('s_steps','The cliff steps',17.0,11.2,'stairs',S('20 328 308 277 231 263'))
pl('s_water','The waterfall',17.0,12.6,'water',S('33'))
pl('s_floor','The plateau floor',19.0,10.0,'bush',S('192 151 133 122 172'))
pl('s_hog',"The Hogmen's village",19.8,9.4,'mudhut',S('365 72 110 90'))
pl('s_lair',"The Dragon's lair",21.6,11.0,'cave',S('7 48 378 22 115 285 269 38 82 146 170 317 356 373 380 335 398 324 314 310 385'))
pl('s_summit','The summit and the portal',22.2,9.2,'sunrise',S('69 382 34 79 58 67 51 10 29 77 12 275 93 112 358 211 190 178 129 118 369 400'))
# ---------------- behind the waterfall (plan)
def W_(x,y): return (round(26.5+x*1.25,3),round(9.1+y*0.84,3))
for k,nm,(x,y),kd,ss in [
 ('w_cross','Where four tunnels cross',(3,0),'cross',S('42 42a')),
 ('w_rect','The room of the rectangular pillar',(0.6,1.6),'roomx',S('53 136')),
 ('w_round','The room of the round pillar',(3,1.6),'roomx',S('71 184')),
 ('w_sq','The room of the square pillar',(5.4,1.6),'roomx',S('80 302')),
 ('w_tun','The tunnel on',(3,3.2),'cross',S('89 204 260 215')),
 ('w_iron','The room of three pillars',(3,4.8),'roomx',S('103 120 290 321 345')),
 ('w_idol','The hall of the idol',(3,6.4),'idol',S('339 332 377 390 168')),
 ('w_crypt','The crypt',(5,6.4),'chamber',S('352 387 371 395 350'))]:
    pl(k,nm,*W_(x,y),kd,ss)
POINTS={'p_seven':(1.0,4.0),'p_smith':(7.6,4.0),'p_guard':(5.4,4.0),'p_silv':(7.6,7.6),'p_cob':(1.0,2.0),'p_merch':(1.0,0.6),'p_carr':(-0.6,2.0),'p_book':(4.6,4.0)}
ROADS=[
 ('Moorgate',['g_gate','p_smith','g_store'],'street'),('Store Street',['g_store','p_guard','p_book','g_crowd','p_seven'],'street'),
 ('Guard Street',['p_guard','g_watch'],'street'),('Smith Street',['p_smith','g_smith','g_minion','p_silv'],'street'),
 ('Silver Street',['p_silv','g_jewel','g_trap'],'street'),("Booker's Walk",['p_book','g_book','g_trap','g_apoth'],'street'),
 ('Street of Seven Sins',['p_seven','p_cob','g_inn','p_merch'],'street'),("Cobbler's Walk",['p_cob','p_carr','g_ice'],'street'),('Carriage Street',['p_carr','g_trinket'],'street'),
 ('Merchant Street',['p_merch','g_alch'],'street'),("Pallbearer's Row",['p_seven','g_cem','g_postern'],'street'),
 ('',['g_book','g_lib'],'door'),('',['g_book','g_green'],'door'),('',['g_store','g_allm'],'lane'),('',['g_crowd','g_drain'],'lane'),('',['g_crowd','g_coal'],'lane'),
 ('',['g_drain','g_guild'],'sewer'),('',['g_coal','g_guild'],'sewer'),('',['g_store','g_fell'],'lane'),('',['g_fell','g_safe'],'lane'),('',['g_store','g_mort','g_death'],'lane'),
 ('',['g_inn','g_stable'],'lane'),
 ('',['g_gate','m_riders','m_river','m_spring','m_gap','m_open','m_lip','m_rift'],'path'),('',['m_gap','m_hill'],'path'),
 ('',['m_lip','m_grove','m_basil','m_dell','m_riders'],'path'),
 ('',['g_gate','s_hay'],'path'),('',['g_postern','p_o1','p_o1b','p_o2','p_o3','s_hay'],'path'),('',['s_hay','s_moor','s_wraith','s_steps'],'path'),('',['s_hay','s_road','s_dream','s_purple'],'path'),('',['s_hay','s_heath','s_moor'],'path'),
 ('',['s_purple','s_steps'],'path'),('',['s_steps','s_water'],'path'),('',['s_steps','s_floor','s_hog'],'path'),('',['s_floor','s_lair','s_summit'],'path'),('',['s_forest','s_foot','s_lair'],'path'),
 ('',['w_cross','w_rect','w_tun','w_round','w_cross'],'lane'),('',['w_cross','w_sq','w_tun'],'lane'),('',['w_tun','w_iron','w_idol','w_crypt'],'lane'),
]
LABEL_OFF=24
LABEL_POS={'w_rect':(0,-24,'middle'),'w_sq':(0,-24,'middle'),'w_round':(14,34,'start'),'w_cross':(14,-10,'start'),'w_tun':(16,5,'start'),'w_iron':(30,5,'start'),'w_idol':(0,40,'middle'),'w_crypt':(0,40,'middle'),'g_green':(0,40,'middle'),'g_postern':(-14,26,'end'),'s_steps':(-16,18,'end'),'s_summit':(0,-24,'middle'),'s_hog':(0,30,'middle'),'g_apoth':(-14,5,'end'),'g_alch':(40,-8,'start'),'s_floor':(0,32,'middle'),'g_fell':(16,5,'start'),'g_drain':(0,-18,'middle'),'g_guild':(0,32,'middle'),'g_smith':(0,44,'middle'),'g_crowd':(10,-14,'start')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALL=[(-1.4,-1.2),(9.6,-1.2),(9.6,8.6),(-1.4,8.6)]
GATES=[(9.6,4.0),(0.6,8.6)]
LANDW=24.4; LANDH=15.0
COAST=[(-2.0,-2.0),(LANDW,-2.0),(LANDW,LANDH),(-2.0,LANDH)]
RIVERS=[([(14.2,-1.9),(14.5,1.0),(14.6,3.4),(14.6,5.6),(14.0,7.4)],0.22)]
REGIONS=[('grass',[(-1.9,-1.9),(10.8,-1.9),(10.8,14.9),(-1.9,14.9)]),('slope',[(10.8,-1.9),(15.0,-1.9),(15.0,7.2),(10.8,7.2)]),('woods',[(15.0,-1.9),(24.3,-1.9),(24.3,2.6),(15.0,2.6)]),('hills',[(15.0,2.6),(24.3,2.6),(24.3,6.4),(15.0,6.4)]),('scrub',[(10.8,7.2),(16.6,7.2),(16.6,14.9),(10.8,14.9)]),('jungle',[(16.6,6.4),(24.3,6.4),(24.3,14.9),(16.6,14.9)])]
REGION_LABELS=[('Greyguilds-on-the-Moor',4.2,-0.6,0,'g_store'),('The Rift',22.4,1.8,0,'m_lip'),('The Great Plateau',20.6,7.2,0,'s_hog'),('The grey moor',12.4,1.4,0,'m_riders')]
EXTENT=[(-2.2,15.2),(31.0,-2.2)]
INSETS=[(25.4,8.3,35.5,15.3,'Behind the waterfall','w_')]

# the city drawn larger than the wilds so its streets can be read: scale the city, move the wilds east to make room
CS=(2.1,2.0); SH=12.0; WY=1.3
def _c(x,y): return (round((x+1.4)*CS[0]-1.4,3),round((y+1.2)*CS[1]-1.2,3))
for k,v in list(P.items()):
    if k.startswith('g_'): P[k]=(v[0],*_c(v[1],v[2]),v[3],v[4])
    else: P[k]=(v[0],v[1]+SH,round(v[2]*WY,3),v[3],v[4])
POINTS={k:_c(*v) for k,v in POINTS.items()}
POINTS.update({'p_o1':(2.8,19.3),'p_o1b':(12.6,19.3),'p_o2':(22.5,19.3),'p_o3':(22.5,9.9)})
WALL=[_c(*q) for q in WALL]; GATES=[_c(*q) for q in GATES]
LANDW+=SH; LANDH=max(LANDH*WY,_c(0,8.6)[1]+3.0)
COAST=[(-2.0,-2.0),(LANDW,-2.0),(LANDW,LANDH),(-2.0,LANDH)]
RIVERS=[([(x+SH,y*WY) for x,y in r],w) for r,w in RIVERS]
def _sx(x): return x+SH if x>=10.8 else (x if x<0 else _c(x,0)[0])
REGIONS=[(n,[(x+SH if x>=10.8 else (_c(x,0)[0] if x>0 else x), (y*WY if y<14 else LANDH-0.1)) for x,y in pts]) for n,pts in REGIONS]
REGION_LABELS=[(n,(_c(x,y)[0] if k.startswith('g_') else x+SH),(_c(x,y)[1] if k.startswith('g_') else y*WY),a,k) for n,x,y,a,k in REGION_LABELS]
INSETS=[(a+SH,b*WY,c+SH,d*WY,n,pr) for a,b,c,d,n,pr in INSETS]
EXTENT=[(-2.2,LANDH+0.2),(INSETS[0][2]+0.2,-2.2)]
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
def build_secs(key):
    import json
    S_=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4]] for k,v in P.items()}
    seen={}
    for k,ss in secs.items():
        for s in ss:
            if s in seen: print('TWICE',s,seen[s],k)
            seen[s]=k
    miss=[s for s in S_['sections'] if s not in seen]
    if miss: print('UNPLACED',miss)
    return secs

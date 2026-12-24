# Sword of the Samurai, laid out from the book's own directions. You leave the Shogun's capital, Konichi, by the main
# gate and follow the road north to a fork. West and north lies the way of the Forest of Shadows: through the lands of
# Hachiman past the burning village, the low hill near Lord Tsietsin's castle, the shallow valley between two wooded
# hills, the forest itself with the Tatsu, Hagakure Bridge over the river, and the road on to the Shios'ii Mountains.
# East lies the way of the ford: the plain of the great Hang-Yo river, the uplands of the charcoal-burners, the fork
# behind their wood with Ginsei's hovel down in the dale, the vales of Kanshuro with the village of the Rokuro-Kubi,
# the brown plain of the Black Elk, the Longhills, the Kappa's ford on the Hiang-Kiang, the ridge of slate and the
# Groundhog's cave, and from the crest the Spider Fens, the dyke by the mist-covered lake and the scarlet pagoda, whose
# mirror opens on the Enchanted Garden. Both ways end on the mountainside, at the Hub of the Tourney of the Planes.
# Lord Tsietsin's castle and the Planes (with the Place of Battle and Ikiru's hall of shadows) are plans beside the map.
TITLE='Sword of the Samurai'
STYLE='island'
LANDLOCK=True
U=72
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- Konichi and the fork
pl('k_city','Konichi, the Shogun\u2019s capital',6.4,15.2,'battlem',S('start 1'))
# ---------------- the west way: Hachiman, Tsietsin's lands, the Forest of Shadows
pl('w_hach','The road through the lands of Hachiman',4.6,13.8,'mark',S('10'))
pl('v_track','The dusty track and the Samurai rider',2.8,13.6,'person',S('34 44 56 80 92 72 104'))
pl('v_vill','The burning village',1.2,12.6,'village',S('116 128 140 154 190 202 216 226 240 176 238 250 264 276 300'))
pl('r_hill','Where the road curves past the low hill',4.4,11.6,'hill',S('24 314 326'))
pl('o_castle','Outside Lord Tsietsin\u2019s castle',1.8,10.2,'fortbattle',S('350 376 374 388 398 6 284 28'))
pl('r_valley','The shallow valley between two wooded hills',4.8,9.4,'hill',S('338 362 288 306 396 120'))
pl('f_edge','The edge of the Forest of Shadows',4.6,7.8,'copse',S('386 106 124'))
pl('f_trail','The woodland trail',3.4,6.9,'copse',S('112'))
pl('f_tatsu','The Tatsu and its riddles',2.0,6.0,'beast',S('2 19 26 52 42'))
pl('b_bridge','Hagakure Bridge and the undead Samurai',3.4,4.8,'bridge',S('82 32 58 134 164 192 242 262 286 334 358 368'))
pl('m_road','The road to the mountains',4.8,3.6,'mark',S('211'))
# ---------------- the east way: the charcoal-burners, Ginsei, Kanshuro
pl('e_plain','The east road across the Hang-Yo plain',8.4,14.0,'mark',S('29'))
pl('e_up','The uplands',10.0,13.0,'hill',S('43'))
pl('e_burn','The charcoal-burners\u2019 smoking mounds',11.6,12.0,'camp',S('59 77 93 111 123 135 147 207 223 239 253 269 293 307 347 351 365 377 7 23 389 163 179 101 89 281'))
pl('e_wood','The charcoal-burners\u2019 woods and the trap',13.2,11.0,'copse',S('331 37 65 119 139 151'))
pl('e_fork','The fork behind the charcoal-burners\u2019 wood',10.2,10.6,'mark',S('195'))
pl('e_dale','The wooded dale: Ginsei the ronin',8.8,9.8,'person',S('209 221 241 275 289 301 399'))
pl('e_hovel','Ginsei\u2019s hovel',7.2,10.6,'hut',S('383 359 343 327 303 287 267 251'))
pl('e_above','The woods above the hovel',7.6,8.8,'bigtree',S('371 219'))
pl('k_vill','The village in the vales of Kanshuro',12.4,9.2,'village',S('5 71 215 191 177 175 203 187 319 11 155 133 145 115 85 57 45 9 15 153'))
pl('k_well','The well and the tunnel beneath it',13.4,8.0,'well',S('69 25 353 313 363 345'))
pl('k_plain','The brown plain and the Black Elk',12.6,6.8,'beast',S('397 391'))
pl('h_long','The Longhills and the sheer cliff',10.4,7.0,'hill',S('237 381'))
# ---------------- the Kappa's ford and beyond
pl('r_ford','The Kappa\u2019s ford on the Hiang-Kiang',9.0,5.8,'water',S('227 193 167 141 127 73 83 61 97 201 213 233 159 283 323 315 21 49 53 357 171 117'))
pl('r_mound','The mossy mound by the far bank',7.4,5.0,'bush',S('311 297 395 41 35 13 3 31 129 183 231 255 277 393 325 367 373 333 39 361 173 225 257 67'))
pl('r_away','Away from the ford',10.2,4.6,'mark',S('105 245 263 335'))
pl('x_ridge','The ridge of slate',11.6,4.2,'rocks',S('205 103 273'))
pl('x_cave','The Groundhog\u2019s cave',13.0,3.4,'cave',S('329 271 375 305 385 197 337 265 355'))
pl('x_crest','The crest above the great valley',12.0,2.4,'hill',S('295 259'))
pl('s_edge','The edge of the Spider Fens',10.2,1.6,'pond',S('17 107 285 249 33 309'))
pl('s_mire','The flooding mire and the spiders',8.6,2.6,'slime',S('279 229 181 169 157 261 149 143 91 79 87'))
pl('s_dyke','The dyke by the mist-covered lake',11.0,0.0,'stones',S('125 317 339 387 217 113'))
pl('s_pagoda','The scarlet pagoda',12.6,-1.2,'tower',S('369 299'))
# ---------------- the Enchanted Garden, through the pagoda's mirror (plan)
pl('g_gate','The garden gate and the magician',16.4,14.4,'garden',S('137'))
pl('g_silver','The silver Samurai',18.6,13.5,'statue',S('379 341 291 247 81 321'))
pl('g_twin','The demon and the priestess',22.4,13.5,'statue',S('349 185 55'))
pl('g_flies','Hammurabi, Lord of the Flies',19.8,15.3,'idol',S('165 75'))
pl('g_fount','The Waters of Knowledge',22.6,15.2,'fountain',S('95 161 243'))
# ---------------- Lord Tsietsin's castle (plan)
CX0,CY0=16.6,5.8
def C(x,y): return (round(CX0+x*1.4,3),round(CY0+y*1.15,3))
for k,nm,(x,y),kd,ss in [
 ('c_stable','The stable',(0,0),'barn',S('14')),
 ('c_court','The castle courtyard and the Shikome',(1.6,0.6),'court',S('46 64 84 100 136 148 160 170 232 236 244 248 252 268 280 204 256 218 336')),
 ('c_audience','The audience-room',(4.2,0.6),'chair',S('180')),
 ('c_palace','The palace corridors',(2.8,1.8),'hhall',S('158 230 302 310 354 366 178 322')),
 ('c_store','The storeroom',(1.0,1.8),'hstore',S('108 168')),
 ('c_cells','The cells',(0.4,3.4),'hcells',S('316 20 40 282 296 332 308 370 380 392 342')),
 ('c_guard','The guardroom at the top of the stairs',(-0.4,2.4),'roomx',S('18')),
 ('c_corr','The prison corridor',(1.8,3.0),'hhall',S('344 356 132 142 88')),
 ('c_tunnel','The damp tunnel under the castle',(0.6,4.6),'dark',S('4 122 16 38 50')),
 ('c_mukade','Mukade\u2019s cavern',(2.4,5.2),'chamber',S('62 384 182 196 210 222 378'))]:
    pl(k,nm,*C(x,y),kd,ss)
# ---------------- the Tourney of the Planes (plan)
QX0,QY0=20.4,-1.9
def Q(x,y): return (round(QX0+x*1.3,3),round(QY0+y*1.2,3))
for k,nm,(x,y),kd,ss in [
 ('p_hub','The Hub of the Tourney of the Planes',(0.0,2.0),'hub',S('8')),
 ('p_pin','The Pinnacle of Clumane Height',(-2.2,0.4),'spire',S('30 144 156 12 166')),
 ('p_plain','The Elder Plain and the sabre-toothed tiger',(0.0,-0.5),'tiger',S('68 214 224 234')),
 ('p_mtn','The Mountain of Ineffable Holiness',(2.2,0.4),'hill',S('66 340 352')),
 ('p_sands','The Endless Sands of Akhon',(2.9,2.2),'sulph',S('78 348 360 372 36 390')),
 ('p_swamp','The great swamp and the serpent',(2.2,4.0),'pond',S('98 246 258 290 318 328 272')),
 ('p_tower','The Eternal Tower',(0.0,4.6),'tower',S('110 186 200')),
 ('p_wood','The Enchanted Wood',(-1.6,4.4),'copse',S('126 60 48 86 96 114 130 70')),
 ('p_battle','The Place of Battle',(-2.6,2.2),'arena',S('138 146 162 172 184 194 208 228 254 278 294 304 320 330 266 346 364 382 22 198 394 54 74 292 90 102 118 150 188 206 220 270')),
 ('p_hall','Ikiru\u2019s hall of shadows',(-3.2,4.2),'hdark',S('76 152 94 274 174 212 312 51 298 63 121 189 131 199 47 235 260 27 324 109 400'))]:
    pl(k,nm,*Q(x,y),kd,ss)
PG=Q(0.0,2.0)
WALK_EXITS=[['s_pagoda','g_gate'],['o_castle','c_stable'],['o_castle','c_court'],['v_vill','c_court'],['c_store','f_edge'],['c_mukade','f_edge'],
 ['m_road','p_hub'],['s_mire','p_hub']]
POINTS={}
ROADS=[
 ('',['k_city','w_hach','r_hill'],'road'),('',['w_hach','v_track','v_vill'],'path'),('',['v_track','r_hill'],'path'),('',['v_vill','r_hill'],'path'),
 ('',['r_hill','o_castle'],'path'),('',['r_hill','r_valley'],'road'),('',['o_castle','r_valley'],'path'),
 ('',['r_valley','f_edge','f_trail','f_tatsu','b_bridge','m_road'],'road'),
 ('',['k_city','e_plain','e_up','e_burn'],'road'),('',['e_burn','e_wood'],'path'),('',['e_burn','e_fork','e_dale'],'path'),
 ('',['e_dale','e_hovel','e_above'],'path'),('',['e_dale','e_above'],'path'),('',['e_burn','k_vill'],'path'),('',['e_above','k_vill'],'path'),('',['e_wood','k_vill'],'path'),
 ('',['k_vill','k_well'],'path'),('',['k_vill','k_plain'],'path'),('',['k_well','k_plain'],'path'),('',['k_plain','h_long'],'path'),('',['e_above','h_long','r_ford'],'path'),
 ('',['r_ford','r_mound'],'path'),('',['r_ford','r_away'],'path'),('',['r_mound','r_away'],'path'),
 ('',['r_away','x_ridge','x_cave','x_crest','s_edge'],'path'),('',['x_ridge','x_crest'],'path'),
 ('',['s_edge','s_mire'],'path'),('',['s_edge','s_dyke','s_pagoda'],'path'),
 ('',['g_gate','g_silver','g_twin','g_flies'],'lane'),('',['g_gate','g_flies','g_fount'],'lane'),
 ('',['c_stable','c_court','c_palace','c_audience'],'lane'),('',['c_court','c_audience'],'lane'),('',['c_court','c_store','c_palace'],'lane'),
 ('',['c_guard','c_cells','c_corr','c_store'],'lane'),('',['c_corr','c_palace'],'lane'),('',['c_cells','c_tunnel','c_mukade'],'lane'),('',['c_palace','c_mukade'],'lane'),
 ('',['p_battle','p_hall'],'lane'),('',['p_hub','p_pin'],'lane'),('',['p_hub','p_plain'],'lane'),('',['p_hub','p_mtn'],'lane'),('',['p_hub','p_sands'],'lane'),('',['p_hub','p_swamp'],'lane'),('',['p_hub','p_tower'],'lane'),('',['p_hub','p_wood'],'lane'),('',['p_hub','p_battle'],'lane'),
]
LABEL_OFF=24
LABEL_POS={'g_silver':(0,40,'middle'),'g_twin':(0,40,'middle'),'g_flies':(0,36,'middle'),'g_gate':(0,36,'middle'),'g_fount':(0,-24,'middle'),'r_mound':(0,32,'middle'),'x_cave':(0,36,'middle'),'k_well':(0,-30,'middle'),'s_mire':(0,34,'middle'),'c_corr':(34,6,'start'),'e_wood':(0,36,'middle'),'e_burn':(0,34,'middle'),'k_vill':(0,38,'middle'),'k_plain':(0,-24,'middle'),'e_above':(26,6,'start'),'e_hovel':(-22,6,'end'),'r_ford':(30,-30,'start'),'c_audience':(0,30,'middle'),'v_track':(0,-26,'middle'),'e_dale':(0,-26,'middle'),'p_tower':(0,34,'middle'),'p_wood':(0,32,'middle'),'p_pin':(0,-30,'middle'),'p_mtn':(0,34,'middle'),'p_plain':(-26,6,'end')}
WHERE={}
LANDW=14.4; LANDH=16.2
COAST=[(-0.6,-2.6),(14.6,-2.6),(14.6,16.4),(-0.6,16.4)]
RIVERS=[([(0.2,4.6),(2.0,4.9),(3.4,4.8),(5.2,5.2),(7.0,5.6),(8.6,5.9),(10.2,6.0),(12.0,5.6),(14.4,5.8)],0.14)]
REGIONS=[('woods',[(1.0,5.6),(6.2,5.6),(6.2,8.4),(1.0,8.4)]),('peaks',[(-0.4,-2.4),(7.0,-2.4),(6.8,0.6),(6.4,3.0),(-0.4,3.0)]),
 ('grass',[(6.6,12.6),(12.0,12.6),(12.0,15.8),(6.6,15.8)]),('woods',[(11.4,10.0),(14.2,10.0),(14.2,12.4),(11.4,12.4)]),
 ('hills',[(9.2,6.2),(11.4,6.2),(11.4,7.8),(9.2,7.8)]),('marsh',[(7.8,0.8),(11.4,0.8),(11.4,3.2),(7.8,3.2)])]
REGION_LABELS=[('The Forest of Shadows',5.4,6.2,0,'f_trail'),('The Shios\u2019ii Mountains',2.2,1.2,0,'m_road'),('The plain of the Hang-Yo',9.8,15.4,0,'e_plain'),
 ('The Spider Fens',9.6,0.9,0,'s_edge'),('the Hiang-Kiang',13.2,5.0,0,'r_ford'),('Hachiman',2.2,15.2,0,'w_hach')]
INSETS=[(15.0,12.4,24.6,16.2,'The Enchanted Garden, through the mirror','g_'),(15.0,5.0,24.6,11.9,'Lord Tsietsin\u2019s castle','c_'),(15.0,-3.6,24.6,4.6,'The Tourney of the Planes','p_')]
EXTENT=[(-1.0,16.8),(24.8,-3.8)]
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
    miss=[s for s in S_['sections'] if s not in seen and s not in S_.get('stay',[])]
    if miss: print('UNPLACED',miss)
    return secs

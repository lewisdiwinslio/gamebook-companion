# Temple of Terror, laid out from the book's own directions. Stonebridge and Yaztromo's tower on the southern edge of
# Darkwood Forest in the north; Catfish River with its rope-bridge and the barge at the jetty; overland south across the
# scrubland (the burning hut to the east, the boulders, the black patch, the Harpy) until the giant eagle carries you
# over Whitewater River to the edge of the Desert of Skulls; or by barge downriver to Port Blacksand on the west coast,
# aboard the Belladonna, sunk by the Dwarfs' man-of-war, and put ashore on the desert coast, east inland past the
# Needle Flies, the desert rider and the sandstorm. Both ways meet at the nomad's tent; south past the Giant Sandworm,
# the oasis and the rocks to the lost city of Vatos. The catacombs under Vatos are drawn as a plan beside the map.
TITLE='Temple of Terror'
STYLE='island'
LANDLOCK=True
U=80
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- the north
pl('stone','Stonebridge',3.0,0.0,'village',S('start'))
pl('tower',"Yaztromo's tower",3.0,1.4,'tower',S('1 34 12 58 136 194 391 223 264 301 342 367 180'))
pl('bridge','The rope-bridge over Catfish River',3.0,3.2,'bridge',S('23'))
pl('barge','The barge at the jetty',1.6,3.4,'boat',S('213 67 146'))
pl('hut','The burning hut',5.0,4.2,'hut',S('316 113'))
pl('boulders','The boulders on the scrubland',3.2,5.2,'boulder',S('159 398 15'))
pl('patch','The black patch',5.0,5.8,'mark',S('285 226 127 323'))
pl('harpy','Where the Harpy attacks',3.4,6.8,'fly',S('305 75 184 86'))
pl('sky','The fight in the sky',4.6,8.0,'fly',S('132 36 363 311 104 199 254 48 242'))
# ---------------- the west coast and the sea
pl('port','Port Blacksand',0.6,5.4,'village',S('102 332 89 379 124 203 45 166 251'))
pl('ship','The sea battle',-1.2,8.0,'ship',S('238 187 308 293 230 173 278'))
pl('beach','The beach',0.0,10.6,'anchor',S('272 78 352'))
pl('shells','The cowrie shells on the beach',-0.6,12.0,'stones',S('151 6 245 359 51 94'))
pl('flies','Where the Needle Flies attack',1.2,11.4,'fly',S('327 28 118 168 107'))
pl('rider','The desert rider',1.8,12.6,'camp',S('10 99'))
pl('storm','The sandstorm',2.6,13.6,'rocks',S('257 129 385'))
pl('dry','The afternoon heat',3.4,14.6,'scrub',S('26 217 372 84'))
# ---------------- the desert
pl('landing','The edge of the desert',5.4,9.6,'hill',S('297 81'))
pl('skel','The skeleton in the sand',5.6,10.8,'bones',S('24 283 50 31 220 92'))
pl('plant','The spiny plant',5.2,12.0,'bush',S('70 120 345 192'))
pl('snapper','The Sand Snapper',5.6,13.0,'beast',S('377 266 149'))
pl('basilisk','The Basilisk',5.0,14.0,'beast',S('106 228 189 313 357 134'))
pl('prints','The footprints',5.4,15.0,'mark',S('108 205'))
pl('tent',"The nomad's tent",4.6,16.0,'tent',S('303 196'))
pl('worm','The Giant Sandworm',4.6,17.2,'beast',S('389 18 177 395'))
pl('oasis','The oasis',3.2,18.2,'pond',S('72 142 337'))
pl('rocks','The pile of rocks',5.2,18.6,'rocks',S('207 375 155 349 234'))
pl('thirst','The noonday sun',4.4,19.6,'scrub',S('39 63 281 355 116 289 275'))
pl('vatos','The walls of Vatos',4.4,21.0,'ruin',S('164 382 210 42 54 248'))
# ---------------- the catacombs of Vatos (plan)
GX0,GY0=8.2,0.9
def G(x,y): return (round(GX0+(x+2.4)*1.65,3),round(GY0+y*1.62,3))
for k,nm,(x,y),kd,ss in [
 ('v_square','The deserted square and the stairs',(0,0),'cross',S('111 287 97')),
 ('v_drapes','The drapes at the T-junction',(0,1),'cross',S('140 330 170')),
 ('v_cherub','The bronze cherub',(-1,2),'fountain',S('335 4 370')),
 ('v_gauntlet','The gauntlet',(1,2),'roomx',S('162 201 56')),
 ('v_centipede',"The Centipede's room",(0,2),'roomx',S('365 393 60 21')),
 ('v_pit','The pit across the corridor',(0,3),'pit',S('46 215 259 144 122 325')),
 ('v_stinger','The Eye Stinger',(0,4),'roomx',S('152 236 387 65 319 361 200 182 299')),
 ('v_grille','The iron grille',(0,5),'cross',S('340 295 157')),
 ('v_lizard','The Lizard Man and the sacks',(-1,6),'roomx',S('175 7 232 33')),
 ('v_gnome',"The Gnome's room up the ladder",(-2.2,6.6),'roomx',S('125 329 83 240 270 61 373 138 321 69 384')),
 ('v_rats',"The Rat Men's room",(-1,7),'roomx',S('262 218')),
 ('v_trap','The false arch',(-2.2,8),'pit',S('139 197 179 25')),
 ('v_glass','The broken glass',(1,7),'roomx',S('353 256 208 147')),
 ('v_t49','The T-junction',(0,8),'cross',S('315 49 77')),
 ('v_dog',"The Death Dog's room",(-1,9),'roomx',S('250 128 378')),
 ('v_march','The Skeleton Warriors',(1,9),'roomx',S('333 274 310 114 276 399 88')),
 ('v_tunnel','The crawl tunnel',(-2.2,10),'dark',S('95 221 246 388 109 16 368 158')),
 ('v_wounded','The wounded warrior',(0,10),'cross',S('344 101 306 80')),
 ('v_fear','The room of fear',(-2.2,11.2),'roomx',S('43 117')),
 ('v_iron','The torch-lit room',(0.4,11.2),'roomx',S('153 261')),
 ('v_flies','The Giant Fireflies',(-1,12.2),'cross',S('339')),
 ('v_idol','The bronze idol',(0,13),'idol',S('38 291 172 381')),
 ('v_flood','The flooded room',(1.8,13),'water',S('74 13 396 165 52 8 130')),
 ('v_branch','The branching tunnel',(3,12.2),'cross',S('91')),
 ('v_alcove','The candle in the alcove',(4.6,12.6),'roomx',S('347 212 29')),
 ('v_phantom','The Phantom',(4,11.2),'dark',S('59 280 253 225 244 185 350 317 260 190')),
 ('v_murals','The murals and the painter',(3,9.7),'roomx',S('161 296 105 123 181 376')),
 ('v_tapestry','The tapestries',(5,10.2),'roomx',S('40 19')),
 ('v_chair','The Sphinx chair',(6.4,9.8),'chair',S('263 55 286 360')),
 ('v_herbs','The herbal pool',(5.4,8.8),'water',S('202 37 100 269 76 364')),
 ('v_torture','The torture room',(2.4,8.4),'roomx',S('206 328 141')),
 ('v_locked','The locked door',(4,7.6),'cross',S('66 322 110')),
 ('v_head','The room of the bronze head',(5.6,7),'statue',S('98 300 154')),
 ('v_empty','The empty room with two doors',(4,6.4),'roomx',S('17')),
 ('v_medusa','The Medusa floor',(3.4,5.4),'roomx',S('298 214 268 383 326')),
 ('v_store','The storeroom',(5.2,5.4),'roomx',S('216 233 64 163')),
 ('v_horror','The Night Horror',(3.4,4.4),'roomx',S('79 85 309 145 121 22 331 198 390 290 150 135 239 90 356 178 366 343 169 167 209')),
 ('v_carving','The wood-carving',(2.6,3.6),'roomx',S('2 302')),
 ('v_hall','The hall of the Dark Disciples',(2.6,2.6),'chamber',S('93 71 11 258 284 188 41 392 195 174 374')),
 ('v_swords','The swords in stone hands',(2.6,1.6),'roomx',S('341')),
 ('v_rain','The golden rain',(3.4,0.6),'water',S('191 249 5')),
 ('v_outer','The outer temple',(4.8,0.6),'chamber',S('354 235 267 131 44 227 32 115 27 241 229 312 336 369 68 255 243')),
 ('v_pots','The three clay pots',(5.6,1.8),'roomx',S('273 14 277 156 318 292 222 183 20')),
 ('v_cellar','The dark cellar',(5.6,3.0),'dark',S('397 224 348 57 176 133 30')),
 ('v_treasure','The treasure room',(6.8,2.4),'chest',S('307 143 252 338 386 82')),
 ('v_steps','The corridor and the steps',(7.8,1.4),'stairs',S('3 320 271 394 358 112')),
 ('v_annexe','The annexe of the Skeleton Men',(7.8,2.6),'roomx',S('237 371 294 346 96 211 53')),
 ('v_temple',"Leesha's inner temple",(7.8,3.8),'chamber',S('119 73 282 219 265 148 304')),
 ('v_dogidol','The dog idol',(7.8,5.0),'idol',S('137 186 47 171')),
 ('v_vault','The vault with the pit',(7.8,6.2),'pit',S('314 160 35 87 126 204 62 324 9 231 247 279 362 193 288 334 351 380 103 400'))]:
    pl(k,nm,*G(x,y),kd,ss)
POINTS={}
ROADS=[
 ('',['stone','tower','bridge'],'path'),('',['bridge','barge'],'jetty'),('',['bridge','hut'],'path'),('',['bridge','boulders'],'path'),
 ('',['hut','patch','boulders'],'path'),('',['boulders','harpy'],'path'),('',['harpy','sky','landing'],'sail'),
 ('',['barge','port'],'sail'),('',['port','ship'],'sail'),('',['ship','beach'],'sail'),
 ('',['beach','shells'],'path'),('',['beach','flies'],'path'),('',['shells','flies'],'path'),('',['flies','rider','storm','dry','tent'],'path'),
 ('',['landing','skel','plant','snapper','basilisk','prints','tent'],'path'),
 ('',['tent','worm','oasis','thirst','vatos'],'path'),('',['oasis','rocks','thirst'],'path'),
 ('',['v_square','v_drapes','v_centipede','v_pit','v_stinger','v_grille'],'lane'),('',['v_drapes','v_cherub','v_pit'],'lane'),('',['v_drapes','v_gauntlet','v_pit'],'lane'),
 ('',['v_grille','v_lizard','v_gnome'],'lane'),('',['v_lizard','v_rats'],'lane'),('',['v_gnome','v_rats'],'lane'),('',['v_rats','v_trap'],'lane'),('',['v_rats','v_t49'],'lane'),('',['v_trap','v_t49'],'lane'),
 ('',['v_grille','v_glass','v_t49'],'lane'),('',['v_t49','v_dog'],'lane'),('',['v_t49','v_march'],'lane'),('',['v_march','v_dog'],'lane'),
 ('',['v_dog','v_tunnel','v_fear','v_flies'],'lane'),('',['v_dog','v_wounded'],'lane'),('',['v_tunnel','v_wounded'],'lane'),('',['v_wounded','v_iron','v_flies'],'lane'),('',['v_wounded','v_flies'],'lane'),
 ('',['v_flies','v_idol','v_flood','v_branch','v_alcove','v_phantom'],'lane'),('',['v_branch','v_phantom'],'lane'),
 ('',['v_phantom','v_murals'],'lane'),('',['v_phantom','v_tapestry','v_chair','v_herbs','v_murals'],'lane'),
 ('',['v_murals','v_torture','v_locked'],'lane'),('',['v_murals','v_locked'],'lane'),('',['v_locked','v_head','v_empty'],'lane'),('',['v_locked','v_empty'],'lane'),
 ('',['v_empty','v_medusa','v_horror','v_carving','v_hall','v_swords','v_rain','v_outer','v_pots'],'lane'),('',['v_empty','v_store','v_medusa'],'lane'),
 ('',['v_pots','v_cellar','v_treasure'],'lane'),('',['v_pots','v_treasure','v_steps','v_annexe','v_temple','v_dogidol','v_vault'],'lane'),
]
LABEL_OFF=24
LABEL_POS={}
WHERE={}
LANDW=7.2; LANDH=22.4
COAST=[(-2.4,-1.0),(LANDW,-1.0),(LANDW,LANDH),(-0.6,LANDH),(-0.6,9.4),(-2.4,9.0)]
RIVERS=[([(-0.4,3.4),(1.0,3.3),(3.0,3.2),(5.0,3.0),(7.1,2.9)],0.18),([(1.0,8.6),(3.0,8.8),(5.0,8.6),(7.1,8.8)],0.16)]
REGIONS=[('woods',[(-2.3,-0.9),(7.1,-0.9),(7.1,2.4),(-2.3,2.4)]),('grass',[(-2.3,2.4),(7.1,2.4),(7.1,8.8),(-2.3,8.8)]),('scrub',[(-0.5,8.8),(7.1,8.8),(7.1,22.3),(-0.5,22.3)])]
REGION_LABELS=[('Darkwood Forest',4.8,-0.4,0,'tower'),('The Desert of Skulls',2.2,17.4,0,'tent'),('Port Blacksand',0.6,6.2,0,'port')]
INSETS=[(7.6,-0.6,26.4,22.8,'The catacombs of Vatos','v_')]
EXTENT=[(-2.6,24.2),(27.4,-1.2)]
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

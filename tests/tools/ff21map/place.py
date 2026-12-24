# Trial of Champions, drawn from the book's own directions. Blood Island lies at the foot of the map: the cell under
# Lord Carnuss's castle and the Arena of Death (the race over the coals, the pole, the blindfold fight, the
# Bonecrusher). From there you are shipped to Fang and walk into Baron Sukumvit's new labyrinth from the south.
# Fifty metres in, the "Keep Out" door on the left; then the first T-junction. West: the spears in the ceiling, the
# crossbow at the sharp bend, the fruit room, the Orcs' room, the dome, the broadsword under the rocks, the
# skeletons' riddle, the room of teleportation and the junction by the Liche Queen's door, with the spider's cave,
# the staircase (the oak door and the suit of armor above, the rats and the storeroom below), the chest, the Giant
# Centipede and the door to the blind Trialmaster's room. East: the rope bridge over the river pit with the
# Strider's ledge below, the tablet with two buttons, the hidden tunnel to the witch's room and the Coldclaw's lair.
# North of the Trialmaster: the fish fountain, the Skeleton King, the pit down to the Tusker's cave and the healing
# mud, the chaos champion, the Xoroa's hole, the Zombies' pit, the bell, the stone face and the Siren's lake, the
# red steps and the urns, the flaming archways, the rope cutter, the cage, the Hill Troll, the warlord's dead end,
# and the wizard Lexus, his clock room and the way out past the hunchback and the acid tunnel.
TITLE='Trial of Champions'
STYLE='dungeon'
U=58
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- Blood Island
pl('i_cell','The cell under the castle',-2.0,30.0,'cells',S('start 1 49 292 136 113'))
pl('i_race','The race over the burning coals',1.6,29.0,'arena',S('22 310 107 78 225 360 250 86 202'))
pl('i_bone','The Bonecrusher',4.6,30.0,'beast',S('275 56 175 31 66 255 189 268 343 334'))
pl('i_pole','The spinning pole',-5.2,29.0,'poles',S('237 324'))
pl('i_blind','Blindfolded, with ball and chain',-2.0,27.4,'arena',S('94 297 9 368 166 73 349 196 120 131 148 159 102 42 17 218 210 380 393 283 387 316 183 61'))
# ---------------- the entrance tunnel
pl('d_ent','The entrance of the labyrinth at Fang',0.0,23.0,'gate',S('261 214'))
pl('d_hell','The Hellhound\u2019s room',-2.2,21.6,'roomx',S('374 52 36'))
pl('d_j82','',0.0,20.2,'cross',S('82'))
# ---------------- the west branch
pl('d_spear','The spears in the ceiling',-2.8,20.2,'mark',S('229 390 110'))
pl('d_bend','The crossbow at the bend',-5.6,20.2,'mark',S('5 128 313 39 145 382'))
pl('d_fruit','The fruit on the plinth',-3.6,18.8,'roomx',S('104 395'))
pl('d_20','',-5.6,18.8,'cross',S('20 258'))
pl('d_orcs','The Orcs\u2019 room',-7.8,17.6,'roomx',S('353 139 192 295 34 321'))
pl('d_376','The room below the floor',-3.6,17.4,'roomx',S('376 97 163'))
pl('d_133','',-5.6,16.2,'cross',S('133'))
pl('d_287','',-7.8,14.8,'cross',S('287'))
pl('d_dome','The glass dome',-10.2,14.8,'roomx',S('156 199'))
pl('d_222','The broadsword under the rocks',-7.8,13.2,'mark',S('222 240'))
pl('d_7','The boarded door',-7.8,11.8,'mark',S('7 336 122 76 341'))
pl('d_skel','The skeletons\u2019 riddle',-10.2,11.8,'roomx',S('13 207 84 302 371'))
pl('d_45','',-7.8,10.4,'cross',S('45'))
pl('d_tele','The room of teleportation',-10.2,10.4,'roomx',S('235'))
pl('d_177','',-7.8,8.8,'cross',S('177'))
pl('d_68','The iron door',-10.2,8.8,'cross',S('68'))
pl('d_liche','The Liche Queen',-10.2,7.2,'roomx',S('318 212 363 216 54 15 80 277'))
pl('d_227','The spider\u2019s cave',-5.6,8.8,'cave',S('227 37 118 64 108 254 293 348'))
pl('d_397','The staircase',-3.4,8.8,'stairs',S('397'))
pl('d_305','The landing and the oak box',-3.4,7.2,'roomx',S('305 373'))
pl('d_43','The suit of armor',-1.2,7.2,'roomx',S('43 126 187 157 312 344 10 281 221'))
pl('d_93','The door at the foot of the stairs',-3.4,10.4,'mark',S('93'))
pl('d_rats','The rats',-1.2,10.4,'roomx',S('146 165 389 322'))
pl('d_store','The storeroom',-1.2,11.8,'roomx',S('18 57 184'))
pl('d_285','The wooden chest',-12.4,8.8,'chest',S('285 194 366'))
pl('d_47','The Giant Centipede',-14.6,8.8,'beast',S('47 244 154 270 290 2'))
pl('d_391','The Centipede\u2019s cave',-14.6,12.2,'cave',S('391 89 105 137'))
pl('d_161','',-14.6,7.0,'cross',S('161 197'))
pl('d_378','The door at the bend',-12.4,5.6,'mark',S('378'))
pl('d_noy','The blind Trialmaster',-10.2,4.2,'roomx',S('3 369 352 25 134 181 204 32 111 51 239 248 223 40 256 267 320 140 298 385 169 274 308 72 99 200'))
# ---------------- north of the Trialmaster
pl('d_fount','The fish fountain',-7.8,4.2,'fountain',S('362 95'))
pl('d_king','The Skeleton King',-5.6,4.2,'statue',S('329'))
pl('d_209','',-3.4,4.2,'cross',S('209'))
pl('d_129','The dark pit',-3.4,2.6,'pit',S('129 264'))
pl('d_tusk','The Tusker\u2019s cave',-5.6,1.4,'cave',S('190 279 339 75 167'))
pl('d_mud','The healing mud and the soapstone elephant',-7.8,1.4,'poolx',S('144 359 60 263 289 87 365 151 260 331 231'))
pl('d_whirl','The whirlwind',-3.4,0.0,'mark',S('230 160 337'))
pl('d_chaos','The chaos champion',-1.2,0.0,'person',S('315 195 247 6 383 121 112 323 350 62 178 180 282'))
pl('d_351','The iron grate',-1.2,4.2,'mark',S('351 74 325 234 123 243'))
pl('d_174','The door with a dog\u2019s jaw-bone',1.0,4.2,'mark',S('174'))
pl('d_dog','The two-headed dog',1.0,5.6,'roomx',S('26 67 294 217 317'))
pl('d_379','',3.2,4.2,'cross',S('379'))
pl('d_162','The wide pit',3.2,5.6,'pit',S('162 276'))
pl('d_44','The hole in the wall',1.0,0.0,'mark',S('44'))
pl('d_xoroa','The Xoroa\u2019s chamber',1.0,1.4,'den',S('340 170 213 259 14'))
pl('d_155','The nuts and berries',3.2,0.0,'mark',S('155 119'))
pl('d_288','The Zombies',5.4,0.0,'mark',S('288 185'))
pl('d_347','The pit before the Zombies',5.4,1.6,'pit',S('347 114 226'))
pl('d_251','',5.4,4.2,'cross',S('251'))
pl('d_bell','The brass bell',7.4,4.2,'bell',S('90'))
pl('d_333','',5.4,-1.6,'cross',S('333'))
pl('d_96','The rock-pile and the derelict tunnel',3.2,-1.6,'mark',S('96 215 394'))
pl('d_375','',7.4,-1.6,'cross',S('375'))
pl('d_mouth','The stone face',7.4,-3.2,'roomx',S('168 77 245 8 306 85 132 271 38'))
pl('d_siren','The Siren\u2019s lake',9.6,-3.2,'poolx',S('364 103 191 356 236 203'))
pl('d_red','The red steps',9.6,-4.8,'stairs',S('21 372 50 206 342 327 153 130 284'))
pl('d_urns','The clay urns',9.6,-6.4,'mark',S('141 208 53 147 241 198 33'))
pl('d_69','The black door',7.4,-6.4,'mark',S('69'))
pl('d_idol','The six-armed idol',7.4,-8.0,'idol',S('182 311 262 55'))
pl('d_109','',5.4,-6.4,'cross',S('109'))
pl('d_mind','The treasure-chest',3.2,-6.4,'roomx',S('386'))
pl('d_arch','The flaming archway',5.4,-8.0,'mark',S('143 370 101'))
pl('d_138','The ladder',9.6,-1.6,'mark',S('138 46 224'))
pl('d_361','The tripwire',11.8,-1.6,'mark',S('361 164 301 83 30 280'))
pl('d_398','The dog-headed idol',11.8,-8.0,'idol',S('398 299 193'))
pl('d_23','The archway of fire',11.8,-9.6,'mark',S('23'))
pl('d_16','',5.4,-9.6,'cross',S('16'))
pl('d_88','The rope cutter',3.2,-9.6,'mark',S('88 41 149 172 296 253 269'))
pl('d_388','The grille',1.0,-9.6,'mark',S('388 309'))
pl('d_cage','The cage',-1.2,-9.6,'cellx',S('58 106 396 314'))
pl('d_troll','The Hill Troll',-3.4,-9.6,'beast',S('228 381 79 65 201'))
pl('d_211','The dead end',-5.6,-9.6,'mark',S('211 354 330 238'))
pl('d_lexus','Lexus the wizard',-7.8,-11.2,'roomx',S('125 11 345 35 249 358 286 367 392 278 92 266'))
pl('d_clock','The clock room',-7.8,-12.8,'roomx',S('176 127 303 220 81 48 116 158 257'))
pl('d_377','',-5.6,-12.8,'cross',S('377'))
pl('d_hunch','The hunchback',-3.4,-12.8,'person',S('232'))
pl('d_291','The left-hand tunnel',-1.2,-12.8,'mark',S('291'))
pl('d_acid','The acid tunnel',-3.4,-14.4,'mark',S('28 71 335'))
pl('d_exit','Daylight: the crowd at the exit',-3.4,-16.0,'gate',S('188 400'))
pl('d_319','The jug room',-5.6,-14.4,'roomx',S('319 98 4 135 273'))
# ---------------- the east branch
pl('d_304','The rope bridge',2.6,20.2,'bridge',S('304 27 152 328'))
pl('d_ledge','The Strider\u2019s ledge',2.6,21.8,'cave',S('355 100 19 70 338'))
pl('d_117','The stone tablet',5.0,20.2,'mark',S('117 179'))
pl('d_12','The hidden tunnel',5.0,18.6,'mark',S('12'))
pl('d_witch','The witch\u2019s room',7.2,18.6,'roomx',S('246 186 142 300 124 24 171'))
pl('d_399','The small room with a lever',9.4,18.6,'roomx',S('399 242'))
pl('d_346','The door with a dead bird',5.0,17.0,'mark',S('346'))
pl('d_59','The locked door',7.2,17.0,'mark',S('59 91 357 332'))
pl('d_cold','The Coldclaw\u2019s room',7.2,15.4,'roomx',S('219 252 115 173'))
pl('d_coldcave','The Coldclaw\u2019s cave',9.4,15.4,'cave',S('307 233 272 205 63 384 29 265 326'))
pl('d_150','',5.0,15.4,'cross',S('150'))
POINTS={'w150':(5.0,14.8),'w287':(-5.6,14.8)}
ROADS=[
 ('',['i_cell','i_race'],'lane'),('',['i_cell','i_pole'],'lane'),('',['i_pole','i_blind'],'lane'),('',['i_race','i_bone'],'lane'),('',['i_cell','i_blind'],'lane'),
 ('',['d_ent','d_j82'],'lane'),('',['d_ent','d_hell'],'lane'),('',['d_hell','d_j82'],'lane'),
 ('',['d_j82','d_spear','d_bend','d_20','d_133','d_287','d_222','d_7','d_45','d_177'],'lane'),
 ('',['d_bend','d_fruit','d_20'],'lane'),('',['d_20','d_orcs','d_133'],'lane'),('',['d_376','d_20'],'lane'),
 ('',['d_287','d_dome','d_222'],'lane'),('',['d_7','d_skel','d_45'],'lane'),('',['d_45','d_tele'],'lane'),
 ('',['d_177','d_68','d_285','d_47','d_161','d_378','d_noy'],'lane'),('',['d_68','d_liche'],'lane'),('',['d_177','d_227','d_397'],'lane'),
 ('',['d_47','d_391'],'lane'),('',['d_397','d_305','d_43'],'lane'),('',['d_397','d_93','d_rats','d_store'],'lane'),('',['d_43','d_noy'],'lane'),
 ('',['d_noy','d_fount','d_king','d_209','d_351','d_174','d_379','d_251'],'lane'),('',['d_174','d_dog'],'lane'),('',['d_379','d_162'],'lane'),
 ('',['d_209','d_129','d_whirl','d_chaos','d_44','d_155','d_288','d_347'],'lane'),('',['d_129','d_tusk','d_mud'],'lane'),('',['d_44','d_xoroa'],'lane'),
 ('',['d_347','d_251','d_bell'],'lane'),('',['d_251','d_333'],'lane'),('',['d_333','d_96'],'lane'),('',['d_333','d_375','d_138','d_361','d_398','d_23'],'lane'),
 ('',['d_375','d_mouth','d_siren','d_red','d_urns','d_69','d_109','d_arch','d_16'],'lane'),('',['d_69','d_idol'],'lane'),('',['d_109','d_mind'],'lane'),
 ('',['d_23','d_16','d_88','d_388','d_cage','d_troll','d_211'],'lane'),
 ('',['d_lexus','d_clock','d_377','d_hunch','d_291'],'lane'),('',['d_hunch','d_acid','d_exit'],'lane'),('',['d_377','d_319'],'lane'),
 ('',['d_j82','d_304','d_117','d_12','d_witch','d_399'],'lane'),('',['d_304','d_ledge'],'lane'),
 ('',['d_12','d_346','d_59','d_cold','d_coldcave'],'lane'),('',['d_346','d_150'],'lane'),('',['d_150','w150','w287','d_287'],'lane'),
]
LABEL_OFF=26
LABEL_POS={'d_285':(0,-24,'middle'),'d_47':(26,8,'start'),'d_dog':(-26,6,'end'),'d_361':(0,32,'middle'),'d_138':(0,-24,'middle'),'d_391':(26,6,'start'),'d_tele':(-26,6,'end'),'d_378':(26,6,'start'),'d_hunch':(0,-26,'middle'),'d_291':(0,30,'middle'),'d_witch':(0,-26,'middle'),'d_399':(0,32,'middle')}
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
    return secs

# Demons of the Deep, laid out from the book's own directions. You are thrown overboard from the Troll and sink to the
# courtyard of sunken Atlantis. The Mermaid's building stands on the courtyard; from it you swim out over the city:
# the red dome of the arena, the patch of white sand with the skull, the square stone building (the mausoleum), the
# domed palace of the Deep Ones, with the great sunken ship to its right and the sunken gardens to its left. Through
# the gardens a path leads to Greylock's cottage and the dark seaweed forest that ends at a chasm; the Sea Ogre's
# cave lies down in the chasm, and the current carries you downstream along the abyss to a rocky sea-floor. From
# there: the Sea Dragon's cave at the base of the cliff, the sunken cathedral and the gleaming coral reef of the
# Water Sprite, with the Octopuses' wreckage and the Kraken's coral bowl beyond. The tunnels under the city (the
# hallway under the Mermaid's building, the underground river, the Sea Hag, the Elemental and the Bone Demon, the
# Mermen's cavern and the arena's labyrinth) are drawn as a plan beside the map. The surface, with the islands, is
# drawn along the top.
TITLE='Demons of the Deep'
STYLE='island'
LANDLOCK=True
U=80
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- the surface
pl('s_troll','Thrown overboard from the Troll',2.2,-2.4,'ship',S('start 63'))
pl('s_up','Where you break the surface',0.2,-2.8,'shore',S('27'))
pl('s_sand','The white sand island',3.8,-3.0,'stones',S('379'))
pl('s_carry','Carried by the Elemental',5.2,-2.0,'whirl',S('303 167 308'))
pl('s_home','The way home to Port Blacksand',-2.0,-2.2,'boat',S('105 377 177'))
pl('s_cove','Pirate Cove',6.4,-3.0,'anchor',S('262'))
pl('s_skull','Skull Island',7.6,-2.4,'skull',S('279 156'))
pl('f_hull','Beneath the hull of the Troll at Fish Island',8.0,-0.8,'shipw',S('207 228 47 188 130 264 306 243 157 68 292 315 358 55'))
pl('f_deck','On the deck of the Troll',9.2,-2.4,'ship',S('100 313 274 51 236 189 116'))
pl('f_dragon','The Sea Dragon at the Troll',8.8,0.6,'beast',S('36 277 140 238 369'))
# ---------------- Atlantis
pl('a_court','The courtyard with the pentagram',3.0,0.4,'circle',S('1 173'))
pl('a_mermaid',"The Mermaid's building, with the Barracudas upstairs",1.8,0.0,'temple',S('211 398'))
pl('a_over','Over the city of Atlantis',3.2,1.8,'ruin',S('16'))
pl('a_arena','The red dome of the arena',5.4,1.3,'arena',S('223 304'))
pl('a_seats','The arena seats',6.9,1.0,'stairs',S('283 122 206 3'))
pl('a_skull','The skull in the white sand',1.4,3.0,'skull',S('196 10 26 321 101 216 360 184 48 139 344 397 84'))
pl('a_mausout','The square stone building',0.0,3.8,'temple',S('159 93 119 230 280 246 375'))
pl('a_maus','Inside the mausoleum',-0.6,5.0,'statue',S('340 11 39 217 232 126 149 289 257 331 90'))
pl('a_dolphin','Where the Dolphin finds you',0.9,6.4,'beast',S('23 198 50 300 72 218 133 370 273 387 259 332 151 240 350'))
pl('a_pipe','The small building with the pipe',2.2,6.6,'hut',S('104'))
pl('a_city','Down among the buildings',3.6,3.2,'ruin',S('64'))
pl('a_cliff','The cliff face',5.2,3.9,'hill',S('53 320 260'))
pl('a_eel',"The Moray Eel's cave",6.6,4.1,'cave',S('98 112 131'))
pl('d_gate','The domed palace of the Deep Ones',3.6,4.6,'temple',S('103 89 333 136 347'))
pl('d_throne',"King Seamoss's throne",2.8,5.6,'chair',S('35 208 70 185 4 284 265 296 224'))
pl('d_princess',"The princess's room",4.2,5.6,'roomx',S('399 60'))
pl('w_ship','The great sunken ship',5.6,5.0,'shipw',S('282 222'))
pl('w_hold','Inside the sunken ship',6.6,5.6,'ship',S('24 123 348 97 268 371'))
pl('w_cabin',"The captain's cabin",7.6,5.0,'chest',S('40'))
pl('w_treasure','The treasure-hold',7.6,6.2,'chest',S('192'))
# ---------------- the sunken gardens and Greylock
pl('g_gate','The iron gate of the sunken gardens',3.8,7.2,'garden',S('2'))
pl('g_fountain','The marble fountain',2.6,7.8,'fountain',S('359 209'))
pl('g_orchard','The orchard',2.6,9.0,'bigtree',S('20 124'))
pl('g_path','The path into the seaweed',4.8,7.8,'copse',S('174'))
pl('g_lion','The Lionfish',5.0,9.0,'beast',S('38 73 396 293'))
pl('g_trees','The seaweed trees',5.2,10.4,'bigtree',S('102 276'))
pl('g_cottage',"Greylock's cottage",3.8,10.2,'redhouse',S('234 135 14 225 95 376 175 67 241 199 285 318 393 154 114 261'))
pl('f_forest','The dark seaweed forest',6.4,11.0,'copse',S('322'))
pl('f_house','The ruined house of the Anemones',8.0,11.6,'ruin',S('172 297 19 94 45 314 237 325 212 349 195 83 263 215 381'))
pl('f_chasm','The edge of the chasm',6.4,12.4,'chasm',S('6 363 324 180 52 129'))
pl('o_cave',"The Sea Ogre's cave",5.0,13.4,'cave',S('256 77 109 143 226 383 163 248 91 200 392 18 362 394 337'))
# ---------------- down the abyss
pl('x_rocks','The rocky sea-floor at the rim of the chasm',3.2,14.4,'rocks',S('148 32 298 219 92 400'))
pl('x_brick','The brick building',4.8,15.2,'ruin',S('341 8 169 118 249 319 389'))
pl('k_dragon',"The Sea Dragon's cave at the base of the cliff",2.6,15.9,'cave',S('62 43 7 28 231 287 334 178 107 391 86 152 356'))
pl('m_meadow','The seaweed meadow and the Sea-horse',0.8,15.8,'garden',S('202 141 166 291 302 108 9 380'))
pl('c_approach','The writhing creatures before the cathedral',-0.8,14.8,'slime',S('65 311 272 170 33'))
pl('c_hall','The sunken cathedral',-1.0,13.4,'temple',S('269 37 339 191 367 390'))
pl('c_devil','The Devilfish',-2.6,14.0,'beast',S('80 117 294 235 78'))
pl('c_garg','The gargoyles on the towers',-2.6,12.6,'statue',S('146 13 66'))
pl('p_cyrano','Inside the window: Cyrano the Swordfish',-2.6,15.6,'person',S('244 79 158 203 355 299 335 137 267 317 22 46 176'))
pl('r_reef',"The Water Sprite's coral reef",0.6,12.4,'crystal',S('160 305 128 364 213 352 194 44'))
pl('r_whirl','The whirlpool',-1.0,11.6,'whirl',S('30 183 252 144 239'))
pl('o_wreck',"The Octopuses' wreckage",1.8,11.0,'rocks',S('111 34 142 290 186 205 82 250 336 353 301'))
pl('k_bowl',"The Kraken's coral bowl",0.0,9.8,'rocks',S('87 99 253 309 147 31 214 342 179 193 278 125'))
pl('z_dusk','Where the sun sets on you',1.6,9.2,'sunrise',S('382 61 288 145'))
# ---------------- the tunnels under the city (plan)
GX0,GY0=13.4,-1.8
def G(x,y): return (round(GX0+x*1.25,3),round(GY0+y*1.3,3))
for k,nm,(x,y),kd,ss in [
 ('t_hall','The hallway under the Mermaid\u2019s building',(1.6,0),'stairs',S('233 295 374')),
 ('t_left','The left tunnel',(0.4,1),'cross',S('270')),
 ('t_skel','The Skeletons\u2019 room',(0,2.2),'roomx',S('75 328 357')),
 ('t_right','The slimy seaweed tunnel',(2.8,1),'dark',S('245')),
 ('t_trap','The whirlpool under the mausoleum trapdoor',(-0.6,4.0),'whirl',S('271 12 113 29 182 258')),
 ('t_below','Below the great trapdoor',(0.6,5.0),'cross',S('197 365 74 134 323 58')),
 ('t_down','Downstream',(1.8,5.6),'cross',S('221')),
 ('t_hag','The Sea Hag\u2019s room',(3.2,5.4),'roomx',S('247 153 307 5 127 81 229 338 254 56 368 388 106 155 204 165 286 312')),
 ('t_brain','The brain coral',(2.8,3.2),'cross',S('162 49 395 96')),
 ('t_mermen','The Mermen\u2019s crystal cavern',(4.4,4.2),'chamber',S('385 69 326 21 59 110 227 281 121 190 164 266 138 363_')),
 ('t_up','The coral grotto upstream',(-0.6,5.8),'cross',S('384 345 42')),
 ('t_elem','The Water Elemental\u2019s chamber',(-0.6,7.0),'roomx',S('372 327 115 187 242 275 343 85 210 15 386 71 171 351')),
 ('t_demon','The Bone Demon\u2019s room',(-1.4,8.6),'roomx',S('220 168 17 354 378 54 330 255 201 120')),
 ('t_wreck','The wrecked room above',(1.0,8.6),'roomx',S('310 361')),
 ('t_lab','The labyrinth under the arena',(4.6,1.0),'cross',S('161 346 366 41')),
 ('t_shop','The old Merman\u2019s workshop',(4.6,2.6),'roomx',S('251 25 181 57 76 132 373 316 329 88 150'))]:
    pl(k,nm,*G(x,y),kd,[s for s in ss if not s.endswith('_')])
WALK_EXITS=[['a_mermaid','t_hall'],['a_over','t_hall'],['a_cliff','t_right'],
 ['a_maus','t_trap'],['a_dolphin','t_trap'],['a_dolphin','t_below'],['a_dolphin','t_wreck'],['g_trees','t_brain'],['f_house','t_brain'],['f_chasm','t_brain'],
 ['g_cottage','t_mermen'],['g_cottage','t_brain'],['f_chasm','t_mermen'],['k_dragon','t_mermen'],['m_meadow','t_mermen'],['a_arena','t_lab'],['a_skull','t_shop']]
POINTS={}
ROADS=[
 ('',['s_home','s_up','s_troll','s_sand','s_carry','s_cove','s_skull','f_deck'],'sail'),('',['s_carry','f_hull'],'sail'),('',['f_hull','f_deck'],'sail'),('',['f_hull','f_dragon'],'path'),
 ('',['s_troll','a_court'],'path'),('',['a_court','a_mermaid'],'path'),('',['a_court','a_over'],'path'),
 ('',['a_over','a_arena','a_seats'],'path'),('',['a_over','a_skull','a_mausout','a_maus'],'path'),('',['a_mausout','a_dolphin','a_pipe'],'path'),
 ('',['a_over','a_city','a_cliff','a_eel'],'path'),('',['a_city','d_gate','d_throne'],'path'),('',['d_gate','d_princess'],'path'),
 ('',['a_city','w_ship'],'path'),('',['d_gate','w_ship','w_hold','w_cabin'],'path'),('',['w_hold','w_treasure'],'path'),('',['w_cabin','w_treasure'],'path'),
 ('',['d_gate','g_gate'],'path'),('',['w_ship','g_gate'],'path'),('',['a_pipe','g_gate'],'path'),
 ('',['g_gate','g_fountain','g_orchard','g_cottage'],'path'),('',['g_gate','g_path','g_lion','g_trees','g_cottage'],'path'),
 ('',['g_trees','f_forest','f_chasm','o_cave','x_rocks'],'path'),('',['f_forest','f_house','f_chasm'],'path'),
 ('',['x_rocks','x_brick'],'path'),('',['x_rocks','k_dragon','m_meadow','c_approach','c_hall','c_devil'],'path'),('',['c_hall','c_garg'],'path'),
 ('',['x_rocks','c_hall'],'path'),('',['x_rocks','r_reef'],'path'),('',['c_hall','r_reef','r_whirl'],'path'),
 ('',['r_reef','o_wreck','k_bowl','z_dusk'],'path'),('',['o_wreck','z_dusk'],'path'),
 ('',['t_hall','t_left','t_skel'],'lane'),('',['t_hall','t_right','t_brain','t_mermen'],'lane'),('',['t_left','t_right'],'lane'),
 ('',['t_trap','t_below','t_down','t_brain'],'lane'),('',['t_down','t_hag','t_brain'],'lane'),
 ('',['t_trap','t_up','t_elem','t_demon'],'lane'),('',['t_below','t_up'],'lane'),('',['t_elem','t_wreck'],'lane'),('',['t_lab','t_shop'],'lane'),
]
LABEL_OFF=24
LABEL_POS={'k_dragon':(30,10,'start'),'m_meadow':(0,40,'middle'),'s_carry':(0,-24,'middle'),'t_hall':(-14,-12,'end'),'t_lab':(0,-18,'middle'),'t_shop':(0,40,'middle'),'f_deck':(-30,-14,'end'),'f_dragon':(-26,-10,'end'),'g_trees':(-30,26,'end'),'a_maus':(-46,6,'end'),'t_down':(10,24,'start'),'t_demon':(0,40,'middle'),'t_wreck':(0,40,'middle'),'a_cliff':(0,40,'middle'),'a_dolphin':(-20,-14,'end')}
WHERE={}
LANDW=8.8; LANDH=16.6
COAST=[(-3.4,-3.8),(10.4,-3.8),(10.4,LANDH),(-3.4,LANDH)]
RIVERS=[]
REGIONS=[('ice',[(-3.3,-3.7),(10.3,-3.7),(10.3,-1.6),(-3.3,-1.6)]),('sand',[(-3.3,-1.6),(10.3,-1.6),(10.3,16.5),(-3.3,16.5)]),
 ('woods',[(4.2,9.6),(8.8,9.6),(8.8,12.0),(4.2,12.0)]),('rift',[(4.6,12.0),(8.8,12.0),(8.8,13.0),(4.6,13.0)])]
REGION_LABELS=[('The surface of the sea',1.0,-3.4,0,'ship'),('Sunken Atlantis',1.2,-0.8,0,'ruin'),('The seaweed forest',7.6,10.0,0,'copse'),('Fish Island',8.6,-1.4,0,'anchor')]
INSETS=[(10.8,-3.6,20.4,10.6,'The tunnels under Atlantis','t_')]
EXTENT=[(-3.8,16.8),(20.8,-4.0)]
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

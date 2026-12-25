# Chasms of Malice, laid out from the book's own directions. Beneath Gorak the Chasms open from the deep crack in the
# vault of the Keep. The first cavern below has three ways on: the tunnel of carved shapes on the left, a narrow crack in
# the middle into the cavern of woody roots and the rune-marked Caves of Minosaddurr, and a wider crack on the right
# dropping to a cold rushing river. Downstream lie the cavern lake, the Pirate Slaver's ferry and the Devil's Teeth;
# beyond are the Govanthian Tunnels, the Dragon's Breath Inn and the Iron Cave of the old Gaddon man; the besieged
# Feelbrethren village of Caverndown and the rogue Dwarfs' camp of Aspra Smoothcheek; Fellscar Crags and their ledges;
# and the Lands of Malice where the cart road runs past Orc camps and the volcano of the Hydra to the walled tower of
# Orghuz. The Caves of Minosaddurr and the tower of Orghuz are plans beside the map.
TITLE='Chasms of Malice'
STYLE='dungeon'
U=70
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- Gorak and the first cavern
pl('g_keep','The Keep at Gorak',0.0,0.0,'tower',S('start 238 48 160 341 367 349 400'))
pl('g_slope','The rocky slope below the vault',0.0,1.6,'cave',S('1'))
pl('g_shapes','The tunnel of carved shapes',-1.8,2.6,'hallx',S('50 211 37 169 247 105 303 281 129 245 135 193 221'))
pl('g_roots','The cavern of woody roots',0.0,3.0,'cave',S('253 119 398 123 4 280'))
pl('g_crack','The crack on the right',1.8,2.6,'cave',S('302 187'))
# ---------------- the river
pl('r_river','The cold rushing river',2.6,4.2,'river',S('223 151 145'))
pl('r_bell','The bell by the river',3.6,4.0,'bell',S('350 164 261 345 163 305'))
pl('r_lake','The cavern lake',4.8,3.6,'pond',S('285 360'))
# ---------------- Caverndown and the Feelbrethren
pl('f_marsh','The boggy marsh before Caverndown',6.0,4.2,'pond',S('57 109 234 335'))
pl('f_village','Caverndown, the Feelbrethren village',7.6,4.2,'village',S('47 322 228 102 308 158 256 374 52 323'))
pl('f_battle','The cavern of the great battle',6.4,3.2,'cave',S('5 96 380 59 190 190b 377 208'))
pl('f_gov','The Govanthian Tunnels',7.6,2.4,'hallx',S('72 393 237 255 12 306 130 133 81 63 313 104 278'))
pl('f_dark','The narrow tunnel of the two doors',8.8,2.4,'hallx',S('33 8 77 70 103 230 60 241 395 191 6 272 149'))
pl('f_rubble','The collapsed tunnel',8.8,4.2,'hallx',S('178 331 232 99 317 290 201 42 179 14 288 198 15 289 114 397 87 257 348 348b 125 207 150 333 275 376 128'))
# ---------------- Aspra's camp and Downdrop Cavern
pl('a_niche','The niche by the torch-lit path',7.0,6.0,'cave',S('98 49 175 352'))
pl('a_camp','The camp of Aspra Smoothcheek',5.2,7.4,'camp',S('267 131 97 375 29 329 101 184 65 265 3 86 192 332 124'))
pl('a_spring','The Crying Spring',6.4,8.2,'pond',S('283 75 323x'))
pl('a_down','Downdrop Cavern and the gate',5.2,8.8,'gate',S('357 88 172 159 324 143 391 229 239 91 273 387 22 363 216 328 41 153'))
pl('a_lava','The river of lava and the crossbow woman',7.6,8.8,'river',S('112 365 202 11 276 394'))
# ---------------- the Dragon's Breath Inn and the Iron Cave
pl('i_path','The rocky tunnel of the Griphawk',1.6,5.8,'hallx',S('249 10'))
pl('i_inn','The Dragon\u2019s Breath Inn',1.6,7.2,'tavern',S('74 157 353 381 84 262 284 299 251 225 43 69 347 197 383 187x'))
pl('i_iron','The Iron Cave of the old Gaddon man',0.4,8.6,'cave',S('155 199 214 294 279'))
pl('i_crags','The rope down Fellscar Crags',10.6,5.4,'hill',S('58 58b'))
# ---------------- Fellscar Crags and the ledges
pl('c_sentry','The stone sentry-post',7.6,0.4,'tower',S('203 310 73 351 182 240'))
pl('c_rack','The cliff top of the Xokusai Orcs',8.8,0.6,'hill',S('64 138 287 346'))
pl('c_ledges','The ledges of Fellscar Crags',10.0,0.8,'hill',S('361 156 379 195 146 146b 242b 44 217 291 311 340 242 220 142 293 204 254 67 117 321 250 231 93'))
pl('c_beast','The Beast of Fellscar Crags',11.2,1.6,'beast',S('372 189 92'))
# ---------------- the Lands of Malice
pl('l_road','The cart road through the Lands of Malice',12.0,3.0,'mark',S('304 82 286 259 213 181 31 358 147 136 384 121 226 176 25 76 298 34 316'))
pl('l_hut','The stone hut by the road',13.2,2.2,'hutr',S('260 186 28 338 282 152 165 139 274 390 366 161'))
pl('l_marsh','The marshy track',13.2,4.2,'pond',S('369 271 115 137 26 389 183 295 185 354 388 300 209 127 269 55 318 94 263'))
pl('l_volc','The volcano of the Hydra',14.4,3.0,'peaks',S('56 116 356 218 71 343 171 177 327 301 233 53 270 9 95'))
pl('l_mist','The thick mist',15.6,3.6,'mark',S('320 243 210'))
pl('l_wall','The great wall of the Xokusai',16.4,2.4,'battlem',S('134 18 154 111 315 30 244 362 90'))
pl('l_camp','The camp of black stone huts',15.2,1.2,'village',S('371 32 126 167 268 23 312 236 206 319 13 148 85 54 108 166 396 80 141 296 336 17 79 144 252x'))
pl('l_tower','The tower of Orghuz',17.6,1.6,'tower',S('364'))
# ---------------- the Caves of Minosaddurr (plan)
MX0,MY0=38.4,9.0
def M(x,y): return (round(MX0+x*1.5,3),round(MY0+y*1.25,3))
for k,nm,(x,y),kd,ss in [
 ('m_wraith','The three Stone Wraiths',(0,1.1),'statue',S('252 212 326 173')),
 ('m_2','The cave of the two metal doors',(0,0),'cave',S('2')),
 ('m_277','The cave of three metal doors',(-1,-1),'cave',S('277 39')),
 ('m_359','The cave of patterns',(1,-1),'cave',S('359 227')),
 ('m_382','The dark empty cave',(0,-2),'cave',S('382')),
 ('m_334','The cave of swords',(1,-3),'cave',S('334')),
 ('m_200','The cave of the trapdoor',(2,-4),'cave',S('200')),
 ('m_194','The cave of the stone statue',(2,-2),'statue',S('194')),
 ('m_246','The cave of Dwarf armor',(3,-3),'cave',S('246')),
 ('m_27','The cave of the three Witches',(4,-4),'cave',S('27')),
 ('m_307','The cave of the blue light',(5,-5),'cave',S('307')),
 ('m_188','The sticky cave',(3,-5),'cave',S('188')),
 ('m_21','The cave of leather boots',(1,-5),'cave',S('21')),
 ('m_222','The cave of noise',(-1,-5),'cave',S('222')),
 ('m_107','The cave of good food',(0,-4),'cave',S('107')),
 ('m_264','The cave of illusion',(-1,-3),'cave',S('264')),
 ('m_205','The room of thirty-three Crystals',(-2,-2),'cave',S('205')),
 ('m_16','The cave of skulls',(-3,-3),'cave',S('16')),
 ('m_89','The cave of ice',(-4,-4),'cave',S('89')),
 ('m_45','The boiling-hot cave',(-3,-5),'cave',S('45')),
 ('m_168','The cave of mist and Spectres',(-5,-5),'cave',S('168')),
 ('m_355','The cave of the Deep Red Pool',(-2,-4),'pond',S('355')),
 ('m_61','The Heartflame',(2,-3),'light',S('61')),
 ('m_100','The chamber of the well',(5,-1.4),'chamber',S('100 7')),
 ('m_215','The rope down the shaft',(5.4,0.2),'hole',S('215 174 378 373 248')),
]:
    pl(k,nm,*M(x,y),kd,ss)
# ---------------- the tower of Orghuz (plan)
TX0,TY0=31.8,-4.6
def T(x,y): return (round(TX0+x*2.4,3),round(TY0+y*1.6,3))
for k,nm,(x,y),kd,ss in [
 ('t_kitchen','The kitchen up the chute',(0,0),'htable',S('224 19')),
 ('t_337','The room of the sleeping host',(1,0),'htable',S('337 122 36')),
 ('t_370','The dark room of the Silent Warrior',(2,0),'roomx',S('370 370b 40')),
 ('t_stair','The carved stone staircase',(3,0),'hallx',S('297 106 132')),
 ('t_180','The room of the powdery figure',(3,1),'roomx',S('180 314 325 68 219 120 78 78b 110 20')),
 ('t_235','The room with the staircase up',(2,1),'roomx',S('235 162 344 24 24b 118 339')),
 ('t_66','The room of hanging swords',(1,1),'roomx',S('66 113 292')),
 ('t_258','The well-lit room of torches',(0,1),'roomx',S('258 51 170')),
 ('t_mirror','The room of mirrors',(3,2),'chamber',S('196 35 62 386 309 385 38 46 140 330 266 342 368 392 83')),
]:
    pl(k,nm,*T(x,y),kd,ss)
SC=1.55
for _k in list(P):
    if _k[:2] not in ('m_','t_'):
        _v=P[_k]; P[_k]=(_v[0],round(_v[1]*SC,3),round(_v[2]*SC-4.0,3),_v[3],_v[4])
WALK_EXITS=[['g_roots','m_2'],['g_roots','m_wraith'],['l_tower','t_kitchen'],['g_shapes','m_wraith']]
POINTS={}
ROADS=[
 ('',['t_kitchen','t_337'],'lane'),
 ('',['t_337','t_370'],'lane'),
 ('',['t_370','t_stair'],'lane'),
 ('',['t_stair','t_180'],'lane'),
 ('',['t_180','t_235'],'lane'),
 ('',['t_235','t_mirror'],'lane'),
 ('',['t_258','t_66'],'lane'),
 ('',['t_66','t_370'],'lane'),
 ('',['t_66','t_stair'],'lane'),
 ('',['m_2','m_277'],'lane'),
 ('',['m_2','m_359'],'lane'),
 ('',['m_277','m_382'],'lane'),
 ('',['m_359','m_382'],'lane'),
 ('',['m_382','m_334'],'lane'),
 ('',['m_359','m_194'],'lane'),
 ('',['m_194','m_334'],'lane'),
 ('',['m_194','m_246'],'lane'),
 ('',['m_334','m_200'],'lane'),
 ('',['m_246','m_200'],'lane'),
 ('',['m_246','m_27'],'lane'),
 ('',['m_27','m_307'],'lane'),
 ('',['m_27','m_188'],'lane'),
 ('',['m_200','m_188'],'lane'),
 ('',['m_188','m_307'],'lane'),
 ('',['m_200','m_21'],'lane'),
 ('',['m_21','m_188'],'lane'),
 ('',['m_382','m_264'],'lane'),
 ('',['m_334','m_107'],'lane'),
 ('',['m_107','m_21'],'lane'),
 ('',['m_107','m_264'],'lane'),
 ('',['m_107','m_222'],'lane'),
 ('',['m_222','m_21'],'lane'),
 ('',['m_277','m_205'],'lane'),
 ('',['m_205','m_264'],'lane'),
 ('',['m_264','m_355'],'lane'),
 ('',['m_355','m_222'],'lane'),
 ('',['m_205','m_16'],'lane'),
 ('',['m_16','m_355'],'lane'),
 ('',['m_16','m_89'],'lane'),
 ('',['m_89','m_45'],'lane'),
 ('',['m_45','m_355'],'lane'),
 ('',['m_45','m_222'],'lane'),
 ('',['m_89','m_168'],'lane'),
 ('',['m_168','m_45'],'lane'),
 ('',['m_wraith','m_2'],'lane'),
 ('',['m_200','m_61'],'lane'),
 ('',['m_100','m_215'],'lane'),
 ('',['g_keep','g_slope'],'stair'),('',['g_slope','g_shapes'],'path'),('',['g_slope','g_roots'],'path'),('',['g_slope','g_crack'],'path'),
 ('',['g_crack','r_river','r_bell','r_lake'],'path'),('',['r_lake','f_marsh','f_village'],'path'),('',['f_battle','f_village'],'path'),('',['f_battle','f_gov','f_dark'],'path'),('',['f_village','f_rubble'],'path'),('',['f_gov','f_rubble'],'path'),
 ('',['f_rubble','a_niche','a_camp','a_spring'],'path'),('',['a_camp','a_down'],'path'),('',['a_spring','a_lava'],'path'),('',['a_down','a_lava'],'path'),
 ('',['r_river','i_path','i_inn'],'path'),('',['i_inn','i_iron'],'path'),
 ('',['c_sentry','c_rack','c_ledges','c_beast'],'path'),('',['c_ledges','i_crags'],'path'),
 ('',['i_crags','l_road','l_hut'],'road'),('',['l_road','l_marsh'],'road'),('',['l_road','l_volc','l_mist','l_wall','l_tower'],'road'),('',['l_hut','l_camp'],'road'),('',['l_camp','l_wall'],'path'),('',['l_marsh','l_mist'],'path'),('',['c_beast','l_road'],'path'),
]
LABEL_OFF=24
LABEL_POS={'t_kitchen': (0, 42, 'middle'), 't_337': (0, -34, 'middle'), 't_370': (0, 42, 'middle'), 't_stair': (0, -34, 'middle'), 't_mirror': (30, 6, 'start'), 't_66': (0, 42, 'middle'), 't_258': (0, -34, 'middle'), 't_235': (0, -34, 'middle'), 't_180': (0, 42, 'middle'), 'm_188': (0, 42, 'middle'), 'm_21': (0, -34, 'middle'), 'a_down': (0, 40, 'middle'), 'a_lava': (0, -32, 'middle'), 'f_marsh': (0, 44, 'middle'), 'f_village': (0, -34, 'middle'), 'm_45': (30, -20, 'start'), 'm_168': (0, -34, 'middle'), 'r_bell': (0, -30, 'middle'), 'f_rubble': (0, 44, 'middle'), 'a_camp': (30, 6, 'start'), 'a_niche': (30, 6, 'start')}
INSETS=[(30.0,-0.4,47.8,11.0,'The Caves of Minosaddurr','m_'),(30.0,-6.4,43.8,-0.8,'The tower of Orghuz','t_')]
GRID_PRE=('t_','m_')
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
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

# Phantoms of Fear, laid out from the book's own directions. Your village lies deep in Affen Forest with Lake Nekros
# close by to the east. North of it: the glade on the left, the squirrels' nut trees, the long northward track, the
# Death Dripper, the creek and the bog upstream to the west; south: the fog from the lake, Yaztromo's dream and the
# western road to the Pixies' pool; west: the travellers' clearing, the wild boar and the sapling trap. A range of hills
# runs north to south, with caves and a tunnel through, the valley of the stags on its eastern side and the enchanted
# glade below its western slope. Beyond the glade lies the blighted forest: the clearings, the holly fence and the Wild
# Man's hut, the boulders, the deer that was not a deer, and the Gate of Ivory into Ishtra's tunnels. The tunnels and
# Ishtra's dream world are plans beside the map. Dreams you have while sleeping out are drawn where you sleep.
TITLE='Phantoms of Fear'
STYLE='island'
LANDLOCK=True
U=60
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- the village and the roads out of it
pl('v_home','Your village in Affen Forest',13.0,12.0,'village',S('start 1 2 306 67 395 241 290 354 41 380'))
pl('n_88','The way north',13.0,10.6,'mark',S('88'))
pl('n_glade','The glade of bilberries',11.2,10.2,'copse',S('141 363 203 29 127 154 256'))
pl('n_4','The black squirrel',13.0,9.4,'mark',S('4'))
pl('n_nuts','The stripped nut trees',14.4,8.8,'bigtree',S('339 222 104'))
pl('n_275','Back on the northerly route',13.0,8.2,'mark',S('275'))
pl('n_332','The long track north',13.0,7.0,'mark',S('332'))
pl('n_drip','The Death Dripper',13.0,5.9,'bigtree',S('347 194 232'))
pl('n_creek','The creek into Lake Nekros',13.0,4.8,'water',S('15 268'))
pl('n_camp','The tree you sleep in north of the creek',13.0,3.4,'bigtree',S('214 120 329 302 76 25 169'))
pl('n_bog','The bog up the creek',11.4,4.4,'pond',S('111 227 246 284'))
pl('n_51','Veering west',11.6,6.2,'mark',S('51 148'))
pl('n_trap','The stake trap',10.2,6.6,'mark',S('349 187 118 81'))
pl('n_marsh','The marsh at the creek\u2019s source',10.0,4.0,'pond',S('366 322'))
pl('n_fallen','The fallen tree and the Weevil Man\u2019s den',8.8,5.2,'bigtree',S('335 133 262 137 372 162'))
pl('n_10','The itching thickets to the west',11.0,2.6,'copse',S('10 311'))
pl('n_weevil','The Weevil Man on the hunt',9.0,2.8,'beast',S('267 87 271 97 71 37 352 207 230 394 157 185'))
pl('s_fog','The fog from Lake Nekros',13.0,13.6,'pond',S('398 291'))
pl('s_yaz','Yaztromo\u2019s dream',13.0,15.4,'bigtree',S('178'))
pl('s_300','The road west',10.8,15.4,'mark',S('300'))
pl('s_382','The hornets and the narrow trail',9.0,15.4,'mark',S('382'))
pl('s_pix','The Pixies\u2019 pool',7.4,15.4,'pond',S('98 98b 32 109'))
pl('s_arc','The Arctolyce',6.2,13.8,'beast',S('171 83'))
pl('s_18','North-west from the fog',11.8,13.0,'mark',S('18 399'))
pl('s_scorp','The nest of Giant Scorpions',10.2,13.2,'mark',S('12'))
pl('w_344','The way west',11.8,11.4,'mark',S('344'))
pl('w_trav','The travellers\u2019 clearing',10.4,10.6,'camp',S('387 59 294 129 209 236'))
pl('w_298','Westward through the forest',9.4,11.4,'mark',S('298'))
pl('w_boar','The wild boar',9.0,12.4,'beast',S('376'))
pl('w_sap','The bent sapling',7.8,12.4,'mark',S('326 197'))
pl('w_dell','The dell of bracken',6.8,13.0,'copse',S('265 131 49 20 144 91 45 164 253 341'))
pl('w_oak','The mighty oak',6.8,11.8,'bigtree',S('198 389 289 360 65 334'))
pl('w_172','Morning in the forest',6.8,10.6,'mark',S('172'))
# ---------------- the hills
pl('h_valley','The valley of crags',6.0,9.0,'hill',S('150 95'))
pl('h_stags','The deer\u2019s death-ground and the two stags',5.5,8.1,'stones',S('282 101 74 28 225 248 135'))
pl('h_383','The foot of the hills',5.4,10.6,'hill',S('383'))
pl('h_wolves','The three Wolves',4.2,11.9,'beast',S('56 103 273 79 314'))
pl('h_cave','The cave in the hillside',4.6,10.8,'cave',S('181 357 319 261 390'))
pl('h_tunnel','The narrow tunnel through the hill',3.8,10.2,'dark',S('35 218 279'))
pl('h_lichen','The cavern of glowing lichen',3.0,9.6,'cave',S('124 295 110 182 211 370 138'))
pl('h_crest','The crest of the hills',4.6,8.6,'hill',S('114'))
pl('h_climb','The climb into the hills',6.6,4.4,'hill',S('308'))
pl('h_view','The view over the blighted forest',4.6,7.0,'hill',S('386 7 373 175 93'))
pl('h_61','The western slope',3.0,8.2,'hill',S('61'))
pl('g_glade','The enchanted glade and its pool',2.6,7.0,'pond',S('57 239 106 199 355 160 31 296'))
# ---------------- the blighted forest
pl('b_259','The border of Ishtra\u2019s kingdom',1.2,7.0,'mark',S('259'))
pl('b_clear','The rotted clearing',0.2,6.2,'mark',S('158'))
pl('b_roots','The squirming roots',0.2,7.8,'mark',S('191'))
pl('b_6','The cursed trail',-0.8,7.0,'mark',S('6'))
pl('b_69','The trail to the holly fence',-1.8,6.2,'mark',S('69'))
pl('b_holly','The holly fence',-2.8,6.2,'copse',S('122 277 206 47 125'))
pl('b_hut','The Wild Man\u2019s hut',-3.8,6.6,'hut',S('378 375 327 301 152 324 166 243 136 220 316 86 23 287 215'))
pl('b_rocks','The jumble of boulders',-1.4,8.6,'rocks',S('321 384 99 252 285 343'))
pl('b_116','Among the dead oaks',-2.8,8.6,'mark',S('116 183'))
pl('b_deer','The clearing of the grazing deer',-3.8,8.0,'beast',S('89 240 307 396'))
pl('b_146','The rotten tree',-4.8,8.8,'bigtree',S('146 323 19 229 257 336'))
pl('b_gate','The Gate of Ivory',-5.8,9.6,'gate',S('392 350'))
# ---------------- Ishtra's tunnels (plan)
TX0,TY0=32.0,9.0
def T(x,y): return (round(TX0+x*2.6,3),round(TY0+y*1.9,3))
for k,nm,(x,y),kd,ss in [
 ('t_sphinx','The Crio-Sphinx at the fork',(0,6),'statue',S('362 78 342 58')),
 ('t_bones','The cavern of ancient bones',(1,6),'cave',S('151 27 304 245 107 155 223 8')),
 ('t_84','The cavern of four tunnels',(2,6),'chamber',S('84')),
 ('t_pygmy','The north-eastern tunnel',(3,6),'hallx',S('226 369 38 108 96')),
 ('t_281','The Troll and the Ogre',(2,5),'roomx',S('281 193 385 60')),
 ('t_39','The junction by the torture instruments',(2,4),'hallx',S('39')),
 ('t_arm','The quartz door of the armoury',(3,4),'roomx',S('255 72 180 121')),
 ('t_68','The tunnel to the kitchen',(4,4),'hallx',S('68 320')),
 ('t_351','The corridor of the stout door',(2,3),'hallx',S('351')),
 ('t_guard','The Orcs\u2019 guardroom',(1,3),'roomx',S('13 43 70 14 189 92 63')),
 ('t_274','The crossroads',(2,2),'hallx',S('274')),
 ('t_288','The solid door to the west',(1,2),'hallx',S('288')),
 ('t_188','The sign: DANGER',(1,1),'hallx',S('188')),
 ('t_ban','The Banshee\u2019s cavern',(0,1),'cave',S('21 5 102 140 337 374 195 237 318')),
 ('t_143','The narrow tunnel',(2,1),'dark',S('143 16')),
 ('t_381','The T-junction',(2,0),'hallx',S('381')),
 ('t_orc','The chaotic Orc',(1,0),'hallx',S('348 328')),
 ('t_90','The door with no keyhole',(0,0),'hallx',S('90')),
 ('t_179','The crossroads you recognize',(0,-1),'hallx',S('179 315')),
 ('t_132','The well-lit passage',(1,-1),'hallx',S('132 388')),
 ('t_204','Following the Goblins',(3,0),'hallx',S('204 170 77 2b')),
 ('t_123','The imposing double doors',(2,-1),'hallx',S('123')),
 ('t_dine','The dining-hall',(3,-1),'htable',S('176 228 258 299 30 330 263 54 34 325 145 36 119 269 113 233 379 221 112')),
 ('t_310','The corridor of numbered doors',(2,-2),'hallx',S('310 dblRoom 11 22 33 44 55 66 359 280')),
 ('t_217','The fork of laughter and doom',(3,-2),'hallx',S('217')),
 ('t_shik','Ishtra\u2019s dungeons',(4,-2),'cellx',S('156')),
 ('t_cave','The cave of nightmares',(3,-3),'chamber',S('73 73d 53 364 364d 250 167 201 201d 212 292 346 126 173 234 367 128 400')),
 ('t_river','The rope over the subterranean river',(0,5),'river',S('333 3 26 82 312 353 345 42 161')),
 ('t_100','Beyond the river',(0,4),'hallx',S('100')),
 ('t_prow','The Prowlers\u2019 breeding-pens',(-1,4),'cave',S('130 276')),
 ('t_317','The rock span and the guards',(0,3),'hallx',S('317')),
 ('t_393','The door with a lever',(-1,3),'roomx',S('393 305 358')),
 ('t_nyad','The N\u2019yadach',(1,4),'roomx',S('184 24'))]:
    pl(k,nm,*T(x,y),kd,ss)
# ---------------- Ishtra's dream world (plan: separate chambers)
DX0,DY0=32.0,24.0
def D(x,y): return (round(DX0+x*2.8,3),round(DY0+y*2.2,3))
for k,nm,(x,y),kd,ss in [
 ('d_64','The twisting dream landscape',(0,0),'whirl',S('64')),
 ('d_volc','The volcano and the salamander',(-1,1),'chamber',S('313 174 213 213d 278 165 117 219 190 62')),
 ('d_80','The track to the jaws of death',(0,1),'chamber',S('80 338 338d 286')),
 ('d_sand','The desert of the sandworm',(1,1),'chamber',S('244 297 134 391 147 371')),
 ('d_sea','The beach and the sea',(2,1),'poolx',S('238 75 149 105 196 272 368 85 85d 94 52 242 168')),
 ('d_tower','The silver tower and the gallows',(1,0),'chamber',S('365 266')),
 ('d_192','Your village gone berserk',(2,0),'chamber',S('192 40 153 231 331 139')),
 ('d_gullet','The monster\u2019s gullet',(3,0),'chamber',S('303 356 251 202 224 115 210 177 163')),
 ('d_drake','The Drake\u2019s flight',(3,1),'chamber',S('159 260 283 264 216 142 46 340 293 361')),
 ('d_crowd','The crowd and the Trial of Ghosts',(-1,0),'chamber',S('9 254 235 309 309d 205 48 186 17 397 208 270 247')),
 ('d_screams','The screaming trees',(4,1),'chamber',S('377 200 249'))]:
    pl(k,nm,*D(x,y),kd,ss)
SC=1.7
for _k in list(P):
    if _k[:2] not in ('t_','d_'):
        _v=P[_k]; P[_k]=(_v[0],round(_v[1]*SC,3),round(_v[2]*SC,3),_v[3],_v[4])
_S=lambda pts:[(round(x*SC,3),round(y*SC,3)) for x,y in pts]
WALK_EXITS=[['b_gate','t_sphinx'],['t_cave','d_64']]
POINTS={}
ROADS=[
 ('',['v_home','n_88','n_4','n_275','n_332','n_drip','n_creek','n_camp'],'path'),('',['n_88','n_glade'],'path'),('',['n_4','n_nuts','n_275'],'path'),('',['n_glade','n_332'],'path'),
 ('',['n_creek','n_bog'],'path'),('',['n_drip','n_51'],'path'),('',['n_51','n_bog'],'path'),('',['n_51','n_trap'],'path'),('',['n_trap','n_fallen'],'path'),
 ('',['n_bog','n_fallen'],'path'),('',['n_camp','n_marsh','n_fallen'],'path'),('',['n_camp','n_10','n_weevil','h_climb'],'path'),('',['n_fallen','h_climb'],'path'),
 ('',['h_climb','h_view'],'path'),
 ('',['v_home','s_fog','s_yaz'],'path'),('',['s_fog','s_18'],'path'),('',['s_yaz','s_18'],'path'),('',['s_yaz','s_300','s_382','s_pix','s_arc','h_383'],'path'),
 ('',['s_18','s_scorp','w_boar'],'path'),('',['s_18','w_boar'],'path'),
 ('',['v_home','w_344','w_trav','w_298','w_boar'],'path'),('',['w_344','w_298'],'path'),('',['w_boar','w_sap','w_dell'],'path'),('',['w_sap','w_oak'],'path'),('',['w_dell','w_oak','w_172'],'path'),
 ('',['w_172','h_valley','h_383'],'path'),('',['h_valley','h_stags'],'path'),('',['h_stags','h_383'],'path'),('',['w_172','s_arc'],'path'),
 ('',['h_383','h_cave'],'path'),('',['h_383','h_wolves','h_cave'],'path'),('',['h_cave','h_tunnel','h_lichen','h_61','h_view'],'path'),('',['h_cave','h_crest','h_view'],'path'),('',['h_tunnel','h_crest'],'path'),
 ('',['h_view','g_glade','b_259'],'path'),
 ('',['b_259','b_clear','b_6'],'path'),('',['b_259','b_roots','b_6'],'path'),('',['b_6','b_69','b_holly','b_hut'],'path'),('',['b_6','b_rocks'],'path'),('',['b_69','b_rocks'],'path'),('',['b_holly','b_rocks'],'path'),
 ('',['b_rocks','b_116','b_deer'],'path'),('',['b_hut','b_116'],'path'),('',['b_hut','b_deer'],'path'),('',['b_deer','b_146','b_gate'],'path'),
 ('',['t_sphinx','t_bones','t_84','t_pygmy'],'lane'),('',['t_84','t_281','t_39','t_351','t_274','t_288','t_188','t_ban'],'lane'),('',['t_39','t_arm','t_68'],'lane'),
 ('',['t_351','t_guard'],'lane'),('',['t_guard','t_274'],'lane'),('',['t_274','t_143','t_381'],'lane'),('',['t_188','t_132'],'lane'),
 ('',['t_381','t_orc','t_90','t_179','t_132','t_123','t_dine'],'lane'),('',['t_381','t_204','t_123'],'lane'),('',['t_204','t_132'],'lane'),('',['t_ban','t_90'],'lane'),
 ('',['t_123','t_310','t_217','t_cave'],'lane'),('',['t_217','t_shik','t_cave'],'lane'),('',['t_179','t_310'],'lane'),('',['t_dine','t_310'],'lane'),('',['t_68','t_dine'],'lane'),('',['t_pygmy','t_281'],'lane'),
 ('',['t_84','t_river','t_100','t_317','t_393'],'lane'),('',['t_100','t_prow','t_317'],'lane'),('',['t_317','t_nyad'],'lane'),('',['t_nyad','t_guard'],'lane'),
]
LABEL_OFF=24
LABEL_POS={'d_64': (0, -40, 'middle'), 'd_tower': (0, 44, 'middle'), 'd_192': (0, -40, 'middle'), 'd_gullet': (0, 44, 'middle'), 'd_crowd': (0, 44, 'middle'), 'd_volc': (0, -40, 'middle'), 'd_80': (0, 46, 'middle'), 'd_sand': (0, -40, 'middle'), 'd_sea': (0, 46, 'middle'), 'd_drake': (0, -40, 'middle'), 'd_screams': (0, 46, 'middle'), 't_sphinx': (0, 42, 'middle'), 't_bones': (0, -34, 'middle'), 't_84': (0, 42, 'middle'), 't_arm': (0, -34, 'middle'), 't_68': (0, 42, 'middle'), 't_179': (0, -34, 'middle'), 't_132': (0, 42, 'middle'), 't_prow': (0, 42, 'middle'), 't_100': (0, -34, 'middle'), 'b_116': (0, 38, 'middle'), 'b_rocks': (-28, 6, 'end'), 'b_146': (0, -30, 'middle')}
LANDW=22.0; LANDH=24.0
COAST=_S([(-7.0,1.0),(17.4,1.0),(17.4,17.0),(-7.0,17.0)])
LAKES=[_S([(14.6,10.0),(15.6,9.4),(16.6,10.2),(16.8,12.4),(15.8,13.6),(14.6,12.6)])]
RAVINES=[]
REGIONS=[('woods',_S([(5.0,1.6),(14.2,1.6),(14.2,16.6),(5.0,16.6)])),('hills',_S([(2.4,3.6),(7.2,3.6),(7.2,11.6),(2.4,11.6)])),('scrub',_S([(-6.6,5.0),(1.8,5.0),(1.8,10.6),(-6.6,10.6)]))]
REGION_LABELS=[('Affen Forest',9.0*SC,16.4*SC,0,'v_home'),('Lake Nekros',15.7*SC,11.5*SC,0,'v_home'),('The blighted forest',-2.6*SC,5.3*SC,0,'b_259')]
INSETS=[(29.4,1.0,46.0,21.4,'Ishtra\u2019s tunnels','t_'),(29.4,22.0,46.0,28.6,'Ishtra\u2019s dream world','d_')]
GRID_PRE=('t_',)
EXTENT=[(-12.4,1.0),(46.4,29.2)]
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

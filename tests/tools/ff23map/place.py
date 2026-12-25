# Masks of Mayhem, drawn from the book's own directions. You leave Arion by the Gate of Skulls and come to the southern
# shore of Lake Nekros. East of the lake lie the rolling hills (the Blackhearts' dell, the mist, the Wights' hilltop and
# the ruined copper mine); west lies Affen Forest (the Spriggans, the Wood Elves' village, the Tiger's lair). North of
# the lake is Fallow Dale with Hever's castle, then Pikestaff Plain, the moorland with the ruined village, the old
# woman's farm and Canches' caravan, the bush-fire and the great canyon with its river and waterfall. Beyond the canyon
# Marsh Vile lies to the north-west and the foothills to the north-east; then the passes of Krill Garnash, the Ice
# Dragon, the glacier and the tunnel into Morgana's domain. The mine and Morgana's lair are plans beside the map.
TITLE='Masks of Mayhem'
STYLE='island'
LANDLOCK=True
U=64
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- Arion and the lake
pl('a_arion','Arion and the Gate of Skulls',8.0,22.2,'battlem',S('start 1'))
pl('l_south','The southern shore of Lake Nekros',8.0,20.9,'shore',S('53'))
pl('l_raft','The raft on Lake Nekros',8.0,18.8,'water',S('109'))
# ---------------- east of the lake
pl('e_hills','The rolling hills east of the lake',11.6,20.6,'hill',S('245 245b'))
pl('e_camp','Camp on the eastern lakeside',10.9,19.4,'camp',S('230 39 76'))
pl('e_kraken','The Kraken by the eastern shore',10.0,18.2,'water',S('135 307 157 330 12 85 216 183'))
pl('e_dusk','The low mound at dusk',12.8,19.6,'hill',S('303'))
pl('e_black','The Blackhearts\u2019 camp-fire in the dell',14.0,18.8,'camp',S('89 254 269 367'))
pl('e_rabbit','Skirting the dell',12.6,18.2,'mark',S('186 337 310'))
pl('e_mist','Lost in the mist east of the lake',11.8,17.0,'hill',S('108 27 382'))
pl('e_trail','The meandering animal trail',10.4,16.0,'mark',S('138 31 340 189'))
pl('e_wight','The monoliths of the Wights',12.0,15.0,'stones',S('156'))
pl('m_ruin','The ruins of the copper mine',13.4,16.0,'hutsmine',S('362 181 231'))
pl('m_hut','The hut and the hermit',14.4,15.4,'hut',S('107 279 92'))
pl('m_out','The outhouse and its cellar',12.8,16.8,'ruin',S('212'))
pl('m_shaft','The main shaft',14.6,17.2,'shaft',S('36 289 175'))
pl('f_road','The way to Fallow Dale',12.2,14.0,'mark',S('343 200 376'))
# ---------------- west of the lake: Affen Forest
pl('w_edge','The edge of Affen Forest',4.6,21.0,'copse',S('21'))
pl('w_camp','Camp on the western lakeside',5.4,19.6,'camp',S('316 67 226'))
pl('w_kraken','The Kraken by the western shore',6.0,18.4,'water',S('257 322 207 379 346'))
pl('w_dusk','Through the forest at dusk',3.0,20.2,'copse',S('242'))
pl('w_bank','The boggy lake shore',4.0,18.6,'pond',S('79 97 234'))
pl('w_creek','The creek into the lake',3.0,17.6,'water',S('274 294'))
pl('w_lost','In the pitch-dark forest',3.6,17.2,'copse',S('361 385'))
pl('w_sprig','The Spriggans\u2019 camp',1.6,17.0,'camp',S('171 106'))
pl('w_arrow','The arrow in the tree-trunk',2.4,16.2,'bigtree',S('398 334 251 195 391 95 297 158 9 73 286 130 211 48 358'))
pl('w_elves','The Wood Elves\u2019 village',1.0,15.4,'village',S('28 218 319 270 45 154 248 169 69 5 87 192 150 351'))
pl('w_paths','The two paths north',3.0,14.6,'mark',S('115'))
pl('w_long','The long way through the forest',4.6,14.0,'copse',S('82'))
pl('w_tiger','The Tiger\u2019s part of Affen Forest',2.4,13.0,'tiger',S('240 371 348 262 177'))
# ---------------- Fallow Dale
pl('d_dale','The way down into Fallow Dale',7.0,14.4,'hill',S('178'))
pl('d_village','The village',5.8,13.4,'village',S('305 99 152 24 312'))
pl('d_field','The ploughed field',8.2,13.4,'barn',S('396 299 66 205 266'))
pl('d_castle','Hever\u2019s castle',7.0,12.2,'fortbattle',S('78 42 71 389 120 8 111 377 342 137 184 296 232 26 58 149 83 384 93 281 132 321 333'))
# ---------------- Pikestaff Plain
pl('p_thieves','The thieves\u2019 trail',9.4,11.6,'mark',S('166 14 129 268 356 220 252'))
pl('p_plain','Pikestaff Plain',7.0,10.6,'mark',S('20 140 2 34'))
pl('p_ants','The ant-trail',5.4,10.8,'mark',S('202 91 255 41 277'))
pl('p_nest','The Treasure Ants\u2019 nest',4.2,11.4,'mark',S('105 304'))
pl('p_end','The end of the grass',7.0,9.6,'mark',S('68'))
pl('p_291','',5.0,9.6,'cross',S('291'))
pl('p_350','',7.4,9.6,'cross',S('350'))
# ---------------- the moorland
pl('o_ruin','The ruined village',3.8,8.6,'ruin',S('243 386 386b 84 315 11'))
pl('o_skirt','Skirting the village',5.0,7.8,'mark',S('285 214'))
pl('o_shadow','The Shadow Monster',6.4,8.6,'beast',S('55'))
pl('o_farm','The ruined farmhouse and the old woman',3.4,7.2,'hut',S('56 23 164 326 223 196 44 110 249'))
pl('o_alch1','Canches\u2019 caravan, heading north',8.8,8.6,'cart',S('236'))
pl('o_alch2','Canches\u2019 caravan, by the farmhouse road',4.4,6.4,'cart',S('336'))
pl('o_alch3','Canches\u2019 caravan, to the north-east',6.4,7.0,'cart',S('323'))
pl('o_arch','The wind-hollowed arch',9.8,7.4,'rocks',S('397 179'))
pl('o_cat','The Wildcat on the boulders',9.2,6.2,'beast',S('77'))
pl('o_mord','The Mordidas',7.4,6.2,'camp',S('375'))
# ---------------- the bush-fire
pl('b_fire','The bush-fire',7.0,5.2,'mark',S('13 148 206 168 52 253 114 102 17 134'))
pl('b_toward','Towards the fire',7.0,5.9,'mark',S('221 7 191 288'))
pl('b_west','The western end of the fire',5.4,5.2,'mark',S('332'))
pl('b_east','The eastern end of the fire',8.6,5.2,'mark',S('62'))
pl('b_canyon','The canyon\u2019s edge',6.2,4.2,'chasm',S('47 90 278 359 365 265'))
pl('c_10','Along the edge of the canyon',7.8,4.2,'mark',S('10'))
pl('c_giant','The Hill Giant',10.6,4.0,'beast',S('98 98b 311'))
pl('c_hawk','The Giant Bloodhawk',4.4,4.0,'beast',S('70 103 327'))
pl('c_falls','The lip of the waterfall',2.6,3.8,'water',S('201'))
pl('c_cross','The crossing of the gorge',12.6,3.8,'bridge',S('180 247 190 145 63 272 199 162 259 139'))
pl('c_river','The river at the foot of the gorge',12.6,3.0,'river',S('117 235 368'))
pl('c_rocks','The rocks above the waterfall',4.0,2.9,'rocks',S('38 302 217 116 75 133 372 188 159 324'))
pl('c_pool','The pool below the falls',2.6,2.4,'poolx',S('293 43 380 122 261 320 161 74'))
pl('c_north','Atop the northern cliff',2.8,1.4,'hill',S('393'))
# ---------------- north of the canyon
pl('n_stream','The blocked stream',3.0,0.4,'water',S('357 25 338 353 238 300'))
pl('n_marsh','Marsh Vile',1.6,-0.4,'pond',S('125 345 187 229'))
pl('n_mounds','The mounds deep in the marsh',0.6,-1.4,'slime',S('165 381 193 264'))
pl('n_juja','The Juja\u2019s shack',2.0,-2.4,'hut',S('215 308 167'))
pl('n_foot','The copse in the foothills',5.6,0.6,'copse',S('374 113 273'))
pl('n_oaks','Two oaks on a hill',6.8,-0.4,'bigtree',S('126 387 22 208 88 329 37'))
# ---------------- Krill Garnash
pl('k_tribe','The hill tribesmen',8.2,-1.4,'person',S('128 390 94 244 174 318 383 155 194 314 271 50 29 282 227 344'))
pl('k_deep','Deep in the mountains',9.2,-2.4,'mark',S('173 287 143 210 176 275 378 360 146 317 233 246 341 250'))
pl('k_west','The western pass',8.0,-3.4,'mark',S('284 123 198 363'))
pl('k_east','The Ice Hulk in the eastern pass',10.4,-3.4,'beast',S('142 142b 392 182 60'))
pl('k_dragon','The Ice Dragon',9.2,-4.4,'cave',S('267 46 241'))
pl('k_glacier','The glacier',8.2,-5.2,'mark',S('298 96 339 35 395'))
pl('k_ledge','The ledge behind the Dragon\u2019s cave',10.2,-5.2,'mark',S('204'))
# ---------------- the copper mine (plan)
MX0,MY0=17.8,14.6
def M(x,y): return (round(MX0+x*1.55,3),round(MY0+y*1.25,3))
for k,nm,(x,y),kd,ss in [
 ('m_57','Where the shafts end',(0,0),'dark',S('57 352 163')),
 ('m_364','Skeletons under an air-shaft',(1,0),'roomx',S('364 328')),
 ('m_237','West of the landing',(2,0),'roomx',S('237 355')),
 ('m_283','The old pick-axe',(2,-1),'roomx',S('283 283b')),
 ('m_land','The shaft bottom',(3,0),'shaft',S('225 313 54 124 18')),
 ('m_3','Where you fell in',(3,1),'roomx',S('3')),
 ('m_213','East of the landing',(4,0),'roomx',S('213 144')),
 ('m_325','The bats\u2019 colony',(4,-1),'cave',S('325')),
 ('m_394','Below the main shaft',(5,0),'shaft',S('394')),
 ('m_388','The side-passage on the right',(6,0),'roomx',S('388')),
 ('m_370','The stagnant pool',(7,0),'poolx',S('370 239 160 260 349 151 127 203 228 104 197')),
 ('m_15','The fork in the tunnel',(8,0),'roomx',S('15 219 276 118 292 399')),
 ('m_51','The tunnel mouth',(8,1),'dark',S('51 33 6 64 101 147')),
 ('m_222','The Nandibear\u2019s cave',(8,2),'cave',S('222 112 301 331 30 121')),
 ('m_373','The narrow tunnel',(0,1),'dark',S('373 61 141 86')),
 ('m_309','The Doragars\u2019 room',(0,2),'roomx',S('309 172'))]:
    pl(k,nm,*M(x,y),kd,ss)
# ---------------- Morgana's domain (plan)
LX0,LY0=19.4,4.4
def L(x,y): return (round(LX0+x*2.2,3),round(LY0+y*1.1,3))
for k,nm,(x,y),kd,ss in [
 ('L_doors','The cavern of three doors',(2,6),'roomx',S('256')),
 ('L_iron','The iron door',(3.6,5.6),'roomx',S('290 65 366')),
 ('L_dark','The dark tunnel and the poisoned rocks',(4.6,4.7),'dark',S('131 153 354')),
 ('L_stone','The stone door',(0,5),'roomx',S('119')),
 ('L_wood','The wooden door and the forked tunnel',(2,5),'roomx',S('32')),
 ('L_left','The left branch and the bony hands',(1,4),'roomx',S('19 335 72')),
 ('L_right','The right branch and the wind',(3,4),'roomx',S('224 49')),
 ('L_side1','The side-passage and the serpents',(3,3),'roomx',S('306 170')),
 ('L_side2','The side-passage to the left',(1,3),'roomx',S('369')),
 ('L_cavern','The Golems\u2019 cavern',(2,2),'chamber',S('16 59 100')),
 ('L_throne','Morgana\u2019s throne-room',(2,0.8),'chair',S('295 4 81 258 136 347 40 400'))]:
    pl(k,nm,*L(x,y),kd,ss)
WALK_EXITS=[['m_shaft','m_land'],['e_wight','m_3'],['m_222','f_road'],['k_glacier','L_doors'],['k_ledge','L_doors']]
POINTS={}
ROADS=[
 ('',['a_arion','l_south'],'road'),('',['l_south','l_raft'],'path'),('',['l_south','e_hills'],'path'),('',['l_south','w_edge'],'path'),
 ('',['e_hills','e_camp','e_kraken'],'path'),('',['e_hills','e_dusk','e_black'],'path'),('',['e_dusk','e_rabbit','e_black'],'path'),
 ('',['e_kraken','e_mist'],'path'),('',['e_black','e_mist'],'path'),('',['e_rabbit','e_mist'],'path'),
 ('',['e_mist','e_trail','e_wight'],'path'),('',['e_mist','m_ruin'],'path'),('',['e_wight','m_ruin'],'path'),
 ('',['m_ruin','m_hut'],'path'),('',['m_ruin','m_out'],'path'),('',['m_ruin','m_shaft'],'path'),
 ('',['m_ruin','f_road'],'path'),('',['f_road','d_dale'],'path'),
 ('',['w_edge','w_camp','w_kraken'],'path'),('',['w_edge','w_dusk'],'path'),('',['w_bank','w_camp'],'path'),('',['w_bank','w_creek'],'path'),
 ('',['w_kraken','w_lost'],'path'),('',['w_lost','w_sprig'],'path'),('',['w_dusk','w_sprig'],'path'),('',['w_creek','w_sprig'],'path'),
 ('',['w_sprig','w_arrow'],'path'),('',['w_arrow','w_elves'],'path'),('',['w_arrow','w_paths'],'path'),
 ('',['w_elves','w_paths'],'path'),('',['w_paths','w_long','d_dale'],'path'),
 ('',['d_dale','d_village','d_castle'],'road'),('',['d_dale','d_field','d_castle'],'path'),('',['d_village','d_field'],'path'),
 ('',['d_castle','w_tiger'],'path'),('',['d_castle','p_thieves'],'path'),('',['d_castle','p_plain'],'road'),('',['p_thieves','p_plain'],'path'),
 ('',['p_plain','p_ants','p_nest'],'path'),('',['p_ants','p_plain'],'path'),('',['p_plain','p_end'],'path'),('',['p_end','p_291'],'path'),('',['p_end','p_350'],'path'),
 ('',['p_291','o_ruin'],'path'),('',['p_291','o_shadow'],'path'),('',['p_350','o_shadow'],'path'),('',['p_350','o_alch1'],'path'),
 ('',['o_ruin','o_skirt'],'path'),('',['o_ruin','o_farm'],'path'),('',['o_skirt','o_shadow'],'path'),('',['o_skirt','o_alch2'],'path'),('',['o_skirt','o_alch3'],'path'),
 ('',['o_shadow','o_alch3'],'path'),('',['o_farm','o_alch2'],'path'),
 ('',['o_alch1','o_arch','o_cat'],'path'),('',['o_alch3','o_mord'],'path'),
 ('',['o_alch2','b_fire'],'path'),('',['o_cat','b_fire'],'path'),('',['o_mord','b_fire'],'path'),
 ('',['b_fire','b_toward'],'path'),('',['b_fire','b_west'],'path'),('',['b_fire','b_east'],'path'),('',['b_fire','b_canyon'],'path'),('',['b_fire','c_10'],'path'),
 ('',['b_west','b_canyon'],'path'),
 ('',['c_10','c_giant','c_cross'],'path'),('',['c_10','c_hawk','c_falls'],'path'),('',['c_cross','c_river'],'path'),
 ('',['c_river','c_rocks'],'path'),('',['c_falls','c_pool'],'path'),('',['c_rocks','c_pool','c_north'],'path'),
 ('',['c_north','n_stream'],'path'),('',['c_north','n_foot'],'path'),('',['n_stream','n_marsh','n_mounds','n_juja'],'path'),('',['n_stream','n_foot'],'path'),
 ('',['n_marsh','n_foot'],'path'),('',['n_juja','n_foot'],'path'),('',['n_foot','n_oaks','k_tribe'],'path'),
 ('',['k_tribe','k_deep'],'path'),('',['k_deep','k_west','k_dragon'],'path'),('',['k_deep','k_east','k_dragon'],'path'),('',['k_west','k_east'],'path'),
 ('',['k_dragon','k_glacier'],'path'),('',['k_dragon','k_ledge'],'path'),('',['k_glacier','k_ledge'],'path'),
 ('',['m_57','m_364','m_237','m_land','m_213','m_394','m_388','m_370','m_15'],'lane'),('',['m_237','m_283'],'lane'),('',['m_213','m_325'],'lane'),
 ('',['m_land','m_3'],'lane'),('',['m_15','m_51','m_222'],'lane'),('',['m_57','m_373','m_309'],'lane'),
 ('',['L_doors','L_stone'],'lane'),('',['L_doors','L_wood'],'lane'),('',['L_doors','L_iron'],'lane'),('',['L_iron','L_dark'],'lane'),
 ('',['L_wood','L_left','L_side2','L_cavern','L_throne'],'lane'),('',['L_wood','L_right','L_side1'],'lane'),('',['L_right','L_left'],'lane'),('',['L_side1','L_cavern'],'lane'),
]
LABEL_OFF=24
LABEL_POS={'w_edge':(-26,6,'end'),'w_paths':(-26,6,'end'),'b_east':(0,30,'middle'),'e_trail':(0,-26,'middle'),
 'm_57':(0,-30,'middle'),'m_364':(0,36,'middle'),'m_237':(0,-30,'middle'),'m_283':(26,6,'start'),'m_hut':(0,-26,'middle'),'m_land':(0,36,'middle'),'m_213':(0,-30,'middle'),'m_325':(0,-30,'middle'),
 'm_394':(0,36,'middle'),'m_388':(0,-30,'middle'),'m_370':(0,36,'middle'),'m_15':(0,-30,'middle'),'L_dark':(-30,6,'end'),'L_iron':(0,36,'middle'),'L_doors':(-28,6,'end'),'l_south':(0,36,'middle'),'e_camp':(0,34,'middle'),'e_hills':(26,6,'start'),'w_tiger':(0,36,'middle'),'o_alch2':(-26,6,'end'),'w_long':(0,32,'middle'),'p_end':(26,6,'start'),'p_plain':(0,-26,'middle'),'o_cat':(26,6,'start'),'e_wight':(0,-26,'middle'),'o_skirt':(0,-24,'middle'),'c_10':(26,6,'start'),'w_kraken':(0,32,'middle'),'o_farm':(0,34,'middle'),'b_toward':(-26,6,'end'),'c_rocks':(0,-24,'middle')}
WHERE={}
LANDW=16.0; LANDH=29.0
COAST=[(-0.6,-6.8),(16.0,-6.8),(16.0,22.8),(-0.6,22.8)]
LAKES=[[(6.2,17.6),(7.4,17.2),(9.0,17.3),(9.9,17.8),(10.2,18.8),(9.6,19.8),(8.2,20.2),(6.8,20.0),(6.0,19.2)]]
RAVINES=[[(0.4,3.4),(3.0,3.3),(6.0,3.4),(9.0,3.4),(12.0,3.3),(15.6,3.3)]]
REGIONS=[('woods',[(0.0,12.2),(5.6,12.2),(5.6,21.6),(0.0,21.6)]),('hills',[(10.6,14.6),(15.6,14.6),(15.6,21.4),(10.6,21.4)]),
 ('grass',[(3.4,9.0),(10.4,9.0),(10.4,11.9),(3.4,11.9)]),('scrub',[(3.0,4.6),(11.0,4.6),(11.0,8.8),(3.0,8.8)]),
 ('marsh',[(-0.2,-2.8),(3.6,-2.8),(3.6,0.0),(-0.2,0.0)]),('peaks',[(6.8,-6.6),(12.0,-6.6),(12.0,-1.0),(6.8,-1.0)])]
REGION_LABELS=[('Lake Nekros',8.0,18.4,0,'l_south'),('Affen Forest',2.4,21.8,0,'w_edge'),('Pikestaff Plain',4.8,9.7,0,'p_plain'),
 ('Fallow Dale',8.6,12.6,0,'d_dale'),('Marsh Vile',1.0,-2.6,0,'n_marsh'),('Krill Garnash',11.2,-6.2,0,'k_deep')]
INSETS=[(17.0,12.3,31.0,18.8,'The copper mine, underground','m_'),(17.0,4.6,31.0,11.8,'Morgana\u2019s domain','L_')]
EXTENT=[(-1.0,23.2),(31.2,-7.0)]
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

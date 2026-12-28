# Slaves of the Abyss, laid out from the book's own directions. Kallamehr is the walled city of the House of Rangor;
# the Way of Flint runs to its Grand Gate and the palace. The road north runs past villages to the army on the
# northern borders. The road east runs through deserted villages to Hasrah and its Temple of Fourga, then on to
# Gebaan and the Purple Poignard, Mema's village under its rock overhang, and the valley where the silent horde
# advances; Kamadan, a market-town, lies on the way back west. North of the east road the mountains open on a barren
# plain and the shifting forest of Aletheia. The river in the valley runs underground to a gateway to the Abyss.
# The Abyss and the caverns of the underground river are plans beside the map.
TITLE='Slaves of the Abyss'
STYLE='island'
LANDLOCK=True
GRID_PRE=('a_','u_')
U=56
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
# ---------------- Kallamehr
pl('c_palace','The audience-chamber of Lady Carolina',1.0,8.4,'keep',S('start 1 288 174 92 104 264 23 234 182'))
pl('c_gate','The palace gates and their guards',1.0,6.6,'gate',S('67 49 30 210 83 242 387 327 185 150 102'))
pl('c_ante','The antechamber of Dunyazad',2.6,6.6,'chamber',S('310'))
pl('c_quart','The servants\u2019 quarters',3.2,8.0,'hut',S('267 165'))
pl('c_walk','The walkway on the palace walls',3.4,9.4,'fence',S('342 371 117 198 298 71'))
pl('c_keep','The roof of the keep',2.4,10.4,'tower',S('397 94 218 340 25 39 118 84 272'))
pl('c_yard','The palace courtyard',1.0,10.0,'court',S('99 204 151 10 224'))
pl('c_pit','The pit beneath the grille',-0.6,11.0,'pit',S('363 51 303 162 175 378 314 328 64 259 186 197 352 227 240 18 289 126'))
pl('c_cell','A cell',-0.8,9.4,'jail',S('355'))
pl('c_stable','The palace stables',-0.4,7.6,'barn',S('140 359 137 293 276'))
pl('c_fun','The funeral in the courtyard',2.4,11.6,'cross',S('344 43 143 169 110 376 399 320 334 47 74 279 156 384 159 252'))
pl('c_room','The rooming-house',-0.6,5.8,'hutr',S('130'))
pl('c_way','The Way of Flint',1.0,4.6,'mark',S('290 329'))
# ---------------- the road north
pl('n_road','The road north from Kallamehr',1.0,2.6,'mark',S('81 192'))
pl('n_vill','The village with fresh horses',1.0,0.8,'village',S('155'))
pl('n_bundle','The bundle on the road',1.0,-1.0,'skull',S('249 394'))
pl('n_army','The army on the northern borders',1.0,-3.0,'tent',S('301'))
# ---------------- the road east
pl('e_camp','The camp by the road east',4.6,4.4,'camp',S('183 63 367 214 348 46 232 120 311'))
pl('e_hasrah','Hasrah and the Temple of Fourga',6.6,4.4,'temple',S('163 4 15 390 41 364 338 220 56 73 379 353'))
pl('e_tas','Where Tasbadh collapses',8.4,4.0,'person',S('26 88 177 308'))
pl('e_gebaan','Gebaan and the Purple Poignard',10.0,4.4,'tavern',S('121 239 109'))
pl('e_well','The village with the well',11.4,3.2,'well',S('261'))
pl('e_wine','Strangecan\u2019s Wine Emporium',12.6,4.4,'barrel',S('7 349 59 222 142 391 107 297'))
pl('e_house','The house of Enthymesis',13.8,5.4,'redhouse',S('128 244 76 37 172 194 158 270 333 315 2 170 206'))
pl('e_vill2','The second deserted village',15.0,4.4,'village',S('22 91 223'))
pl('e_ridge','The track up the hillside',16.0,5.6,'mark',S('396'))
pl('e_valley','The valley of the horde',17.4,5.0,'peaks',S('95 153 306 113 53 283 16 69'))
pl('e_mema','Mema\u2019s village behind its palisade',18.2,6.6,'fence',S('358 35 125 251'))
pl('e_horde','The hillside above the horde',18.8,3.6,'fortbattle',S('325 70 368 138 171 217 284 199 386 42 11 34'))
pl('e_cave','The cave in the hillside',19.6,2.4,'cave',S('106 144 181'))
pl('e_palan','The palanquin of the Slave Master',20.0,4.8,'tent',S('235 55 255 260 65 324 302 238'))
pl('e_road2','The roads south of Hasrah',7.6,6.4,'mark',S('136 256 287 13 296 373 38 100 281 331'))
pl('e_stock','The stockade by the stream',9.6,7.0,'fence',S('139 66 160 191 347 208 319 86 96 236 385'))
# ---------------- Kamadan
pl('k_inn','The inn at Kamadan',4.6,1.8,'tavern',S('129 44 9 382 278 28 61 304 167 323 392 148 97 361 188 79 262'))
pl('k_street','The streets of Kamadan',4.6,0.2,'mark',S('111 200 341 178 292 246'))
pl('k_barolo','Barolo\u2019s house',6.4,0.2,'whitehouse',S('216 226 375 33 317 19 134'))
# ---------------- the mountains and the shifting forest
pl('m_plain','The barren plain in the mountains',11.6,1.8,'mark',S('5 54 77'))
pl('m_edge','The edge of the forest',11.6,0.2,'bigtree',S('98 356'))
pl('m_left','The glade of the ant-hill',10.0,-1.0,'copse',S('268 300 265 58 211'))
pl('m_right','The narrow path of the Goblins',13.2,-1.0,'copse',S('388 189 166'))
pl('m_maze','The maze of shifting pathways',11.6,-2.4,'copse',S('12 21 32 123 132 213 231 312 321 273 221'))
pl('m_hut','The hut of Aletheia on its spindly legs',11.6,-4.2,'hut',S('366 145 152 29 254 202 229 337 372 50 80 101 350 395 243 176 307 282 114 295'))
pl('m_stream','The fast-flowing stream and the Troll',14.0,-3.0,'river',S('17 147 180 381 233 345 6 207 248 60 269 122'))
pl('m_lake','The blue lake where the forest stood',9.6,0.6,'pond',S('133'))
# ---------------- the underground river (plan)
UX0,UY0=35.0,-5.6
def UU(x,y): return (round(UX0+x*2.2,3),round(UY0+y*1.9,3))
for k,nm,(x,y),kd,ss in [
 ('u_shelf','The rocky shelf',(0,0),'rocks',S('89 24 362')),
 ('u_bars','The barred arch',(2,0),'jail',S('277 127 247 377 332')),
 ('u_grate','The grating and the tunnel of algae',(4,0),'manhole',S('215 187')),
 ('u_fire','The wall of fire and the Murkurons',(0,2),'light',S('157 195 253 173 48 370')),
 ('u_hall','The chamber of sand and treasures',(2,3),'chamber',S('82 72 309 230 343 115 316')),
 ('u_sand','The sands that lead to the Abyss',(4,3),'sand',S('263')),
]:
    pl(k,nm,*UU(x,y),kd,ss)
# ---------------- the Abyss (plan)
AX0,AY0=35.0,3.0
def AA(x,y): return (round(AX0+x*2.2,3),round(AY0+y*2.0,3))
for k,nm,(x,y),kd,ss in [
 ('a_land','Where you fall into the Abyss',(0,0),'stars',S('383 8 87 116 209 193 351 271 393')),
 ('a_mist','The muffled mist',(1.5,1),'mark',S('322')),
 ('a_bowl','The bowl-shaped crater',(0,2.4),'pit',S('3 103 330 228 360 274 190 257 245 154 105 241 318 40 85 112 346 36 168 201 62 305 398')),
 ('a_chariot','The crystal chariot',(1.4,3.6),'cart',S('27 179')),
 ('a_palace','The goblet in the palace of Bythos',(3,4.4),'chamber',S('212 131 45 14 68 90 365 149 225 31 374 389 161 141 78 275 280')),
 ('a_entry','The entry-chamber of the Servants',(4.6,4.4),'roomx',S('354 335 313')),
 ('a_waste','The crystal wastes and the chain',(4.6,3.0),'mark',S('299 266 196 380 108 250 205 119 400 291')),
 ('a_chain','The great chain to the clouds',(3,1),'poles',S('164 294 124 124c 219')),
 ('a_stat','The host of crystal statues',(3.4,2.2),'statue',S('203 52 286 75')),
 ('a_crack','The shattered crystal and the black water',(1.6,2.2),'whirl',S('237 339 93 20 184 146 135 357 3x')),
 ('a_cells','The wall of cells',(4.6,0),'jail',S('336')),
]:
    pl(k,nm,*AA(x,y),kd,ss)
SC=1.5
for _k in list(P):
    if not _k[:2] in ('a_','u_'):
        _v=P[_k]; P[_k]=(_v[0],round(_v[1]*SC,3),round(_v[2]*SC,3),_v[3],_v[4])
WALK_EXITS=[['m_stream','u_shelf'],['e_palan','u_shelf']]
POINTS={}
ROADS=[
 ('',['c_palace','c_gate','c_way'],'road'),('',['c_gate','c_ante'],'lane'),('',['c_ante','c_quart'],'lane'),('',['c_palace','c_quart'],'lane'),
 ('',['c_quart','c_walk','c_keep'],'lane'),('',['c_palace','c_yard'],'lane'),('',['c_yard','c_keep'],'lane'),('',['c_yard','c_pit'],'stair'),
 ('',['c_palace','c_stable'],'lane'),('',['c_stable','c_cell'],'lane'),('',['c_keep','c_fun'],'lane'),('',['c_yard','c_fun'],'lane'),('',['c_gate','c_room'],'lane'),('',['c_room','c_way'],'lane'),
 ('',['c_way','n_road','n_vill','n_bundle','n_army'],'road'),
 ('',['c_way','e_camp','e_hasrah','e_tas','e_gebaan','e_well','e_wine'],'road'),('',['e_wine','e_house'],'lane'),('',['e_wine','e_vill2','e_ridge','e_valley','e_mema'],'road'),
 ('',['e_valley','e_horde'],'path'),('',['e_horde','e_cave'],'path'),('',['e_horde','e_palan'],'path'),('',['e_hasrah','e_road2','e_stock'],'road'),('',['e_stock','e_wine'],'road'),
 ('',['e_camp','k_inn'],'road'),('',['k_inn','k_street','k_barolo'],'lane'),('',['k_street','c_way'],'road'),
 ('',['e_vill2','m_plain'],'path'),('',['e_hasrah','m_plain'],'path'),('',['m_plain','m_edge'],'path'),('',['m_edge','m_left','m_maze'],'path'),('',['m_edge','m_right','m_maze'],'path'),
 ('',['m_maze','m_hut'],'path'),('',['m_hut','m_stream'],'path'),('',['m_stream','m_right'],'path'),('',['m_edge','m_lake'],'path'),('',['m_lake','e_camp'],'path'),
 ('',['u_shelf','u_bars','u_grate'],'lane'),('',['u_shelf','u_fire','u_hall','u_sand'],'lane'),('',['u_grate','u_hall'],'lane'),
 ('',['a_land','a_mist'],'lane'),('',['a_land','a_bowl'],'lane'),('',['a_bowl','a_chariot','a_palace','a_entry'],'lane'),('',['a_entry','a_waste'],'lane'),('',['a_palace','a_waste'],'lane'),
 ('',['a_mist','a_chain','a_cells'],'lane'),('',['a_mist','a_stat'],'lane'),('',['a_mist','a_crack'],'lane'),('',['a_crack','a_bowl'],'lane'),('',['a_stat','a_crack'],'lane'),('',['a_chain','a_stat'],'lane'),
]
LABEL_OFF=24
LABEL_POS={'e_palan':(0,-30,'middle'),'a_entry':(-26,34,'end'),'u_sand':(0,-28,'middle'),'k_inn':(-24,6,'end'),'e_hasrah':(0,-28,'middle'),'c_fun':(0,36,'middle'),'c_cell':(-24,6,'end'),'e_gebaan':(0,36,'middle'),'e_ridge':(0,-26,'middle'),'u_grate':(0,38,'middle'),'u_bars':(0,-28,'middle'),'a_palace':(0,-28,'middle')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALL=[(-1.6,5.2),(3.8,5.2),(3.8,12.4),(-1.6,12.4)]
GATES=[(1.0,5.2)]
LANDW=21.6; LANDH=13.4
COAST=[(-2.4,-4.4),(LANDW,-4.4),(LANDW,LANDH),(-2.4,LANDH)]
RIVERS=[([(14.8,-4.3),(14.6,-2.6),(15.4,-0.2)],0.25),([(20.9,0.9),(21.1,3.6),(20.8,6.4),(21.2,9.2)],0.3)]
REGIONS=[('grass',[(-2.3,-4.3),(LANDW-0.1,-4.3),(LANDW-0.1,LANDH-0.1),(-2.3,LANDH-0.1)]),
 ('woods',[(8.8,-4.3),(15.0,-4.3),(15.0,0.8),(8.8,0.8)]),
 ('hills',[(15.6,0.8),(21.5,0.8),(21.5,6.2),(15.6,6.2)])]
REGION_LABELS=[('Kallamehr',1.0,12.9,0,'c_palace'),('The shifting forest',12.0,-3.6,0,'m_maze'),('To the northern borders',2.4,-4.0,0,'n_army'),('Kamadan',4.6,-0.6,0,'k_inn')]
_s=lambda q:(round(q[0]*SC,3),round(q[1]*SC,3))
WALL=[_s(q) for q in WALL]; GATES=[_s(q) for q in GATES]
LANDW*=SC; LANDH*=SC
COAST=[_s(q) for q in COAST]
RIVERS=[([_s(q) for q in r],w*SC) for r,w in RIVERS]
REGIONS=[(n,[_s(q) for q in pts]) for n,pts in REGIONS]
REGION_LABELS=[(n,round(x*SC,3),round(y*SC,3),a,k) for n,x,y,a,k in REGION_LABELS]
INSETS=[(UU(-0.8,0)[0],UU(0,-0.8)[1],UU(4.8,0)[0],UU(0,3.8)[1],'Beneath the mountain','u_'),(AA(-0.8,0)[0],AA(0,-0.55)[1],AA(5.4,0)[0],AA(0,5.2)[1],'The Abyss','a_')]
EXTENT=[(-3.8,LANDH+0.3),(AA(5.6,0)[0],-6.8)]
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

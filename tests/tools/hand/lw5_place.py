# Shadow on the Sand, laid out from the book's own text and its map of the Empire of Vassagonia, north up.
# Barrakeesh stands on the north coast; Lake Inrahim, a dry salt plain, lies south-east of the city with Chula across the
# causeway to the east; the Dahir Mountains and the Dahir Pass lie to the south-west, the valley of the Koos and the
# mountain town of Ikaresh beyond them to the west, and the Koneshi Mountains and the Tomb of the Majhan far to the south.
# Plans below the map show Barrakeesh, the Baga-darooz sewer, the Grand Palace, Ikaresh and the Tomb of the Majhan.
TITLE='Shadow on the Sand'
STYLE='island'
FLOURISH=False
U=62
PAD=0.6
REACH_LIM=24
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
S=lambda s:[str(x) for x in s.split()]
def group(pre,ox,oy,sx,sy,rows):
    for k,nm,(x,y),kd,ss in rows: pl(pre+k,nm,round(ox+x*sx,3),round(oy+y*sy,3),kd,S(ss))
# ---------------- the Empire of Vassagonia (the main map)
group('o_',0.0,0.0,1.4,1.4,[
 ('sea','Aboard the Vassagonian galley',(13.0,0.0),'ship','start'),
 ('barr','Barrakeesh',(11.0,1.4),'tower','343'),
 ('south','The flight south over Lake Inrahim',(10.6,3.4),'mark','264 315 299 203'),
 ('chula','The causeway to Chula',(13.6,2.4),'mark','244 347 327 271'),
 ('sight','Where you sight the skyship',(11.8,4.4),'mark','221 336 275'),
 ('net','The net beneath the skyship',(12.8,5.4),'mark','374 254 261'),
 ('battle','The battle on the Skyrider',(11.4,6.0),'fortbattle','280 361 213 288 294 399 382 323'),
 ('dark','The night run to the Dahir Pass',(9.4,7.0),'ship','250 312 354 371 232 210 377 339 302 392 283 218 291 364 359 380'),
 ('koos','The Koos',(6.0,6.0),'peaks','300 229 385 251 316 333 258 348 267 330 394 243 306'),
 ('hills','The hills above Ikaresh',(3.6,4.8),'hill','247 337 383'),
 ('cave','The vaxeler\u2019s cave',(2.2,6.0),'cave','235 344 208 321 356 281 270'),
 ('goat','The goatherd\u2019s hut',(3.0,3.6),'hut','241 365 225 211 318'),
 ('sky','Aboard the Skyrider to the tomb',(6.6,9.4),'ship','331 373'),
 ('konesh','The foothills of the Koneshi',(8.4,12.6),'hill','320'),
 ('crater','The crater round the Tomb of the Majhan',(8.4,11.0),'ruin','286 214 239 260 324 303'),
])
# ---------------- Barrakeesh (plan): the harbour is to the north, the Grand Palace to the south
group('b_',25.0,0.0,1.6,1.3,[
 ('harb','The harbour square',(3.0,0.0),'port','1 104 20 125 50 191 82 7'),
 ('water','The harbour water',(0.6,0.8),'water','142 12 134'),
 ('skiff','The covered skiff',(0.6,2.2),'boat','95 56 184 28'),
 ('steps','The steps to the Thieves\u2019 Quarter',(2.4,2.6),'stairs','153'),
 ('court','The courtyard of three exits',(2.4,4.0),'court','42'),
 ('house','The house behind the nail-studded gate',(0.6,4.0),'house','75 24 147 196 61'),
 ('garden','The garden square',(4.0,4.6),'garden','117'),
 ('market','The marketplace by the hall',(0.6,5.4),'plaza','109'),
 ('hall','The hall of mourning',(-0.8,5.4),'temple','32'),
 ('door','A doorway on the harbour',(-0.8,1.8),'door','129'),
 ('street','The street of the black sashes',(2.4,5.6),'shop','169 88'),
 ('plaza','The tree-lined plaza',(2.4,7.0),'plaza','113 53 99 72'),
 ('redeem','The Redeemers\u2019 house',(1.0,7.6),'house','157'),
 ('cellar','The cellar',(1.0,9.0),'jail','16 123 198 141 10'),
 ('tavern','The Hunted Lord tavern',(3.8,7.6),'tavern','188 172'),
 ('alley','The alley of the sewer hole',(5.8,8.4),'manhole','143 183'),
 ('baths','The public baths',(5.8,9.8),'fountain','90 6 41 103 71'),
 ('dead','The Square of the Dead',(5.8,11.0),'skull','54'),
 ('herb','The herb-mistress\u2019s shop',(7.4,11.6),'shop','68 27 154'),
 ('mikarum','The alley through the Mikarum',(5.8,12.4),'alley','179 92 197 160'),
 ('ngate','The north gate of the Grand Palace',(4.4,13.8),'gate','126 19'),
 ('warch','The west arch of the Grand Palace',(7.2,13.8),'gate','79 86 170 119'),
 ('avenue','The avenue under the old bridge',(2.4,13.0),'bridge','49 106 189'),
])
# ---------------- the Baga-darooz (plan)
group('s_',27.0,22.0,2.0,1.4,[
 ('in','The junction of three channels',(2.4,0.0),'sewer','51 173'),
 ('left','The left channel',(0.4,1.4),'sewer','96'),
 ('flies','The tunnel of flies',(0.4,3.0),'sewer','164 139 31'),
 ('hot','The hot west tunnel',(-1.4,2.2),'sewer','135 130 15 151 175'),
 ('straight','The channel straight ahead',(2.4,1.6),'sewer','13 110 187 40'),
 ('cross','Where a wider tunnel crosses',(2.4,3.0),'sewer','17 47'),
 ('westc','The cleaner west channel',(1.6,4.2),'sewer','73'),
 ('vault','The domed sewer-vault',(2.4,4.6),'sewer','128 29 84 121'),
 ('right','The dye channel under the Linen Quarter',(4.4,1.4),'sewer','145'),
 ('grate','The iron grating',(6.0,2.2),'sewer','70'),
 ('chutes','The chutes of green water',(4.4,3.0),'sewer','108'),
 ('walk','The high tunnel with the walkway',(4.4,4.4),'sewer','112 133 64 177'),
 ('upper','The dry chamber above the tunnel',(6.0,4.0),'room','116 43 33 185'),
 ('numb','Where your arm goes numb',(2.4,6.0),'sewer','94 81 166'),
 ('geyser','The mud geyser',(2.4,7.4),'pit','55 77'),
 ('lchim','The left chimney',(1.2,8.6),'shaft','162'),
 ('rchim','The right chimney',(3.6,8.6),'shaft','23 192'),
 ('vent','The tunnel to the baths',(2.4,9.8),'chute','114'),
])
# ---------------- the Grand Palace (plan). The secret passage behind the alcove (148) runs inside the walls, so it
# crosses the way from the armourer's room to the mosaic gallery. The gardens are to the north, the cells below the corridors, the upper palace,
# the arboretum and the marble tower to the south-west, the roof and the Itikar pens above them
group('p_',43.2,0.0,1.6,1.3,[
 ('garden','The palace gardens',(4,0),'garden','137'),
 ('kitchen','The kitchen window',(6.4,0.6),'tavern','66'),
 ('vizu','The door of the Vizu-diar',(2,0.8),'door','37 149'),
 ('apoth','The Imperial Apothecary',(2.4,2.4),'lab','57 2'),
 ('library','The library',(0.6,2.2),'hbooks','100'),
 ('cell','Your prison cell',(12,2.2),'jail','69 85 138 174 163 144 59 4 91 65 165 180 45 120 22 107 63 193 199 39 9 78 102'),
 ('junc','The corridor junction',(12,3.8),'mark','150'),
 ('estairs','The corridor below the barred windows',(13.4,5.2),'stairs','93 155 182 115'),
 ('door','The iron-bound door',(10.4,4.6),'door','122 26 48 34 80 127'),
 ('ante','Before the armoury gates',(10.4,6.2),'gate','159 136 186 178 52'),
 ('armoury','The palace armoury',(9,7.4),'hcrate','140 44 83 181 97 194 35'),
 ('dais','The domed chamber of the dais',(8,9.4),'room','14 131'),
 ('north','The north corridor',(13.4,6.8),'mark','132'),
 ('forge','The forge room',(11.6,7.8),'hfire','195 11 146 190 111 74'),
 ('dressing','The armourer\u2019s room',(11.2,10.0),'room','167'),
 ('mess','The passage by the mess hall',(14.6,8.2),'mark','30 62'),
 ('ledge','The ledge round the tower',(14.6,10.0),'tower','152 5 38 87'),
 ('alcoves','The alcoves of busts',(12.8,10.6),'statue','105 171 148'),
 ('gallery','The mosaic gallery',(12.8,12.4),'mark','158'),
 ('vest','The vestibule of the bronze door',(8,11.8),'door','58 156 8 98 168 118 21 89 46 101 3 76'),
 ('ghall','The Grand Hall',(13.4,0.6),'hall','18'),
 ('arbor1','The arboretum balcony',(3.2,12.0),'garden','67'),
 ('landing','The landing above the lower palace',(3.2,13.6),'stairs','200 201 273 285'),
 ('balcony','The balcony over the lower palace',(5.0,14.4),'mark','238 345'),
 ('arch','The arch',(6.8,13.6),'door','381 368 252'),
 ('stair','The marble stair to the walkway',(3.2,15.4),'stairs','317 338 372 366 277 269'),
 ('corr','The sunlit corridor',(5.0,16.0),'mark','279'),
 ('tower','The marble tower',(8.6,14.6),'tower','396 266 209'),
 ('top','The drum platform at the top of the tower',(10.4,13.8),'tower','322 329 387 205 305'),
 ('guard','The guardroom at the foot of the tower',(10.4,15.6),'room','360 226 297 334 310 341 231 290'),
 ('egarden','The enclosed garden',(8.0,17.2),'garden','215 301 363 259 375 246 234 293'),
 ('arbor','The arboretum',(5.8,18.4),'jungle','220 391 222 242 262 212 349 355 304 249 378 393 255 228 332'),
 ('portal','The vaulted corridor and grand stair',(2.0,16.8),'stairs','352'),
 ('roof','The bell-tower on the roof',(1.6,18.4),'bell','313 282 384 325'),
 ('plank','The gangplank to the landing platform',(1.6,19.8),'platform','295 357 389 236 398 207'),
 ('pen','The Itikar\u2019s pen',(3.2,20.6),'kennel','224 308 319 240 370 287 257 217'),
])
# ---------------- Ikaresh (plan): the east gate and the eagle monolith; north to the Dougga Market, west to the main
# square, south along the Avenue of Eagles
group('i_',2.0,24.0,1.6,1.3,[
 ('eagle','The square of the eagle by the east gate',(6,3),'statue','272 263'),
 ('avenue','The Avenue of Eagles',(6.6,4.4),'mark','342'),
 ('eating','The eating-house',(8.2,5.0),'tavern','296 362 237'),
 ('crone','The alley of the old crone',(6,5.8),'alley','227 265 256 397 307 314 358'),
 ('armour','The Armourers\u2019 Quarter',(4.4,6.6),'shop','388'),
 ('fork','The narrow street to the left',(2.6,7.6),'mark','367'),
 ('main','The main square',(3,3.4),'plaza','216 284 340'),
 ('tavern','The widow\u2019s tavern',(6,1.4),'tavern','376 351 276 326'),
 ('market','The Dougga Market',(4,0.8),'market','202 309 248 328 274'),
 ('street','The street past the stables',(2.4,0.8),'mark','386 346'),
 ('blue','The house with the blue door',(2.4,2.4),'house','292 206'),
])
# ---------------- the Tomb of the Majhan (plan)
group('t_',3.0,39.0,2.6,1.3,[
 ('corr','The long sloping corridor',(0.0,0.0),'hallx','395'),
 ('door','The stone door with the beam of light',(2.0,0.0),'door','233 245 298'),
 ('throne','The chamber of the stone throne',(4.0,0.0),'chamber','289 311 219 278 350 230 253 369 223 379 353 335 204 268 390'),
 ('book','The portal of the Book of the Magnakai',(6.0,0.0),'idol','400'),
])
POINTS={}
import json as _j
_SP=_j.load(open('/tmp/dm/lw5.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A==B or (a,b) in {('124','18'),('89','18'),('163','18'),('10','69'),('205','234'),('205','293'),('305','234'),('305','293'),('357','293')}: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
ROADS=[]
_i=lambda x,y:(round(2.0+x*1.6,3),round(24.0+y*1.3,3))
_p=lambda x,y:(round(43.2+x*1.6,3),round(0.0+y*1.3,3))
POINTS.update({'pq1':_p(7.6,19.8),'pq2':_p(2.6,19.8),'pb':_p(7.2,15.6),'ps1':_p(9.6,10.0),'ps2':_p(10.2,12.0)})
POINTS.update({'if1':_i(0.8,7.6),'if2':_i(0.8,-0.6),'if3':_i(6.8,-0.6)})
CHAIN={('p_egarden','p_portal'):['p_egarden','pq1','pq2','p_portal'],('p_arch','p_egarden'):['p_arch','pb','p_egarden'],('p_arch','p_tower'):['p_arch','pb','p_tower'],('p_corr','p_egarden'):['p_corr','pb','p_egarden'],('p_corr','p_tower'):['p_corr','pb','p_tower'],
 ('b_garden','b_house'):['b_house','b_court','b_garden'],('b_garden','b_steps'):['b_steps','b_court','b_garden'],('b_house','b_steps'):['b_steps','b_court','b_house'],('b_steps','b_street'):['b_steps','b_court','b_street'],('b_house','b_street'):['b_house','b_court','b_street'],
 ('i_crone','i_main'):['i_crone','i_eagle','i_main'],('i_crone','i_tavern'):['i_crone','i_eagle','i_tavern'],('i_eating','i_tavern'):['i_eating','i_avenue','i_eagle','i_tavern'],
 ('i_fork','i_main'):['i_fork','i_armour','i_main'],('i_fork','i_tavern'):['i_fork','if1','if2','if3','i_tavern']}
for a,b in sorted(_IN):
    if (a,b) in CHAIN: ROADS.append(('',CHAIN[(a,b)],'lane')); continue
    ROADS.append(('',[a,b],'road' if a.startswith('o_') else 'lane'))
JUMPS={('124','18'),('89','18'),('163','18'),('10','69'),('205','234'),('205','293'),('305','234'),('305','293'),('357','293')}
FORCE_JUMPS=JUMPS
WALK_EXITS=[list(x) for x in sorted(_EX)]
_o=lambda x,y:(round(x*1.4,3),round(y*1.4,3))
COAST=[(-1.0,-1.0),(20.6,-1.0),(20.6,19.6),(-1.0,19.6)]
LANDLOCK=True
ISLES=[]
LAKES=[]
RIVERS=[]
RAVINES=[]
REGIONS=[('sand',[_o(-0.6,1.0),_o(14.4,1.0),_o(14.4,13.6),_o(-0.6,13.6)]),
 ('ice',[_o(10.0,2.4),_o(13.0,2.2),_o(13.0,4.8),_o(10.0,5.0)]),
 ('peaks',[_o(6.8,1.8),_o(9.6,1.8),_o(9.8,6.2),_o(6.8,6.6)]),
 ('peaks',[_o(9.6,12.0),_o(13.6,12.8),_o(13.6,14.0),_o(9.6,13.6)])]
REGION_LABELS=[('Lake Inrahim',_o(11.6,2.8)[0],_o(11.6,2.8)[1],0,'o_south'),('The Dahir Mountains',_o(8.2,3.0)[0],_o(8.2,3.0)[1],0,'o_koos'),('The Dry Main',_o(3.4,11.2)[0],_o(3.4,11.2)[1],0,'o_sky'),('The Koneshi Mountains',_o(11.8,13.8)[0],_o(11.8,13.8)[1],0,'o_konesh')]
LABEL_OFF=24
LABEL_POS={'s_chutes':(-18,5,'end'),'b_hall':(-22,5,'end'),'b_market':(0,30,'middle')}
EXTENT=[(70.4,42.0)]
_TT={'b_':'Barrakeesh','s_':'The Baga-darooz','p_':'The Grand Palace','i_':'Ikaresh','t_':'The Tomb of the Majhan'}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]; _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-2.4,2),round(min(_ys)-1.7,2),round(max(_xs)+2.4,2),round(max(_ys)+1.3,2),_t,_p_))
GRID_PRE=('s_','p_','t_')
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
def build_secs(key):
    import json
    S_=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4]] for k,v in P.items()}
    return secs
if __name__=='__main__':
    build_secs('lw5')

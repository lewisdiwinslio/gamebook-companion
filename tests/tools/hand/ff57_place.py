# Magehunter, laid out from the book's own text, north up. Mencius's spell drops you on a mountain ledge high above a
# river; the summit is above you and a saddle with a scorpion's cave lies along the mountainside. The river runs south
# past the mud-brick village to a walled town with onion-topped towers; Khasim's cave is in a sheltered valley in the hills
# to the west, with the crag of the great bird and the flying ship's ledge to the north-west. A road runs from the town
# south-west to the coast and on to Kallamehr, the city on the sea cliff; the beach, the ruins and the bay lie east of it.
# Snow-capped mountains with their pass and inn lie north-east. Below the hills a tunnel runs from a hidden opening to the
# Dark Elves' cells and out to a hollow tree near Kallamehr. The Margrave's castle, the town, Kallamehr and its Rangor
# Tower, and the tale Al-Haddar tells are plans beside the map.
TITLE='Magehunter'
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
# ---------------- the strange land (the main map)
group('o_',0.0,0.0,1.4,1.4,[
 ('summit','The mountain top',(13.0,-1.4),'rocks','395 388 250 139 271 152'),
 ('ledge','The mountain ledge where you arrive',(13.6,1.0),'boulder','290 20 107 363 379 219 67 75 132 345 200 9 146 358 257 336 175 187 276 37 96 369 313 149 163 310 224 32 103 342 65 69'),
 ('saddle','The scorpion’s cave on the saddle',(11.0,0.0),'cave','229 63 181 12 191 212 332 280'),
 ('river','The riverbank below the ledge',(14.6,3.4),'river','245 18 128 283 296 123 15 350 140 195 366 68'),
 ('village','The mud-brick village',(11.6,5.0),'village','4 206 242'),
 ('cave','Khasim’s cave in the sheltered valley',(7.0,3.6),'cave','52 58 302 81 99 324 262 341 48 180 367 396 133 266 61 188 353 7 237 330 155 391 86 299 384 327 125 236 104 355 71 265 24 203 253 92 398 221 183 308 362 154 269 127 171 288 16 126 196 176 150'),
 ('hill','The hilltop where the bird strikes',(4.4,1.6),'hill','118 352 3'),
 ('nest','The nest on the mountain crag',(2.0,0.2),'fly','120 11 94 278'),
 ('shipledge','The ledge where the flying ship moors',(4.0,-1.4),'ship','164 328 201 111 239 291 46 300 207 50 368'),
 ('trap','Face to face with the wild-eyed ragamuffin',(6.6,-2.2),'stars','333'),
 ('sky','In the claws of the great bird',(1.8,3.8),'sail','251 60'),
 ('carpet','On the flying carpet',(5.0,7.6),'sail','56 227 93 21 223 192 235 238 303 209 72'),
 ('mountains','The snow-capped mountains',(18.6,-2.4),'rocks','357 172 277'),
 ('inn','The inn in the mountain pass',(21.0,-1.0),'inn','82 117 295'),
 ('pass','The mountain villages on the way down',(22.0,3.0),'village','365'),
 ('opening','The hidden opening under the stone',(8.4,6.8),'cave','97 142 281'),
 ('camp','The night camp in the hills',(9.6,5.6),'camp','28 53 160 307 258 321 84'),
 ('fork','The fork in the tunnel',(7.4,8.4),'hallx','173 230 389 329'),
 ('cells','The row of barred cells',(5.8,9.0),'jail','49 273 62 109 17 240 26'),
 ('chamber','The underground chamber of the Dark Elves',(5.0,10.8),'cave','179 344'),
 ('road','The road to the coast',(8.6,12.2),'road','76 211 399 156 168 249 80 374'),
 ('hilltown','The hill outside the town',(9.4,9.2),'hill','25'),
 ('outside','Outside the town walls',(10.6,7.4),'path','231 135 274 334 143 377'),
 ('night','The open country towards the sea',(11.6,12.4),'glen','393 263 178 216 286 5 243 346 215 380'),
 ('ruins','The ruins by the sea',(13.0,15.0),'ruin','285 38 157 144 375 30 311 14'),
 ('beach','The sandy beach',(11.0,17.0),'shore','264 90 10 359 340 314'),
 ('cliffs','The cliffs along the bay',(13.6,17.8),'rocks','64 287 114'),
 ('town','The walled town',(12.2,8.8),'gate','40 159 110'),
 ('kallamehr','Kallamehr on the sea cliff',(1.6,15.0),'gate','100 348 57'),
 ('promontory','The promontory at the end of the bay',(8.0,16.6),'hill','220 27'),
])
# ---------------- the Margrave's castle (plan)
group('m_',-9.0,-1.0,1.6,1.3,[
 ('hall','The great hall',(1.0,0.0),'hhall','start 1 234 400'),
 ('stair','The stair to the dungeons',(1.0,1.2),'stairs','87'),
 ('cell','Mencius’s cell',(1.0,2.4),'jail','166 290x 34 214 260 309 101'),
 ('room','Your room in the castle',(2.6,0.0),'house','320 347 43 113'),
])
# ---------------- the town (plan)
group('t_',38.0,-1.0,1.5,1.2,[
 ('streets','The streets of the town',(1.6,1.2),'square','198 130 6 318 259 232 108 385 204 102 41 390 218'),
 ('tavern','The tavern',(0.2,1.2),'inn','293 189 55 89 322 22 255 315 372 161 387 246 169 73 137 226 360 210 317 147'),
 ('healer','The healer’s house',(0.2,2.4),'house','2 298 381'),
 ('market','The market',(3.0,1.2),'shop','248 272 35 338 184 105 116 193 304'),
 ('room','The room where you live for a week',(3.0,2.4),'house','16x'),
 ('alley','A quiet back-alley',(1.6,3.4),'alley','78'),
])
# ---------------- Kallamehr (plan)
group('k_',38.0,9.0,1.5,1.2,[
 ('streets','The streets of Kallamehr',(2.0,1.2),'square','199x 205 241 8 74 136 233 323 31 119 370 194 33 275 383 373 208'),
 ('lodging','Your lodging',(3.8,0.2),'house','170 261 319 106'),
 ('market','The marketplace',(3.6,1.2),'shop','267 252 349'),
 ('bazaar','The bazaar of tents',(5.8,2.0),'tent','364 145 343 134 177 59'),
 ('cellar','The Spider Mage’s cellar',(6.4,3.6),'chamber','51 339 44'),
 ('docks','Al-Fakik’s hut by the docks',(0.2,2.2),'hut','256 83 112 301 39 386'),
 ('arena','The arena',(0.2,3.6),'arena','394 165'),
 ('haddar','Al-Haddar’s house by the west gate',(0.4,0.4),'whitehouse','182 158 244 397 151'),
 ('palace','The palace',(3.6,5.0),'bighouse','47 162 351 148 279 23 292 197 153 284 356 167 325 121'),
 ('bath','The bath-house',(5.0,5.0),'house','335'),
 ('steps','The steps of the Rangor Tower',(2.0,2.4),'stairs','98 13 213 77 376 95 382 217 326'),
 ('hall','The great hall of the Rangor Tower',(2.0,3.6),'hhall','199 138 305 36 129 85 225 297 42 337 312 361 306 45 270 79 190 247'),
 ('top','The chamber at the top of the tower',(2.0,4.8),'roomx','392 185 66 19 141 289 29 331 124 174 202 88 186 268 378 70 222 91 131'),
])
# ---------------- the tale Al-Haddar tells (plan)
group('a_',-9.0,8.0,1.6,1.3,[
 ('forest','The forest where Jaddar hunts Al-Azrad',(1.0,0.0),'copse','54 294 282'),
 ('tower','The Omnipresent Tower of the tale',(1.0,1.3),'tower','371 228 354 115 254'),
 ('prince','The foolish prince’s land',(2.6,0.6),'house','316 122'),
])
POINTS={}
L=lambda pre,pairs:[('',[pre+a,pre+b],'lane') for a,b in pairs]
R=lambda pre,pairs,k='road':[('',[pre+a,pre+b],k) for a,b in pairs]
ROADS=[]
ROADS+=R('o_',[('ledge','summit'),('summit','saddle'),('ledge','river'),('river','village'),('village','cave'),('cave','hill'),('hill','sky'),('hill','nest'),('nest','shipledge'),('shipledge','trap'),('summit','mountains'),('mountains','inn'),('inn','pass'),('village','camp'),('camp','opening'),('opening','fork'),('fork','cells'),('cells','chamber'),('river','outside'),('outside','town'),('town','hilltown'),('hilltown','road'),('road','kallamehr'),('chamber','kallamehr'),('town','night'),('night','ruins'),('ruins','beach'),('beach','cliffs'),('beach','promontory'),('promontory','kallamehr'),('cave','carpet')],'path')
ROADS+=L('m_',[('hall','stair'),('stair','cell'),('hall','room')])
ROADS+=L('t_',[('streets','tavern'),('tavern','healer'),('streets','market'),('market','room'),('streets','alley')])
ROADS+=L('k_',[('streets','lodging'),('streets','market'),('market','bazaar'),('bazaar','cellar'),('streets','docks'),('docks','arena'),('streets','haddar'),('streets','steps'),('steps','hall'),('hall','top'),('streets','palace'),('palace','bath')])
ROADS+=L('a_',[('forest','tower'),('forest','prince')])
import json as _j
_SP=_j.load(open('/tmp/dm/ff57.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
JUMPS={('365','100'),('114','100'),('368','100'),('93','100'),('46','300'),('239','300')}
_EX=set()
for a,b in _SP['edges']:
    if (a,b) in JUMPS or a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
WALK_EXITS=[list(x) for x in sorted(_EX)]
FORCE_JUMPS=JUMPS
COAST=[(-0.84, -5.32), (19.6, -5.88), (37.8, -5.32), (38.36, 11.2), (36.4, 24.64), (25.2, 28.0), (14.0, 26.88), (7.0, 24.64), (2.8, 22.96), (-1.12, 16.8)]
LANDLOCK=False
ISLES=[]; LAKES=[]; RIVERS=[([(24.36, -0.84), (22.68, 2.24), (22.4, 6.44), (20.72, 11.2), (21.28, 16.8), (22.12, 22.4), (23.24, 27.72)],0.3)]
REGIONS=[('hills',[(0.56, -4.48), (13.44, -4.76), (13.72, 7.0), (0.84, 8.4)]),('mountains',[(24.92, -5.04), (35.84, -4.76), (35.84, 1.96), (25.48, 1.68)])]
REGION_LABELS=[('The hills',3.0,7.6,0,'o_cave'),('Snow-capped mountains',31.0,1.4,0,'o_mountains')]
LABEL_OFF=24
LABEL_POS={'k_cellar':(0,30,'middle'),'k_lodging':(0,-24,'middle'),'k_docks':(-24,4,'end'),'k_arena':(-24,4,'end'),'k_hall':(24,4,'start'),'k_top':(24,4,'start'),'k_palace':(0,30,'middle'),'k_bath':(0,30,'middle'),'k_steps':(-24,4,'end')}
_TT={'m_':'The Margrave’s castle','t_':'The walled town','k_':'Kallamehr and the Rangor Tower','a_':'The tale Al-Haddar tells'}
INSETS=[]
for _p,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p)]; _ys=[v[2] for k,v in P.items() if k.startswith(_p)]
    INSETS.append((round(min(_xs)-2.6,2),round(min(_ys)-1.7,2),round(max(_xs)+3.6,2),round(max(_ys)+1.3,2),_t,_p))
GRID_PRE=('m_','k_')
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
if __name__=='__main__':
    build_secs('ff57')

# Castle of Lost Souls, laid out from the book's own text, north up.
# Lynton is a market town: the Four Leaf Clover inn stands just off the market square, with its beer garden behind;
# Hrothgar's house is close to the town centre, the Faze mansion in its own grounds, a weaponsmith on the way to the
# town gate, and the fete just outside the south gate. The journey runs west (towards the setting sun): over the
# fields to a river and its toll bridge, along a ridge above a valley with the idol of Lurgai (a shrine on the far
# side of the valley), then the road to the Mungo Hills, with the convent off it and Garl's hut high on a ridge.
# Between two hills the lion; then the fork where one trail goes down to the Swamps of Bosh and the other to
# Dragonbreath Canyon. Across the moors of Bosh to the Castle of Lost Souls. Plans show the town, the castle's
# ground floor and dungeon, its first floor, and the inner castle with the tower.
TITLE='Castle of Lost Souls'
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
POINTS={}
group('o_',0.0,0.0,1.0,1.0,[
 ('gates','The gates of the Castle of Lost Souls',(3.0,5.0),'keep','108'),
 ('path','The green path through the swamp',(7.4,7.6),'track','242'),
 ('chon','The barren moors of the Chonchons',(12.0,9.6),'marsh','84 283 253 3 245 274 78 222'),
 ('storm','The burrow in the moor',(13.6,1.6),'hole','91 232 194 98 267'),
 ('view','Within sight of the castle',(17.6,5.2),'marsh','79 138 55 9 69 62 65 7'),
 ('camp','The camp on the high ground',(21.6,7.6),'camp','60 280 210 178 66'),
 ('moor','The misty moors of Bosh',(25.4,4.6),'marsh','217 262 115 158 34 30 221'),
 ('fork','The fork in the trail',(29.4,6.0),'sign','24 90'),
 ('canyon','The trail to Dragonbreath Canyon',(28.6,11.6),'rift','202'),
 ('lion','Between two hills',(33.6,6.4),'pass','132 22 67 229 173 167 255'),
 ('ledge','The ledge in the ridge',(37.4,4.2),'rocks','296'),
 ('hut','Garl\u2019s hut on the ridge',(38.6,0.8),'hut','146 285 188 149 35 295 281 95 76'),
 ('stream','The fisherman\u2019s stream',(37.6,10.0),'pondsm','252 177 151'),
 ('foot','The edge of the Mungo Hills',(41.6,3.4),'hills','92'),
 ('convent','The convent of the Sisters of Pure Adoration',(42.4,12.2),'temple','195 102 40 306'),
 ('road','The road where the robbers strike',(45.6,6.8),'track','301 297 291 28 128 59 198 233 184 219 223 189'),
 ('shrine','The shrine of the saint\u2019s urn',(53.4,13.0),'temple','144 82 61 243 244'),
 ('idol','The idol of Lurgai in the valley',(49.5,9.8),'idol','191 212 239 260'),
 ('ridge','The ridge path above the valley',(52.6,6.6),'hill','6'),
 ('bridge','The toll bridge',(57.0,6.6),'bridge','72 11 13 230 143 141 236'),
])
# ---------------- Lynton
group('t_',64.6,0.4,1.45,1.45,[
 ('woods','The woods outside the town',(-1.2,1.2),'woods','286 86 175 105'),
 ('garden','The beer garden',(3.0,0.2),'garden','227 294'),
 ('inn','The Four Leaf Clover',(3.0,2.2),'inn','1 190 110 39 106 259 270 161 54 57 145 56 97 131 209 246 87 157 213 117 176 155 224 278 42 256 287 164 154'),
 ('market','The market square',(4.4,4.6),'plaza','273 37 171'),
 ('smith','The weaponsmith\u2019s by the town gate',(0.0,4.6),'shop','205 148'),
 ('hroth','Hrothgar\u2019s house',(7.0,3.4),'house','152'),
 ('mansion','The Faze mansion',(7.5,0.6),'bighouse','47 269'),
 ('joust','The tournament field',(9.4,7.0),'arena','36 185 50 261 49 74 174 15'),
 ('ring','The cock fight',(4.4,8.0),'ring','124 77 99 247'),
 ('conj','The conjurer',(7.2,9.4),'person','129 68 225'),
 ('cvans','Among the caravans',(4.8,11.0),'cart','140 109 193 237'),
 ('beer','The beer tent',(7.4,12.4),'tent','118 58'),
 ('gayl','Gypsy Gayl\u2019s caravan',(2.0,12.0),'cart','12 52 162 263 21 119 75 14 208'),
])
# ---------------- the castle: ground floor and dungeon
group('g_',46.0,24.4,2.2,2.2,[
 ('hall','The candlelit entrance hall',(2.0,0.0),'hhall','23'),
 ('torch','The room of the pine torch',(6.0,0.0),'room','73 111 241'),
 ('cell','The dungeon of the chained man',(6.0,3.6),'hcells','120 307 292 150 277'),
])
# ---------------- the castle: first floor, the inner castle and the tower
group('c_',2.6,21.0,1.5,1.5,[
 ('land','The first-floor landing',(0.0,3.0),'stairs','103'),
 ('low','The low door',(0.0,0.4),'door','284'),
 ('eye','The room of the one-eyed man',(0.0,-2.2),'roomx','199 166 196 133 235 201'),
 ('corr','The lamplit corridor',(3.4,3.0),'hdark','27 17 134'),
 ('lib','Luther\u2019s library',(3.4,0.2),'hbooks','180 10 169 275 88'),
 ('dank','The dank passage',(5.4,5.8),'hdark','264 251'),
 ('cobra','The chamber of the demon mask',(2.6,6.6),'hbox','298 31 248 165 123 250 94 226 304 214 186 127'),
 ('crypt','The crypt',(8.4,6.6),'casket','168 203 19 289'),
 ('gloom','The gloomy chambers',(8.4,9.6),'hdark','234'),
 ('gall','The curtained gallery',(5.4,9.0),'hhall','44 96 136 308 26 258 38 81 238'),
 ('tun','The winding tunnels',(5.4,12.0),'hdark','220'),
 ('corner','The corner of the corridor',(7.4,3.0),'door','135'),
 ('hex','The hexagonal room',(7.4,0.2),'room','48 16 112 231'),
 ('arrows','The door of the arrows',(10.6,3.0),'doorx','192'),
 ('maze','The mirror maze',(13.8,3.0),'hmirror','153 4 25 43 51 64 70 93 107 121 130 170 179 197 249 271'),
 ('oak','The oak-panelled room of the pit',(17.4,1.4),'pitx','299 156 302'),
 ('sword','The corridor of the hanging sword',(17.4,4.8),'hdark','2 207 254'),
 ('bat','The room behind the bat door',(17.4,8.4),'hfire','113 228'),
 ('twist','The twisting passage',(13.4,11.0),'hdark','187'),
 ('three','The landing of the three doors',(12.0,15.0),'stairs','147 200 272 5'),
 ('green','The vaulted green room',(9.2,16.8),'roomx','279'),
 ('pool','The circular room of the pool',(12.0,18.4),'poolx','101 114 142 266 305 85 33 116 8 216 215 182 159 126'),
 ('kitch','The kitchen',(15.4,15.0),'hkitchen','300 183 53 163 71'),
 ('larder','The larder',(15.4,12.2),'hpantry','63'),
 ('dine','The dining hall',(18.8,16.6),'htable','240 290 211'),
 ('ice','The frozen ballroom',(22.2,16.6),'ice','276 18 41 125 20 89 83 265 100 32 181 104 160 139 268 29 218'),
 ('top','The top of the tower',(22.2,12.4),'tower','288 45 206 46 204 282 257 172 303 293 137 122 80 309'),
])
JUMPS={('111','120'),('192','153'),('271','299')}
FORCE_JUMPS=JUMPS
import json as _j
_SP=_j.load(open('/tmp/dm/gd6.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W or (a,b) in JUMPS: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
CHAIN={}
CH_={('t_garden','t_ring'):['t_garden','t_inn','t_market','t_ring'],('t_inn','t_ring'):['t_inn','t_market','t_ring'],
 ('t_gayl','t_inn'):['t_gayl','t_market','t_inn'],('t_mansion','t_smith'):['t_mansion','t_market','t_smith'],
 ('t_garden','t_market'):['t_garden','t_inn','t_market'],('o_road','o_shrine'):['o_shrine','o_idol','o_road'],
 ('c_green','c_pool'):['c_pool','c_three','c_green'],('c_kitch','c_pool'):['c_pool','c_three','c_kitch'],
 ('c_dine','c_larder'):['c_larder','c_kitch','c_dine'],('c_arrows','c_hex'):['c_hex','c_corner','c_arrows'],('c_corr','c_eye'):['c_eye','c_low','c_land','c_corr'],
 ('c_corr','c_low'):['c_low','c_land','c_corr'],('c_crypt','c_gall'):['c_crypt','c_dank','c_gall']}
for a,b in sorted(_IN):
    if (a,b) in CH_: CHAIN[(a,b)]=CH_[(a,b)]
ROADS=[]
for a,b in sorted(_IN):
    k='road' if a.startswith('o_') or a.startswith('t_') else 'lane'
    ROADS.append(('',CHAIN.get((a,b),[a,b]),k))
WALK_EXITS=[list(x) for x in sorted(_EX)]
COAST=[(-1.0,-1.0),(81.2,-1.0),(81.2,51.2),(-1.0,51.2)]
LANDLOCK=True
ISLES=[]
LAKES=[]
RIVERS=[([(55.4,-0.8),(55.0,3.0),(55.6,6.6),(55.0,10.0),(55.8,15.6)],0.35),([(35.2,15.6),(36.4,12.6),(38.4,10.8),(40.0,8.6),(40.4,6.4)],0.15)]
RAVINES=[]
REGIONS=[('marsh',[(-0.8,-0.8),(27.6,-0.8),(27.6,15.6),(-0.8,15.6)]),('hills',[(27.6,-0.8),(44.0,-0.8),(44.0,15.6),(27.6,15.6)]),('valley',[(48.0,8.8),(54.6,8.8),(54.6,15.6),(46.0,15.6)])]
REGION_LABELS=[('The Swamps of Bosh',8.0,13.6,0,'o_chon'),('The Mungo Hills',32.0,13.8,0,'o_lion'),('The valley',51.0,14.4,0,'o_idol')]
LABEL_OFF=24
LABEL_POS={}
EXTENT=[(80.2,50.6)]
_TT={'t_':'Lynton','g_':'The castle: ground floor and dungeon','c_':'The castle: upper floors and the tower'}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-(4.6 if _p_=='g_' else 2.2),2),round(min(_ys)-(2.8 if _p_=='g_' else 1.6),2),round(max(_xs)+2.4,2),round(max(_ys)+(2.2 if _p_=='g_' else 1.3),2),_t,_p_))
GRID_PRE=('g_','c_','c_')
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
if __name__=='__main__':
    build_secs('gd6')
    print('places',len(P),'inside',len(_IN),'exits',len(_EX))
    for e in sorted(_EX): print(' exit',e)

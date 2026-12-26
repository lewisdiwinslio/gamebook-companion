# Curse of the Pharaoh, laid out from the book's own text, north up.
# The city of Arkos lies at the edge of the desert of Khem; its bazaar square has Ahmed's stall, the gambling den
# and the inn, and the steep streets lead up to the house of Gabbad. Two days into the Lost Quarter a rocky gorge
# opens, with an oasis to the left of it; beyond it an avenue of sphinxes leads to a small pyramid with a low shrine
# in front of it, and behind that a great hill of sand: the pyramid tomb of Kharphut the Mighty. Plans show the
# city, the tunnels under the hill, and the halls of the pyramid.
TITLE='Curse of the Pharaoh'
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
 ('gate','The gates of Arkos',(24.0,3.0),'gate','46 219'),
 ('edge','The edge of the desert',(21.0,7.0),'sand','134 112'),
 ('dunes','The moonlit dunes',(12.0,9.0),'dunes','37 20 182 39 116 272 237'),
 ('cottage','The lonely mud cottage',(7.0,6.0),'hut','232 170'),
 ('caravan','The nomads\u2019 dune',(19.5,29.4),'dunes','282 99'),
 ('trek','The old man\u2019s trail',(8.0,13.6),'track','88 298 2 202'),
 ('mouth','The mouth of the rocky gorge',(19.0,15.0),'rocks','139 164 4'),
 ('gorge','The rocky gorge of bones',(16.0,19.4),'pass','36 77 125 23 230 293 196 294 109 142 284 11 68'),
 ('oasis','The oasis',(26.0,17.4),'pond','158 97 83 5 107 115'),
 ('avenue','The avenue of sphinxes',(14.0,25.4),'statue','56 76 264 250 82 130 205 61 118 34 113 31 14 236 32 98 280 7 233 91 6 92 275'),
 ('shrine','The shrine before the small pyramid',(10.0,28.4),'temple','12 35 50 176 180 110 155 140 49 104 15'),
 ('slope','The slope of the great sand hill',(6.0,30.6),'dunes','168 276'),
 ('top','The top of the great sand hill',(2.6,33.0),'peak','301'),
])
# ---------------- Arkos
group('c_',30.0,1.6,1.5,1.5,[
 ('bazaar','The bazaar square',(4.0,4.0),'plaza','1 48 114 253 10 119 144 55 285 126 183 178 38 19 259 210 96 190'),
 ('stall','Ahmed\u2019s Emporium',(0.6,2.0),'shop','65'),
 ('den','The gambling den',(0.6,6.0),'tavern','218 127 187'),
 ('inn','The inn',(7.4,6.4),'inn','123 81 133 143 217 121 87'),
 ('steps','The steep steps',(7.4,1.6),'stairs','33 195'),
 ('house','Gabbad\u2019s house',(11.0,0.0),'house','199 105 59 297'),
 ('wall','The wall of Gabbad\u2019s house',(11.0,4.0),'wall','28 42 3 67 24'),
 ('court','Gabbad\u2019s courtyard',(14.4,2.0),'court','63 128 191 300'),
 ('assn','The assassins\u2019 room',(11.0,7.6),'roomx','16 26 120 102'),
])
# ---------------- the tunnels under the hill
group('u_',30.0,20.6,1.5,1.5,[
 ('vault','The granite vault',(0.0,0.0),'hdark','283 9'),
 ('alc','The corridor of alcoves',(3.4,0.0),'hstore','279 235 268 172'),
 ('rob','The bend of the tomb robbers',(6.8,0.0),'hdark','145 227 234 160'),
 ('plinth','The sunlit room of the plinth',(10.2,0.0),'hfood','179 74 228 117 51 152 146 251 169'),
 ('paint','The painted passage',(13.6,0.0),'hdark','84 161 166'),
 ('treas','The treasure room behind the wall',(13.6,-2.8),'hbox','296 71 201 291 185'),
 ('niche','The niches of the gods',(13.6,3.2),'statue','193 58 132'),
 ('lake','The underground lake',(13.6,6.6),'water','209 60 207 214 215 212 80 174'),
 ('cross','The cross passage',(13.6,9.8),'hdark','249'),
 ('flute','The dead end of the flute player',(9.6,9.8),'bones','257 94 73 141 148 171 287 286 266 211 223 247'),
 ('dark','The dark corridor',(17.4,9.8),'hdark','238 131 57 273'),
 ('mirror','The dark mirror',(21.0,9.8),'hmirror','274 281 224'),
 ('hall','The rectangular hall',(21.0,6.4),'hhall','25 106'),
 ('mroom','The hall of the Mirror Warrior',(24.0,4.4),'roomx','252 136'),
])
# ---------------- the pyramid of Kharphut
group('p_',71.7,5.6,1.5,1.5,[
 ('sand','The chamber of blown sand',(0.0,16.0),'sand','129 157 137 41'),
 ('mum','The room of the mummy cases',(0.0,19.0),'casket','290 151 13'),
 ('bos','The shrine of the demon Bos',(2.0,13.0),'haltar','124 138 69 189 86 241 27 292 173 255 289 248 288 256'),
 ('eagle','The chamber of the eagle door',(6.0,18.0),'doorx','271'),
 ('staff','The room of the hovering staff',(6.0,15.0),'hbox','262 267 52 206 295'),
 ('stat','The room of little statues',(9.0,15.0),'statue','159 225 254 45 213 135 263 18 269 30 239 226 101 204 244 246 216 122'),
 ('ban','The banqueting hall',(12.0,14.0),'htable','66 265 203 198 181'),
 ('pool','The bathroom of the green pool',(12.0,11.0),'water','62 22'),
 ('asps','The hall of asps',(8.0,11.0),'hhall','147 21 177 153 188'),
 ('ramp','The ramp to the platform',(8.0,8.0),'stairs','200 277 100 8 231 175 93 258 184 156 220 150 95'),
 ('boul','The corridor of the boulder',(8.0,5.0),'hdark','240 43 89 208 44 229'),
 ('mus','The room of the ghostly flutes',(12.0,8.0),'roomx','85 75 163 243 54 167'),
 ('gamb','The room of the skeletal gambler',(4.0,8.0),'bones','197 72 162 194 108 260 47 261 278'),
 ('j90','The junction by the skull door',(12.0,5.0),'cross','90 17'),
 ('j192','The junction of the Pharaoh\u2019s symbol',(4.0,5.0),'cross','192 29'),
 ('throne','The throne room of the Pharaoh',(8.0,2.0),'haltar','186 222 270 79'),
 ('right','The corridor of the giant worm',(11.0,0.4),'hdark','70 154 78 299 40'),
 ('left','The corridor of the giant beetle',(5.0,0.4),'hdark','149 53 64 111'),
 ('secret','The secret passage',(8.0,-0.2),'hdark','103'),
 ('tomb','The tomb chamber of Kharphut',(8.0,-2.4),'casket','242 165 221 245'),
])
JUMPS={('4','56'),('190','214'),('58','288'),('132','147'),('248','225'),('173','225'),('301','301')}
FORCE_JUMPS=JUMPS
import json as _j
_SP=_j.load(open('/tmp/dm/gd5.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W or (a,b) in JUMPS: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
CHAIN={}
CH_={('o_avenue','o_mouth'):['o_mouth','o_gorge','o_avenue'],('o_gorge','o_shrine'):['o_gorge','o_avenue','o_shrine'],
 ('c_inn','c_stall'):['c_stall','c_bazaar','c_inn'],('c_den','c_stall'):['c_stall','c_bazaar','c_den'],('p_ramp','p_throne'):['p_ramp','p_boul','p_throne']}
for a,b in sorted(_IN):
    if (a,b) in CH_: CHAIN[(a,b)]=CH_[(a,b)]
ROADS=[]
for a,b in sorted(_IN):
    k='road' if a.startswith('o_') else 'lane'
    ROADS.append(('',CHAIN.get((a,b),[a,b]),k))
WALK_EXITS=[list(x) for x in sorted(_EX)]
COAST=[(-1.0,-1.0),(96.0,-1.0),(96.0,38.6),(-1.0,38.6)]
LANDLOCK=True
ISLES=[]
LAKES=[]
RIVERS=[]
RAVINES=[]
REGIONS=[('sand',[(-0.8,-0.8),(27.4,-0.8),(27.4,37.6),(-0.8,37.6)])]
REGION_LABELS=[('The Lost Quarter',6.0,19.0,0,'o_trek'),('The desert of Khem',21.0,33.6,0,'o_oasis')]
LABEL_OFF=24
LABEL_POS={}
EXTENT=[(95.0,38.0)]
_TT={'c_':'The city of Arkos','u_':'The tunnels under the hill','p_':'The pyramid of Kharphut the Mighty'}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-2.2,2),round(min(_ys)-1.6,2),round(max(_xs)+2.4,2),round(max(_ys)+1.3,2),_t,_p_))
GRID_PRE=('u_','p_')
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
    build_secs('gd5')
    print('places',len(P),'inside',len(_IN),'exits',len(_EX))
    for e in sorted(_EX): print(' exit',e)

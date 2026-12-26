# The Eye of the Dragon, laid out from the book's own text, north up.
# You walk in over the tidal flats from the east to the city gates of Thalios and the plaza beyond them, where the
# Temple of Swords stands. West of the plaza a warren of narrow streets leads to the quadrangle of the Amber
# Pantechnicon, with ruined buildings on its north side; the Avenue of Sphinxes runs south from it, past the mansion
# at its northern end, to a submerged plaza with the Arena on its left. Beyond the Arena a roofed passage leads to the
# Palatine Bridge, the only link to the Consul's Palace (south-west of the plaza). South of the plaza the Bridge of
# Blue Skulls crosses to the island and the Citadel of Conundrums; from the island's western shore the Palace lies
# across a hundred metres of bay, with a sandbank joining the far shore. The Vault of Heroes stands on a promontory
# further west. Plans show the mansion, the Pantechnicon and the building north of it, the Temple of Swords, the
# Citadel and the Palace's towers.
TITLE='The Eye of the Dragon'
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
def pt(name,x,y): POINTS[name]=(x,y)
# ---------------- the ruins of Thalios
group('o_',0.0,0.0,1.0,1.0,[
 ('gates','The city gates',(32.0,13.0),'gate','1 31 227 282 207 75 29 305 53 196 182 126'),
 ('plaza','The plaza by the Temple of Swords',(26.0,13.0),'plaza','48 268 274'),
 ('streets','The warren of narrow streets',(20.0,9.6),'alley','258 165 21 112 200 218 273 294 243 85'),
 ('quad','The quadrangle of the Amber Pantechnicon',(13.0,5.6),'square','144 170 54 147 60 5 239 133 257'),
 ('avn','The north end of the Avenue of Sphinxes',(13.0,10.4),'statue','304'),
 ('sphinx','The Avenue of Sphinxes',(13.0,15.4),'statue','120 205 255 28 158'),
 ('end','The steps down to the submerged plaza',(13.0,20.2),'stairs','210'),
 ('arena','The Arena',(17.6,22.6),'arena','12 2 178 203 94 283 173 190 272 49 136 66 206 290 249 40'),
 ('passage','The roofed passage to the bridge',(11.6,26.6),'alley','240 254 279'),
 ('palatine','The Palatine Bridge',(9.4,31.4),'bridge','284 33 10 64 309 8 44'),
 ('palace','The courtyard of the Consul\u2019s Palace',(8.2,34.8),'court','128 62 264 89 114'),
 ('bbs','The Bridge of Blue Skulls',(26.0,22.0),'bridge','108 130 217 115'),
 ('cit','The forecourt of the Citadel of Conundrums',(27.4,26.4),'keep','41'),
 ('shore','The western shore of the island',(21.4,28.4),'shore','20 179 148 281 46 100 204 151 7 9 22 70 50 97'),
 ('jetty','The sunken jetty',(21.0,35.0),'jetty','72 220 183'),
 ('bay','Out on the bay',(17.2,34.2),'boat','109 95 185 169 74 131 87'),
 ('sand','The sandbank below the Palace',(14.4,36.8),'sand','25 156 11 142'),
 ('vault','The Vault of Heroes',(3.0,39.4),'temple','180 68 34 289 78 263 212 237 154 248 86 175'),
])
# ---------------- the mansion at the head of the Avenue
group('m_',38.0,1.4,1.55,1.55,[
 ('breach','The breach in the garden wall',(0.0,12.0),'wall','223 140 117'),
 ('garden','The garden and the bronze statue',(4.0,11.6),'garden','300 61 73 299 260 83'),
 ('hall','The entrance hall',(4.0,8.2),'hhall','216 88 107 152 256 4'),
 ('land','The landing',(1.6,6.0),'stairs','99'),
 ('glooms','The Gloomviles\u2019 pentacle',(-0.4,3.8),'stars','84 193 297 56 163 42 235 15 77 267 118 159 226'),
 ('trap','The room of the steel trap',(3.6,3.8),'roomx','238'),
 ('pass','The passage of the skeleton',(-0.4,1.4),'hdark','208 32'),
 ('dark','The hall of darkness',(3.0,-0.2),'hdark','132 27 19 47 287 187 301 155'),
 ('alcove','The alcove of the shell bowl',(6.4,-0.2),'hbox','259'),
 ('jars','The room of the alabaster jars',(-0.4,-1.6),'hstore','171 247'),
 ('pit','The pit spanned by a plank',(8.4,7.2),'pitx','135 17 143 52 111 134 153 222'),
 ('gallery','The gallery of the Dungeon Devil',(11.0,4.6),'hmirror','43 26 292 245 119'),
 ('cellar','The flooded cellar',(7.0,10.2),'water','211 209 24 129 110 125 150 298 271 234 253 82'),
 ('court','The half-drowned inner courtyard',(10.4,10.2),'court','3'),
])
# ---------------- the Amber Pantechnicon and the ruined building north of it
group('p_',38.0,24.4,1.55,1.55,[
 ('hall','The hall of the Pantechnicon',(3.0,10.0),'hhall','192 293 202 307 265 141 302 58 124 229 184 278 39 59 116'),
 ('chute','The frictionless chute',(6.6,8.6),'slide','214 244 280 189'),
 ('cell','The dusty vaults under the north side',(6.6,6.0),'hstore','38'),
 ('room','The ground floor of the ruin',(6.6,4.0),'roomx','103 241'),
 ('roof','The roof and the parapet',(6.6,1.4),'roomx','79 296 186 306'),
 ('crystal','The block of dark crystal',(9.6,-0.6),'crystal','37 90 201 149 104 233 195 167 276'),
 ('fall','The hall of the toppling pillar',(3.0,-0.2),'hhall','181 164 166 146 275 215'),
 ('balc','Lord Mantiss\u2019s balcony and treasure room',(12.0,2.6),'hbox','105 221 197 232 266 177 291 231 122 236 71 123 23 250'),
])
# ---------------- the Temple of Swords, beside the plaza
group('o_',0.0,0.0,1.0,1.0,[
 ('tcourt','The bamboo courtyard of the Temple of Swords',(26.0,9.2),'garden','18'),
 ('thall','The hall of the armored idol',(26.0,5.8),'temple','36 295 106'),
 ('tpass','The passage behind the grating',(29.4,4.6),'hdark','91 270 45 157 139 224'),
 ('tround','The round chamber of the shield',(32.4,4.6),'hbox','303 69'),
])
# ---------------- the Citadel of Conundrums
group('c_',62.0,1.4,1.55,1.55,[
 ('hall','The entrance hall',(3.0,8.4),'hhall','102 225 93'),
 ('door','The purple door with the glyph',(6.0,8.4),'doorx','96 16 65 246 262'),
 ('chu','Chu\u2019s grotto',(6.0,5.8),'water','81 63 121 161 6 261 286 145 188 213 199 67 57 80'),
 ('gal','The gallery of the hovering crystal',(9.4,8.4),'hhall','288'),
 ('glad','The chamber beyond the archways',(9.4,5.6),'roomx','176 230'),
 ('blood','The room of blood',(9.4,3.0),'hdark','162'),
 ('tun','The maze of tunnels',(6.0,1.4),'hdark','252 92 14 191 98 174 285 113 138 127 251 172 76 30 269'),
 ('bones','The rooms of bones',(2.6,1.4),'bones','160 308'),
 ('stair','The foot of the staircase',(0.0,3.8),'stairs','219'),
 ('salt','The salt-crusted room',(0.0,6.6),'roomx','51 137'),
])
# ---------------- the Consul's Palace
group('q_',62.6,27.0,1.55,1.55,[
 ('hall','The great hall',(3.4,6.4),'hhall','242'),
 ('tower','The west tower',(0.0,3.6),'tower','168 194'),
 ('giru','Master Giru\u2019s room',(0.0,0.6),'roomx','228 277 198 35 55'),
 ('south','The corridors to the south tower',(6.8,3.6),'hdark','101'),
])
# flights, falls and magic: drawn as jumps
JUMPS={('198','180'),('35','68'),('226','53'),('15','226')}
FORCE_JUMPS=JUMPS
import json as _j
_SP=_j.load(open('/tmp/dm/gd4.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W or (a,b) in JUMPS: continue
    A,B=_W[a],_W[b]
    if A==B: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
CHAIN={}
UP=['m_pass','m_glooms','m_land','m_hall']
for a,b in sorted(_IN):
    if 'm_hall' in (a,b) and ({a,b}-{'m_hall'}) <= {'m_pass','m_dark','m_jars','m_alcove'}:
        x=list({a,b}-{'m_hall'})[0]; r=({'m_dark':['m_dark'],'m_jars':['m_jars'],'m_alcove':['m_alcove','m_dark'],'m_pass':[]}[x])+UP
        CHAIN[(a,b)]=r if r[0]==a else list(reversed(r))
TW={'o_thall':['o_thall'],'o_tpass':['o_tpass','o_thall'],'o_tround':['o_tround','o_tpass','o_thall']}
for a,b in sorted(_IN):
    x=({a,b}-{'o_plaza'})
    if 'o_plaza' in (a,b) and x<= set(TW):
        r=TW[list(x)[0]]+['o_tcourt','o_plaza']; CHAIN[(a,b)]=r if r[0]==a else list(reversed(r))
    x=({a,b}-{'o_tcourt'})
    if 'o_tcourt' in (a,b) and x<= {'o_tpass','o_tround'}:
        r=TW[list(x)[0]]+['o_tcourt']; CHAIN[(a,b)]=r if r[0]==a else list(reversed(r))
    if {a,b}=={'o_tround','o_thall'}: CHAIN[(a,b)]=['o_thall','o_tpass','o_tround'] if a=='o_thall' else ['o_tround','o_tpass','o_thall']
    if {a,b}=={'m_alcove','m_jars'}: CHAIN[(a,b)]=['m_alcove','m_dark','m_pass','m_jars'] if a=='m_alcove' else ['m_jars','m_pass','m_dark','m_alcove']
    if {a,b}=={'m_dark','m_jars'}: CHAIN[(a,b)]=['m_dark','m_pass','m_jars'] if a=='m_dark' else ['m_jars','m_pass','m_dark']
ROADS=[]
SAIL={('o_bay','o_jetty'),('o_bay','o_shore'),('o_bay','o_sand'),('o_sand','o_shore'),('o_palace','o_shore')}
for a,b in sorted(_IN):
    k='road' if a.startswith('o_') else 'lane'
    if (a,b) in SAIL or (b,a) in SAIL: k='sail'
    ROADS.append(('',CHAIN.get((a,b),[a,b]),k))
WALK_EXITS=[list(x) for x in sorted(_EX)]
COAST=[(-1.0,-1.0),(81.0,-1.0),(81.0,42.6),(-1.0,42.6)]
LANDLOCK=True
ISLES=[]
LAKES=[[(-1.2,42.8),(-1.2,40.6),(0.6,41.0),(5.0,41.0),(6.0,38.6),(13.2,38.4),(13.8,33.4),(14.4,29.8),(16.6,28.8),(19.0,29.6),(19.4,33.0),(19.8,38.4),(81.2,38.4),(81.2,42.8)]]
RIVERS=[([(-0.6,31.0),(4.0,31.4),(9.0,31.0),(14.6,30.2)],0.4),([(19.0,22.4),(23.0,22.2),(28.0,21.8),(33.6,22.2),(35.8,22.0)],0.35)]
RAVINES=[]
REGIONS=[('sand',[(33.4,-0.6),(35.8,-0.6),(35.8,21.0),(33.4,21.0)])]
REGION_LABELS=[('The tidal flats',34.6,6.0,90,'o_gates'),('The bay',16.6,35.6,0,'o_bay'),('The sea',27.0,40.6,0,'o_jetty'),('The island',29.6,30.6,0,'o_cit')]
LABEL_OFF=24
LABEL_POS={}
EXTENT=[(81.0,42.0)]
_TT={'m_':'The mansion','p_':'The Amber Pantechnicon and the ruin north of it','c_':'The Citadel of Conundrums','q_':'The Consul\u2019s Palace'}
INSETS=[]
for _p_,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p_)]
    _ys=[v[2] for k,v in P.items() if k.startswith(_p_)]
    INSETS.append((round(min(_xs)-2.2,2),round(min(_ys)-1.6,2),round(max(_xs)+2.4,2),round(max(_ys)+1.3,2),_t,_p_))
GRID_PRE=('m_','p_','c_','q_')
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
    build_secs('gd4')
    print('places',len(P),'inside',len(_IN),'exits',len(_EX))
    for e in sorted(_EX): print(' exit',e)

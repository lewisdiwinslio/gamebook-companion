# The Chasm of Doom, laid out from the book's own text and its map of Southern Sommerlund, north up.
# The Ruanon Pike runs south from Holmgard through the Pass of Moytura and across the Wildlands ("Raider's Road")
# to a junction whose signpost points south to Ruanon and east to Eshnar. South of the junction the highway enters
# the forested valley of the Ruanon Forest: a burnt-out wagon marks where a hill track goes east to an old mine, and
# the highway goes on to the Ruanon Bridge over the River Xane. Upstream (west) the bandits fish; downstream (east)
# stand a boathouse and an escape shaft into the Maaken Mines. Ruanon lies in the western foothills of the Maaken
# Range; the old highway runs south from it through the forest and the fields to the ruined city of Maaken on the brink
# of Maakengorge. Plans below the map show Eshnar, Ruanon under siege, the Maaken Mines and the buried temple of Maaken.
TITLE='The Chasm of Doom'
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
# ---------------- Southern Sommerlund (the main map)
group('o_',0.0,0.0,1.3,1.3,[
 ('holm','Holmgard',(2.0,0.0),'tower','start'),
 ('pass','The Pass of Moytura',(4.4,2.0),'hill','1'),
 ('hut','The hut under the crag',(2.0,3.4),'hut','160 84 205 306'),
 ('players','The players’ wagons on the Pike',(5.2,3.6),'camp','273 37'),
 ('playcamp','The camp with the troubadours',(6.4,4.4),'camp','182 58 222 110 332 165 319 13'),
 ('rdcamp','Your camp beside the Pike',(3.6,5.0),'camp','126 247'),
 ('temple','The ruined temple',(2.0,6.6),'temple','25 290 44 102 78 149 19 188 339 233 312'),
 ('tavern','The fortified coaching tavern',(5.4,6.4),'inn','171 63 259 95 195 239 266 324 114 196 295 217 345'),
 ('storm','The night ride through the storm',(3.6,7.6),'mark','141'),
 ('horde','Where the bandit horde is sighted',(5.2,8.8),'hill','253 135 72'),
 ('fortbattle','The battle on the plain',(6.2,9.8),'fortbattle','30 176 284 89 7'),
 ('split','The halt after the bandits turn west',(3.0,9.8),'mark','211 154'),
 ('ridge','The ridge of the carrion crows',(2.2,11.0),'hill','51 227 328'),
 ('junc','The highway junction',(4.4,12.0),'sign','120'),
 ('eshnar','Eshnar',(9.0,12.0),'village','92'),
 ('eforest','The wooded hills behind Eshnar',(10.4,13.2),'copse','123 169'),
 ('emine','The mine in the steep valley',(10.6,14.8),'shaft','315'),
 ('edge','The edge of the forested valley',(3.6,13.4),'copse','33 74 139 206'),
 ('wood','The forest east of the highway',(6.0,13.8),'copse','226 21'),
 ('wagon','The burnt-out wagon at the junction',(5.0,14.6),'ruin','38 80 337 6 191 82 251 330'),
 ('ambush','The ambush on the highway',(3.6,16.0),'mark','175'),
 ('htrack','The hill track east',(6.4,15.2),'hill','293 15 264 18'),
 ('mine','The old mine in the hills',(8.2,15.6),'shaft','134 150 91 288 164 299 121 52 187'),
 ('bridge','The Ruanon Bridge',(4.4,17.6),'bridge','297'),
 ('upriver','The fishing terraces upstream',(2.0,17.4),'river','113 14 316 166 146'),
 ('rapids','The rapids of the Xane',(1.6,18.8),'river','31 329'),
 ('bank','The river bank where you are washed up',(7.0,19.6),'river','272'),
 ('oldmine','The disused mine in the foothills',(8.2,21.0),'shaft','79'),
 ('boat','The boathouse',(6.4,17.4),'hut','232 252 68 213 180'),
 ('downriver','The river bank downstream',(8.2,17.4),'river','130'),
 ('eshaft','The escape shaft',(9.4,18.4),'shaft','331'),
 ('gantry','The gantry above the ore heap',(1.4,21.6),'shaft','161 27 144 294 286'),
 ('hills','The western foothills above the mines',(1.6,23.0),'hill','2'),
 ('copse','The copse at the edge of the plain',(2.8,24.0),'copse','200 45 133 265 17'),
 ('plain','The plain before Ruanon',(4.2,24.6),'fortbattle','307 36 155 277 225 20 300 181'),
 ('ruanon','Ruanon',(5.6,24.0),'tower','341'),
 ('southrd','The old highway south of Ruanon',(5.6,25.8),'mark','140'),
 ('rwood','The forest right of the highway',(4.4,27.0),'copse','70'),
 ('lwood','The forest left of the highway',(6.8,27.0),'copse','314'),
 ('cabin','The log cabin in the woods',(8.2,27.6),'hut','53 109 347'),
 ('wedge','The forest edge above the village fields',(6.8,28.4),'copse','258'),
 ('fields','The fields of tall crops',(5.6,29.4),'stones','159 49 305'),
 ('stream','The stream on the wooded ridge',(5.6,30.6),'pond','204'),
 ('maaken','The ruined city of Maaken',(5.6,31.8),'ruin','142 183 198'),
])
# ---------------- Eshnar (plan)
group('e_',20.0,2.0,1.6,1.4,[
 ('street','The street of Eshnar',(1.0,1.0),'mark','210'),
 ('tav','The Pick and Shovel tavern',(0.0,2.4),'inn','132 287 75 192 16'),
 ('paddock','The paddock and stables',(2.4,2.4),'barn','301 106 236'),
 ('gate','The way out of town',(1.0,3.8),'gate','67 242 263 278 292'),
])
# ---------------- Ruanon under siege (plan)
group('r_',21.0,11.0,1.6,1.4,[
 ('tower','The watchtower',(2.0,0.0),'tower','116 318 279 57 327'),
 ('stairs','The landing of the arrow slits',(3.4,0.0),'mark','24 238 207 218 336'),
 ('roof','The watchtower roof',(4.8,0.0),'tower','223 77 128 98 103 10'),
 ('door','Before the watchtower door',(3.4,2.0),'gate','310 107'),
 ('barr','The barricade',(0.4,1.8),'wall','289 59 193 260 311 3 62 148 137 12'),
 ('wagon','The overturned wagon',(-0.6,4.2),'mark','5 86 255 186 66 243'),
 ('breach','The breach blown in the barricade',(2.4,5.0),'fortbattle','124 333 209 220 344 111 43 262 90 163'),
 ('cask','The water cask',(2.2,3.3),'mark','249 153 323 39 174'),
])
# ---------------- the Maaken Mines (plan). The tunnels run at many depths and cannot all be drawn flat: the secret
# tunnel from the upper level (346) to the whittling guard's bridge passes over the tunnel from the tunnel under repair to
# the fork, and the passage from the unfinished tunnel down to the rope bridge passes under the whittling guard's tunnel to the portcullis.
group('m_',20.0,22.0,1.25,1.15,[
 ('mound','The fallen roof in the old mine',(16.4,7.8),'rocks','248'),
 ('254','The chamber with the rotten floor',(15.4,9.4),'chamber','254 326'),
 ('156','The ladder shaft',(14.4,8.0),'chamber','156 212'),
 ('worm','The oval chamber of the Stoneworm',(11.8,8.0),'beast','41 276 88 26 321'),
 ('241','The shingle bank under the low cavern',(16.4,11.0),'river','241'),
 ('101','The cavern of the underground river',(14.6,11.0),'river','101'),
 ('squid','The crossing of the black river',(12.8,11.0),'river','343 194 234 47 61 304 136 216 313 96 189 340 334'),
 ('far','The far bank of the black river',(12.8,9.2),'river','32'),
 ('grotto','The grotto with the stone steps',(14.6,12.8),'river','115 8'),
 ('fall','The waterfall',(17.0,12.6),'river','240 94 158'),
 ('slag','The slag-heap and service tunnel',(15.8,14.0),'chamber','219 167'),
 ('well','The well chamber',(12.4,14.0),'well','151 320 197 76 268 118 308 127 178 245 64'),
 ('170','The passage above the spiral stairs',(10.2,12.8),'chamber','170'),
 ('221','The hall of the chasm and the stone doors',(8.6,12.0),'bridge','221 50 184 202 267 237'),
 ('228','The hall of casks',(8.8,14.0),'chamber','228 23 105 285 71'),
 ('282','The trapped passage',(7.0,14.0),'chamber','282'),
 ('257','The small room with the chest',(6.0,12.6),'chamber','257 302 131'),
 ('346','The secret tunnel',(10.8,11.0),'chamber','346'),
 ('83','The lower passage',(9.0,10.2),'chamber','83'),
 ('315','The junction inside the valley mine',(17.0,5.4),'chamber','48 269'),
 ('hut','The chamber of the miners’ hut',(14.6,3.8),'hut','145 322 162'),
 ('fungi','The tunnel of pink fungi',(15.2,5.4),'chamber','54 4 65 201 298 214 46 281'),
 ('117','The rickety bridge over the subsidence',(13.2,6.0),'bridge','117 22 99 256 157'),
 ('rift','The rift bridged with planks',(13.0,4.2),'bridge','129'),
 ('309','The great hall of ramps',(11.2,5.0),'chamber','309 138 152'),
 ('81','The tunnel under repair',(9.8,5.8),'chamber','81 173 143 275 179 230'),
 ('split','Where the tunnel divides in two',(7.6,6.2),'chamber','87 224 60'),
 ('208','The dead end',(8.6,8.2),'chamber','208'),
 ('244','The torchlit junction',(9.6,3.4),'chamber','244 250'),
 ('11','The unfinished tunnel',(7.0,1.2),'chamber','11 97 190'),
 ('335','The shaft bridge of the whittling guard',(7.6,3.2),'bridge','335 35 317 147 231 280'),
 ('199','The shaft bridge with the rope',(6.0,6.6),'bridge','199 56 69 203 108 28 125 261 271 9 104 112 303 42'),
 ('348','The portcullis tunnel',(4.2,6.6),'chamber','348'),
 ('185','The long tunnel to the gallery',(2.4,7.2),'chamber','185'),
 ('40','The gallery of ore wagons',(2.0,5.0),'chamber','40 349'),
 ('291','The bandits’ map room',(1.8,3.2),'chamber','291 172 93'),
 ('55','The wagon tunnel',(0.0,5.0),'chamber','55'),
])
# ---------------- the buried temple of Maaken (plan)
group('t_',20.0,42.0,1.6,1.4,[
 ('chamber','The vault under the marble stairs',(0.0,0.0),'chamber','270 29 246 168 34 85'),
 ('crypt','The crypt corridor',(2.4,0.0),'chamber','229 338'),
 ('junc','The junction under the steps',(1.2,1.4),'chamber','235'),
 ('cavern','The torchlit cavern',(0.0,2.6),'chamber','177'),
 ('balc','The low balcony over the temple',(2.4,2.6),'chamber','100'),
 ('altar','The temple of Maaken',(2.4,4.0),'temple','215 119 296 122 274 73 283 325 350'),
])
POINTS={}
import json as _j
_SP=_j.load(open('/tmp/dm/lw4.spec.json'))
_W={s:k for k,v in P.items() for s in v[4]}
_IN=set(); _EX=set()
for a,b in _SP['edges']:
    if a not in _W or b not in _W: continue
    A,B=_W[a],_W[b]
    if A==B or (a,b) in {('31','272'),('146','272'),('342','219')}: continue
    if A[:2]!=B[:2]: _EX.add(tuple(sorted((A,B))))
    else: _IN.add(tuple(sorted((A,B))))
_o=lambda x,y:(round(x*1.3,3),round(y*1.3,3))
# the Ruanon Pike: Holmgard to the Ruanon Bridge
PIKE=[('pk0',(2.6,0.6)),('pk1',(4.4,2.0)),('pk2',(4.4,3.6)),('pk3',(4.4,5.0)),('pk4',(4.4,6.4)),('pk5',(4.4,7.6)),('pk6',(4.4,8.8)),('pk7',(4.4,9.8)),('pk8',(4.4,11.0)),('pk9',(4.4,12.0)),('pk10',(4.4,13.4)),('pk11',(4.4,14.8)),('pk12',(4.4,16.0)),('pk13',(4.4,17.6))]
for k,(x,y) in PIKE: POINTS[k]=_o(x,y)
_PK=[k for k,_ in PIKE]
ATT={'o_holm':'pk0','o_pass':'pk1','o_players':'pk2','o_hut':'pk1','o_playcamp':'pk2','o_rdcamp':'pk3','o_temple':'pk4','o_tavern':'pk4','o_storm':'pk5','o_horde':'pk6','o_battle':'pk7','o_split':'pk7','o_ridge':'pk8','o_junc':'pk9','o_eshnar':'pk9','o_edge':'pk10','o_wagon':'pk11','o_ambush':'pk12','o_bridge':'pk13'}
def _via(a,b):
    i,j=_PK.index(ATT[a]),_PK.index(ATT[b]); seg=_PK[i:j+1] if i<=j else _PK[j:i+1][::-1]
    ch=[a]+[p for p in seg if p not in (a,b)]+[b]
    return ch
# places that sit on the Pike itself are joined straight to it
ROADS=[]
_done=set()
for a,b in sorted(_IN):
    if a in ATT and b in ATT:
        ROADS.append(('',_via(a,b),'road')); _done.add((a,b))
CHAIN={('r_barr','r_roof'):['r_roof','r_stairs','r_door','r_barr'],('o_edge','o_htrack'):['o_edge','pk10','pk11','o_htrack'],('o_edge','o_wood'):['o_edge','pk10','o_wood'],('o_mine','o_wagon'):['o_wagon','o_htrack','o_mine'],('o_boat','o_upriver'):['o_upriver','o_bridge','o_boat']}

_m=lambda x,y:(round(20.0+x*1.25,3),round(22.0+y*1.15,3))
POINTS.update({'mf1':_m(17.8,6.2),'mf2':_m(18.2,0.2),'mf3':_m(3.4,0.2),'mf4':_m(3.4,4.2),'ms1':_m(15.8,15.0),'ms2':_m(1.0,15.0),'ms3':_m(1.0,8.0),'mp1':_m(10.9,9.4)})
CHAIN.update({('m_185','m_fungi'):['m_fungi','mf1','mf2','mf3','mf4','m_185'],('m_40','m_fungi'):['m_fungi','mf1','mf2','mf3','mf4','m_40'],
 ('m_185','m_slag'):['m_slag','ms1','ms2','ms3','m_185'],('m_309','m_far'):['m_far','mp1','m_309']})
for a,b in sorted(_IN):
    if (a,b) in _done: continue
    if (a,b) in CHAIN: ROADS.append(('',CHAIN[(a,b)],'lane')); continue
    ROADS.append(('',[a,b],'road' if a.startswith('o_') else 'lane'))
JUMPS={('31','272'),('146','272'),('342','219')}
FORCE_JUMPS=JUMPS
COAST=[(-1.0,-1.0),(16.6,-1.0),(16.6,43.4),(-1.0,43.4)]
LANDLOCK=True
ISLES=[]
LAKES=[]
# the River Xane, flowing east under the Ruanon Bridge
RIVERS=[([_o(0.2,18.6),_o(1.6,18.8),_o(2.6,17.9),_o(4.4,17.6),_o(6.4,17.9),_o(8.2,17.9),_o(10.0,19.2),_o(12.0,19.8)],0.25)]
RAVINES=[[_o(2.6,33.0),_o(4.6,33.2),_o(6.6,33.0),_o(8.8,33.3),_o(10.8,33.0)]]
REGIONS=[('scrub',[_o(0.6,4.6),_o(8.0,4.6),_o(8.0,11.4),_o(0.6,11.4)]),
 ('woods',[_o(1.0,12.8),_o(9.0,12.8),_o(9.0,21.0),_o(1.0,21.0)]),
 ('peaks',[_o(8.6,19.6),_o(12.0,19.6),_o(12.0,24.0),_o(8.6,24.0)]),
 ('hills',[_o(0.0,21.0),_o(3.0,21.0),_o(3.0,23.6),_o(0.0,23.6)]),
 ('woods',[_o(3.4,25.0),_o(9.0,25.0),_o(9.0,28.8),_o(3.4,28.8)])]
REGION_LABELS=[('The Wildlands',_o(6.6,10.6)[0],_o(6.6,10.6)[1],0,'o_battle'),('The Ruanon Forest',_o(1.4,15.4)[0],_o(1.4,15.4)[1],0,'o_wagon'),('The Maaken Range',_o(10.6,23.4)[0],_o(10.6,23.4)[1],0,'o_eshaft'),('Maakengorge',_o(8.4,33.9)[0],_o(8.4,33.9)[1],0,'o_maaken')]
LABEL_OFF=24
LABEL_POS={'e_tav':(-26,5,'end'),'r_stairs':(0,-22,'middle'),'m_81':(16,-14,'start'),'m_split':(0,-20,'middle'),'m_worm':(-18,-12,'end'),'m_far':(0,30,'middle'),'m_282':(-20,5,'end'),'m_228':(20,5,'start')}
EXTENT=[(39.6,49.6)]
_TT={'e_':'Eshnar','r_':'Ruanon under siege','m_':'The Maaken Mines','t_':'The buried temple of Maaken'}
INSETS=[]
for _p,_t in _TT.items():
    _xs=[v[1] for k,v in P.items() if k.startswith(_p)]; _ys=[v[2] for k,v in P.items() if k.startswith(_p)]
    INSETS.append((round(min(_xs)-2.4,2),round(min(_ys)-1.7,2),round(max(_xs)+2.4,2),round(max(_ys)+1.3,2),_t,_p))
GRID_PRE=('m_','t_')
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALK_EXITS=[list(x) for x in sorted(_EX)]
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
if __name__=='__main__':
    build_secs('lw4')

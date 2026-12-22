# City of Thieves: Port Blacksand, laid out from the book's own directions.
# The main gate is in the south wall. Just inside, Key Street runs west, Market Street north and Clock Street east.
# Key Street turns right (north) past the arrow ambush and the red house, then right again (east) back to the
# four-way junction where it meets Market Street and becomes Clock Street; Clock Street does the same on the east side
# (a left turn north past the big houses, then a left turn west past the flower shop and the jeweller).
# Market Street runs north past the herbalist (left), the Spotted Dog (right) and the house with the kennel (left)
# to the junction, then on into the market square. A street runs north out of the square to Singing Bridge over
# Catfish River, with Nicodemus's hut beneath it. Across the bridge Bridge Street ends at a junction:
# Harbour Street west to the Black Lobster and the quayside, where it turns north along the shore to Clog Street and
# on to the great iron anchor; Candle Street east past the skull door to a dead end at the Bays' wall.
# Clog Street runs east past the candle-maker and Ben Borryman to a junction: Tower Street north (it turns right under
# an iron bridge) and Stable Street east, which turns north past the Serpent Queen's white house, the stables and the
# public gardens to Mill Street along the north wall. Mill Street runs west past the tattooist's lane and the Trolls
# to the North Gate at Goose Street. Outside, the road runs north through woods and fields to Zanbar Bone's tower.
TITLE='Port Blacksand'
U=92
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
# --- the main gate and the jail
pl('gate','The main gate',0.0,6.75,'gate',['start',1,33,49,10,311,212,130,291,381,261,202,69,276,109,267,41,355])
pl('jail','The dungeon cells',1.55,5.25,'jail',[151,29,143,230,306,157,351,54])
pl('g74','Inside the gate',0.0,4.4,'cross',[74])
# --- Key Street (west loop)
pl('k95','',-2.0,4.4,'cross',[95])
pl('lock','J. B. Wraggins, Locksmith',-2.0,4.95,'keyshop',[224,66,236,57,360,123,218])
pl('k300','The arrow ambush',-4.0,4.4,'person',[300,137,347])
pl('k327','',-4.0,3.55,'cross',[327])
pl('girl','The little girl\'s house',-3.3,3.55,'house',[126])
pl('k112','',-4.0,2.45,'cross',[164,112])
pl('red','The red house',-4.75,2.45,'redhouse',[154,13,273,80,392,186,387,215,315,8,132])
pl('k334','Town guards',-4.0,1.5,'cross',[334,255,99,285])
pl('boots','The old boots',-2.2,0.6,'cross',[227,362])
pl('cross','',0.0,0.6,'cross',[103,196,304])
# --- Market Street
pl('m116','Market Street',0.0,3.6,'cross',[116])
pl('herb','The herbalist',-0.8,3.6,'store',[250,183,342,289,5,371,83,322,366,101,167])
pl('m93','Market Street',0.0,2.85,'cross',[93])
pl('dog','The Spotted Dog',0.85,2.85,'tavern',[62,136,270,26,173,206,22,198,190,38])
pl('m296','The two thieves',0.0,2.15,'person',[296,147,338])
pl('m105','Market Street',0.0,1.4,'cross',[105])
pl('kennel','The house with the kennel',-0.85,1.4,'kennel',[64,353,309,97,181,389,159,278,175,209,43,204,373,107,128,340,149,19,60,349,192,258,318,47,313,81,243])
# --- Clock Street (east loop)
pl('c17','The man in the gutter',1.9,4.4,'person',[17,331,86,45,376,194])
pl('c161','Clock Street turns north',4.0,4.4,'cross',[161])
pl('ogre','The big house',3.25,3.5,'bighouse',[245,178,264,121,140,357,71,324,89])
pl('c282','The boy with the barrel',4.0,2.6,'barrel',[282,119,233])
pl('c247','',4.0,0.6,'cross',[247,384])
pl('alley','The Dwarfs\' alley',3.6,1.35,'alley',[221,134])
pl('c396','Clock Street',2.55,0.6,'cross',[396])
pl('pipe','Mrs Pipe\'s flowers',2.55,1.25,'store',[145,293])
pl('c24','Clock Street',1.0,0.6,'cross',[24])
pl('jewel','The jeweller',1.0,1.25,'store',[336,36,302,240,345,170,114])
# --- the market square and Singing Bridge
pl('square','The market square',0.0,-0.55,'square',[148,287,3,37,398,378,52,200])
pl('tent','Madame Star',1.0,-1.05,'tent',[394,368])
pl('b117','',0.0,-1.75,'cross',[117])
pl('derelict','The derelict house',-0.8,-1.75,'house',[188,253,15,75,298])
pl('bridge','Singing Bridge',0.0,-2.6,'bridge',[31,364])
pl('nico','Nicodemus',0.75,-2.95,'hut',[329])
# --- Harbour Street
pl('h91','The beggar',-1.4,-3.6,'person',[91,332])
pl('h124','',-2.55,-3.6,'cross',[124])
pl('dogs','The alley of wild dogs',-2.55,-3.05,'alley',[326,184,55,308])
pl('h180','Lord Azzur\'s carriage',-3.55,-3.6,'person',[180,344,58,252,275,155,34])
pl('lobster','The Black Lobster and the quay',-4.6,-3.6,'lobster',[171])
pl('ship','The pirate galleon',-6.15,-3.6,'shipw',[399,294,386,87,120,152,20,84,50,232,12,383,176,271,162,7,226,111,284])
pl('h78','',-4.6,-5.45,'cross',[78])
pl('anchor','The great iron anchor',-4.6,-7.1,'anchor',[256,320,369])
# --- Candle Street
pl('c238','Candle Street',1.2,-3.6,'cross',[238,165])
pl('skulls','The door of six skulls',1.2,-3.05,'house',[27,223])
pl('c139','',3.1,-3.6,'cross',[139])
pl('toys','The house of toys',3.1,-4.25,'house',[113,141,68,380,262])
pl('c375','The dead end',4.75,-3.6,'cross',[375])
pl('bays','The Bays\' Ball game',5.6,-3.6,'arena',[40,168,359,266])
# --- Clog Street
pl('boy','The boy with the hoop',-3.45,-5.45,'person',[216,72,208])
pl('cl317','',-2.3,-5.45,'cross',[317])
pl('candles','The candle-maker',-2.3,-6.1,'store',[241,63])
pl('cl280','',-1.1,-5.45,'cross',[280])
pl('borry','Ben Borryman, Silversmith',-1.1,-6.1,'store',[213,248,85,42,135,229,23,146,220,388,343])
pl('j100','',0.0,-5.45,'cross',[100])
# --- Stable Street, the sewer beneath it
pl('s246','The old man with a wart',1.05,-5.45,'person',[246,98])
pl('manhole','The manhole',2.05,-5.45,'manhole',[363,48,321,104,174])
pl('s205','',3.2,-5.45,'cross',[205])
pl('s44','The three vagabonds',4.0,-6.0,'person',[44,18,102,225,397])
pl('s372','',4.0,-6.65,'cross',[372])
pl('white','The white house',4.75,-6.65,'whitehouse',[131,67,6,179,16,195,61,172,350,268,53,328,39,32,249,295,79,88])
pl('rats','The giant rats',2.05,-6.4,'den',[356,28])
pl('hag','The Hag',2.05,-7.05,'den',[265,82,390,144,303,59])
pl('cent','The giant centipede',2.05,-4.6,'den',[118,2,166,272])
pl('grill','The iron grill',2.05,-4.1,'den',[377,92])
# --- Tower Street
pl('t127','The brawl',0.0,-6.45,'person',[127,177,51,325])
pl('t348','',0.0,-7.4,'cross',[348])
pl('iron','The iron bridge',1.55,-7.4,'ironbridge',[251,269,330])
pl('j333','',4.0,-7.4,'cross',[333,30])
# --- Stable Street north
pl('s76','',4.0,-8.05,'cross',[76])
pl('barn','The stables',3.2,-8.05,'barn',[25,169,46,323,395])
pl('s115','The escaped prisoner',4.0,-8.7,'person',[115,90,199,187,260,341,274])
pl('s222','',4.0,-9.3,'cross',[222])
pl('gardens','The public gardens',4.95,-9.3,'garden',[370,14,237,191])
# --- Mill Street along the north wall
pl('j133','Mill Street',4.0,-9.95,'cross',[133])
pl('tattoo','Jimmy Quicktint, tattooist',3.25,-9.05,'store',[182,279,316,354])
pl('barrow','The barrow-boy',2.45,-9.95,'person',[160,211,242])
pl('trolls','Sourbelly and Fatnose',1.05,-9.95,'person',[307,290,219,335,150,393,73,110])
pl('walltop','The top of the wall',0.75,-10.42,'cross',[11,358,56])
pl('ngate','The North Gate',-2.0,-10.42,'cross',[156,367,239])
# --- outside, to the north
pl('below','Below the wall',0.75,-11.15,'cross',[108,346])
pl('silverton','The road to Silverton',-4.0,-11.3,'cross',[299])
pl('camp','The elm tree',-2.0,-11.9,'camp',[201])
pl('monster','The wandering monster',-0.55,-12.55,'person',[138,312,283])
# Zanbar Bone's tower, drawn cut away floor by floor
TX=3.55
pl('hill','The Moon Dogs',TX-1.3,-11.95,'person',[217])
pl('door','The tower door',TX,-12.15,'floor',[259,4,365,35,305,382,189])
pl('hall','The marble hallway',TX,-12.8,'floor',[228,125,374,339])
pl('f1','First floor: the bedroom',TX,-13.45,'floor',[21,288])
pl('f2','Second floor: the Vampire',TX,-14.1,'floor',[77,292,254,210])
pl('f3','Third floor: the dark room',TX,-14.75,'floor',[310,263,153,281,391,235,142])
pl('f4w','White door: the Mummy',TX-0.55,-15.4,'floor',[65,319,352,193,106,286,163,231])
pl('f4b','Black door: Zanbar Bone',TX+0.55,-15.4,'floor',[96,257,385,70,203,244,9,129,337,400])
pl('f5','The black suit of armor',TX,-16.05,'floor',[197,301,214,158,379,185,122,361,277,297])
pl('roof','The roof: Death Hawks',TX,-16.7,'floor',[207,314,234,94])
TOWER=(TX,-17.15,-11.85,1.75)   # centre x, top y, bottom y, width
ROADS=[
 ('Key Street',['g74','k95','k300','k327','k112','k334','kn','boots','cross'],'street'),
 ('Market Street',['g74','m116','m93','m296','m105','cross','square'],'street'),
 ('Clock Street',['g74','c17','c161','c282','c247','c396','c24','cross'],'street'),
 ('',['square','b117','bridge','bn'],'street'),
 ('Harbour Street',['bn','h91','h124','h180','lobster','h78','anchor'],'street'),
 ('Candle Street',['bn','c238','c139','c375'],'street'),
 ('Clog Street',['h78','boy','cl317','cl280','j100'],'street'),
 ('Stable Street',['j100','s246','manhole','s205','se','s44','s372','j333','s76','s115','s222','j133'],'street'),
 ('Tower Street',['j100','t127','t348','iron','j333'],'street'),
 ('Mill Street',['j133','lanept','barrow','trolls','mw','ngate'],'street'),
 ('Goose Street',['ngate','gs'],'street'),
 ('',['gate','gs0','g74'],'street'),
 ('',['lobster','ship'],'jetty'),
 ('',['j133','lanept','tattoo'],'lane'),
 ('',['h124','dogs'],'lane'), ('',['c247','alp','alley'],'lane'), ('',['c238','skulls'],'lane'),
 ('',['c375','bays'],'path'), ('',['trolls','walltop','below'],'path'),
 ('',['ngate','camp','monster','hill','door'],'path'), ('',['ngate','silverton'],'path'), ('',['below','camp'],'path'), ('',['below','sv2','silverton'],'path'),
 ('',['bridge','nico'],'path'),
 ('',['k95','lock'],'door'),('',['k327','girl'],'door'),('',['k112','red'],'door'),('',['m116','herb'],'door'),('',['m93','dog'],'door'),('',['m105','kennel'],'door'),('',['c161','ogre'],'door'),('',['c396','pipe'],'door'),('',['c24','jewel'],'door'),('',['square','tent'],'door'),('',['b117','derelict'],'door'),('',['c139','toys'],'door'),('',['cl317','candles'],'door'),('',['cl280','borry'],'door'),('',['s372','white'],'door'),('',['s76','barn'],'door'),('',['s222','gardens'],'door'),
 ('',['grill','cent','manhole','rats','hag'],'sewer'),
 ('',['door','hall','f1','f2','f3','f4m','f5','roof'],'stair'), ('',['f4m','f4w'],'stair'), ('',['f4m','f4b'],'stair'),
]
POINTS={'sv2':(-1.2,-11.0),'alp':(3.6,0.6),'kn':(-4.0,0.6),'bn':(0.0,-3.6),'se':(4.0,-5.45),'lanept':(3.25,-9.95),
        'mw':(0.75,-9.95),'gs':(-2.0,-8.7),'gs0':(0.0,5.9),'f4m':(TX,-15.4)}
# the city: wall, gates, sea and river
CITY=[(-5.0,5.9),(6.2,5.9),(6.2,-10.42),(-5.25,-10.42),(-5.25,-2.6),(-5.0,-2.6)]
WALL_SEGS=[[(-5.25,-10.42),(6.2,-10.42),(6.2,5.9),(-5.0,5.9),(-5.0,-2.35)],[(-5.25,-2.85),(-5.25,-3.25)],[(-5.25,-3.95),(-5.25,-10.42)]]
GATES=[(0.0,5.9),(-2.0,-10.42)]
SEA_W=-5.25
RIVER=[(-5.6,-2.62),(-3.0,-2.58),(-1.0,-2.64),(1.5,-2.56),(4.0,-2.62),(6.6,-2.6)]
RIVER_W=0.34
LABEL_OFF=30
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
def build_secs(key):
    import json
    S=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4]] for k,v in P.items()}
    seen={}
    for k,ss in secs.items():
        for s in ss:
            if s in seen: print('TWICE',s,seen[s],k)
            seen[s]=k
    miss=[s for s in S['sections'] if s not in seen]
    if miss: print('UNPLACED',miss)
    return secs
TOWER_FLOORS=[-12.475,-13.125,-13.775,-14.425,-15.075,-15.725,-16.375]

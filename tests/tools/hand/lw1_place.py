# Flight from the Dark (Lone Wolf 1): from the ruined Kai Monastery south through the forest to Holmgard, laid out from the
# book's own directions. The book's forest paths contradict one another in places (many sections are reached from several
# far-apart spots), so a few long moves follow roads already on the map instead of cutting across them, and the walk along the
# stream from the small bridge (70) to the north-south path (28) fords the path from the crossroads (42) to the highway (157).
# Real jumps are dotted: dragged off by the Drakkarim (162), the falls to the hidden path (243), carried unconscious to the
# citadel (145), dropping into the tomb (284); and moves into and out of the two plans (the tomb, Holmgard).
TITLE='Flight from the Dark'
STYLE='island'
LANDLOCK=True
GRID_PRE=('g_',)
U=52
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('mon','The ruined Kai Monastery',9.8,0.4,'ruin',['start'])
pl('foot','The foot of the hill',9.8,1.8,'cross',[1, 141])
pl('thick','The heavy foliage',13.2,0.6,'copse',[333])
pl('raumas','The ruins of Raumas',17.2,0.5,'ruin',[131, 241, 55, 110, 285, 302, 325, 349, 293, 101])
pl('chase','The Giak ambush',20.4,1.8,'beast',[281, 77])
pl('gkhill','The rocky hillside',24.4,2.4,'hill',[311, 47, 136, 313])
pl('gkcave','The cave in the landslide',26.2,5.6,'cave',[324, 279, 112, 96, 33])
pl('peak','The peak of the hill',28.0,4.6,'hill',[322, 17, 89, 53, 274, 316])
pl('hbase','The foot of the rocky hill',24.4,5.2,'cross',[248])
pl('slope','The steep slope',23.0,4.2,'rocks',[44, 226, 277, 338])
pl('track','The twisting track',15.2,1.9,'path',[275, 345, 74, 138, 291])
pl('fogw','Fogwood',15.6,4.2,'village',[272, 134, 40, 305])
pl('gallow','The gallowbrush',18.0,3.0,'bush',[19, 69])
pl('ridge','The ridge',20.4,4.4,'hill',[119])
pl('raven','The raven on the oak',16.9,6.9,'bigtree',[105, 298, 335])
pl('vordak','The stranger in red',17.4,9.8,'person',[121, 342, 309, 283, 123, 304])
pl('tangle','The tangle of branches',19.3,12.9,'copse',[2, 343, 276])
pl('stream38','The clear stream',19.5,7.2,'river',[38])
pl('ranger','The captive ranger',19.7,10.4,'person',[128, 297, 336, 117])
pl('laum','The Laumspur',23.1,6.5,'bush',[113])
pl('cabin347','The abandoned cabin',21.7,8.7,'hut',[347])
pl('j103','The track junction',22.9,11.7,'cross',[103])
pl('archer','The hidden archer',23.6,9.8,'mark',[295, 185, 92])
pl('bramble','The brambles',23.4,13.4,'bush',[287])
pl('bundle','The fallen tree',21.2,13.5,'log',[330, 315])
pl('bigtree',"The hermit's tree",24.8,12.8,'bigtree',[13, 307])
pl('lost','The rocky hillock',22.2,15.8,'hill',[213])
pl('tunnel','The tunnel',24.6,16.9,'cave',[331, 170, 319])
pl('hclimb','The bare hillside',27.0,19.1,'rocks',[280, 327])
pl('east300','The forest track east',25.0,8.2,'path',[300])
pl('wide','The wide path',7.8,3.6,'path',[85, 229, 267])
pl('clear125','The Kraan clearing',10.8,3.6,'glen',[125, 214, 301])
pl('path27','The path south',9.4,5.4,'path',[27])
pl('kakarmi','The Kakarmi',11.5,6.6,'beast',[52, 225, 187, 39, 250])
pl('lostk','Lost in the undergrowth',14.1,7.9,'copse',[186])
pl('p228','The overgrown path',8.1,7.7,'path',[228])
pl('fern','The ferns',5.6,3.0,'copse',[56, 99])
pl('fork222','The forked path',5.0,9.3,'cross',[222, 67])
pl('tower','The watchtower',7.1,10.5,'tower',[140, 36, 323, 290])
pl('refug','The refugees',8.1,12.9,'person',[252, 155])
pl('skel','The skeleton',9.0,9.0,'skull',[215, 346])
pl('boulders','The boulder circle',11.2,9.1,'stones',[14, 43])
pl('bearcave','The cave behind the rock',11.5,11.0,'cave',[195, 59, 124])
pl('druid','The secret temple',10.3,12.4,'temple',[211, 244, 93, 173, 158, 259])
pl('stream106','The icy stream',14.0,10.8,'river',[106])
pl('giak263','The drowned Giak',17.1,13.7,'mark',[263])
pl('soldiers','The soldiers on the track',12.9,12.6,'person',[334, 48, 73, 162])
pl('drag','The Drakkarim march',6.0,19.7,'beast',[127, 258, 50])
pl('fall243','The hidden path',4.4,22.1,'mark',[243])
pl('bridge70','The small bridge',14.6,14.0,'bridge',[70, 8])
pl('p28','The north–south path',13.8,17.0,'cross',[28])
pl('mossy','The mossy hut',11.8,16.8,'hut',[147])
pl('x42','The crossroads',10.4,15.8,'cross',[42])
pl('burnt','The burnt cabin',11.6,19.8,'ruin',[238])
pl('bench','The clearing with the bench',14.4,18.0,'glen',[130])
pl('j68','The junction of the tracks',16.2,17.8,'cross',[68, 201])
pl('tunbr','The tunnel of branches',17.2,18.2,'copse',[15])
pl('dense','The dense forest',14.8,20.6,'copse',[35])
pl('x86','The second crossroads',9.8,21.0,'cross',[86])
pl('sbridge','The stone bridge',18.6,17.6,'bridge',[207])
pl('road157','The road through the trees',19.8,17.4,'path',[157])
pl('wagon','The broken-down wagon',21.2,20.9,'cart',[30, 194, 261, 208])
pl('farm','The farmhouse',18.9,22.6,'hut',[148, 199, 81])
pl('field320','The open field',15.8,24.0,'mark',[320])
pl('legs','The wounded soldier',12.0,23.6,'person',[167, 178, 88, 31, 216])
pl('battle','The sound of battle',12.4,25.6,'cross',[264])
pl('cavalry',"The King's Guard",17.0,25.8,'person',[6, 183])
pl('alema','The bridge of Alema',7.8,22.6,'bridge',[97, 255, 82, 306])
pl('sign235','The hacked-down signpost',6.7,25.3,'sign',[235, 254])
pl('durn','The road to the Durncrag Range',3.4,25.9,'path',[146, 154])
pl('wolves32','The Doomwolves',10.2,26.9,'beast',[32, 176, 340, 193, 253])
pl('meadow','The meadow',13.6,27.6,'mark',[278])
pl('deep126','Deep in the forest',12.0,29.2,'copse',[126])
pl('lake','The lake shore',8.8,29.0,'pondsm',[46, 296, 90, 246, 197])
pl('lakec','The far side of the lake',6.3,30.4,'pondsm',[172, 18, 114, 29, 270])
pl('clear239','The clearing',8.8,31.7,'glen',[239, 34, 328, 76])
pl('marsh','The marsh',6.3,33.2,'pondsm',[21, 189, 312, 299, 227, 348, 271])
pl('nstrack','The north–south track',3.3,33.9,'cross',[95])
pl('ridge240','The wooded hillocks',0.8,35.3,'hill',[240])
pl('fbridge79','The footbridge',1.1,38.4,'bridge',[79])
pl('j204','The path junction',3.9,40.1,'cross',[204])
pl('ford','The ford',5.1,36.4,'river',[5])
pl('loghut','The log cabin and stable',7.0,38.8,'barn',[111, 57, 109, 164, 308, 122, 233])
pl('sign206','The signpost on the highway',10.3,37.3,'sign',[206])
pl('hw143','The highway',15.9,29.3,'path',[143])
pl('night149','The highway at nightfall',14.7,31.9,'path',[149, 256])
pl('hw118','The long straight path',9.9,34.0,'path',[118])
pl('hw224','The highway south',13.3,34.7,'path',[224])
pl('eve200','The highway at dusk',20.7,24.1,'path',[200])
pl('caravan',"The merchant's caravan",22.7,25.9,'cart',[78, 168, 132, 12, 262, 247, 159, 191, 220, 24, 234, 184])
pl('dawn64','The Doomwolves ahead',20.4,28.4,'beast',[64, 16, 192, 120, 54, 84, 188])
pl('woodedge','The edge of the wood',23.9,28.9,'copse',[171])
pl('sparse','The sparse hilly forest',22.0,30.6,'hills',[303, 237, 72])
pl('rocky265','The rocky hilltop',19.4,32.1,'hill',[265])
pl('view','The ridge above Holmgard',17.9,34.8,'hill',[142, 153])
pl('run58','The run down the ridge',21.1,36.7,'path',[58, 160, 251, 286])
pl('hw202','The lame horse',21.1,34.4,'path',[202])
pl('cottages','The cottages',24.2,37.7,'village',[10, 115, 150, 177])
pl('fb83','The three "soldiers"',24.7,40.6,'person',[83, 45, 180, 232, 62, 22, 205, 181, 145])
pl('bank','The river bank',10.8,40.2,'river',[135, 223, 4, 218])
pl('rangers','The Border Rangers',12.0,41.6,'person',[75, 175, 41, 182, 260, 156, 116, 163])
pl('whirl','The whirlpool',12.8,43.2,'whirl',[174, 245, 294])
pl('barge190','The wrecked barge',15.0,43.8,'boat',[190, 20])
pl('river321','The river bend',16.2,41.4,'river',[321, 230])
pl('barges','The barges',19.2,43.2,'boat',[273, 179, 318])
pl('fworks','The outer fieldworks',22.4,42.0,'gate',[51, 221, 288, 61, 268])
pl('gy_ridge','The descent to the Graveyard',19.0,37.6,'rocks',[102, 329])
pl('gy_yard','The Graveyard of the Ancients',19.4,39.6,'stones',[284])
pl('g_tomb','The tomb',30.4,4.4,'chamber',[71, 65, 242, 166, 9, 236, 292])
pl('g_cor','The north–south corridor',32.8,4.4,'cross',[104])
pl('g_skull','The chamber of skulls',35.4,2.6,'skull',[26, 249, 169, 107, 137])
pl('g_throne','The serpent throne',35.4,6.4,'chair',[100, 257, 133, 266, 161, 209])
pl('g_hall','The great hall and door',38.0,4.4,'gate',[23, 326, 151, 87, 337, 219, 317])
pl('h_gate','The main gates',36.4,31.0,'gate',[129, 3, 196])
pl('h_street','The main street',33.6,27.0,'path',[144, 63, 269, 217])
pl('h_shop',"The Sage's shop",30.8,27.8,'shop',[91, 198, 152, 49, 339, 231, 94, 203, 80, 344, 60])
pl('h_roof','The Roofways',30.2,22.4,'redhouse',[7, 108, 25])
pl('h_cit','The citadel gate',33.6,22.6,'gate',[314, 98, 341, 310])
pl('h_guild','The Guildhall',36.2,21.0,'guild',[210])
pl('h_east','The east entrance',34.2,19.6,'gate',[37, 282, 11, 289])
pl('h_court','The inner courtyard',32.2,17.6,'court',[139, 66])
pl('h_healer',"The cleric's room",34.6,16.9,'hut',[165, 212])
pl('h_king','The Chamber of State',36.0,15.6,'temple',[332, 350])
POINTS={'F': (15.4, 15.8), 'hp1': (38.6, 30.2), 'hp2': (38.6, 16.2)}
ROADS=[('', ['sbridge', 'road157', 'wagon', 'eve200', 'caravan', 'dawn64', 'hw143', 'night149', 'hw224', 'view'], 'road'), ('', ['alema', 'battle'], 'path'), ('', ['alema', 'drag'], 'path'), ('', ['alema', 'fall243'], 'path'), ('', ['alema', 'sign235'], 'path'), ('', ['archer', 'bigtree'], 'path'), ('', ['archer', 'laum'], 'path'), ('', ['bank', 'rangers'], 'path'), ('', ['bank', 'view'], 'path'), ('', ['barge190', 'barges'], 'path'), ('', ['barge190', 'whirl'], 'path'), ('', ['barges', 'fworks'], 'path'), ('', ['barges', 'river321'], 'path'), ('', ['battle', 'cavalry'], 'path'), ('', ['battle', 'field320'], 'path'), ('', ['battle', 'legs'], 'path'), ('', ['bearcave', 'boulders'], 'path'), ('', ['bearcave', 'druid'], 'path'), ('', ['bearcave', 'stream106'], 'path'), ('', ['bench', 'j68'], 'path'), ('', ['bench', 'p28'], 'path'), ('', ['bigtree', 'bramble'], 'path'), ('', ['bigtree', 'east300'], 'path'), ('', ['bigtree', 'j103'], 'path'), ('', ['bigtree', 'lost'], 'path'), ('', ['boulders', 'skel'], 'path'), ('', ['boulders', 'stream106'], 'path'), ('', ['boulders', 'tower'], 'path'), ('', ['bramble', 'bundle'], 'path'), ('', ['bramble', 'j103'], 'path'), ('', ['bridge70', 'giak263'], 'path'), ('', ['bridge70', 'refug'], 'path'), ('', ['bridge70', 'road157'], 'path'), ('', ['bundle', 'lost'], 'path'), ('', ['bundle', 'ranger'], 'path'), ('', ['burnt', 'j68'], 'path'), ('', ['burnt', 'x42'], 'path'), ('', ['cabin347', 'j103'], 'path'), ('', ['cabin347', 'laum'], 'path'), ('', ['cabin347', 'stream38'], 'path'), ('', ['cavalry', 'eve200'], 'path'), ('', ['chase', 'gallow'], 'path'), ('', ['chase', 'gkhill'], 'path'), ('', ['chase', 'raumas'], 'path'), ('', ['chase', 'track'], 'path'), ('', ['clear125', 'path27'], 'path'), ('', ['clear125', 'wide'], 'path'), ('', ['clear239', 'hw118'], 'path'), ('', ['clear239', 'lakec'], 'path'), ('', ['cottages', 'fb83'], 'path'), ('', ['cottages', 'run58'], 'path'), ('', ['dawn64', 'sparse'], 'path'), ('', ['dawn64', 'woodedge'], 'path'), ('', ['deep126', 'hw143'], 'path'), ('', ['deep126', 'lake'], 'path'), ('', ['deep126', 'wolves32'], 'path'), ('', ['dense', 'sbridge'], 'path'), ('', ['dense', 'tunbr'], 'path'), ('', ['dense', 'x86'], 'path'), ('', ['druid', 'stream106'], 'path'), ('', ['durn', 'sign235'], 'path'), ('', ['east300', 'hbase'], 'path'), ('', ['eve200', 'farm'], 'path'), ('', ['farm', 'field320'], 'path'), ('', ['farm', 'wagon'], 'path'), ('', ['fb83', 'fworks'], 'path'), ('', ['fbridge79', 'j204'], 'path'), ('', ['fbridge79', 'ridge240'], 'path'), ('', ['fern', 'foot'], 'path'), ('', ['fern', 'fork222'], 'path'), ('', ['fern', 'wide'], 'path'), ('', ['fogw', 'gallow'], 'path'), ('', ['fogw', 'raven'], 'path'), ('', ['fogw', 'track'], 'path'), ('', ['foot', 'mon'], 'path'), ('', ['foot', 'thick'], 'path'), ('', ['foot', 'track'], 'path'), ('', ['foot', 'wide'], 'path'), ('', ['ford', 'loghut'], 'path'), ('', ['ford', 'nstrack'], 'path'), ('', ['fork222', 'refug'], 'path'), ('', ['fork222', 'tower'], 'path'), ('', ['gallow', 'ridge'], 'path'), ('', ['gallow', 'track'], 'path'), ('', ['giak263', 'road157'], 'path'), ('', ['giak263', 'stream106'], 'path'), ('', ['gkcave', 'gkhill'], 'path'), ('', ['gkcave', 'hbase'], 'path'), ('', ['gkhill', 'hbase'], 'path'), ('', ['gkhill', 'peak'], 'path'), ('', ['hbase', 'slope'], 'path'), ('', ['hclimb', 'tunnel'], 'path'), ('', ['hw118', 'hw224'], 'path'), ('', ['hw118', 'marsh'], 'path'), ('', ['hw202', 'run58'], 'path'), ('', ['hw202', 'view'], 'path'), ('', ['hw224', 'sign206'], 'path'), ('', ['j204', 'loghut'], 'path'), ('', ['j68', 'tunbr'], 'path'), ('', ['kakarmi', 'lostk'], 'path'), ('', ['kakarmi', 'p228'], 'path'), ('', ['kakarmi', 'path27'], 'path'), ('', ['lake', 'lakec'], 'path'), ('', ['lakec', 'marsh'], 'path'), ('', ['laum', 'slope'], 'path'), ('', ['legs', 'road157'], 'path'), ('', ['legs', 'x86'], 'path'), ('', ['loghut', 'sign206'], 'path'), ('', ['lost', 'tangle'], 'path'), ('', ['lost', 'tunnel'], 'path'), ('', ['lostk', 'stream106'], 'path'), ('', ['marsh', 'nstrack'], 'path'), ('', ['meadow', 'wolves32'], 'path'), ('', ['mossy', 'p28'], 'path'), ('', ['mossy', 'x42'], 'path'), ('', ['nstrack', 'ridge240'], 'path'), ('', ['p228', 'skel'], 'path'), ('', ['p228', 'tower'], 'path'), ('', ['peak', 'tunnel'], 'path'), ('', ['ranger', 'stream38'], 'path'), ('', ['rangers', 'river321'], 'path'), ('', ['rangers', 'whirl'], 'path'), ('', ['raumas', 'thick'], 'path'), ('', ['raven', 'stream38'], 'path'), ('', ['raven', 'vordak'], 'path'), ('', ['refug', 'tower'], 'path'), ('', ['ridge', 'slope'], 'path'), ('', ['ridge', 'stream38'], 'path'), ('', ['river321', 'whirl'], 'path'), ('', ['road157', 'tunnel'], 'path'), ('', ['rocky265', 'sparse'], 'path'), ('', ['rocky265', 'view'], 'path'), ('', ['run58', 'view'], 'path'), ('', ['sbridge', 'tunbr'], 'path'), ('', ['sign235', 'wolves32'], 'path'), ('', ['skel', 'tower'], 'path'), ('', ['soldiers', 'stream106'], 'path'), ('', ['sparse', 'woodedge'], 'path'), ('', ['tangle', 'vordak'], 'path'), ('', ['x42', 'x86'], 'path'), ('', ['meadow', 'hw143'], 'path'), ('', ['x42', 'F', 'road157'], 'path'), ('', ['bridge70', 'F', 'p28'], 'path'), ('', ['view', 'gy_ridge'], 'path'), ('', ['gy_ridge', 'gy_yard'], 'path'), ('', ['h_cit', 'h_court'], 'lane'), ('', ['h_cit', 'h_east'], 'lane'), ('', ['h_cit', 'h_guild'], 'lane'), ('', ['h_cit', 'h_street'], 'lane'), ('', ['h_court', 'h_east'], 'lane'), ('', ['h_court', 'h_king'], 'lane'), ('', ['h_east', 'h_guild'], 'lane'), ('', ['h_gate', 'h_street'], 'lane'), ('', ['h_healer', 'h_king'], 'lane'), ('', ['h_shop', 'h_street'], 'lane'), ('', ['h_roof', 'h_street'], 'path'), ('', ['h_roof', 'h_court'], 'path'), ('', ['h_roof', 'h_shop'], 'path'), ('', ['h_gate', 'hp1', 'hp2', 'h_king'], 'bore'), ('', ['h_guild', 'h_king'], 'bore'), ('', ['g_cor', 'g_skull'], 'lane'), ('', ['g_cor', 'g_throne'], 'lane'), ('', ['g_cor', 'g_tomb'], 'lane'), ('', ['g_hall', 'g_skull'], 'lane'), ('', ['g_hall', 'g_throne'], 'lane'), ('', ['g_skull', 'g_throne'], 'lane')]
LABEL_OFF=24
LABEL_POS={'lostk': (14, -10, 'start'), 'druid': (-16, 5, 'end'), 'fall243': (-16, 5, 'end'), 'sbridge': (-12, 26, 'end'), 'road157': (12, -14, 'start'), 'g_tomb': (0, 32, 'middle'), 'g_cor': (0, -16, 'middle'), 'gkcave': (0, 30, 'middle'), 'raven': (-14, 5, 'end'), 'hbase': (-14, 22, 'end'), 'peak': (-14, 26, 'end')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
LANDW=28.6; LANDH=44.8
COAST=[(-0.2,-0.6),(LANDW,-0.6),(LANDW,LANDH),(-0.2,LANDH)]
RIVERS=[([(11.6,13.4),(12.6,12.0),(13.6,11.4),(15.4,12.4),(16.6,13.2),(15.8,14.3),(15.0,14.6),(15.3,16.4),(14.4,16.9),(15.2,17.2),(16.6,17.2),(18.3,17.0),(18.4,18.6),(17.0,19.8),(16.4,20.6)],0.16),
 ([(7.0,28.4),(6.6,28.9)],0.9),
 ([(-0.2,40.9),(3.0,41.1),(6.0,40.8),(9.0,41.0),(10.8,40.95),(11.9,41.0),(12.3,42.2),(12.8,43.2),(14.2,43.5),(16.6,43.3),(19.2,43.25),(22.4,43.5),(25.6,43.3),(28.6,43.4)],0.5)]
REGIONS=[('hills',[(21.8,0.8),(28.6,0.8),(28.6,9.2),(21.8,9.2)]),('hills',[(23.0,15.4),(28.6,15.4),(28.6,20.6),(23.0,20.6)]),
 ('marsh',[(2.4,30.8),(11.6,30.8),(11.6,35.4),(2.4,35.4)]),
 ('grass',[(15.0,21.6),(24.2,21.6),(24.2,27.0),(15.0,27.0)]),('grass',[(12.6,26.6),(17.4,26.6),(17.4,30.6),(12.6,30.6)]),
 ('hills',[(15.8,31.2),(23.4,31.2),(23.4,38.2),(15.8,38.2)]),('grass',[(9.0,38.4),(28.6,38.4),(28.6,44.8),(9.0,44.8)]),
 ('slope',[(-0.2,22.4),(3.0,22.4),(3.0,40.4),(-0.2,40.4)]),
 ('woods',[(-0.2,-0.6),(28.6,-0.6),(28.6,44.8),(-0.2,44.8)])]
REGION_LABELS=[('Durncrag Range',1.2,24.0,-90,'durn'),('River Eledil',4.6,42.2,0,'bank'),('Graveyard of the Ancients',22.6,38.9,0,'gy_yard')]
EXTENT=[(-0.6,40.2),(-0.6,-0.9)]
INSETS=[(29.0,0.2,39.6,8.4,'The tomb beneath the Graveyard','g_'),(29.0,13.6,39.6,33.0,'Holmgard','h_')]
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


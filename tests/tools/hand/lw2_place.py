# Fire on the Water (Lone Wolf 2): from Holmgard by sea on the Green Sceptre, wrecked off the Wildlands coast, through
# Ragadorn and by coach east along the coast road to the village by the cove, through the Durenor Forest and over the
# Rymerift to Port Bax, up the Durenon valley and through Tarnalin to Hammerdal, and home with the fleet of Durenor.
# Laid out from the book's own directions; Ragadorn and Port Bax are city plans beside the map. Courses at sea are drawn
# as sea lanes. Moves into and out of the two plans are dotted, as are the book's real jumps.
TITLE='Fire on the Water'
STYLE='island'
FLOURISH=False
U=50
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('h_arm','The Royal Armoury',1.4,1.0,'tower',['start'])
pl('h_wagon','The covered wagon',2.3,2.6,'cart',[1])
pl('h_tav','The harbour tavern',2.4,4.4,'tavern',[273, 160, 16, 133, 255, 203, 48, 348, 268, 333])
pl('h_quay','The quay of Holmgard',3.9,5.6,'ship',[67, 125, 300, 350])
pl('s_kraan','The Kraan attack',7.6,4.6,'beast',[224, 146, 34, 345, 243])
pl('s_trade','The drifting trader',8.8,6.2,'boat',[316, 107, 94, 74, 294])
pl('s_long','The longboat adrift',9.2,7.8,'boat',[81, 260, 281])
pl('s_wreck','The wreckage',9.0,9.4,'raftm',[22, 119, 341])
pl('s_pirate','The pirate ship',7.8,11.0,'boat',[99, 326, 163, 184])
pl('s_fire','Fire in the hold',12.6,8.4,'ship',[240, 29, 236, 101])
pl('s_cabin',"The captain's cabin",15.6,8.0,'ship',[222, 315, 287, 190, 175, 53, 209, 321, 154, 12, 58, 167, 329, 308])
pl('s_storm','The storm',18.6,9.4,'whirl',[197, 78, 141, 247])
pl('s_adrift','Adrift on the wreckage',19.8,11.6,'raftm',[278, 180])
pl('s_fboat','The fishing boat',23.4,11.6,'boat',[41, 251])
pl('beach','The beach',17.0,14.1,'shore',[337, 139, 228])
pl('cr_j','The coast road behind the trees',17.0,15.2,'cross',[171])
pl('cr_w','The coast road west',13.0,15.3,'cross',[114, 206, 63, 264, 188, 201, 285, 70, 219, 44, 8])
pl('cr_e','The coast road east',20.6,15.4,'cross',[27])
pl('tree','The tree by the coast road',23.6,15.8,'bigtree',[312, 117, 89, 233, 212, 292])
pl('r_wgate','The west gate',1.6,29.0,'arch',[37, 148])
pl('r_westg','Westgate Lane',3.2,26.0,'house',[122, 96, 46, 112])
pl('r_orange','The shop with the orange door',5.0,25.3,'redhouse',[214])
pl('r_beggar','Beggar Lane',3.2,23.8,'house',[230, 93])
pl('r_corner','Black Knight Street corner',7.2,23.8,'cross',[137])
pl('r_bk','Black Knight Street',7.2,29.0,'house',[259, 335, 61, 161])
pl('r_back','The dirty back street',9.0,28.2,'house',[181])
pl('r_axe','Axe Lane',4.4,29.0,'house',[257])
pl('r_wbw','West Bank Walk',3.2,33.4,'house',[323])
pl('r_look','Lookout Street',6.2,33.4,'house',[131, 298, 301])
pl('r_anch','The west wharves',9.6,25.4,'boat',[20])
pl('r_lwf','The waterfront by the bridge',10.2,29.6,'boat',[121])
pl('r_jetty','The east jetty',13.4,27.4,'boat',[194, 86])
pl('r_barn','Barnacle Street',15.8,27.6,'house',[215])
pl('r_tav','The tavern',18.6,26.6,'tavern',[4, 104, 342, 72, 226, 56, 177, 276, 14, 305, 192, 127, 217, 199])
pl('r_j83','The end of Barnacle Street',21.6,27.8,'cross',[83])
pl('r_cooper','Cooper Way',23.2,26.2,'house',[227])
pl('r_uni','Unicorn Street',22.6,30.0,'house',[297])
pl('r_ebw','Eastbank Wharf',13.4,31.8,'boat',[303])
pl('r_trade','The trading post',15.8,33.6,'bighouse',[173, 91, 6, 283])
pl('r_oxy','Oxyoke Way',14.2,35.0,'house',[18, 245])
pl('r_smith','The weaponsmithy',18.2,35.0,'house',[266])
pl('r_310','The dark crossing',21.8,35.4,'cross',[310])
pl('r_booty','Booty Walk',13.4,23.6,'house',[129])
pl('r_tomb','Tomb Square',19.2,24.4,'plaza',[231, 24, 182, 65])
pl('r_tombst','Tomb Street',15.8,23.6,'house',[253])
pl('r_watch','The watchtower',23.4,23.8,'tower',[319, 271, 151, 157, 110, 262, 331])
pl('r_quay','The junction on the quayside',13.4,29.6,'cross',[143])
pl('r_alch','The alchemist',20.0,30.9,'whitehouse',[289, 165])
pl('r_coach','The stables and coach station',24.8,32.2,'inn',[32, 186, 136, 10, 169])
pl('r_game','The gaming-house',26.6,30.6,'house',[238])
pl('shrine','The shrine of Kalanane',30.2,15.0,'temple',[51, 103])
pl('toll','The toll bridge',31.8,15.9,'bridge',[195, 50])
pl('riders',"The Overlord's horsemen",30.8,17.6,'person',[339])
pl('chat','The afternoon on the road',33.8,16.6,'cart',[249])
pl('inn39','The inn on the coast road',35.8,15.8,'inn',[39, 346, 156, 205, 213, 280])
pl('cliff','The rockfall below the cliffs',36.8,12.8,'rocks',[2, 42])
pl('wheel','The broken wheel',36.8,17.8,'cart',[108, 343])
pl('v_inn','The village inn',39.2,15.8,'tavern',[168, 25, 116, 153, 241, 21, 130, 200, 7, 60, 85, 158, 270, 76, 124, 220, 33, 296, 221])
pl('v_room','The room with the red door',38.8,17.2,'house',[314, 290, 36, 145, 210, 330, 275, 178])
pl('v_yard','Behind the tavern',40.6,14.4,'hut',[88, 179])
pl('v_wain','The hay-wain',41.8,14.6,'cart',[82])
pl('v_smith','The smithy',43.0,12.6,'hut',[55, 3])
pl('v_street','The search party',41.4,11.0,'person',[19])
pl('v_wheel',"The wheelwright's shop",39.6,12.0,'hut',[71, 11, 54, 235, 90, 132, 274, 317])
pl('v_stable','The stable at the end of the street',44.0,14.8,'barn',[347])
pl('v_bridge','The bridge and the crest of the cove',45.2,14.2,'bridge',[150])
pl('ridge','The grassy ridge road',46.0,10.6,'cross',[261, 198])
pl('szall','The Szall clearing',45.6,7.4,'glen',[95, 239, 77, 28, 106, 320])
pl('hill138','The hill above the forest',48.6,8.0,'hill',[138])
pl('wtower','The wooden tower',51.2,7.0,'tower',[232, 149, 250, 68, 223, 306])
pl('fork35','The forest fork',53.2,6.2,'cross',[35, 13])
pl('cabin','The forest cabin',53.4,9.4,'hut',[293])
pl('sbridge','The stone bridge over the Rymerift',55.1,5.4,'bridge',[155])
pl('track334','The overgrown track',46.8,15.6,'cross',[334, 291])
pl('knight','The watchtower of the knight',48.8,17.8,'tower',[115, 80, 15, 189, 324, 135, 174, 288, 162, 302, 98])
pl('dense','The dense forest',51.4,13.2,'copse',[244])
pl('rift','The track along the Rymerift',53.4,15.6,'cross',[147, 207])
pl('bridge47','The guarded bridge',55.1,13.2,'bridge',[47, 111, 307, 57, 140, 282, 187])
pl('x_gate','The city gate',36.0,32.8,'arch',[265, 252])
pl('x_hall','The city hall',33.0,31.2,'hall',[84, 211])
pl('x_ave','The end of the avenue',36.0,28.6,'cross',[191])
pl('x_watch','The port watchtower',35.6,26.8,'whitehouse',[318, 75, 142, 62, 263, 126])
pl('x_red','The red gate',39.2,27.8,'arch',[246, 170, 202])
pl('x_street','The cobbled street',36.0,30.6,'house',[327])
pl('x_cons','The consulate of Sommerlund',41.8,25.6,'hall',[31])
pl('x_fleet','The harbour and the war fleet',38.6,23.35,'ship',[152])
pl('hwy','The highway up the Durenon valley',58.6,8.4,'cross',[176, 322, 45, 277, 59, 332, 92, 254, 344, 69])
pl('camp','The campsite above the highway',60.6,11.0,'tent',[183, 159, 311])
pl('foot','The wooded foothills',59.0,14.6,'hill',[299])
pl('t_mouth','The mouth of Tarnalin',57.4,17.4,'cave',[118, 279])
pl('t_nood','The Noodnic hall',55.8,19.8,'chamber',[23, 144, 295])
pl('t_fork','The fork in the tunnel',59.6,18.8,'cross',[340, 102, 325])
pl('t_wagon','The deserted wagon',57.8,21.2,'cart',[64, 229, 208])
pl('t_plat','The platform above the highway',60.8,21.0,'platform',[164, 172, 52, 338, 234, 256])
pl('t_helg','The Helghast in the tunnel',59.2,23.0,'skull',[134, 38, 304, 269, 313])
pl('t_bar','The barricade',59.2,24.8,'cart',[349, 87, 284])
pl('hammer','Hammerdal',59.2,27.2,'tower',[9, 196, 79, 123, 40, 97, 242])
pl('fleet','The fleet at sea',33.0,3.4,'boat',[216, 49, 193])
pl('fog','The death-hulks in the fog',26.2,2.4,'whirl',[100])
pl('flag','The death-hulk flagship',21.4,0.9,'ship',[30, 258, 272, 17, 5, 166, 328, 113, 204, 73, 336, 185])
pl('swim','In the water',20.8,3.6,'whirl',[267, 286, 109])
pl('hulk','The long death-hulk',17.8,4.8,'ship',[128, 237, 309, 26, 66, 248, 218, 43, 105])
pl('kalkarm','The Kalkarm',14.6,2.0,'boat',[120])
pl('gulf','The Holmgulf',9.0,2.4,'boat',[225])
POINTS={'lk2': (9.8, 33.4)}
ROADS=[('', ['h_arm', 'h_wagon', 'h_tav'], 'road'), ('', ['h_tav', 'h_quay'], 'road'), ('', ['h_quay', 's_kraan'], 'sail'), ('', ['h_quay', 's_trade'], 'sail'), ('', ['h_quay', 's_long'], 'sail'), ('', ['h_quay', 's_wreck'], 'sail'), ('', ['h_quay', 's_pirate'], 'sail'), ('', ['s_kraan', 's_fire'], 'sail'), ('', ['s_trade', 's_fire'], 'sail'), ('', ['s_long', 's_fire'], 'sail'), ('', ['s_wreck', 's_fire'], 'sail'), ('', ['s_pirate', 's_fire'], 'sail'), ('', ['s_fire', 's_cabin', 's_storm', 's_adrift', 's_fboat'], 'sail'), ('', ['s_storm', 'beach'], 'sail'), ('', ['s_adrift', 'beach'], 'sail'), ('', ['fleet', 'fog', 'flag'], 'sail'), ('', ['fog', 'swim'], 'sail'), ('', ['flag', 'swim'], 'sail'), ('', ['flag', 'kalkarm'], 'sail'), ('', ['swim', 'hulk'], 'sail'), ('', ['hulk', 'kalkarm'], 'sail'), ('', ['swim', 'kalkarm'], 'sail'), ('', ['kalkarm', 'gulf', 'h_quay'], 'sail'), ('', ['cr_w', 'cr_j', 'cr_e', 'tree'], 'path'), ('', ['cr_j', 'beach'], 'path'), ('', ['shrine', 'toll', 'chat', 'inn39'], 'path'), ('', ['riders', 'chat'], 'path'), ('', ['riders', 'toll'], 'path'), ('', ['inn39', 'cliff', 'v_inn'], 'path'), ('', ['inn39', 'wheel', 'v_inn'], 'path'), ('', ['v_inn', 'v_yard'], 'lane'), ('', ['v_room', 'v_inn'], 'stair'), ('', ['v_yard', 'v_wheel'], 'lane'), ('', ['v_yard', 'v_wain', 'v_stable', 'v_bridge'], 'road'), ('', ['v_wain', 'v_smith'], 'door'), ('', ['v_smith', 'v_street', 'v_wheel'], 'lane'), ('', ['v_bridge', 'ridge', 'hill138', 'wtower', 'fork35', 'sbridge'], 'path'), ('', ['ridge', 'szall', 'hill138'], 'path'), ('', ['fork35', 'cabin', 'sbridge'], 'path'), ('', ['v_bridge', 'track334', 'knight'], 'path'), ('', ['track334', 'dense'], 'path'), ('', ['knight', 'dense'], 'path'), ('', ['hill138', 'dense'], 'path'), ('', ['wtower', 'dense'], 'path'), ('', ['dense', 'rift', 'bridge47'], 'path'), ('', ['dense', 'bridge47'], 'path'), ('', ['hwy', 'camp', 'foot'], 'road'), ('', ['foot', 't_mouth'], 'path'), ('', ['foot', 't_fork'], 'path'), ('', ['t_mouth', 't_fork'], 'bore'), ('', ['t_mouth', 't_nood'], 'bore'), ('', ['t_nood', 't_fork'], 'bore'), ('', ['t_fork', 't_wagon', 't_helg'], 'bore'), ('', ['t_fork', 't_plat', 't_helg'], 'bore'), ('', ['t_helg', 't_bar'], 'bore'), ('', ['t_nood', 't_bar'], 'bore'), ('', ['t_bar', 'hammer'], 'road'), ('Westgate Lane', ['r_wgate', 'r_westg', 'r_beggar'], 'road'), ('Beggar Lane', ['r_beggar', 'r_corner'], 'road'), ('', ['r_westg', 'r_orange'], 'door'), ('Black Knight Street', ['r_corner', 'r_bk'], 'road'), ('Axe Lane', ['r_wgate', 'r_axe', 'r_bk'], 'road'), ('Anchor Street', ['r_corner', 'r_anch'], 'road'), ('Sage Street', ['r_bk', 'r_back', 'r_lwf'], 'lane'), ('', ['r_anch', 'r_lwf'], 'lane'), ('Ragadorn Bridge', ['r_lwf', 'r_quay'], 'jetty'), ('West Bank Walk', ['r_wgate', 'r_wbw'], 'road'), ('Lookout Street', ['r_wbw', 'r_look', 'lk2', 'r_lwf'], 'road'), ('Booty Walk', ['r_jetty', 'r_booty'], 'road'), ('Tomb Street', ['r_booty', 'r_tombst', 'r_tomb'], 'road'), ('Watchtower Street', ['r_tomb', 'r_watch'], 'road'), ('Eastbank Wharf', ['r_jetty', 'r_quay', 'r_ebw', 'r_oxy'], 'road'), ('Oxyoke Way', ['r_oxy', 'r_smith', 'r_310'], 'road'), ('', ['r_oxy', 'r_trade'], 'door'), ('', ['r_310', 'r_coach'], 'road'), ('Barnacle Street', ['r_jetty', 'r_barn', 'r_j83'], 'road'), ('', ['r_barn', 'r_tav'], 'door'), ('', ['r_tav', 'r_tomb'], 'door'), ('Cooper Way', ['r_j83', 'r_cooper'], 'road'), ('', ['r_cooper', 'r_tav'], 'lane'), ('Unicorn Street', ['r_j83', 'r_uni', 'r_coach'], 'road'), ('East Trade Lane', ['r_quay', 'r_alch', 'r_coach'], 'road'), ('', ['r_coach', 'r_game'], 'door'), ('', ['x_gate', 'x_street', 'x_ave'], 'road'), ('', ['x_gate', 'x_hall'], 'door'), ('', ['x_hall', 'x_street'], 'lane'), ('', ['x_ave', 'x_watch'], 'lane'), ('', ['x_ave', 'x_red'], 'road'), ('', ['x_watch', 'x_red'], 'lane'), ('', ['x_red', 'x_cons'], 'road'), ('', ['x_cons', 'x_fleet'], 'jetty')]
LABEL_OFF=24
LABEL_POS={'r_lwf': (8, 30, 'start'), 'r_anch': (14, 8, 'start'), 'cr_j': (0, 28, 'middle'), 'cr_e': (16, -12, 'start'), 'v_room': (14, 12, 'start'), 'v_wain': (0, 26, 'middle'), 'v_stable': (10, -14, 'start'), 't_plat': (-18, 5, 'end'), 'r_game': (0, -16, 'middle'), 'rift': (14, 10, 'start'), 'x_cons': (0, 28, 'middle')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
COAST=[(-0.6,-0.6),(4.8,-0.6),(5.2,2.6),(4.6,5.0),(4.3,7.6),(4.0,9.6),(5.6,12.0),(9.0,13.0),(13.0,13.4),(16.6,13.6),(19.4,13.2),(22.5,13.6),(26.0,13.4),(29.0,13.0),(32.0,13.2),(35.0,12.6),(37.2,11.2),(38.6,9.0),(40.4,6.6),(43.0,4.4),(46.0,3.0),(49.5,2.2),(53.0,1.6),(55.6,1.2),(57.4,1.6),(59.0,0.8),(60.4,-0.6),(62.4,-0.6),(62.4,37.0),(-0.6,37.0)]
RIVERS=[([(55.1,1.3),(55.0,3.6),(55.1,5.4),(55.2,7.4),(55.0,10.4),(55.2,12.0),(55.1,13.2),(55.0,15.0),(55.3,16.8)],0.55),
 ([(31.9,13.1),(31.8,14.6),(31.8,15.9),(32.1,17.2),(32.6,18.6),(32.8,20.0)],0.22)]
REGIONS=[('woods',[(47.4,4.2),(56.0,3.4),(56.0,19.0),(47.4,19.0)]),('grass',[(43.6,6.0),(47.4,6.0),(47.4,12.4),(43.6,12.4)]),
 ('hills',[(53.8,15.8),(62.4,15.8),(62.4,28.6),(53.8,28.6)]),('valley',[(56.2,1.6),(62.4,1.6),(62.4,15.8),(56.2,15.8)]),
 ('scrub',[(4.0,13.0),(45.0,13.0),(45.0,20.2),(4.0,20.2)]),('grass',[(-0.6,-0.6),(5.4,-0.6),(5.4,12.4),(-0.6,12.4)])]
REGION_LABELS=[('Holmgulf',16.0,6.4,0,'s_fire'),('Wildlands',20.0,18.6,0,'cr_w'),('Durenor Forest',51.4,19.4,0,'dense'),('Rymerift',56.0,9.6,-90,'sbridge'),
 ('Hammerdal Range',56.4,30.4,0,'t_mouth'),('Ragadorn',26.2,14.5,0,'tree'),('Port Bax',58.2,3.0,0,'hwy'),('Holmgard',0.9,9.2,-90,'h_wagon'),('Kirlundin Isles',23.0,-0.2,0,'fog')]
INSETS=[(0.2,20.6,27.4,36.4,'Ragadorn','r_'),(29.4,20.8,44.6,34.0,'Port Bax','x_')]
EXTENT=[(-0.6,-0.9)]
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
INSET_WATER={'r_':[('river',[(11.8,21.2),(11.7,24.0),(11.9,27.0),(11.8,30.0),(11.8,35.8)],1.3)],
 'x_':[('rect',[(29.75,22.0),(44.25,23.2)],0)]}


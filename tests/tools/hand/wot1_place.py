# Avenger! (The Way of the Tiger 1): from the Island of Tranquil Dreams across the Endless Sea to Doomover, north by Mortavalon
# and its arena, Fiendil and the Mountains of Vision, and over the Sea of the Star to Quench-heart Keep. Laid out from the
# book's own directions; Doomover, the arena and the Keep are plans beside the map. Moves into and out of the plans are
# dotted jumps.
TITLE='Avenger'
STYLE='island'
FLOURISH=False
GRID_PRE=('q_',)
U=46
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('temple','The Temple of the Rock',3.0,27.0,'temple',['start', 1, 17, 35, 61, 80, 95, 110, 128, 139, 151, 177, 191])
pl('pirates','The Reavers board the Aquamarin',6.6,25.2,'ship',[232, 257, 280, 310, 332, 345, 360, 371, 380, 396])
pl('grave','The pirate ship, the Watery Grave',4.6,23.6,'ship',[352, 107, 97, 67, 77, 87, 34, 58, 45])
pl('oars',"The Aquamarin's oar deck",8.4,23.4,'ship',[19, 115, 126, 153, 137, 164, 175])
pl('doom','The harbor of Doomover',11.8,21.6,'anchor',[26])
pl('d_sanct','The Sanctuary, the Portal of the Gods',50.6,-1.4,'temple',[208])
pl('d_beatan','The temple of Béatan the Free',51.8,-4.0,'temple',[196, 183, 46, 56, 297])
pl('d_seer',"The Seer's chapel",54.2,-2.2,'hut',[36, 50, 27])
pl('d_obs','The Obsidian Gate and the town crier',46.0,-1.4,'arch',[6])
pl('d_barr','The barracks',43.4,-3.4,'bighouse',[16, 75, 86, 116, 105])
pl('d_gate','The city gate',43.2,-9.6,'arch',[125, 94, 201, 136, 144, 285])
pl('d_market','The slave market and the cathedral of Vasch-Ro',47.0,-4.4,'temple',[408])
pl('d_tav','The Black Sword tavern',44.8,-6.8,'tavern',[307, 194, 186, 176, 214, 206, 225, 237, 248, 256, 268, 296])
pl('d_mon','The monastery of Vile',49.4,-7.2,'temple',[273, 323, 303, 314, 334, 329, 359, 395, 384, 403, 347])
pl('d_webs','The Hall of Webs',52.6,-8.6,'hallx',[414, 342, 375, 298, 287, 368])
pl('feet','The Plain of Feet',13.6,19.8,'mark',[65, 254])
pl('cobra','The Cobra Man and the wagon',17.6,17.4,'person',[212, 315, 227, 357])
pl('carav','The caravan of the priests of Nemesis',15.4,18.4,'person',[223, 195, 171, 182, 135, 163, 96, 63, 71, 82, 55, 157, 407, 376, 387, 129, 44])
pl('river','The river and the bullrushes',16.6,19.4,'water',[103, 4, 12, 419, 123, 21, 37])
pl('wild','The wilderness and the cypress hills',12.8,16.4,'hill',[235])
pl('cave','The cave in the hills',18.6,16.0,'cave',[275])
pl('swales','The Barrow Swales and the Two-headed Giant',23.4,11.2,'hill',[341, 316, 325, 295, 336])
pl('mort','Mortavalon: the triumphal arch',21.0,15.4,'arch',[283, 255])
pl('kwon','The monastery of Kwon in the Gardens of Redemption',22.4,14.2,'temple',[169, 221, 242])
pl('master','The house of the Master of the Arena',19.8,14.0,'bighouse',[290])
pl('a_plat','The descending platform',48.4,16.6,'platform',[261])
pl('a_grass','The Plain of grass and the lions',45.4,14.0,'tiger',[243, 231, 211, 192])
pl('a_ice','The frozen lake and the Snow Giant',51.4,14.0,'pondsm',[252, 220, 202, 184, 146, 160, 111])
pl('a_swamp','The swamp and the Shaggoth',45.4,7.6,'slime',[172, 98, 121, 73])
pl('a_moat','The moat of Floating Mouths',48.4,8.8,'water',[57, 33, 64, 3, 382, 394])
pl('a_desert','The desert and the Cobra Man',51.4,7.6,'person',[134, 42, 25, 13, 412])
pl('a_castle','The miniature castle',48.4,11.0,'battlem',[372, 363, 351, 326, 389, 338, 311, 253])
pl('a_tower',"The Hobgoblin's tower",47.2,12.0,'tower',[281, 267, 293, 272])
pl('blind','The blinded monk in the meadows',25.4,12.2,'person',[93])
pl('fgate','The gate of Fiendil and the old hermit',27.2,13.2,'arch',[260, 114, 234])
pl('volunt','The Volunteer inn',29.0,13.4,'tavern',[200, 100, 76])
pl('alley','The narrow alley',28.0,11.4,'cart',[405, 416, 353, 374, 286, 324])
pl('wheel','Wheel Way and the Toy-maker',31.0,12.0,'whitehouse',[185, 168, 322, 335, 312, 279, 236, 244, 264, 258, 409, 222, 299])
pl('fnorth','The north gate of Fiendil',29.4,10.0,'arch',[289, 203])
pl('efreet','The Efreet',27.6,9.0,'beast',[213, 149, 131, 119, 109, 170, 161, 180, 197])
pl('causew',"The Storm Giant's Causeway",20.0,8.2,'hill',[81])
pl('pass','Fortune Pass',28.6,6.8,'hill',[70, 271, 284, 113])
pl('gwal','Mount Gwalodrun',30.6,5.8,'hill',[210, 193, 133, 173, 143, 83])
pl('togawa',"Togawa's cave",32.2,6.6,'cave',[66, 20, 32, 43, 53, 10, 304])
pl('hut','The hut at the source of the river',27.6,3.4,'hut',[251, 262, 239, 226, 204, 216, 187, 117, 406, 85, 165, 152, 127, 142, 377, 302, 318, 8, 92, 23, 39, 106, 47, 344, 366, 78, 288, 292, 365, 276, 241, 250, 263, 233])
pl('farsnow','The City of Far Snows',20.0,-8.0,'village',[313])
pl('fens','The Trollfens',34.2,3.2,'pond',[59, 41, 30, 5, 14, 417, 404, 385, 343, 327, 362])
pl('ional','Ionalbion',34.0,-0.2,'village',[294])
pl('porp','The Porpoise on the Sea of the Star',32.6,-4.0,'ship',[337])
pl('druath','Druath Glennan and the poor house',30.6,-9.0,'village',[219, 205, 190])
pl('shack','The shack beneath the city wall',31.8,-8.0,'hut',[300])
pl('fiendil_road','The long way round the Mountains of Vision',31.6,9.4,'mark',[122])
pl('q_gate','The gatehouse and the iron-maidens',69.0,2.8,'arch',[179, 162, 104, 124, 354, 22, 62, 31, 15])
pl('q_bail','The outer bailey',74.8,1.6,'court',[48, 112, 74, 277, 38, 28])
pl('q_parl','The parlour of the Keep',71.0,-1.0,'hhall',[99, 88])
pl('q_hide','The hole in the ground outside',77.2,5.8,'hole',[145, 7, 166, 79, 138, 418])
pl('q_moat','The moat below the walls',76.8,-1.6,'water',[392, 52, 91, 108, 156, 147, 132])
pl('q_derel','The derelict tower',75.0,-8.8,'tower',[120, 11, 355, 415, 393, 388])
pl('q_inner','The Inner Bailey',73.6,-4.0,'court',[18, 381])
pl('q_grille','The grille and the tunnel',65.2,5.0,'manhole',[402, 398])
pl('q_cavern','The cavern of the Elder God',59.0,6.0,'den',[383, 358, 373, 333, 321, 349, 309])
pl('q_tort','The torture chamber',62.6,4.8,'htort',[282, 291, 238, 249, 259, 224])
pl('q_hall','The hallway of the Keep',67.4,-1.0,'hhall',[270, 215, 207, 188, 198, 346, 369])
pl('q_stair','The spiral staircase',69.2,-2.8,'stairs',[2, 399])
pl('q_roof','The roof of the Great Keep',69.2,-5.6,'court',[174, 331, 269, 247, 230, 218, 189, 199, 209, 178, 305, 101, 89, 266, 390, 401, 340, 330, 410, 301, 306, 278, 240, 84, 54, 150, 319, 228, 245, 367, 155, 68, 24, 411, 118, 308, 181, 167, 350, 69, 51, 40, 378, 159, 420])
pl('q_doom','The Sword of Doom turret',66.8,-6.8,'tower',[320, 339, 265, 328, 229, 158, 274, 317, 154, 217])
pl('q_mantis','The Scarlet Mantis turret',69.2,-7.6,'tower',[148, 361, 364, 370, 348, 397, 386])
pl('q_whirl','The Black Whirlpool turret',71.6,-6.8,'tower',[130, 141, 102, 140, 413, 29, 379, 49, 60, 72, 90, 400, 9, 246, 391])
POINTS={'w1': (15.0, 13.0), 'w2': (19.6, 11.4), 'r1': (26.6, 11.4), 's1': (29.0, 0.2), 's2': (29.8, -3.6), 'n1': (24.0, -2.0), 'qm1': (77.4, 3.0)}
ROADS=[('', ['temple', 'pirates'], 'sail'), ('', ['pirates', 'grave'], 'path'), ('', ['pirates', 'oars'], 'path'), ('', ['grave', 'oars'], 'path'), ('', ['oars', 'doom'], 'sail'), ('', ['doom', 'feet'], 'road'), ('', ['feet', 'carav'], 'road'), ('', ['carav', 'cobra'], 'road'), ('', ['cobra', 'mort'], 'road'), ('', ['carav', 'river'], 'path'), ('', ['river', 'cobra'], 'path'), ('', ['cobra', 'cave'], 'path'), ('', ['master', 'cave'], 'bore'), ('', ['feet', 'wild'], 'path'), ('', ['wild', 'cobra'], 'path'), ('', ['wild', 'w1', 'w2', 'swales'], 'path'), ('', ['mort', 'master'], 'lane'), ('', ['mort', 'kwon'], 'lane'), ('', ['kwon', 'causew'], 'road'), ('', ['kwon', 'fgate'], 'road'), ('', ['swales', 'blind'], 'path'), ('', ['blind', 'fgate'], 'path'), ('', ['fgate', 'volunt'], 'lane'), ('', ['volunt', 'wheel'], 'lane'), ('', ['volunt', 'alley'], 'lane'), ('', ['alley', 'fnorth'], 'lane'), ('', ['wheel', 'fnorth'], 'lane'), ('', ['fnorth', 'efreet'], 'road'), ('', ['fgate', 'r1', 'efreet'], 'path'), ('', ['efreet', 'causew'], 'path'), ('', ['efreet', 'pass'], 'path'), ('', ['pass', 'gwal'], 'path'), ('', ['gwal', 'togawa'], 'path'), ('', ['pass', 'hut'], 'path'), ('', ['pass', 'fiendil_road'], 'path'), ('', ['hut', 'fens'], 'path'), ('', ['fens', 'ional'], 'path'), ('', ['ional', 'porp'], 'sail'), ('', ['porp', 'shack'], 'sail'), ('', ['hut', 's1', 's2', 'druath'], 'path'), ('', ['hut', 'n1', 'farsnow'], 'path'), ('', ['d_obs', 'd_sanct'], 'lane'), ('', ['d_sanct', 'd_beatan'], 'lane'), ('', ['d_beatan', 'd_seer'], 'lane'), ('', ['d_obs', 'd_barr'], 'lane'), ('', ['d_obs', 'd_market'], 'lane'), ('', ['d_market', 'd_tav'], 'lane'), ('', ['d_market', 'd_mon'], 'lane'), ('', ['d_mon', 'd_webs'], 'lane'), ('', ['d_barr', 'd_gate'], 'lane'), ('', ['d_tav', 'd_gate'], 'lane'), ('', ['a_plat', 'a_grass'], 'path'), ('', ['a_plat', 'a_ice'], 'path'), ('', ['a_grass', 'a_ice'], 'path'), ('', ['a_grass', 'a_swamp'], 'path'), ('', ['a_swamp', 'a_desert'], 'path'), ('', ['a_swamp', 'a_moat'], 'path'), ('', ['a_desert', 'a_moat'], 'path'), ('', ['a_moat', 'a_castle'], 'path'), ('', ['a_ice', 'a_castle'], 'path'), ('', ['a_castle', 'a_tower'], 'stair'), ('', ['q_gate', 'q_bail'], 'lane'), ('', ['q_gate', 'q_hide'], 'path'), ('', ['q_grille', 'q_hide'], 'path'), ('', ['q_hide', 'q_moat'], 'path'), ('', ['q_moat', 'q_bail'], 'path'), ('', ['q_moat', 'q_derel'], 'path'), ('', ['q_bail', 'q_parl'], 'door'), ('', ['q_bail', 'q_inner'], 'door'), ('', ['q_derel', 'q_inner'], 'stair'), ('', ['q_inner', 'q_hall'], 'door'), ('', ['q_inner', 'q_stair'], 'door'), ('', ['q_hall', 'q_stair'], 'lane'), ('', ['q_grille', 'q_cavern'], 'bore'), ('', ['q_cavern', 'q_tort'], 'bore'), ('', ['q_tort', 'q_hall'], 'stair'), ('', ['q_stair', 'q_roof'], 'stair'), ('', ['q_inner', 'q_roof'], 'stair'), ('', ['q_roof', 'q_doom'], 'lane'), ('', ['q_roof', 'q_mantis'], 'lane'), ('', ['q_roof', 'q_whirl'], 'lane')]
LABEL_OFF=24
LABEL_POS={'grave': (0, 30, 'middle'), 'd_gate': (18, 6, 'start'), 'd_market': (0, 30, 'middle'), 'd_barr': (0, 30, 'middle'), 'd_obs': (0, 30, 'middle'), 'd_sanct': (0, -24, 'middle'), 'a_swamp': (0, -24, 'middle'), 'a_grass': (0, 30, 'middle'), 'a_desert': (0, -24, 'middle'), 'a_ice': (0, 30, 'middle'), 'q_moat': (-30, 6, 'end'), 'q_parl': (0, 34, 'middle'), 'q_tort': (26, 6, 'start'), 'doom': (16, 6, 'start'), 'kwon': (0, -22, 'middle'), 'master': (0, 30, 'middle'), 'wheel': (16, 6, 'start'), 'volunt': (0, -24, 'middle')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
import sys
sys.path.insert(0,'/tmp/wot1/map')
# the Greater Continent's west coast (the Endless Sea to the west), the Island of Tranquil Dreams, and the Sea of the Star
COAST=[(13.8,33.0),(80.0,33.0),(80.0,-14.0),(17.4,-14.0),(14.6,-6.0),(12.6,-1.0),(11.0,4.0),(11.4,9.0),(10.2,13.6),(10.6,17.4),(10.9,20.4),(10.6,22.0),(11.6,23.4),(12.4,25.6),(12.6,28.0)]
ISLES=[[(1.2,25.6),(3.4,25.0),(5.0,26.2),(4.8,28.0),(3.2,29.0),(1.4,28.4),(0.8,27.0)]]
LAKES=[[(33.0,-9.8),(34.4,-6.4),(38.6,-6.0),(35.4,-3.8),(36.8,0.2),(33.4,-1.8),(29.4,-0.4),(31.4,-4.0),(27.8,-6.4),(32.2,-6.2)]]
RIVERS=[([(28.4,6.0),(28.0,7.8),(27.0,9.6),(26.2,11.2),(25.0,13.6),(23.2,16.2),(21.0,18.2),(18.2,19.8),(16.0,21.4),(14.2,24.2),(12.9,27.4),(12.0,28.6)],0.16)]
REGIONS=[('hills',[(17.0,6.4),(34.6,5.0),(35.0,7.6),(30.6,9.8),(17.6,9.6)]),
 ('marsh',[(32.4,2.0),(36.4,1.6),(36.8,4.6),(32.8,4.8)]),('marsh',[(11.2,11.4),(14.4,11.0),(14.4,13.6),(11.0,13.8)]),
 ('woods',[(11.4,14.8),(15.4,14.2),(16.4,16.6),(11.6,17.4)]),('hills',[(17.4,14.6),(19.4,14.8),(20.0,17.2),(17.6,17.0)]),
 ('hills',[(21.6,10.2),(24.8,10.4),(24.6,12.0),(21.8,12.0)]),('scrub',[(23.0,12.6),(27.0,14.4),(26.0,17.6),(22.4,17.0)]),
 ('grass',[(11.4,18.4),(16.0,17.8),(16.8,21.6),(11.6,22.6)]),
 ('snow',[(14.0,-12.0),(80.0,-12.0),(80.0,-0.6),(26.6,0.8),(22.0,1.6),(13.0,0.8)])]
REGION_LABELS=[('The Endless Sea',4.0,12.0,0,'temple'),('Island of Tranquil Dreams',6.4,30.2,0,'temple'),('Mountains of Vision',24.2,7.4,0,'causew'),
 ('Sea of the Star',34.4,-6.4,0,'porp'),('Trollfens',35.0,5.4,0,'fens'),('Plain of Feet',16.8,23.4,0,'feet'),
 ('the wastelands',26.4,17.0,0,'blind'),('Greenfen',12.6,11.0,0,'swales'),('the Far Snows',20.0,-10.4,0,'farsnow'),('the Wold',24.6,-5.4,0,'shack'),
 ('Quench-heart Keep: see the plan',25.6,-7.6,0,'shack'),
 ('river Fortune',20.0,21.2,0,'river'),('the ground floor',66.9,-2.7,0,'q_hall'),('the vaults beneath',60.0,4.0,0,'q_cavern')]
INSETS=[(41.4,-11.2,56.0,1.6,'Doomover','d_'),(41.4,2.6,56.0,18.0,'The arena of Mortavalon','a_'),(56.6,-11.2,78.6,7.8,'Quench-heart Keep','q_')]
from coords import SHAPES as INSET_SHAPES
INSET_WATER={'a_':[('river',[(46.9,9.2),(48.4,8.6),(49.9,9.2),(50.4,10.8),(49.9,12.4),(48.4,13.0),(46.9,12.4),(46.4,10.8),(46.9,9.2)],0.38)]}
EXTENT=[(-0.6,-11.6),(79.2,31.0)]
def build_secs(key):
    import json
    S=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4]] for k,v in P.items()}
    seen={}
    for k,ss in secs.items():
        for s in ss:
            if s in seen: print('TWICE',s,seen[s],k)
            seen[s]=k
    miss=[s for s in S['sections'] if s not in seen and s not in S.get('stay',[])]
    if miss: print('UNPLACED',miss)
    return secs


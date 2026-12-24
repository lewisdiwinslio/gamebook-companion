# Inferno! (The Way of the Tiger 6): Irsmuncast nigh Edge and its farmland; the narrow valley of a tributary of the River of
# Beasts where Cassandra's Orcs are camped behind earthworks; the road north-east over the last hills and forests to the
# northern end of the Rift. Plans beside the map: Irsmuncast and its Palace, and the Rift drawn in section, from the canyon
# road down through the first, second, third and fourth tiers to the lair of the Worldworm.
import sys; sys.path.insert(0,'/tmp/wot6/map')
from coords import IO,RO
TITLE='Inferno'
STYLE='island'
FLOURISH=False
GRID_PRE=()
U=46
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('i_throne','The Throne Room of the Palace',4.0,37.6,'hhall',['start', 1, 11, 41, 61, 71, 103, 113, 123, 133, 143, 153, 173, 175, 181, 183, 193, 195, 203, 213, 215, 223, 233, 235, 243, 251, 253, 255, 263, 275, 283, 295, 303, 313, 315, 323, 333, 335, 343, 353, 355, 363, 383, 391, 393, 403, 413, 25, 45, 201, 105, 65, 5, 83, 163])
pl('i_temple','The Temple to Kwon',9.4,38.4,'temple',[85, 373])
pl('i_gate','The gates of Irsmuncast: setting out for the Rift',6.6,41.4,'gate',[125, 145, 185])
pl('w_fields','The farmland of Irsmuncast: the farmer and his ox-cart',15.4,29.2,'mark',[93, 422])
pl('w_mouth','The narrow valley of the tributary: before the earthworks',11.0,26.2,'battlem',[31, 51, 91, 101, 111, 121, 131, 141, 151, 271, 291, 301, 311, 321])
pl('w_head',"The head of the valley, at the tributary's source",3.0,26.0,'glen',[23, 81])
pl('w_pinn','The pinnacle of rock: Cassandra on the lookout',4.8,28.4,'hill',[161, 211, 221, 231, 241, 261, 191, 21])
pl('w_scree','The top of the northern scree slope',8.0,23.2,'hill',[281, 351, 361])
pl('w_camp','The Orcish encampment',7.4,26.0,'camp',[341, 371, 381, 3, 13, 171, 273, 63, 331, 33, 293])
pl('w_camps','Camps on the road to the Rift, with Foxglove',24.4,15.6,'camp',[205, 225, 245, 265, 285, 305, 325, 345, 365, 15, 35, 75, 115, 135, 155, 385, 405, 412])
pl('w_edge','The lip of the chasm at the northern end of the Rift',30.2,5.6,'chasm',[95, 165, 55])
pl('r_road','The roadway down the canyon face: the first archway and its deserted guard-post',40.0,2.2,'sign',[7, 395, 67, 287])
pl('r_arch','The second archway: the Dwarf-Troll guard-post',44.0,4.6,'arch',[87, 307, 127, 147, 167, 187, 207, 227, 247, 17, 37, 57, 77, 97, 117, 137, 157, 177, 197, 347, 367, 387, 407, 119, 139, 159, 179, 199, 219, 239, 259])
pl('r_bend','The bend: the gatecastle and the Firedrake',40.0,7.2,'fortbattle',[237, 79, 99, 279, 329, 349, 369, 389])
pl('r_stair','The crumbling stairway between two spurs',48.6,2.0,'stairs',[107, 327, 375, 415])
pl('r_gallery','The gallery of caves on the first tier',49.0,7.6,'den',[27, 257, 267])
pl('r_tun1','The tunnels below the gallery: the sister of Nullaq',52.4,10.6,'manhole',[277, 297, 317, 337, 357, 377, 397, 19, 59])
pl('r_fresco','The cavern of the fresco',46.4,10.2,'den',[217, 417])
pl('r_t2','The second tier: where countless tunnels meet',48.6,13.6,'mark',[9, 39])
pl('r_house','The cavern-house of the two Dark Elves',43.4,15.2,'house',[299, 379, 399, 419, 49, 29, 69, 89, 109, 129, 149, 169, 189, 209, 229, 249, 269])
pl('r_fork','The choice of tunnels',50.2,16.2,'mark',[289, 319, 402])
pl('r_rails','The rusty-railed tunnel: Lord Sile',54.4,16.6,'manhole',[359, 2, 210, 22, 42, 230, 250, 270, 62, 82, 102, 122, 142, 162, 182, 92, 112, 132, 152, 12, 32, 72, 362, 382, 202, 222, 242, 262, 282])
pl('r_sile',"Lord Sile's domain: the Orc prison",58.4,18.4,'jail',[302, 322, 342])
pl('r_stair2','The steep stone stairway down to the Sacred Vault',47.4,18.2,'stairs',[409, 339])
pl('r_vault','The Sacred Vault on the second tier',43.8,20.2,'temple',[172, 252, 192, 212, 232, 272, 292, 312, 332, 10, 30, 50, 392, 70, 90, 130, 150, 170, 190, 110, 290, 310])
pl('r_landing','The stone landing: the scene of a battle',54.0,22.4,'skull',[52])
pl('r_stair3','The twisting stairways down to the third tier',46.4,22.8,'stairs',[372, 390])
pl('r_t3','The huge halls of the third tier',49.6,25.4,'hhall',[208, 330, 370])
pl('r_arches','The cavern of fluted arches: the Adventurers',45.2,27.8,'chamber',[228, 248, 268, 288, 308, 328, 348, 368, 358, 378, 388, 398, 408, 418, 6, 26, 46, 106, 118, 138, 158, 178, 16, 58, 86, 98, 38, 126, 146, 18, 78, 198, 218, 238, 246, 278, 298, 318, 338, 386, 346, 366, 226, 66, 36, 206, 406, 258, 266, 286])
pl('r_etch','The chamber of the spider etching: the sister of Nullaq',53.8,27.6,'roomx',[140, 240, 350, 20, 40, 100, 120, 168, 180, 200, 220, 128, 148, 260, 280, 300, 340, 400, 423, 380])
pl('r_fire','The tunnel and the wall of flame',56.4,25.8,'manhole',[160, 352, 60, 80, 188, 320, 8, 28, 48, 68])
pl('r_way4','The long way down to the fourth tier',51.0,30.8,'stairs',[410, 306, 326])
pl('r_plaza','The balcony above the plaza of guruka trees on the fourth tier',48.0,33.8,'plaza',[56, 76, 96, 116, 136, 156, 196, 216, 316, 376])
pl('r_giants',"The Fire Giants' Stair",43.6,35.4,'statue',[336])
pl('r_secret','The secret doorway and its tunnel',52.2,35.2,'manhole',[176, 236, 276, 296])
pl('r_samovar','The alcove of the samovar',56.0,36.6,'casket',[356, 4, 24, 44, 64, 84, 104, 124])
pl('r_hall','The great hallway of dressed stone',52.6,38.8,'hhall',[416, 164])
pl('r_thrones','The Way of Thrones',48.2,40.4,'idol',[256])
pl('r_narrow','The narrow way',56.8,40.4,'manhole',[184, 204])
pl('r_room','The tapestried room: Cassandra, Tyutchev and Thaum',59.2,43.0,'hhall',[224, 244, 264, 284, 304, 324, 344, 364, 384, 404, 14, 54, 74, 94, 114, 134, 154, 166, 174, 186, 194, 214, 234, 254, 274, 294, 309, 314, 334, 354, 360, 374, 396, 401, 414, 47, 144, 394, 34])
pl('r_worm','The lair of the Worldworm',54.6,45.0,'pitx',[411, 420, 421, 53, 424])
POINTS={'w1': (60.0, 23.4), 'w2': (59.6, 30.4), 'w3': (9.2, 28.4), 'w4': (12.8, 29.6), 'w5': (12.6, 31.2), 'w6': (6.4, 30.6), 'w7': (2.2, 23.4), 'w8': (5.0, 21.0), 'w9': (11.8, 21.4)}
ROADS=[('', ['i_gate', 'i_throne'], 'lane'), ('', ['i_temple', 'i_throne'], 'lane'), ('', ['r_arch', 'r_bend'], 'road'), ('', ['r_arch', 'r_fresco'], 'bore'), ('', ['r_arch', 'r_road'], 'road'), ('', ['r_arch', 'r_stair'], 'road'), ('', ['r_arches', 'r_t3'], 'bore'), ('', ['r_arches', 'r_way4'], 'bore'), ('', ['r_etch', 'r_fire'], 'bore'), ('', ['r_etch', 'r_t3'], 'bore'), ('', ['r_fire', 'r_landing'], 'bore'), ('', ['r_fork', 'r_house'], 'bore'), ('', ['r_fork', 'r_rails'], 'bore'), ('', ['r_fork', 'r_stair2'], 'bore'), ('', ['r_fork', 'r_t2'], 'bore'), ('', ['r_fresco', 'r_t2'], 'bore'), ('', ['r_fresco', 'r_tun1'], 'bore'), ('', ['r_gallery', 'r_stair'], 'bore'), ('', ['r_gallery', 'r_tun1'], 'bore'), ('', ['r_giants', 'r_plaza'], 'bore'), ('', ['r_hall', 'r_narrow'], 'bore'), ('', ['r_hall', 'r_samovar'], 'bore'), ('', ['r_hall', 'r_secret'], 'bore'), ('', ['r_hall', 'r_thrones'], 'bore'), ('', ['r_house', 'r_t2'], 'bore'), ('', ['r_landing', 'r_rails'], 'bore'), ('', ['r_landing', 'r_sile'], 'bore'), ('', ['r_landing', 'r_stair3'], 'bore'), ('', ['r_landing', 'r_t3'], 'bore'), ('', ['r_landing', 'w1', 'w2', 'r_way4'], 'bore'), ('', ['r_narrow', 'r_room'], 'bore'), ('', ['r_plaza', 'r_secret'], 'bore'), ('', ['r_plaza', 'r_way4'], 'bore'), ('', ['r_rails', 'r_sile'], 'bore'), ('', ['r_rails', 'r_stair2'], 'bore'), ('', ['r_road', 'r_stair'], 'road'), ('', ['r_room', 'r_worm'], 'bore'), ('', ['r_samovar', 'r_secret'], 'bore'), ('', ['r_stair2', 'r_vault'], 'bore'), ('', ['r_stair3', 'r_t3'], 'bore'), ('', ['r_stair3', 'r_vault'], 'bore'), ('', ['r_t2', 'r_tun1'], 'bore'), ('', ['w_camp', 'w3', 'w4', 'w_fields'], 'path'), ('', ['w_camp', 'w_mouth'], 'path'), ('', ['w_camp', 'w_pinn'], 'path'), ('', ['w_camp', 'w_scree'], 'path'), ('', ['w_camps', 'w_edge'], 'path'), ('', ['w_fields', 'w5', 'w6', 'w_pinn'], 'path'), ('', ['w_head', 'w7', 'w8', 'w9', 'w_mouth'], 'path'), ('', ['w_head', 'w_pinn'], 'path'), ('', ['w_mouth', 'w_scree'], 'path')]
LABEL_OFF=24
LABEL_POS={'w_edge': (-24, 5, 'end'), 'r_road': (-10, -24, 'start'), 'r_bend': (-46, 54, 'start'), 'r_fork': (12, -12, 'start'), 'r_rails': (12, -16, 'start'), 'r_stair2': (-16, 5, 'end'), 'r_t3': (-38, 5, 'end'), 'r_arches': (-36, 5, 'end'), 'r_fire': (-14, 5, 'end'), 'r_secret': (14, -12, 'start'), 'r_samovar': (14, 5, 'start')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
import sys
sys.path.insert(0,'/tmp/wot6/map')
import coords as _c
J=_c.J
COAST=[(-3.0,-4.0),(66.0,-4.0),(66.0,50.6),(-3.0,50.6)]
ISLES=[]
LAKES=[]
RIVERS=[([(1.6,25.8),(4.4,25.6),(7.4,25.4),(9.6,25.7),(11.6,26.4),(12.8,29.4),(14.2,33.2),(14.6,37.0),(15.2,43.0),(15.0,49.6)],0.18)]
REGIONS=[('rift',[(30.6,3.2),(32.6,2.8),(33.6,8.0),(33.8,18.0),(33.6,30.0),(33.8,46.0),(32.4,48.6),(31.4,44.0),(31.2,30.0),(31.0,16.0),(30.4,8.0)]),
 ('hills',[(1.2,20.2),(12.6,19.8),(13.0,22.6),(10.0,24.4),(4.0,24.6),(1.0,23.0)]),
 ('hills',[(1.6,27.4),(9.8,27.2),(11.4,28.6),(9.0,30.2),(3.0,30.4),(1.2,29.2)]),
 ('grass',[(13.2,26.6),(22.6,25.4),(24.2,31.4),(18.0,33.6),(13.8,32.2)]),
 ('hills',[(20.2,9.0),(27.4,8.0),(28.6,12.4),(26.6,14.0),(21.0,13.6)]),
 ('woods',[(25.0,3.6),(29.4,3.0),(29.8,7.8),(27.2,8.4),(24.6,6.8)])]
REGION_LABELS=[('The Rift, the Bowels of Orb: see the plan',32.4,26.0,90,'w_edge'),('Irsmuncast nigh Edge: see the plan',21.4,25.4,0,'i_throne'),
 ('The farmland of Irsmuncast',18.6,31.8,0,'w_fields'),('The valley of the tributary',6.4,21.6,0,'w_mouth'),
 ('The last hills before the Rift',24.0,10.6,0,'w_camps'),('The last forest',27.0,4.4,0,'w_edge'),
 ('To the River of Beasts',16.6,46.6,0,'w_mouth')]
INSETS=[(IO[0],IO[1]-0.2,IO[0]+12.4,IO[1]+9.0,'Irsmuncast nigh Edge, and the Palace','i_'),(RO[0],RO[1]-0.2,RO[0]+26.8,RO[1]+49.6,'The Rift, in section: the canyon wall and the tiers below','r_')]
from coords import SHAPES as INSET_SHAPES
INSET_WATER={}
CITY_ICONS=[(19.2,27.6,'i_','village'),(31.6,7.6,'r_','cave')]
EXTENT=[(-1.4,-2.4),(64.6,49.4)]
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


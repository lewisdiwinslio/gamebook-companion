# Warbringer! (The Way of the Tiger 5): Irsmuncast nigh Edge on the Rift; west to the Spires of Foreshadowing and the march
# to meet Honoric; past the southern tip of the Rift to the plain of the Inner Sea and Serakub, or south through the Forests
# of Passing to Greydawn. Laid out from the map of Orb in this book and its own directions; the city and its Palace, and the
# battlefield in the valley of the River of Beasts (from the map at 342), are plans beside the map.
import sys; sys.path.insert(0,'/tmp/wot5/map')
from coords import PO,BO
TITLE='Warbringer'
STYLE='island'
FLOURISH=False
GRID_PRE=()
U=46
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('p_roof','The battlemented tower at the top of the Palace',49.0,2.6,'tower',['start', 1, 45, 123, 135, 71, 353, 97, 339, 313, 293, 303])
pl('p_hall','The hallway outside the Throne Room: the Cave Troll',51.8,3.6,'hhall',[57, 189, 233, 385, 359, 379, 333, 291, 195, 173, 155, 211, 247, 393, 19])
pl('p_throne','The Throne Room',51.0,0.0,'hhall',[177, 187, 197, 311, 13, 51, 111, 357, 347, 337, 327, 317, 411, 245, 11, 21, 31, 81, 91, 101, 103, 133, 183, 159, 239, 219])
pl('p_bed','The royal bedchamber',56.0,2.2,'hbed',[121, 141, 151, 161, 171, 229, 249, 259])
pl('p_star','The Star Chamber: the war council',61.0,1.0,'htable',[191, 131, 201, 221, 241, 261, 61, 351, 381, 391, 43, 401, 301, 251, 361, 321, 271, 281, 169, 269])
pl('p_vault','The secret chamber beneath the Throne Room: Mardolh',43.6,0.2,'roomx',[299, 329, 137, 181, 149, 193, 223, 231, 257])
pl('p_dung','The dungeons, the tombs and the graveyard of Lord Kalmon',41.6,6.0,'stones',[267, 273])
pl('p_gate','The great gateway of the Palace',50.2,7.6,'gate',[3, 107, 87, 95, 363, 389, 417])
pl('p_garden','The Palace gardens',48.2,5.2,'garden',[375, 399, 117, 125, 371, 345, 355])
pl('p_sky','The sky above Irsmuncast: griffon against dragon-vulture',45.0,2.4,'fly',[109, 83, 63, 75, 41, 49, 145, 165, 47, 113, 23])
pl('p_mill','The windmill tower on Seven Post Road',43.4,10.8,'spire',[73, 55])
pl('p_square','The Square of the Seasons, before the Temple to Time',59.6,10.8,'plaza',[33, 153])
pl('p_avenue','The Avenue of Seasons',54.6,6.2,'mark',[25, 405, 369, 409, 419])
pl('p_barr','The barracks: Antocidas and the mercenaries',56.6,9.8,'fortbattle',[37, 289, 297, 305, 315, 319, 331, 349, 367])
pl('w_irs','Irsmuncast nigh Edge, its walls',20.0,10.0,'village',[99, 199, 420])
pl('w_north','North of Irsmuncast: the smaller force from the Rift',20.4,3.4,'camp',[179])
pl('w_wargr','The passes of the Mountains of Vision, on the way to Wargrave Abbas',15.6,0.6,'hill',[93])
pl('w_spires','The Spires of Foreshadowing: the palace of Dom the Prescient',6.6,8.4,'village',[163, 397, 9, 407, 29, 39, 59, 69, 79, 89, 119, 139])
pl('w_rift','Past the southern tip of the Rift: the invisible Spawn',24.8,17.6,'rocks',[53, 243, 253, 203, 213, 263, 283, 323])
pl('w_burnt','The burnt earth by the rock and the dead tree: the executioner spiders',27.6,19.8,'skull',[343, 373, 5, 15, 35, 65, 85, 105, 115, 143, 175, 205, 215, 225, 383, 403, 413])
pl('w_wild','The wilderness south of the Rift',27.2,23.0,'mark',[185])
pl('w_plain','The plain of the Inner Sea, east of the Rift',31.6,21.6,'mark',[235, 17])
pl('w_serak','Serakub, the City of Gardens: the Boule',34.6,24.4,'village',[27, 67, 77, 127, 147, 157, 167, 207, 217, 227, 237, 277, 287, 307, 377, 285, 387])
pl('w_pass','The Forests of Passing',22.6,26.0,'copse',[255, 365])
pl('w_horn','The Lands of Beasts, round the Mountains of Horn',21.0,29.4,'glen',[265])
pl('w_grey','Greydawn',16.8,30.4,'village',[275, 295, 325, 335, 395, 415, 129])
pl('w_march','The march west, to meet Honoric',11.6,15.6,'sign',[209, 309, 279, 341])
pl('b_vill',"The village of Bridgebeam: your army's camp",46.9,33.2,'village',[2, 100])
pl('b_camp',"Honoric's camp about the Manor House",41.96,23.13,'camp',[12, 22, 32, 42, 52, 62, 72, 82, 92, 102, 112, 122, 132, 142, 152, 162, 172, 182, 192, 202, 212, 222, 232, 242, 252, 262, 272, 282, 292, 302, 312, 322, 332, 400, 336])
pl('b_green','The Greenridge: the council of war and the command post',53.36,25.79,'hill',[342, 352, 362, 372, 124, 238, 382, 4, 410, 254, 24, 34, 412, 388, 44, 38, 48, 58, 68, 78, 88, 98, 28, 236, 246, 256, 266, 276, 286, 296, 306, 316, 326, 346, 114, 134, 144, 154, 174, 164, 184, 244])
pl('b_tall','Tallhill: the command post',52.79,20.47,'hill',[14, 392, 94, 308, 318, 328, 338, 348, 358, 368, 398, 418, 378, 408, 26, 36, 18, 106, 116, 126, 136, 146, 156])
pl('b_mound',"Colwyn's Mound: the command post",48.61,18.48,'hill',[402, 104, 344, 354, 364, 374, 384, 394, 10, 20, 30, 40, 50, 180, 190, 200, 60, 70, 80, 90, 110, 120, 130, 334, 140, 150, 160, 170, 260, 270, 280, 290, 300, 310, 320, 210, 220, 230, 240, 56, 46, 86, 166, 96, 186, 226])
pl('b_ditch',"The ditch of Reek's Stream: the duel with Honoric",46.33,20.47,'fence',[74, 84, 54, 64, 414, 404, 330, 340, 350, 360, 370, 380, 390, 8])
pl('b_farm',"Before Hartwig Fell's Farm: the charge on the Legion",50.13,23.51,'fortbattle',[76, 158, 176, 168, 178, 188, 198, 208, 218, 228, 6, 16, 66, 248, 356, 366, 196, 206, 216, 250, 376, 386, 396, 406])
pl('b_copse','Crossway Copse',49.56,27.5,'copse',[108, 118, 128, 138, 148, 7, 268, 258, 278, 288, 298])
pl('b_ford','The Ford',47.28,27.92,'river',[416, 194, 204, 214, 224, 234, 264, 274, 284, 294, 304, 314, 324])
POINTS={'w1': (47.1, 15.65), 'w2': (54.9, 17.6), 'w3': (47.4, 16.3), 'w4': (49.6, 29.1), 'w5': (53.4, 6.8), 'w6': (51.2, 5.6), 'w7': (45.4, 6.8)}
ROADS=[('', ['b_camp', 'b_ford'], 'path'), ('', ['b_camp', 'b_vill'], 'path'), ('', ['b_copse', 'b_farm'], 'path'), ('', ['b_copse', 'b_green'], 'path'), ('', ['b_ditch', 'w1', 'w2', 'b_green'], 'path'), ('', ['b_ditch', 'b_mound'], 'path'), ('', ['b_ditch', 'w3', 'b_tall'], 'path'), ('', ['b_farm', 'b_ford'], 'path'), ('', ['b_farm', 'b_green'], 'path'), ('', ['b_farm', 'b_mound'], 'path'), ('', ['b_ford', 'w4', 'b_green'], 'path'), ('', ['b_ford', 'b_mound'], 'path'), ('', ['b_green', 'b_mound'], 'path'), ('', ['b_green', 'b_tall'], 'path'), ('', ['b_green', 'b_vill'], 'path'), ('', ['b_mound', 'b_tall'], 'path'), ('', ['p_avenue', 'p_barr'], 'lane'), ('', ['p_avenue', 'p_gate'], 'lane'), ('', ['p_avenue', 'p_square'], 'lane'), ('', ['p_avenue', 'p_throne'], 'lane'), ('', ['p_barr', 'w5', 'w6', 'p_garden'], 'lane'), ('', ['p_barr', 'p_square'], 'lane'), ('', ['p_bed', 'p_star'], 'door'), ('', ['p_bed', 'p_throne'], 'door'), ('', ['p_dung', 'p_mill'], 'lane'), ('', ['p_dung', 'p_vault'], 'lane'), ('', ['p_garden', 'p_gate'], 'lane'), ('', ['p_garden', 'p_roof'], 'stair'), ('', ['p_garden', 'p_sky'], 'lane'), ('', ['p_gate', 'p_hall'], 'lane'), ('', ['p_gate', 'p_mill'], 'lane'), ('', ['p_gate', 'w7', 'p_sky'], 'lane'), ('', ['p_hall', 'p_roof'], 'stair'), ('', ['p_hall', 'p_throne'], 'door'), ('', ['p_mill', 'p_square'], 'lane'), ('', ['p_roof', 'p_throne'], 'stair'), ('', ['p_sky', 'p_throne'], 'lane'), ('', ['p_square', 'p_star'], 'lane'), ('', ['p_star', 'p_throne'], 'door'), ('', ['p_throne', 'p_vault'], 'stair'), ('', ['w_burnt', 'w_rift'], 'path'), ('', ['w_burnt', 'w_wild'], 'path'), ('', ['w_grey', 'w_horn'], 'path'), ('', ['w_grey', 'w_pass'], 'path'), ('', ['w_horn', 'w_pass'], 'path'), ('', ['w_irs', 'w_spires'], 'road'), ('', ['w_pass', 'w_plain'], 'path'), ('', ['w_pass', 'w_wild'], 'path'), ('', ['w_plain', 'w_serak'], 'path'), ('', ['w_plain', 'w_wild'], 'path'), ('', ['w_irs', 'w_rift'], 'path'), ('', ['w_irs', 'w_wargr'], 'path')]
LABEL_OFF=24
LABEL_POS={'p_vault': (0, 30, 'middle'), 'p_throne': (0, -28, 'middle'), 'p_dung': (-10, 30, 'start'), 'b_camp': (-10, 30, 'start'), 'b_farm': (0, -34, 'middle'), 'b_ditch': (12, -18, 'start'), 'b_green': (10, 48, 'end'), 'p_bed': (0, -26, 'middle'), 'w_burnt': (-14, 4, 'end'), 'w_spires': (0, 30, 'middle')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
import sys
sys.path.insert(0,'/tmp/wot5/map')
import coords as _c
B=_c.B
# the land: no sea on this map; the Rift runs north and south east of Irsmuncast
COAST=[(-3.0,-5.0),(58.6,-5.0),(58.6,42.4),(-3.0,42.4)]
ISLES=[]
LAKES=[]
RIVERS=[]
REGIONS=[('rift',[(22.6,4.0),(24.2,3.8),(24.8,8.0),(24.6,12.0),(24.0,15.6),(23.2,16.0),(22.8,12.0),(22.4,8.0)]),
 ('peaks',[(11.0,-2.6),(21.0,-2.6),(20.6,1.4),(17.4,2.2),(13.2,2.0),(11.0,1.2)]),
 ('grass',[(28.0,17.6),(37.6,16.8),(38.4,27.4),(29.4,27.2)]),
 ('woods',[(18.6,23.6),(26.4,23.4),(27.2,28.0),(25.0,31.8),(19.6,32.0),(18.4,27.8)]),
 ('hills',[(14.2,32.4),(25.0,32.6),(25.4,35.4),(14.0,35.4)])]
REGION_LABELS=[('The Rift, the Bowels of Orb',25.8,9.0,90,'w_rift'),('Irsmuncast nigh Edge: see the plan',20.0,12.4,0,'w_irs'),
 ('Mountains of Vision',15.6,-1.4,0,'w_wargr'),('Plain of the Inner Sea',33.0,18.8,0,'w_plain'),('Forests of Passing',22.6,29.4,0,'w_pass'),
 ('Mountains of Horn',19.8,34.4,0,'w_horn'),('The battle: see the plan',6.8,19.0,0,'w_march'),
 ('The Wickerwood',B(200,120)[0],B(200,120)[1],0,'b_mound'),('Woodnugget Wood',B(370,560)[0],B(370,560)[1],0,'b_ditch'),
('River of Beasts',B(600,1080)[0],B(600,1080)[1],0,'b_vill'),
 ('Shadow Forest',B(230,1262)[0],B(230,1262)[1],0,'b_vill'),('Squire\'s Hill',B(150,280)[0],B(150,280)[1],0,'b_camp'),
 ('Manor Ridge',B(215,400)[0],B(215,400)[1],0,'b_camp'),('Ruric\'s Bridge',B(250,900)[0],B(250,900)[1],0,'b_vill'),
 ('Old Bridge',B(530,900)[0],B(530,900)[1],0,'b_vill')]
INSETS=[(PO[0],PO[1]-0.2,PO[0]+22.4,PO[1]+14.2,'Irsmuncast nigh Edge, and the Palace','p_'),(BO[0],BO[1]-0.2,BO[0]+15.4,BO[1]+25.0,'The battle in the valley of the River of Beasts','b_')]
from coords import SHAPES as INSET_SHAPES
INSET_WATER={'b_':[('line',[B(70,1040),B(200,1010),B(290,945),B(330,925),B(400,930),B(490,945),B(620,1010),B(770,1060)],0.22),
                    ('line',[B(300,150),B(320,230),B(330,330),B(372,480),B(380,600),B(380,720),B(400,820),B(430,880),B(470,930)],0.09)]}
CITY_ICONS=[(18.2,11.8,'p_','village'),(8.4,17.6,'b_','camp')]
EXTENT=[(-1.4,-3.4),(56.6,40.4)]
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


# The Caverns of Kalte (Lone Wolf 3): from the Ljuk ice shelf north by the Viad Glacier or the Hrod Basin towards Ikaya, the
# ice fortress; down into the caverns of Kalte, and up through Ikaya to the Hall of the Brumalmarc. Laid out from the book's
# own directions; the caverns and the fortress are plans beside the map. The falls into the caverns, the slip from the crevasse
# maze to the other route, and Loi-Kymar's magic back to the ice shelf are dotted jumps, as are moves into and out of the plans.
TITLE='The Caverns of Kalte'
STYLE='island'
FLOURISH=False
GRID_PRE=('c_',)
U=46
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('land','The Ljuk ice shelf landing',12.0,21.6,'ship',['start', 1, 350])
pl('pillars','The circle of ice pillars',16.6,19.4,'stones',[160, 204, 318, 78, 245, 91, 172])
pl('syem','Syem Island',18.8,16.8,'hill',[134])
pl('blind','Snow-blindness',23.4,14.6,'mark',[57, 17, 251])
pl('maze','The maze of crevasses',17.0,13.0,'rocks',[188, 346, 195])
pl('frost','The frostbite march',20.2,13.8,'mark',[331])
pl('gedge','The edge of the Viad Glacier',22.4,11.6,'slope',[62, 288])
pl('bowl','The ice bowl on the glacier',19.6,10.2,'pondsm',[167, 232])
pl('cloud','Cloudmaker Mountain',21.0,8.8,'hill',[85, 98, 212])
pl('myj','Off course below the Myjaviks',24.2,8.6,'mark',[300])
pl('mtent','The tent above the ravine',24.6,5.6,'tent',[12, 180, 259, 129])
pl('rockf','The frozen rock-face',23.4,3.2,'rocks',[70, 151, 209, 339])
pl('stair','The ice staircase',21.4,2.4,'slope',[155, 248])
pl('cave191','The cave in the pass',20.0,1.0,'cave',[191])
pl('back','The two days back to the glacier',19.0,6.4,'mark',[238])
pl('gorge','The gorge and the ice bridge',16.4,5.2,'bridge',[117, 73, 162, 223, 119, 136, 19, 257])
pl('scouts','The Ice Barbarians on the ridge',17.0,2.8,'person',[307, 178])
pl('crev','The hidden crevasse',13.6,3.6,'hole',[327, 144])
pl('hcamp','The first camp on the shelf',8.4,19.6,'tent',[273, 35, 112])
pl('rock','The Rock',5.6,17.2,'hill',[291])
pl('bpass','The narrow passage',3.4,14.4,'beast',[103, 305, 8, 281])
pl('crack','The crevasse between the sledges',7.6,14.0,'hole',[220, 146, 29, 43, 121, 226, 266, 312, 21])
pl('hbasin','The Hrod Basin',5.2,11.4,'mark',[325])
pl('chase','The scouts on skis',6.0,8.4,'person',[216, 158, 149, 165, 271, 337, 286, 333, 68, 241, 262, 71, 140, 186, 320])
pl('viadm','The edge of the Viad Mountains',8.6,6.0,'hill',[190, 33, 348])
pl('north27','The bleak rock-face',7.2,3.6,'rocks',[27, 205])
pl('cave314','The cave in the rock-face',10.4,3.8,'cave',[314])
pl('c_105','The cavern where you fell',6.2,32.6,'circle',[105, 64])
pl('c_321','The grotto with the stream',8.8,30.2,'water',[321])
pl('c_275','The cavern of the sleeping Kalkoth',10.0,32.0,'dark',[275, 293, 197, 109])
pl('c_corr','The crystal corridor',23.4,40.2,'stars',[49, 342])
pl('c_40','The melt-water channel',11.2,38.0,'water',[40, 255])
pl('c_lake','The frozen lake',10.4,34.6,'water',[125, 96, 322, 207, 80, 253, 123, 174, 214, 153])
pl('c_lakeN','The far shore',12.8,31.8,'circle',[59])
pl('c_corpse','The two corpses',14.0,36.2,'bones',[184, 298])
pl('c_315','The crevasse hall',15.2,32.4,'pit',[315, 302, 37, 193, 243])
pl('c_240','The crevasse floor',15.8,41.4,'dark',[240])
pl('c_284','The icy river',18.8,40.2,'water',[284, 94])
pl('c_176','The long tunnel north',20.2,38.0,'circle',[176])
pl('c_5','The two old men by the fire',23.4,36.8,'circle',[5, 295, 14, 309])
pl('c_132',"The Javek's ledge",21.4,34.8,'pit',[132, 229, 88, 46])
pl('c_269','The enormous hall',20.4,32.0,'stars',[269, 335, 55])
pl('c_182','The cavern of stalagmites',17.6,30.4,'circle',[182, 75])
pl('c_114','The sleeping Baknar',16.4,28.0,'dark',[114, 279, 23, 101])
pl('c_199','The grotto of the waterfall',21.8,42.4,'water',[199, 277, 142, 32, 25])
pl('c_82','The cave of the Kalkoth',19.0,43.4,'dark',[82, 329, 107, 138, 202, 263])
pl('c_235','The ice hall before Ikaya',12.6,29.0,'bones',[235, 115, 218])
pl('c_52','The fortress door',12.6,26.8,'circle',[52, 169, 265, 3, 280, 344, 41, 147, 84])
pl('i_221','The junk room by the door',36.0,33.8,'hstore',[221, 38, 163])
pl('i_237','The fork of the passages',36.0,31.8,'hhall',[237])
pl('i_92','The fissure in the passage',39.0,30.8,'hdark',[92, 133])
pl('i_201','The carved door',41.6,30.2,'hdark',[201])
pl('i_110','The monolith chamber',43.0,27.8,'htable',[110, 283, 256, 53, 16, 113, 217, 7, 154, 242, 42, 294])
pl('i_106','The cut door and the bodies',44.6,25.2,'hdark',[106, 338, 26, 231, 187, 258, 93])
pl('i_145',"The tomb keeper's stairs",42.0,24.4,'hstore',[145, 278, 36, 124, 341])
pl('i_63','The passage turning west',37.6,27.8,'hdark',[63, 87])
pl('i_297','The door on the west passage',33.0,30.8,'hdark',[297])
pl('i_317','The potion room',30.0,32.2,'hlab',[317, 10, 90, 171, 289, 225, 233, 311, 156, 54, 250, 268, 77, 177])
pl('i_126','The corridor of carvings',31.4,29.0,'hdark',[126])
pl('i_246','The chamber of the granite chest',35.0,28.6,'hbox',[246, 45, 15, 185, 86, 22, 326, 47, 194, 303, 127, 308])
pl('i_323','The long stairs',32.0,25.8,'hdark',[323])
pl('i_76','The cell of Doomwolves',31.6,22.8,'hdogs',[76, 51, 137, 285, 343, 28])
pl('i_2','The carved landing',35.0,23.8,'hdark',[2, 261])
pl('i_290','The misty arch',38.4,22.8,'hdark',[290])
pl('i_temple','The temple of the Ice Demon',40.6,20.8,'haltar',[264, 60, 168, 244, 31, 150, 120, 310, 18, 211, 95, 196, 72, 274, 131, 227, 102, 334, 299, 65])
pl('i_306','The portal passage',43.6,19.4,'hdark',[306])
pl('i_corr','The corridor of the white-eyed guard',37.0,19.8,'hhall',[206, 74, 183, 161, 48, 287, 260, 89, 210, 316, 236, 345, 9])
pl('i_6','The dark tunnel north',45.0,17.4,'hdark',[6, 224, 67, 328, 99, 230])
pl('i_166','The stairs and the secret door',42.0,15.8,'hdark',[166, 111])
pl('i_336','The portal above the old man',40.6,14.0,'hdark',[336, 247, 118])
pl('i_30','The secret door to the lit corridor',37.6,13.4,'hdark',[30])
pl('i_215','The corridor junction',33.4,19.2,'hdark',[215])
pl('i_13','The pentagram cell',30.0,18.4,'hcells',[13, 128, 11, 141, 159, 234, 170, 304, 20])
pl('i_254','The cell of the old man',36.4,16.4,'hcells',[254, 203, 56, 192, 267])
pl('i_276','The east–west junction',35.0,12.2,'hdark',[276, 219])
pl('i_349','The east passage',39.0,10.8,'hdark',[349, 116])
pl('i_97','The guard at the stairs',41.4,9.2,'hhall',[97, 24, 152, 181, 319, 208, 4, 81])
pl('i_50','The west corridor',31.4,11.0,'hdark',[50, 189])
pl('i_292','The hall of necromancy',29.8,8.4,'htort',[292, 83, 313])
pl('i_332','The landing at the top of the stairs',41.2,6.6,'hdark',[332, 249, 130])
pl('i_69','The south corridor',43.8,4.8,'hdark',[69, 222, 108, 282])
pl('i_104','The sealed door',38.6,4.2,'hdark',[104, 135, 198])
pl('i_330','The balcony above Vonotar',41.4,1.8,'hhall',[330, 100, 148])
pl('i_61','The courtyard and the wind sledge',36.6,1.2,'hdark',[61])
pl('i_kit','The kitchens',30.4,4.8,'hkitchen',[44, 79, 157, 270, 340, 301, 122, 228, 347, 179, 39, 296])
pl('i_hall','The Hall of the Brumalmarc',33.0,2.8,'hhall',[173, 34, 164, 200, 272, 213, 58, 143, 252, 324])
POINTS={'sp1': (29.0, 15.4), 'sp2': (28.2, 5.8)}
ROADS=[('', ['back', 'cloud'], 'path'), ('', ['back', 'gorge'], 'path'), ('', ['back', 'myj'], 'path'), ('', ['blind', 'gedge'], 'path'), ('', ['blind', 'syem'], 'path'), ('', ['bowl', 'cloud'], 'path'), ('', ['bowl', 'gedge'], 'path'), ('', ['bowl', 'maze'], 'path'), ('', ['bowl', 'myj'], 'path'), ('', ['bpass', 'hbasin'], 'path'), ('', ['bpass', 'rock'], 'path'), ('', ['c_105', 'c_275'], 'bore'), ('', ['c_105', 'c_321'], 'bore'), ('', ['c_114', 'c_182'], 'bore'), ('', ['c_114', 'c_235'], 'bore'), ('', ['c_132', 'c_176'], 'bore'), ('', ['c_132', 'c_269'], 'bore'), ('', ['c_132', 'c_5'], 'bore'), ('', ['c_176', 'c_284'], 'bore'), ('', ['c_176', 'c_5'], 'bore'), ('', ['c_182', 'c_235'], 'bore'), ('', ['c_182', 'c_269'], 'bore'), ('', ['c_199', 'c_284'], 'bore'), ('', ['c_199', 'c_82'], 'bore'), ('', ['c_199', 'c_corr'], 'bore'), ('', ['c_235', 'c_275'], 'bore'), ('', ['c_235', 'c_315'], 'bore'), ('', ['c_235', 'c_321'], 'bore'), ('', ['c_235', 'c_52'], 'bore'), ('', ['c_235', 'c_lakeN'], 'bore'), ('', ['c_240', 'c_284'], 'bore'), ('', ['c_275', 'c_lake'], 'bore'), ('', ['c_284', 'c_82'], 'bore'), ('', ['c_284', 'c_corr'], 'bore'), ('', ['c_315', 'c_corpse'], 'bore'), ('', ['c_315', 'c_lake'], 'bore'), ('', ['c_40', 'c_corpse'], 'bore'), ('', ['c_40', 'c_lake'], 'bore'), ('', ['c_corpse', 'c_lake'], 'bore'), ('', ['c_lake', 'c_lakeN'], 'bore'), ('', ['cave191', 'stair'], 'path'), ('', ['cave314', 'north27'], 'path'), ('', ['cave314', 'viadm'], 'path'), ('', ['chase', 'hbasin'], 'path'), ('', ['chase', 'viadm'], 'path'), ('', ['crack', 'hbasin'], 'path'), ('', ['crack', 'rock'], 'path'), ('', ['crev', 'gorge'], 'path'), ('', ['crev', 'scouts'], 'path'), ('', ['frost', 'gedge'], 'path'), ('', ['frost', 'syem'], 'path'), ('', ['gorge', 'scouts'], 'path'), ('', ['hcamp', 'land'], 'path'), ('', ['hcamp', 'rock'], 'path'), ('', ['i_104', 'i_330'], 'stair'), ('', ['i_104', 'i_332'], 'lane'), ('', ['i_106', 'i_110'], 'lane'), ('', ['i_106', 'i_145'], 'lane'), ('', ['i_110', 'i_145'], 'lane'), ('', ['i_110', 'i_201'], 'lane'), ('', ['i_110', 'i_63'], 'lane'), ('', ['i_126', 'i_246'], 'lane'), ('', ['i_126', 'i_297'], 'lane'), ('', ['i_126', 'i_317'], 'lane'), ('', ['i_126', 'i_323'], 'lane'), ('', ['i_13', 'i_215'], 'lane'), ('', ['i_13', 'i_254'], 'lane'), ('', ['i_145', 'i_290'], 'lane'), ('', ['i_145', 'i_temple'], 'lane'), ('', ['i_166', 'i_254'], 'lane'), ('', ['i_166', 'i_336'], 'lane'), ('', ['i_166', 'i_6'], 'lane'), ('', ['i_2', 'i_290'], 'lane'), ('', ['i_2', 'i_323'], 'stair'), ('', ['i_2', 'i_76'], 'lane'), ('', ['i_201', 'i_63'], 'lane'), ('', ['i_201', 'i_92'], 'lane'), ('', ['i_215', 'i_254'], 'lane'), ('', ['i_215', 'i_76'], 'lane'), ('', ['i_215', 'i_corr'], 'lane'), ('', ['i_221', 'i_237'], 'lane'), ('', ['i_237', 'i_297'], 'lane'), ('', ['i_237', 'i_92'], 'lane'), ('', ['i_246', 'i_323'], 'lane'), ('', ['i_246', 'i_63'], 'lane'), ('', ['i_254', 'i_276'], 'lane'), ('', ['i_254', 'i_30'], 'lane'), ('', ['i_254', 'i_336'], 'lane'), ('', ['i_276', 'i_30'], 'lane'), ('', ['i_276', 'i_349'], 'lane'), ('', ['i_276', 'i_50'], 'lane'), ('', ['i_290', 'i_temple'], 'lane'), ('', ['i_292', 'i_50'], 'lane'), ('', ['i_297', 'i_317'], 'lane'), ('', ['i_30', 'i_336'], 'lane'), ('', ['i_306', 'i_6'], 'lane'), ('', ['i_306', 'i_corr'], 'lane'), ('', ['i_306', 'i_temple'], 'lane'), ('', ['i_323', 'i_63'], 'lane'), ('', ['i_323', 'i_76'], 'stair'), ('', ['i_330', 'i_61'], 'lane'), ('', ['i_330', 'i_69'], 'lane'), ('', ['i_332', 'i_69'], 'lane'), ('', ['i_332', 'i_97'], 'stair'), ('', ['i_349', 'i_97'], 'lane'), ('', ['i_61', 'i_hall'], 'lane'), ('', ['i_76', 'i_corr'], 'lane'), ('', ['i_hall', 'i_kit'], 'lane'), ('', ['land', 'pillars'], 'path'), ('', ['maze', 'syem'], 'path'), ('', ['mtent', 'myj'], 'path'), ('', ['mtent', 'rockf'], 'path'), ('', ['mtent', 'stair'], 'path'), ('', ['north27', 'viadm'], 'path'), ('', ['pillars', 'syem'], 'path'), ('', ['rockf', 'stair'], 'path'), ('', ['i_254', 'sp1', 'sp2', 'i_kit'], 'bore')]
LABEL_OFF=24
LABEL_POS={'c_275': (0, -30, 'middle'), 'c_lakeN': (18, 5, 'start'), 'i_110': (-34, 30, 'middle'), 'i_306': (0, 34, 'middle'), 'i_166': (0, -28, 'middle'), 'rockf': (0, 28, 'middle')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
COAST=[(-0.6,-0.6),(46.6,-0.6),(46.6,45.6),(-0.6,45.6),(-0.6,24.6),(26.0,24.6),(26.0,23.0),(20.0,22.9),(16.0,22.6),(12.0,22.75),(8.0,22.6),(4.0,22.8),(-0.6,22.7)]
RIVERS=[]
REGIONS=[('hills',[(22.4,1.4),(26.2,1.4),(26.2,9.0),(22.4,9.0)]),('hills',[(5.0,1.0),(12.4,1.0),(12.4,5.0),(5.0,5.0)]),('hills',[(11.0,-0.6),(19.0,-0.6),(19.0,1.4),(11.0,1.4)]),
 ('ice',[(15.6,8.0),(23.6,8.0),(23.6,15.6),(15.6,15.6)]),('snow',[(-0.6,-0.6),(26.2,-0.6),(26.2,22.8),(-0.6,22.8)])]
REGION_LABELS=[('Ljuk Ice Shelf',12.4,17.6,0,'land'),('Viad Glacier',22.0,12.6,-70,'gedge'),('Hrod Basin',1.4,12.6,-90,'hbasin'),('Myjavik Mountains',25.8,4.4,-90,'myj'),
 ('Viad Mountains',8.8,1.6,0,'viadm'),('Ikaya',15.4,0.2,0,'crev'),('Kaltersee',12.0,23.8,0,'land')]
INSETS=[(0.4,24.8,25.8,45.2,'The caverns of Kalte','c_'),(26.4,-0.4,46.2,35.0,'Ikaya, the ice fortress','i_')]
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
    miss=[s for s in S['sections'] if s not in seen and s not in S.get('stay',[])]
    if miss: print('UNPLACED',miss)
    return secs


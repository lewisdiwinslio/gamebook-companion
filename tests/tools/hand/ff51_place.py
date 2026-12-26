# Island of the Undead. Overland from the book's words: the north-west shore, the lighthouse north-east, the monastery by a bay,
# the hillock in the middle, woods west, marshes south, the Plain of Swords and the shrine south-west, the black tower south-east.
# Inside buildings and dungeons the rooms follow the book's lefts and rights.
TITLE='Island of the Undead'
FLOURISH=False
STYLE='island'
LANDLOCK=False
GRID_PRE=('d_','e_','f_','c_','b_')
U=46
PAD=0.6
REACH_LIM=9
P={}
P['o_shore']=('The shore where you are washed up',5.72,7.04,'shore',['1'])
P['o_coast']=('The coastline north-east',10.12,3.96,'road',['351'])
P['o_cliffwreck']=('The rowing-boat wreck below the cliff',12.76,1.98,'shipw',['221', '152', '77', '202', '279', '387', '305'])
P['o_lightdoor']=('Outside the lighthouse',19.8,3.52,'tower',['333', '166'])
P['o_shipshore']=('The shore below the lighthouse',22.88,5.28,'anchor',['291', '272', '318', '298', '225'])
P['o_moor']=('The moorland',14.08,7.92,'grass',['90'])
P['o_outcrop']=('The rocky outcrop',12.76,11.0,'rocks',['70', '111', '212'])
P['o_hillock']=('The central hillock',16.28,14.08,'hills',['186', '389', '370', '34'])
P['o_monastery']=('Outside the monastery',23.76,10.56,'temple',['18', '33', '290', '206', '281', '379'])
P['o_woods']=('The woodland',7.48,11.0,'woods',['57', '363'])
P['o_fungi']=('The circular clearing of fungi',9.68,8.8,'woods',['8', '311'])
P['o_southfork']=('The southern trail through the woods',6.16,14.52,'road',['345', '321', '294'])
P['o_hermit']=('The hermit’s twisted tree',3.52,16.28,'woods',['43', '73', '94', '204', '118', '16', '168', '394', '107', '129', '156', '183', '331'])
P['o_arch']=('The clearing with the stone archway',9.68,14.52,'woods',['141', '122', '249'])
P['o_circle']=('The circle of standing stones',9.24,17.6,'stonering',['26', '276', '20'])
P['o_marsh']=('The edge of the marshes',16.72,18.48,'pond',['6', '315', '384', '147'])
P['o_swtrail']=('The south-western trail',13.2,21.12,'road',['69', '162', '188', '175'])
P['o_ropebridge']=('The rope-bridge of vines',16.72,21.56,'bridge',['84', '327'])
P['o_setrail']=('The south-eastern trail',19.8,21.12,'road',['372', '47', '27', '214', '258', '241'])
P['o_seside']=('The south-eastern side of the swamp',21.12,23.76,'grass',['393'])
P['o_swborder']=('The south-western edge of the swamp',11.0,23.76,'grass',['283'])
P['o_cliffs']=('The cliffs above the western bay',5.72,23.32,'rocks',['41', '55', '139', '173', '253', '96', '216', '285', '347'])
P['o_plain']=('The Plain of Swords',10.12,26.4,'bones',['201'])
P['o_shrineout']=('Before the stone shrine',6.6,28.6,'temple',['365', '338', '164', '234', '296'])
P['o_shrine']=('Inside the shrine',4.4,29.92,'temple',['286', '195', '143', '274', '245', '329', '309', '181', '21'])
P['o_ash']=('The plain of ash',16.28,27.28,'grass',['390', '266'])
P['o_towernear']=('On the cliffs near the black tower',23.76,25.08,'tower',['124', '334', '53', '128', '24', '226', '270'])
P['l_base']=('The base of the lighthouse',37.0,7.64,'room',['299', '228', '29'])
P['l_top']=('The lamp room at the top',37.0,4.0,'room',['376', '100', '14', '135', '190'])
P['l_cellar']=('The cellar under the lighthouse',37.0,11.28,'room',['261'])
P['s_deck']=('The deck of the wrecked ship',37.0,17.68,'ship',['367', '5'])
P['s_hold']=('The hold under the tarpaulin',40.64,17.68,'room',['343'])
P['s_mess']=('The seamen’s mess',40.64,21.32,'room',['52', '356'])
P['s_fore']=('The forward hold',44.28,21.32,'room',['85', '145', '396'])
P['s_symbol']=('The cabin with the magical symbol',44.28,24.44,'room',['97', '40'])
P['s_cabin']=('The Captain’s cabin',40.64,24.96,'room',['114', '236', '382', '22'])
P['m_entry']=('The corridor inside the door',59.28,17.0,'hall',['222'])
P['m_kitchen']=('The kitchens',55.64,14.4,'room',['180'])
P['m_cellar']=('The cellars',54.08,18.04,'room',['45', '313'])
P['m_cells']=('The junior monks’ cells',62.92,14.4,'room',['398', '243'])
P['m_tj']=('The T-junction',59.28,11.28,'cross',['154'])
P['m_study']=('The despoiled study',62.92,9.2,'room',['255', '230', '80'])
P['m_smashed']=('The smashed chamber',55.64,9.2,'room',['61', '104'])
P['m_stairs']=('The staircase and the pentagram',59.28,7.12,'stairs',['302', '3', '116', '193', '392', '264', '368', '12', '31'])
P['m_dorm']=('The dormitory',56.68,4.0,'room',['325'])
P['m_sanctum']=('The meditation chamber',61.88,4.0,'room',['336', '354', '170'])
P['b_right']=('The right-hand barrow',80.0,10.76,'bones',['38', '87'])
P['b_left']=('The left-hand barrow',72.72,10.76,'bones',['160', '269', '330', '374', '287'])
P['b_central']=('The central barrow',76.36,7.64,'bones',['59', '137', '102', '307', '208'])
P['b_ante']=('The antechamber of the golden globe',76.36,4.0,'room',['218', '232', '177', '361', '251', '323', '63'])
P['t_quad']=('The quadrant chamber',72.72,23.4,'room',['380', '92'])
P['t_upper']=('The fire-blasted upper chamber',72.72,20.28,'room',['316', '35', '148', '171'])
P['t_belfry']=('The belfry',72.72,17.16,'room',['341', '267', '155'])
P['d_passage']=('The magically lit passageway',93.44,7.64,'hall',['2', '76', '399', '37', '56'])
P['d_store']=('The storeroom',89.8,5.04,'room',['15', '65'])
P['d_crypt']=('The old crypt',93.44,4.0,'bones',['89', '178', '223', '353', '277'])
P['d_appr']=('The apprentice’s rooms',97.08,5.04,'room',['385', '250', '7', '184', '288', '262', '395', '303', '19', '30', '48', '386', '293', '138', '161', '213', '246', '373'])
P['d_library']=('The library in the magic circle',93.44,11.8,'room',['110', '306', '377', '13', '357', '337'])
P['e_main']=('The long main passageway',97.6,23.4,'hall',['144', '23', '101'])
P['e_brown']=('The antechamber of the brown door',102.28,20.8,'room',['215', '348'])
P['e_earth']=('The Master of Earth’s lair',105.92,22.36,'room',['388', '362', '200', '44', '134'])
P['e_black']=('The passage beyond the black door',99.68,27.04,'hall',['381'])
P['e_circle']=('The chamber of the stone pillar',104.36,29.64,'room',['185', '205', '227'])
P['e_pwdoor']=('The door with no lock',96.04,29.64,'door',['252'])
P['e_rose']=('The rosewood door',97.6,19.24,'door',['71'])
P['e_air']=('The chamber of the vortex',92.92,21.84,'room',['340', '265', '11', '244', '99', '314'])
P['e_elements']=('The Chamber of Elements',89.8,18.2,'room',['256', '121', '240', '378', '91', '179', '28', '192', '220', '167'])
P['f_hub']=('The blasted passage below',122.32,7.52,'cross',['322', '106'])
P['f_charred']=('The fire-blasted room',122.32,4.0,'room',['371', '339', '66'])
P['f_rune']=('The chamber of the restrained creature',118.8,4.0,'room',['352', '233', '125', '151'])
P['f_tank']=('The tank of green slime',125.84,4.44,'room',['289', '51', '176', '207', '359'])
P['f_side']=('The right-hand side-passage',126.72,7.52,'hall',['78'])
P['f_grotto']=('The grotto of pools',129.36,5.32,'cave',['42', '60', '112', '130', '169', '189', '209', '231'])
P['f_brass']=('The door with the brass plaque',129.36,9.72,'door',['328', '82', '132', '50', '165'])
P['f_lab']=('The alchemical laboratory',126.72,11.92,'room',['383', '58', '72', '88', '108', '140', '157', '182', '259', '273', '284', '297', '324'])
P['f_left']=('The left-hand side-passage',117.04,7.52,'hall',['219'])
P['f_water']=('The sunken water-filled chamber',119.68,11.26,'room',['49', '64', '83', '95', '133', '254', '153'])
P['f_waters']=('The Master of Waters’ study',122.32,15.0,'room',['191', '32', '235', '350', '263', '342', '300', '119', '317', '172'])
P['f_stair366']=('The stairs to the deepest level',117.04,15.0,'stairs',['366'])
P['f_deep']=('The chamber of the Skeletal Mutant',119.24,18.08,'room',['397', '79'])
P['f_spider']=('The spider-web door',119.24,21.16,'door',['146', '349', '360', '282'])
P['f_cosy']=('The room of four chairs',115.72,21.16,'room',['211', '109', '123', '203', '335'])
P['f_wizstudy']=('The luxurious study',119.24,24.68,'room',['198', '103', '115', '9', '46', '268', '369'])
P['f_sealed']=('The sealed door',122.76,21.16,'door',['310', '280', '159', '194'])
P['f_corridor']=('The corridor of Red Skeletons',125.84,22.04,'hall',['355', '292', '62', '275', '344', '67'])
P['f_fire']=('The chamber of the Master of Fire',129.8,24.68,'room',['260', '17', '86', '98', '248', '224', '301', '346', '126', '93', '68', '4', '142', '391', '332', '39', '25', '364', '308', '150', '196', '295', '229', '375', '326', '163', '278', '312', '149', '117', '54', '242', '127', '319', '257', '400', '10', '174', '217', '105', '131', '239', '81', '120', '271', '113', '136', '187', '74', '199'])
P['c_tunnel']=('The dark tunnel below the chute',54.08,24.44,'hall',['158', '210'])
P['c_cavern']=('The cavern of skeletons',57.72,26.52,'cave',['320', '197'])
P['c_pent']=('The chamber of the Tiger Eye pentagram',54.08,28.6,'room',['75', '36', '247', '304', '238', '358'])
POINTS={}
ROADS=[('', ['o_shore', 'o_coast'], 'path'), ('', ['o_coast', 'o_cliffwreck'], 'path'), ('', ['o_cliffwreck', 'o_lightdoor'], 'path'), ('', ['o_lightdoor', 'o_shipshore'], 'path'), ('', ['o_shore', 'o_woods'], 'path'), ('', ['o_shore', 'o_moor'], 'path'), ('', ['o_moor', 'o_lightdoor'], 'path'), ('', ['o_moor', 'o_outcrop'], 'path'), ('', ['o_outcrop', 'o_hillock'], 'path'), ('', ['o_hillock', 'o_monastery'], 'path'), ('', ['o_monastery', 'o_lightdoor'], 'path'), ('', ['o_woods', 'o_fungi'], 'path'), ('', ['o_woods', 'o_southfork'], 'path'), ('', ['o_southfork', 'o_hermit'], 'path'), ('', ['o_hermit', 'o_arch'], 'path'), ('', ['o_woods', 'o_arch'], 'path'), ('', ['o_arch', 'o_circle'], 'path'), ('', ['o_woods', 'o_hillock'], 'path'), ('', ['o_hillock', 'o_marsh'], 'path'), ('', ['o_marsh', 'o_swtrail'], 'path'), ('', ['o_marsh', 'o_ropebridge'], 'path'), ('', ['o_marsh', 'o_setrail'], 'path'), ('', ['o_swtrail', 'o_swborder'], 'path'), ('', ['o_swborder', 'o_cliffs'], 'path'), ('', ['o_swborder', 'o_plain'], 'path'), ('', ['o_plain', 'o_shrineout'], 'path'), ('', ['o_shrineout', 'o_shrine'], 'path'), ('', ['o_shrineout', 'o_ash'], 'path'), ('', ['o_ash', 'o_towernear'], 'path'), ('', ['o_setrail', 'o_seside'], 'path'), ('', ['o_seside', 'o_towernear'], 'path'), ('', ['o_seside', 'o_ash'], 'path'), ('', ['o_plain', 'o_ash'], 'path'), ('', ['l_base', 'l_top'], 'lane'), ('', ['l_base', 'l_cellar'], 'lane'), ('', ['s_deck', 's_hold'], 'lane'), ('', ['s_deck', 's_mess'], 'lane'), ('', ['s_mess', 's_fore'], 'lane'), ('', ['s_mess', 's_symbol'], 'lane'), ('', ['s_mess', 's_cabin'], 'lane'), ('', ['m_entry', 'm_kitchen'], 'lane'), ('', ['m_entry', 'm_cells'], 'lane'), ('', ['m_entry', 'm_tj'], 'lane'), ('', ['m_kitchen', 'm_cellar'], 'lane'), ('', ['m_tj', 'm_study'], 'lane'), ('', ['m_tj', 'm_smashed'], 'lane'), ('', ['m_tj', 'm_stairs'], 'lane'), ('', ['m_stairs', 'm_dorm'], 'lane'), ('', ['m_stairs', 'm_sanctum'], 'lane'), ('', ['m_dorm', 'm_sanctum'], 'lane'), ('', ['b_central', 'b_left'], 'lane'), ('', ['b_central', 'b_right'], 'lane'), ('', ['b_central', 'b_ante'], 'lane'), ('', ['t_quad', 't_upper'], 'lane'), ('', ['t_upper', 't_belfry'], 'lane'), ('', ['c_tunnel', 'c_cavern'], 'lane'), ('', ['c_tunnel', 'c_pent'], 'lane'), ('', ['d_passage', 'd_appr'], 'lane'), ('', ['d_passage', 'd_store'], 'lane'), ('', ['d_store', 'd_crypt'], 'lane'), ('', ['e_main', 'e_rose'], 'lane'), ('', ['e_main', 'e_air'], 'lane'), ('', ['e_main', 'e_brown'], 'lane'), ('', ['e_brown', 'e_earth'], 'lane'), ('', ['e_main', 'e_black'], 'lane'), ('', ['e_black', 'e_circle'], 'lane'), ('', ['e_black', 'e_pwdoor'], 'lane'), ('', ['e_air', 'e_elements'], 'lane'), ('', ['f_hub', 'f_charred'], 'lane'), ('', ['f_hub', 'f_rune'], 'lane'), ('', ['f_hub', 'f_tank'], 'lane'), ('', ['f_hub', 'f_side'], 'lane'), ('', ['f_side', 'f_grotto'], 'lane'), ('', ['f_side', 'f_brass'], 'lane'), ('', ['f_brass', 'f_lab'], 'lane'), ('', ['f_hub', 'f_left'], 'lane'), ('', ['f_left', 'f_water'], 'lane'), ('', ['f_left', 'f_stair366'], 'lane'), ('', ['f_water', 'f_waters'], 'lane'), ('', ['f_stair366', 'f_deep'], 'lane'), ('', ['f_deep', 'f_spider'], 'lane'), ('', ['f_deep', 'f_cosy'], 'lane'), ('', ['f_deep', 'f_sealed'], 'lane'), ('', ['f_spider', 'f_wizstudy'], 'lane'), ('', ['f_sealed', 'f_corridor'], 'lane'), ('', ['f_corridor', 'f_fire'], 'lane')]
WALK_EXITS=[['m_stairs', 'o_monastery'], ['e_main', 'f_hub'], ['d_passage', 'o_towernear'], ['b_right', 'o_circle'], ['b_left', 'o_circle'], ['b_central', 'o_circle'], ['l_base', 'o_shipshore'], ['l_base', 'o_outcrop'], ['m_entry', 'o_monastery'], ['d_passage', 'e_main'], ['m_smashed', 'o_monastery'], ['b_ante', 'o_circle'], ['c_pent', 'o_towernear'], ['m_study', 'o_monastery'], ['d_passage', 't_quad'], ['l_top', 'o_shipshore'], ['l_top', 'o_outcrop'], ['c_tunnel', 'o_towernear'], ['o_shipshore', 's_fore'], ['d_passage', 't_belfry'], ['e_elements', 'f_hub'], ['m_sanctum', 'o_monastery'], ['d_passage', 't_upper'], ['c_cavern', 'o_towernear'], ['o_towernear', 't_quad'], ['m_cells', 'o_monastery'], ['l_cellar', 'o_shipshore'], ['l_cellar', 'o_outcrop'], ['l_top', 'o_monastery'], ['o_shipshore', 's_deck'], ['m_cellar', 'o_monastery'], ['m_dorm', 'o_monastery'], ['l_base', 'o_lightdoor'], ['o_shipshore', 's_hold'], ['o_shipshore', 's_mess'], ['o_shipshore', 's_cabin']]
LABEL_OFF=22
LABEL_POS={'s_cabin': (-22, 8, 'end'), 'f_cosy': (-22, 8, 'end')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALL=[]
GATES=[]
COAST=[(3.52, 0.44), (9.24, 1.32), (14.96, 0.44), (21.12, 1.32), (25.96, 3.08), (27.28, 7.48), (26.4, 13.2), (27.28, 18.48), (26.4, 24.2), (24.2, 27.72), (18.48, 29.92), (11.44, 30.8), (2.64, 31.24), (0.88, 26.4), (2.2, 23.32), (0.88, 18.48), (0.88, 11.88), (2.2, 6.6)]
ISLES=[]
LAKES=[]
RIVERS=[]
REGIONS=[('woods', [(2.64, 8.36), (11.44, 8.36), (11.44, 19.36), (2.64, 19.36)]), ('marsh', [(11.44, 18.04), (22.88, 18.04), (22.88, 22.88), (11.44, 22.88)]), ('hills', [(12.32, 6.16), (18.92, 6.16), (18.92, 12.32), (12.32, 12.32)])]
REGION_LABELS=[('The moorland', 16.28, 6.6, 0, 'o_moor'), ('The woods', 4.84, 9.24, 0, 'o_woods'), ('The marshes', 18.92, 19.8, 0, 'o_marsh'), ('The Plain of Swords', 11.88, 28.16, 0, 'o_plain'), ('The Ocean of Tempests', 29.04, 15.4, 90, 'o_towernear')]
CITY_ICONS=[(20.68, 2.64, 'l_', 'tower'), (24.2, 3.52, 's_', 'shipw'), (25.08, 9.68, 'm_', 'temple'), (9.24, 18.92, 'b_', 'stonering'), (25.08, 25.96, 't_', 'tower')]
INSETS=[(33.0, 0.8, 43.0, 13.68, 'The lighthouse', 'l_'), (33.0, 14.48, 48.68, 27.36, 'The wrecked ship in the bay', 's_'), (50.08, 0.8, 67.32, 20.44, 'The Monastery of Hamaskis', 'm_'), (50.08, 21.24, 62.12, 31.0, 'Under the chute', 'c_'), (68.72, 0.8, 84.4, 13.16, 'The barrows in the circle of stones', 'b_'), (68.72, 13.96, 78.72, 25.8, 'The black tower', 't_'), (85.8, 0.8, 101.48, 14.2, 'The first dungeon level', 'd_'), (85.8, 15.0, 110.32, 32.04, 'The second dungeon level', 'e_'), (111.72, 0.8, 134.2, 27.08, 'The deepest dungeon levels', 'f_')]
INSET_SHAPES={}
EXTENT=[(-0.4,-0.6),(135.00,32.84)]
def build_secs(key):
    import json
    S_=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4] if not s.endswith('x')] for k,v in P.items()}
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






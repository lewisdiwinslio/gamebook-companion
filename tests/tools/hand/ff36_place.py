# Armies of Death, laid out from the book's own directions. The march begins at the east gate of Fang on the River Kok;
# the Flying Toucan sails upriver while the land road keeps to the north bank past the marsh, the cages wood and the fork
# where the north branch leads up to Claw. Zengis stands upriver; Karn and the Starstone Caves lie south across the Pagan
# Plain; the Forest of Fiends, the chasm and its bridges lead east to the plain where the Army of Death waits.
# Zengis and the Starstone Caves are plans beside the map.
TITLE='Armies of Death'
STYLE='island'
LANDLOCK=True
GRID_PRE=('d_','v_')
U=56
PAD=0.6
P={}
P['f_fang']=('The east gate of Fang',1.6,15.2,'arch',['start', '1'])
P['r_ship']=('Aboard the Flying Toucan, leaving Fang',3.4,15.6,'ship',['37', '145', '346', '329', '107', '179', '367', '54'])
P['f_road']=('The open country along the River Kok',4.0,13.6,'mark',['225', '58', '185'])
P['f_marsh']=('The stinking marsh',7.2,11.2,'pondsm',['274', '199', '33', '392', '256'])
P['f_hut']=('The wooden hut beside the marsh',8.8,9.6,'hut',['342', '77', '154', '205', '90', '387', '306', '243', '5', '270', '320'])
P['f_round']=('The edge of the marsh',10.4,11.2,'mark',['211'])
P['f_wood']=('The small wood and its cages',11.2,12.8,'copse',['115', '28', '182', '143', '242'])
P['f_camp']=('The camp by the river',14.4,13.6,'camp',['295', '16'])
P['f_oak']=('The dead oak by the north branch',15.2,9.6,'bigtree',['350', '167', '229'])
P['f_wyvern']=('The track towards Claw',16.8,6.4,'fly',['399', '97', '207', '360', '304', '344', '147', '283', '109', '9', '326', '24', '123', '289', '135'])
P['f_claw']=('The village of Claw',17.6,5.6,'village',['220', '261', '86', '307', '194', '67', '373', '237', '355', '117', '213', '340', '104'])
P['f_tenmiles']=('The camp ten miles from Zengis',17.6,12.8,'camp',['49', '128', '279'])
P['r_raid']=('The bend of the River Raiders',6.0,15.6,'boat',['209', '286', '131', '21', '74', '159', '192', '380', '258'])
P['r_log']=('The floating log',8.8,15.4,'log',['309', '119', '318', '94'])
P['r_north']=('The ragged man on the north bank',11.2,15.2,'shore',['234', '298', '30', '358', '390'])
P['r_anchor']=('The night anchorage',13.6,15.4,'anchor',['203', '12', '246', '267', '397', '170', '43', '375', '337', '69', '83'])
P['r_pirates']=('The River Pirates',18.4,15.4,'ship',['188', '277', '353', '139', '215', '384', '7', '313'])
P['z_camp']=("The army's camp outside Zengis",22.4,18.4,'camp',['366', '113', '102', '65', '149'])
P['k_plain']=('The watering-hole on the Pagan Plain',24.0,21.6,'pondsm',['262', '296', '299'])
P['k_crone']=('The old woman on the plain',23.2,24.0,'person',['156'])
P['k_sign']=('The signpost to Karn',24.8,25.6,'sign',['38'])
P['k_karn']=('The village of Karn',26.4,26.4,'village',['266', '357', '57', '27', '144', '319', '100', '19', '347', '173', '212'])
P['k_ruin']=('The ruined stone building',27.2,28.8,'ruin',['331', '110'])
P['k_mouth']=('The mouth of the Starstone Caves',28.8,29.6,'cave',['50'])
P['g_forest']=('The edge of the Forest of Fiends',27.2,18.4,'copse',['84', '75', '36', '158', '120'])
P['g_tree']=('The Tree Men',29.6,16.0,'bigtree',['155', '290'])
P['g_huts']=('The village of wooden huts',29.6,19.2,'hutsmine',['238', '168', '365', '105', '88', '259'])
P['g_pool']=('The stagnant pool',31.2,18.4,'pondsm',['180', '325', '210', '136'])
P['g_boulder']=('The clearing of the boulder',34.4,17.6,'rocks',['68', '252', '191'])
P['g_path']=('The path cut through the undergrowth',37.6,18.4,'mark',['312'])
P['g_dolls']=('The clay dolls',39.2,18.4,'skull',['349', '226', '134', '202', '336', '244', '55'])
P['g_north']=('The thrashing bushes',38.4,16.8,'copse',['233', '176', '196', '15', '87', '275', '398', '181'])
P['g_spears']=('The clearing of skull-topped spears',37.6,21.6,'skull',['6', '48', '98', '184', '222', '285', '25', '198', '239', '345', '66', '103', '362'])
P['g_round']=('The narrow path round the clearing',36.8,22.4,'copse',['389', '308', '162'])
P['g_blowpipe']=('The hidden blowpipes',38.4,22.4,'copse',['315', '265', '73', '330', '171', '2', '140', '396', '82', '370', '257', '29', '247', '189', '169', '45'])
P['g_edge']=('Where the path peters out',40.8,20.8,'mark',['130'])
P['g_chasm']=('The long, deep chasm',41.6,19.2,'chasm',['114'])
P['g_twisted']=('The Twisted Bridge',43.2,17.6,'bridge',['241', '248', '148', '291', '391', '174'])
P['g_rope']=('The rope bridge',44.0,21.6,'bridge',['327', '200', '34', '164'])
P['g_slab']=('The stone slab bridge',44.4,23.4,'bridge',['96', '138', '310', '282', '186'])
P['g_campE']=('The camp at the eastern edge of the forest',46.4,20.0,'camp',['278', '70', '374', '228', '305', '364', '260', '127', '51'])
P['p_plain']=('The new plain',49.6,19.2,'mark',['323', '4', '386'])
P['p_army']=('Where the Army of Death waits',52.0,20.0,'fortbattle',['316', '359', '118', '317', '351', '91', '178', '59', '13', '142', '208', '106', '216', '356', '269', '288', '23', '62', '153', '339', '379', '193', '394', '236', '301', '39', '254', '79', '321', '400'])
P['d_gate']=('The main entrance-gates of Zengis',59.0,8.2,'gate',['175', '279x'])
P['d_street']=('The narrow street of old wooden houses',63.4,11.0,'mark',['292', '126', '150', '101', '302', '371', '281', '64', '163', '324', '271', '363', '333'])
P['d_dragon']=('The Black Dragon tavern',63.4,5.4,'tavern',['52', '197', '172', '249', '61', '157', '40', '71', '26', '227', '378', '3', '152', '276', '18', '395', '35', '92', '133', '264', '223', '311', '322', '56', '80', '231', '348', '161'])
P['d_jail']=('The jail of Zengis',67.4,8.2,'jail',['78', '253', '240'])
P['d_pets']=('The pet shop',68.6,4.2,'shop',['382', '112', '47', '245', '369', '335'])
P['d_pawn']=("Bonny's pawnshop",73.4,4.2,'shop',['218', '287'])
P['d_barn']=('The barn of the pie-eating competition',78.2,5.4,'barn',['141', '217', '14', '60', '388', '165', '293', '122', '190', '272'])
P['d_alley']=('The alleyway of barrels',78.2,10.2,'mark',['95', '352', '251', '137', '328', '284', '187', '72', '129', '99', '201', '300', '232', '31'])
P['d_max']=("Max's Marauders",74.2,11.4,'redhouse',['177', '63', '124', '255', '41', '195', '385'])
P['d_helen']=("Helen's House",70.6,13.8,'whitehouse',['314', '368', '81', '183', '230', '376', '146'])
P['d_stable']=('The stable by the junction',65.8,15.0,'kennel',['268', '338', '22', '361'])
P['v_junc']=('The first junction',59.0,25.2,'hallx',['219', '17'])
P['v_dark']=('The slot of the three skulls',63.32,25.2,'hallx',['121', '46', '334'])
P['v_slab']=('The stone slab and the next junction',67.64,25.2,'hallx',['93'])
P['v_trap']=('The trapdoor',67.64,28.08,'pitx',['235'])
P['v_libra']=('The cave of the fountain',71.96,25.2,'fountain',['381', '11'])
P['v_box']=('The box marked Give Generously',76.28,25.2,'chest',['221'])
P['v_mouths']=('The cave of three mouths',80.6,25.2,'cave',['76'])
P['v_204']=('The tunnel marked 204',80.6,21.6,'hallx',['204', '53'])
P['v_273']=('The tunnel marked 273',84.92,25.2,'hallx',['273', '372'])
P['v_354']=('The tunnel marked 354',84.92,21.6,'hallx',['354'])
P['v_purple']=('The chute of purple light',89.24,25.2,'crystal',['393', '160'])
P['v_oracle']=('The cave of the Oracle',89.24,30.6,'statue',['42', '206', '44', '297', '10', '20', '341', '263', '32', '250', '8', '224', '111', '89', '303', '108', '151'])
P['v_tunnel']=('The tunnel behind the Oracle',84.2,30.6,'hallx',['280', '343', '125', '294'])
P['v_calacorm']=("The Calacorm's cave",79.16,30.6,'cave',['166', '132', '332'])
P['v_exit']=('The last junction',74.12,30.6,'hallx',['377', '214', '116', '383'])
P['v_out']=('The way out of the caves',69.08,31.32,'cave',['85'])
POINTS={}
ROADS=[('', ['f_fang', 'r_ship'], 'sail'), ('', ['f_fang', 'f_road'], 'path'), ('', ['p_army', 'p_plain'], 'path'), ('', ['f_hut', 'f_round'], 'path'), ('', ['g_round', 'g_spears'], 'path'), ('', ['r_pirates', 'z_camp'], 'path'), ('', ['f_claw', 'f_wyvern'], 'path'), ('', ['v_box', 'v_libra'], 'lane'), ('', ['f_camp', 'f_oak'], 'path'), ('', ['f_camp', 'f_tenmiles'], 'path'), ('', ['g_blowpipe', 'g_spears'], 'path'), ('', ['d_dragon', 'd_pets'], 'lane'), ('', ['g_blowpipe', 'g_edge'], 'path'), ('', ['v_oracle', 'v_tunnel'], 'lane'), ('', ['g_forest', 'g_pool'], 'path'), ('', ['k_karn', 'k_sign'], 'path'), ('', ['k_ruin', 'k_sign'], 'path'), ('', ['r_anchor', 'r_pirates'], 'sail'), ('', ['d_pawn', 'd_pets'], 'lane'), ('', ['r_raid', 'r_ship'], 'sail'), ('', ['g_chasm', 'g_dolls'], 'path'), ('', ['f_marsh', 'f_road'], 'path'), ('', ['d_alley', 'd_barn'], 'lane'), ('', ['d_helen', 'd_max'], 'lane'), ('', ['d_dragon', 'd_street'], 'lane'), ('', ['g_boulder', 'g_path'], 'path'), ('', ['g_campE', 'p_plain'], 'path'), ('', ['g_forest', 'g_huts'], 'path'), ('', ['v_204', 'v_mouths'], 'lane'), ('', ['v_273', 'v_mouths'], 'lane'), ('', ['v_354', 'v_mouths'], 'lane'), ('', ['g_forest', 'g_tree'], 'path'), ('', ['v_slab', 'v_trap'], 'lane'), ('', ['v_libra', 'v_slab'], 'lane'), ('', ['r_log', 'r_north'], 'sail'), ('', ['d_alley', 'd_max'], 'lane'), ('', ['f_claw', 'f_tenmiles'], 'path'), ('', ['k_mouth', 'k_ruin'], 'path'), ('', ['k_plain', 'z_camp'], 'path'), ('', ['g_forest', 'z_camp'], 'path'), ('', ['g_chasm', 'g_twisted'], 'path'), ('', ['g_chasm', 'g_rope'], 'path'), ('', ['f_camp', 'f_wood'], 'path'), ('', ['v_exit', 'v_out'], 'lane'), ('', ['v_dark', 'v_slab'], 'lane'), ('', ['v_dark', 'v_junc'], 'lane'), ('', ['v_calacorm', 'v_tunnel'], 'lane'), ('', ['g_chasm', 'g_edge'], 'path'), ('', ['v_calacorm', 'v_exit'], 'lane'), ('', ['k_crone', 'k_sign'], 'path'), ('', ['g_blowpipe', 'g_round'], 'path'), ('', ['d_jail', 'd_street'], 'lane'), ('', ['g_campE', 'g_rope'], 'path'), ('', ['f_oak', 'f_wyvern'], 'path'), ('', ['k_karn', 'k_mouth'], 'path'), ('', ['g_campE', 'g_twisted'], 'path'), ('', ['d_gate', 'd_street'], 'lane'), ('', ['d_dragon', 'd_gate'], 'lane'), ('', ['g_boulder', 'g_pool'], 'path'), ('', ['g_chasm', 'g_north'], 'path'), ('', ['g_campE', 'g_slab'], 'path'), ('', ['f_round', 'f_wood'], 'path'), ('', ['d_barn', 'd_pawn'], 'lane'), ('', ['v_box', 'v_mouths'], 'lane'), ('', ['r_anchor', 'r_north'], 'sail'), ('', ['d_dragon', 'd_jail'], 'lane'), ('', ['r_log', 'r_raid'], 'sail'), ('', ['g_huts', 'g_pool'], 'path'), ('', ['g_forest', 'k_plain'], 'path'), ('', ['v_273', 'v_purple'], 'lane'), ('', ['f_hut', 'f_marsh'], 'path'), ('', ['g_pool', 'g_tree'], 'path'), ('', ['g_rope', 'g_twisted'], 'path'), ('', ['k_crone', 'k_plain'], 'path'), ('', ['k_plain', 'k_sign'], 'path'), ('', ['g_dolls', 'g_path'], 'path'), ('', ['g_north', 'g_path'], 'path'), ('', ['g_path', 'g_spears'], 'path'), ('', ['g_pool', 'k_karn'], 'path'), ('', ['g_rope', 'g_slab'], 'path'), ('', ['v_204', 'v_354'], 'lane'), ('', ['d_helen', 'd_stable'], 'lane'), ('', ['f_marsh', 'f_wood'], 'path'), ('', ['v_oracle', 'v_purple'], 'lane')]
WALK_EXITS=[['d_gate', 'f_tenmiles'], ['k_mouth', 'v_junc'], ['k_plain', 'v_out'], ['k_karn', 'v_junc'], ['d_stable', 'z_camp'], ['d_gate', 'r_pirates'], ['d_gate', 'z_camp'], ['d_helen', 'z_camp']]
LABEL_OFF=24
LABEL_POS={'f_fang': (0, 36, 'middle'), 'g_forest': (-26, 6, 'end'), 'r_log': (26, 6, 'start'), 'r_north': (26, 6, 'start'), 'g_campE': (26, 6, 'start'), 'v_junc': (0, 36, 'middle'), 'v_dark': (0, -30, 'middle'), 'v_slab': (0, -30, 'middle'), 'v_trap': (0, 36, 'middle'), 'v_libra': (0, 36, 'middle'), 'v_box': (0, -30, 'middle'), 'v_mouths': (0, 36, 'middle'), 'v_273': (0, 36, 'middle'), 'v_204': (0, -30, 'middle'), 'v_354': (0, -30, 'middle'), 'v_purple': (0, -30, 'middle'), 'v_oracle': (0, 36, 'middle'), 'v_tunnel': (0, 36, 'middle'), 'v_calacorm': (0, 36, 'middle'), 'v_exit': (0, 36, 'middle'), 'v_out': (0, 36, 'middle'), 'g_round': (-26, 6, 'end')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALL=[]
GATES=[]
LANDW=54.6; LANDH=31.6
COAST=[(-0.6,2.6),(LANDW,2.6),(LANDW,LANDH),(-0.6,LANDH)]
LAKES=[]
RIVERS=[([(-0.5, 15.6), (1.6, 15.9), (3.4, 16.0), (6.0, 16.0), (8.8, 15.8), (11.2, 15.6), (13.6, 15.8), (15.4, 15.7), (18.4, 15.8), (21.0, 15.6), (22.0, 15.0)], 0.34), ([(15.4, 15.7), (15.8, 13.2), (16.1, 10.6), (17.6, 8.4), (18.8, 6.0), (19.6, 3.0)], 0.22)]
REGIONS=[('grass',[(-0.5,2.7),(LANDW-0.1,2.7),(LANDW-0.1,LANDH-0.1),(-0.5,LANDH-0.1)]),
 ('peaks',[(12.0,2.7),(24.0,2.7),(24.0,4.4),(19.6,5.2),(14.2,4.8),(12.0,4.2)]),
 ('marsh',[(5.8,10.2),(8.4,10.0),(9.2,11.6),(8.2,12.4),(6.0,12.4)]),
 ('woods',[(10.2,12.0),(12.4,11.8),(12.6,13.6),(10.4,13.8)]),
 ('rift',[(42.6,14.6),(43.8,14.6),(44.9,24.4),(43.7,24.4)]),
 ('woods',[(25.8,14.4),(47.2,14.4),(47.2,24.6),(35.4,24.6),(30.6,21.6),(25.8,20.6)])]
REGION_LABELS=[('The River Kok',7.6,17.6,0,'r_log'),('The Forest of Fiends',33.4,15.0,0,'g_forest'),('The Pagan Plain',19.4,25.0,0,'k_plain'),('The Icefinger Mountains',18.0,3.4,0,'f_claw'),('Fang',1.4,13.4,0,'f_fang'),('The plain of the Army of Death',51.6,22.4,0,'p_plain')]
INSETS=[(57.4, 2.4, 79.8, 16.4, 'The Town of Zengis', 'd_'), (57.4, 19.8, 90.84, 32.72, 'The Starstone Caves', 'v_')]
EXTENT=[(-1.2,2.0),(91.64,32.2)]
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



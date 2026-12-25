# Seas of Blood, laid out from the book's own map of the Inland Sea and the Southern Sea: Tak in the north, Lagash on the
# Eastern Rim, Calah, Assur and Kirkuk down the western shore, Enraki and the Shoals of Trysta in the middle, Kish and its isthmus,
# the Roc and the Isle of Volcanoes at the narrows, the Channel of Goth to Shurrupak, and Kazallu, the Three Sisters and Nippur
# out in the Southern Sea. Sea lanes are the courses the Banshee sails between waters the book names; where courses meet,
# the book's own choices of heading join them. The places ashore that have rooms of their own are plans beside the map.
TITLE='Seas of Blood'
FLOURISH=False
STYLE='island'
LANDLOCK=False
GRID_PRE=('u_','w_','s_')
U=46
PAD=0.6
REACH_LIM=9
P={}
P['o_tak']=('Tak harbor',14.74,2.86,'ship',['start', '1'])
P['o_lagash']=('The sea off Lagash',20.24,6.16,'water',['55', '68', '87', '175', '104', '12', '90', '309', '135'])
P['o_parine']=('The Parine River',23.76,3.74,'boat',['181', '280', '214', '254', '291'])
P['o_enrakin']=('North of Enraki',13.2,6.6,'water',['76'])
P['o_enrakis']=('South of Enraki',14.85,11.55,'water',['123'])
P['o_inland']=('The open Inland Sea',16.28,14.52,'water',['318', '294', '363', '306', '333', '222', '391', '252'])
P['o_village']=('The oasis village in the Scythera Desert',5.5,6.82,'village',['20', '143', '98', '24'])
P['o_dunes']=('The dunes of the Scythera Desert',3.08,4.84,'sand',['79', '194', '329'])
P['o_landing']=('The anchorage off the desert',9.57,5.94,'anchor',['35'])
P['o_assursea']=('The sea a day from Assur',11.0,11.0,'water',['357', '22', '241'])
P['o_assur']=('Assur',7.7,12.32,'village',['171', '376', '185', '283', '146'])
P['o_kirkuk']=('Kirkuk',7.26,15.84,'village',['45', '157', '102', '121', '331', '346'])
P['o_martu']=('The forest of Mount Martu-Amurru',5.06,16.5,'woods',['355', '364'])
P['o_cliffs']=('The cliffs of the Kish Isthmus',11.0,22.44,'rocks',['223', '242', '304', '155', '113'])
P['i_tableland']=('The tablelands of the Isthmus',61.4,27.36,'grass',['263'])
P['i_kishwood']=('The forest on the Isthmus',59.0,24.96,'woods',['353'])
P['i_corn']=('The cornfields',59.0,29.76,'grass',['328'])
P['i_kishtown']=('The Kishian town',56.6,27.36,'town',['47', '186', '80', '97', '141', '128'])
P['o_delta']=('The Kish Delta',8.25,27.06,'river',['140', '64', '25', '268', '207'])
P['o_wreck']=('The wreck off the Sea of Fire',20.24,16.5,'shipw',['10'])
P['o_rivers']=('The mouth of the Rivers of the Dead',21.01,11.88,'anchor',['197', '272'])
P['o_gullies']=('The gullies of the stony hills',23.98,10.56,'hills',['226', '147'])
P['o_hills']=('The stony hills',24.2,13.86,'hills',['239', '316', '325', '336', '351', '366', '375', '394', '56', '344'])
P['o_goth']=('The narrows of the Channel of Goth',20.46,26.62,'water',['4', '43', '127', '19', '34', '208', '153', '296', '275', '313', '382', '261', '237', '51', '83', '71', '96'])
P['o_marad']=('Off Marad',20.46,20.9,'water',['191'])
P['o_unknown']=('The island not on any chart',18.7,20.35,'island',['38', '120', '133'])
P['o_shoals']=('North of the Shoals of Trysta',13.2,16.72,'water',['66', '142', '103', '255', '107', '287', '332', '212', '302', '392', '326'])
P['o_reefs']=('The reefs of the Shoals',15.18,18.04,'shoals',['119', '134', '159', '170', '198', '267', '277', '341', '234', '172'])
P['o_trystasea']=('The sea south of the Shoals',17.05,18.92,'water',['13', '164'])
P['o_trysta']=('The north coast of Trysta',14.3,19.91,'shore',['152', '41', '77', '176'])
P['o_castle']=('The castle of the King of the Four Winds',14.41,21.12,'keep',['215', '260', '312', '368', '396'])
P['o_strait']=('Between Trysta and the Isle of Volcanoes',14.08,22.55,'water',['257', '246', '109', '395'])
P['o_straite']=('South of Trysta',16.94,22.66,'water',['178'])
P['o_rocsea']=('The sea by the Roc',12.98,25.3,'water',['204', '27', '67', '117', '92'])
P['o_southsea']=('The Southern Sea',14.3,29.7,'water',['15', '340', '378'])
P['o_ice']=('The mountain of ice',15.84,33.66,'ice',['166', '217', '221', '273', '288', '320', '193'])
P['o_sisters']=('The Three Sisters',17.38,35.64,'water',['167', '314'])
P['o_neat']=('The neat-looking island',16.06,37.18,'village',['386', '324', '286', '345', '192'])
P['o_volcanic']=('The volcanic island',17.82,38.5,'jungle',['369', '23', '42', '54', '70', '110', '163', '219', '86', '182', '230'])
P['o_palm']=('The palm-covered island',19.58,37.4,'island',['354', '271', '116', '282', '393', '154'])
P['o_nipsea']=('The sea before Nippur',14.74,39.6,'water',['7', '387', '356', '299', '379'])
P['o_nippur']=('The bay of Nippur',13.86,41.25,'anchor',['32', '342'])
P['c_wharf']=('The wharf',49.4,17.56,'jetty',['211', '262'])
P['c_tent']=('The punch-out tent',46.28,17.56,'tent',['48', '323', '370', '385', '101', '37'])
P['c_track']=('The Bataar track',44.2,14.96,'track',['270', '202', '106', '118', '131', '321', '348', '362', '73'])
P['c_dens']=('The dicing-dens',44.2,20.16,'den',['236', '144', '81', '397', '3', '330'])
P['e_cove']=('The bay below the fortress',30.0,9.92,'anchor',['231'])
P['e_walls']=('The walls',33.64,7.4,'wall',['367', '285', '149'])
P['e_gates']=('The main gates',32.8,12.72,'gate',['303', '343', '58'])
P['e_temple']=('The temple',35.88,9.36,'temple',['274'])
P['e_abbot']=("The abbot's chamber",38.12,9.92,'chamber',['315', '225', '390'])
P['e_pit']=('The pit',39.8,11.32,'pit',['249', '297', '327', '380', '93', '399', '352', '169', '2', '8', '65'])
P['e_pass']=('The mountain pass',33.92,3.2,'pass',['188', '52'])
P['e_ridge']=('The shrine on the ridge',30.84,3.2,'temple',['359'])
P['e_ravine']=('The snowy ravine',38.12,3.2,'snow',['30', '138', '160', '220', '244', '373', '17', '209'])
P['e_point']=('The rocky point above the rear wall',36.72,5.72,'rocks',['111'])
P['s_hall']=('The entrance corridor and stairs',30.0,17.52,'hall',['335'])
P['s_ante']=('The ante-chamber',33.0,17.52,'room',['63', '125'])
P['s_corr']=('The gloomy corridor',36.0,17.52,'door',['173', '5'])
P['s_leech']=('The slimy stairs',30.0,20.52,'stairs',['85', '162'])
P['s_maus']=('The mausoleum',30.0,23.82,'chamber',['183', '14', '31', '259', '338', '210'])
P['s_closet']=('The closet below the roof',33.0,20.52,'room',['199'])
P['s_light']=('The room of pearly light',33.0,22.92,'room',['264'])
P['s_idol']=('The hall of the idol',36.0,23.82,'hall',['289', '388', '360', '228'])
P['u_tunnel']=('The tunnel into the hill',30.0,28.62,'stair',['158'])
P['u_lake']=('The subterranean lake',30.0,31.22,'pond',['53'])
P['u_door']=('The massive stone door',32.6,31.22,'door',['69', '6', '99'])
P['u_statue']=('The gargoyle statue',32.6,33.82,'statue',['88', '114', '165', '129', '9'])
P['u_hall']=('The long hall of ovoid stones',35.2,31.22,'hall',['179', '190', '205', '218', '11'])
P['u_door2']=('The carved stone door',37.8,31.22,'door',['248', '258'])
P['u_crypt']=('The crypt of Ut-Napishtim',37.8,28.62,'casket',['281', '292', '358', '310', '16'])
P['w_hold']=('The hold of the wreck',30.0,38.62,'shipw',['33', '21', '57'])
P['w_cabin']=("The captain's quarters",32.6,38.62,'room',['44', '75', '383'])
P['w_holes']=('The holed walls of the shaft',32.6,41.22,'shaft',['89', '105'])
P['w_side']=('The side-tunnel of bones',31.04,43.82,'bones',['136', '201', '232', '243'])
P['w_slit']=('The jagged slit',34.16,43.82,'chasm',['148', '398'])
P['w_krell']=("The Krell's chamber",31.04,46.42,'cave',['168', '374'])
P['r_lagoon']=('The volcanic lagoon',48.04,10.16,'pond',['49'])
P['r_jungle']=('The lowland jungle',46.12,8.72,'jungle',['184', '40'])
P['r_slopes']=('The upper slopes',49.48,7.28,'slope',['151'])
P['r_nest']=("The Roc's nest",51.88,4.88,'top',['124'])
P['r_beach']=('The beach',54.28,3.2,'shore',['61'])
P['r_tunnel']=('The tunnel below the nest',53.8,6.32,'bones',['78', '229', '174', '195'])
P['r_cavern']=('The dark cavern',55.72,6.32,'cave',['240', '381'])
P['r_ledge']=('The ledge',57.4,4.88,'slope',['265', '334', '365'])
P['r_stairs']=('The rough-hewn stairs',57.4,7.76,'stairs',['284', '112', '130', '161'])
P['r_side']=('The side-passage',59.32,7.76,'room',['307'])
P['h_harbor']=('The harbor',54.0,17.56,'anchor',['301', '238', '279', '180', '371'])
P['h_slaves']=('The slave-market',56.08,14.96,'trader',['349', '245', '269', '59', '72', '94', '137', '189'])
P['h_inns']=("The sailors' inns",58.16,17.56,'inn',['233', '84'])
P['h_market']=('The market-place',56.6,19.64,'plaza',['253', '62', '28'])
P['h_slums']=('The slums',60.24,15.74,'alley',['293'])
P['k_beach']=('The beach of Kazallu',44.2,26.78,'shore',['108'])
P['k_farm']=('The farmhouse table',46.8,26.78,'table',['26', '39'])
P['k_feast']=('The feasting-hall',49.4,28.6,'hfire',['216', '308', '317', '377'])
P['k_basilisk']=('The side room',49.4,24.96,'room',['227', '247', '278'])
P['k_witch']=("The witch's room",52.0,28.6,'circle',['339', '322', '95', '126', '203', '256', '295'])
P['n_wall']=('The wall and the two statues',44.2,37.16,'statue',['213', '389'])
P['n_cavern']=("The Cyclops' cavern",46.8,38.46,'cave',['298', '18', '29', '46', '60', '74', '82', '91', '115', '122', '132', '139', '145', '156', '177', '187', '196', '206', '224', '235', '251', '266', '276', '290', '305', '319', '337', '347', '361', '372', '384', '311'])
P['n_summit']=('The summit of Nippur',46.8,34.56,'top',['36', '50', '100', '150', '200', '250', '300', '350', '400'])
POINTS={'wp1': (11.88, 18.92)}
ROADS=[('', ['o_tak', 'o_lagash'], 'sail'), ('', ['o_tak', 'o_enrakin'], 'sail'), ('', ['o_tak', 'o_landing'], 'sail'), ('', ['o_landing', 'o_enrakin'], 'sail'), ('', ['o_landing', 'o_assursea'], 'sail'), ('', ['o_enrakin', 'o_assursea'], 'sail'), ('', ['o_enrakin', 'o_lagash'], 'sail'), ('', ['o_lagash', 'o_parine'], 'sail'), ('', ['o_lagash', 'o_rivers'], 'sail'), ('', ['o_assursea', 'o_enrakis'], 'sail'), ('', ['o_enrakis', 'o_rivers'], 'sail'), ('', ['o_enrakis', 'o_inland'], 'sail'), ('', ['o_inland', 'o_rivers'], 'sail'), ('', ['o_rivers', 'o_wreck'], 'sail'), ('', ['o_inland', 'o_wreck'], 'sail'), ('', ['o_assursea', 'o_assur'], 'sail'), ('', ['o_assursea', 'o_kirkuk'], 'sail'), ('', ['o_kirkuk', 'o_martu'], 'path'), ('', ['o_kirkuk', 'o_cliffs'], 'path'), ('', ['o_kirkuk', 'o_shoals'], 'sail'), ('', ['o_assursea', 'o_shoals'], 'sail'), ('', ['o_shoals', 'o_inland'], 'sail'), ('', ['o_village', 'o_landing'], 'path'), ('', ['o_dunes', 'o_village'], 'path'), ('', ['o_shoals', 'o_reefs'], 'sail'), ('', ['o_reefs', 'o_inland'], 'sail'), ('', ['o_reefs', 'o_trystasea'], 'sail'), ('', ['o_trystasea', 'o_inland'], 'sail'), ('', ['o_trystasea', 'o_wreck'], 'sail'), ('', ['o_wreck', 'o_marad'], 'sail'), ('', ['o_trystasea', 'o_unknown'], 'sail'), ('', ['o_unknown', 'o_marad'], 'sail'), ('', ['o_reefs', 'o_trysta'], 'sail'), ('', ['o_trysta', 'o_castle'], 'path'), ('', ['o_shoals', 'wp1'], 'sail'), ('', ['wp1', 'o_cliffs'], 'sail'), ('', ['wp1', 'o_strait'], 'sail'), ('', ['o_cliffs', 'o_strait'], 'sail'), ('', ['o_strait', 'o_straite'], 'sail'), ('', ['o_straite', 'o_marad'], 'sail'), ('', ['o_straite', 'o_trystasea'], 'sail'), ('', ['o_strait', 'o_rocsea'], 'sail'), ('', ['o_rocsea', 'o_southsea'], 'sail'), ('', ['o_southsea', 'o_delta'], 'sail'), ('', ['o_goth', 'o_marad'], 'sail'), ('', ['o_goth', 'o_southsea'], 'sail'), ('', ['o_southsea', 'o_ice'], 'sail'), ('', ['o_ice', 'o_sisters'], 'sail'), ('', ['o_sisters', 'o_neat'], 'sail'), ('', ['o_sisters', 'o_volcanic'], 'sail'), ('', ['o_sisters', 'o_palm'], 'sail'), ('', ['o_neat', 'o_volcanic'], 'sail'), ('', ['o_volcanic', 'o_palm'], 'sail'), ('', ['o_volcanic', 'o_nipsea'], 'sail'), ('', ['o_nipsea', 'o_nippur'], 'sail'), ('', ['o_rivers', 'o_gullies'], 'path'), ('', ['o_rivers', 'o_hills'], 'path'), ('', ['h_harbor', 'h_market'], 'lane'), ('', ['c_tent', 'c_track'], 'lane'), ('', ['c_dens', 'c_tent'], 'lane'), ('', ['c_tent', 'c_wharf'], 'lane'), ('', ['k_farm', 'k_feast'], 'lane'), ('', ['k_basilisk', 'k_farm'], 'lane'), ('', ['r_lagoon', 'r_slopes'], 'lane'), ('', ['r_jungle', 'r_lagoon'], 'lane'), ('', ['e_pass', 'e_ravine'], 'lane'), ('', ['e_pass', 'e_point'], 'lane'), ('', ['u_door', 'u_lake'], 'lane'), ('', ['u_lake', 'u_statue'], 'lane'), ('', ['w_cabin', 'w_hold'], 'lane'), ('', ['h_harbor', 'h_slaves'], 'lane'), ('', ['e_abbot', 'e_pit'], 'lane'), ('', ['c_dens', 'c_track'], 'lane'), ('', ['c_track', 'c_wharf'], 'lane'), ('', ['w_cabin', 'w_holes'], 'lane'), ('', ['r_cavern', 'r_tunnel'], 'lane'), ('', ['h_inns', 'h_market'], 'lane'), ('', ['h_inns', 'h_slums'], 'lane'), ('', ['u_door', 'u_hall'], 'lane'), ('', ['w_holes', 'w_side'], 'lane'), ('', ['w_holes', 'w_slit'], 'lane'), ('', ['k_beach', 'k_farm'], 'lane'), ('', ['e_point', 'e_walls'], 'lane'), ('', ['r_nest', 'r_tunnel'], 'lane'), ('', ['r_beach', 'r_nest'], 'lane'), ('', ['s_ante', 's_corr'], 'lane'), ('', ['s_ante', 's_closet'], 'lane'), ('', ['u_hall', 'u_statue'], 'lane'), ('', ['r_side', 'r_stairs'], 'lane'), ('', ['w_krell', 'w_side'], 'lane'), ('', ['w_side', 'w_slit'], 'lane'), ('', ['e_temple', 'e_walls'], 'lane'), ('', ['r_slopes', 'r_tunnel'], 'lane'), ('', ['u_lake', 'u_tunnel'], 'lane'), ('', ['s_leech', 's_maus'], 'lane'), ('', ['s_closet', 's_leech'], 'lane'), ('', ['s_corr', 's_idol'], 'lane'), ('', ['u_door2', 'u_hall'], 'lane'), ('', ['e_pass', 'e_ridge'], 'lane'), ('', ['s_closet', 's_light'], 'lane'), ('', ['s_closet', 's_idol'], 'lane'), ('', ['e_point', 'e_ravine'], 'lane'), ('', ['s_idol', 's_maus'], 'lane'), ('', ['c_dens', 'c_wharf'], 'lane'), ('', ['n_cavern', 'n_wall'], 'lane'), ('', ['e_cove', 'e_walls'], 'lane'), ('', ['e_cove', 'e_gates'], 'lane'), ('', ['u_crypt', 'u_door2'], 'lane'), ('', ['i_kishwood', 'i_tableland'], 'lane'), ('', ['i_corn', 'i_tableland'], 'lane'), ('', ['s_idol', 's_light'], 'lane'), ('', ['k_basilisk', 'k_feast'], 'lane'), ('', ['h_harbor', 'h_slums'], 'lane'), ('', ['k_feast', 'k_witch'], 'lane'), ('', ['n_cavern', 'n_summit'], 'lane'), ('', ['i_corn', 'i_kishtown'], 'lane'), ('', ['s_ante', 's_hall'], 'lane'), ('', ['s_hall', 's_leech'], 'lane'), ('', ['e_gates', 'e_temple'], 'lane'), ('', ['i_kishtown', 'i_kishwood'], 'lane'), ('', ['r_ledge', 'r_stairs'], 'lane'), ('', ['h_harbor', 'h_inns'], 'lane'), ('', ['r_cavern', 'r_ledge'], 'lane'), ('', ['r_cavern', 'r_stairs'], 'lane')]
WALK_EXITS=[['o_wreck', 'w_cabin'], ['o_wreck', 'w_hold'], ['h_harbor', 'o_southsea'], ['n_wall', 'o_nippur'], ['c_wharf', 'o_landing'], ['o_southsea', 'r_jungle'], ['e_gates', 'o_enrakis'], ['o_southsea', 'r_beach'], ['h_harbor', 'o_goth'], ['e_cove', 'o_enrakin'], ['e_abbot', 'o_enrakin'], ['e_pass', 'o_enrakin'], ['o_rocsea', 'r_nest'], ['k_witch', 'o_nipsea'], ['i_kishtown', 'o_cliffs'], ['o_rocsea', 'r_lagoon'], ['c_wharf', 'o_enrakis'], ['o_assur', 's_hall'], ['o_gullies', 'u_lake'], ['k_beach', 'o_delta'], ['k_beach', 'o_ice'], ['i_tableland', 'o_cliffs'], ['o_kirkuk', 's_idol'], ['o_inland', 's_idol'], ['h_harbor', 'o_sisters'], ['o_hills', 'u_tunnel'], ['c_wharf', 's_hall'], ['c_wharf', 'o_assur'], ['c_wharf', 'o_inland'], ['e_temple', 'o_enrakis'], ['o_southsea', 'r_side'], ['o_rivers', 'u_crypt'], ['o_marad', 'w_krell'], ['o_shoals', 'w_krell'], ['o_shoals', 'w_cabin'], ['o_marad', 'w_cabin'], ['e_abbot', 'o_enrakis']]
LABEL_OFF=22
LABEL_POS={'o_goth': (-24, 5, 'end'), 'o_village': (0, 30, 'middle'), 'o_parine': (0, -20, 'middle'), 'o_martu': (0, 26, 'middle'), 'o_strait': (-6, 28, 'end'), 'o_straite': (22, 5, 'start'), 's_ante': (0, -20, 'middle'), 's_corr': (22, 5, 'start'), 'u_lake': (0, -20, 'middle'), 'u_door': (0, 28, 'middle'), 'u_hall': (0, -20, 'middle'), 'u_door2': (0, 28, 'middle'), 'w_side': (-22, 5, 'end'), 'w_slit': (22, 5, 'start'), 'r_stairs': (0, 28, 'middle'), 'r_side': (22, 5, 'start'), 'k_feast': (0, 28, 'middle'), 'k_witch': (24, 5, 'start'), 'o_shoals': (22, 5, 'start'), 'o_cliffs': (0, -22, 'middle'), 'i_tableland': (0, 28, 'middle'), 'i_kishtown': (-22, 5, 'end'), 'k_beach': (-22, 5, 'end'), 'k_farm': (0, -22, 'middle')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALL=[]
GATES=[]
COAST=[(0.44, 0.44), (25.96, 0.44), (25.96, 34.76), (22.0, 35.2), (21.12, 33.44), (20.9, 31.46), (21.01, 29.48), (21.12, 27.28), (21.45, 24.64), (21.78, 22.66), (21.78, 20.46), (22.0, 18.04), (21.89, 15.4), (22.11, 12.98), (21.89, 10.12), (21.78, 7.48), (21.34, 5.28), (19.8, 3.74), (17.16, 2.42), (14.74, 2.09), (11.88, 1.76), (9.46, 1.98), (8.36, 3.3), (8.47, 5.72), (8.69, 8.36), (8.8, 11.0), (8.58, 13.64), (8.25, 15.4), (7.92, 17.6), (8.14, 19.8), (7.48, 21.12), (7.04, 22.0), (11.66, 20.79), (12.43, 23.98), (7.92, 24.86), (7.48, 26.18), (8.58, 28.16), (10.56, 30.14), (11.88, 31.9), (10.78, 33.22), (7.04, 32.78), (3.52, 34.32), (0.44, 33.88)]
ISLES=[[(13.97, 7.37), (15.62, 7.26), (15.73, 8.8), (15.18, 10.45), (14.19, 10.34), (14.3, 8.8)], [(13.2, 19.47), (15.62, 19.36), (15.73, 21.78), (13.42, 22.0)], [(14.19, 23.54), (16.72, 23.21), (19.58, 23.1), (19.47, 25.85), (16.72, 25.63), (14.3, 25.96)], [(11.0, 24.64), (12.1, 24.75), (12.21, 26.07), (11.11, 26.18)], [(18.15, 19.8), (19.25, 19.76), (19.36, 20.79), (18.26, 20.9)], [(11.0, 35.97), (12.43, 35.86), (12.54, 37.07), (11.11, 37.18)], [(15.51, 36.74), (16.61, 36.63), (16.61, 37.62), (15.51, 37.73)], [(17.27, 37.95), (18.37, 37.84), (18.48, 39.05), (17.38, 39.16)], [(19.03, 36.85), (20.13, 36.74), (20.24, 37.95), (19.14, 38.06)], [(12.76, 40.81), (15.18, 40.7), (15.29, 42.46), (12.87, 42.57)]]
LAKES=[]
RIVERS=[([(21.34, 5.28), (23.32, 3.96), (25.96, 2.86)], 0.2), ([(22.0, 11.88), (23.76, 12.1), (25.96, 11.44)], 0.2), ([(8.69, 8.36), (6.16, 9.13), (0.66, 9.79)], 0.18), ([(8.8, 12.32), (5.72, 11.99), (0.66, 11.22)], 0.18), ([(7.59, 27.17), (5.28, 26.62), (3.3, 25.52), (0.66, 25.3)], 0.26), ([(21.78, 20.9), (23.98, 22.44), (25.96, 22.88)], 0.18)]
REGIONS=[('sand', [(0.66, 0.66), (8.14, 0.66), (8.14, 7.92), (0.66, 8.58)]), ('sand', [(22.22, 14.74), (25.96, 14.74), (25.96, 19.8), (22.22, 19.8)]), ('peaks', [(2.64, 13.2), (7.48, 13.2), (7.48, 15.18), (2.64, 15.18)]), ('woods', [(3.08, 15.4), (7.7, 15.4), (7.7, 18.48), (3.08, 18.48)]), ('hills', [(22.33, 9.02), (25.96, 9.02), (25.96, 14.52), (22.33, 14.52)]), ('marsh', [(5.72, 25.96), (8.36, 25.96), (8.58, 28.16), (5.72, 27.94)]), ('scrub', [(0.66, 28.38), (10.12, 29.92), (11.44, 31.9), (0.66, 33.66)]), ('grass', [(7.48, 21.34), (11.66, 20.9), (12.32, 23.98), (7.92, 24.64)]), ('scrub', [(22.22, 20.24), (25.96, 20.24), (25.96, 34.54), (21.34, 34.54)])]
REGION_LABELS=[('Scythera Desert', 4.18, 2.64, 0, 'o_dunes'), ('Inland Sea', 18.04, 9.68, 0, 'o_inland'), ('Sea of Fire', 23.98, 16.28, 0, 'o_wreck'), ('Eastern Rim', 24.86, 25.52, 90, 'o_marad'), ('Lagash', 23.21, 4.95, 0, 'o_lagash'), ('Calah', 6.6, 10.12, 0, 'c_wharf'), ('Mt Martu-Amurru', 5.06, 13.86, 0, 'o_martu'), ('Kish', 5.94, 22.88, 0, 'o_cliffs'), ('Marad', 23.21, 21.45, 0, 'o_marad'), ('Enraki', 17.05, 9.13, 0, 'o_enrakin'), ('Trysta', 16.83, 20.57, 0, 'o_trysta'), ('Isle of Volcanoes', 16.83, 24.53, 0, 'o_strait'), ('The Roc', 10.12, 26.95, 0, 'o_rocsea'), ('Channel of Goth', 20.79, 24.64, 78, 'o_goth'), ('Southern Sea', 16.28, 28.38, 0, 'o_southsea'), ('Shurrupak', 23.65, 30.58, 0, 'h_harbor'), ('Kazallu', 11.77, 37.95, 0, 'k_beach'), ('The Three Sisters', 18.04, 40.15, 0, 'o_sisters'), ('Nippur', 14.08, 43.45, 0, 'o_nippur'), ('Rivers of the Dead', 23.98, 8.58, 0, 'o_rivers'), ('Barbarians', 3.96, 30.8, 0, 'o_delta'), ('Dead City', 3.08, 24.2, 0, 'o_delta')]
CITY_ICONS=[(8.47, 8.36, 'c_', 'village'), (14.96, 8.91, 'e_', 'temple'), (4.62, 11.66, 's_', 'temple'), (24.75, 12.21, 'u_', 'cave'), (21.12, 17.16, 'w_', 'whirl'), (11.59, 25.41, 'r_', 'top'), (21.56, 30.58, 'h_', 'village'), (11.77, 36.52, 'k_', 'house'), (14.08, 41.91, 'n_', 'top')]
INSETS=[(28.4, 0.2, 41.4, 14.12, 'The fortress of Enraki', 'e_'), (28.4, 14.52, 37.6, 25.22, 'The shrine up the river from Assur', 's_'), (28.4, 25.62, 39.4, 35.22, 'Beneath the stony hills', 'u_'), (28.4, 35.62, 35.76, 47.82, 'The wreck and the Krell’s cave', 'w_'), (44.52, 0.2, 60.92, 11.56, 'The Roc', 'r_'), (42.6, 11.96, 51.0, 21.56, 'Calah', 'c_'), (52.4, 11.96, 61.84, 21.04, 'Shurrupak', 'h_'), (42.6, 21.96, 53.6, 30.0, 'Kazallu', 'k_'), (55.0, 21.96, 63.0, 31.16, 'The Kish Isthmus', 'i_'), (42.6, 31.56, 48.4, 39.86, 'Nippur', 'n_')]
INSET_SHAPES={'c_': [('blocks', 43.2, 12.96, 50.4, 20.959999999999997)], 'h_': [('blocks', 53.0, 12.96, 61.24, 20.439999999999998)]}
EXTENT=[(-0.4,-0.6),(63.80,48.62)]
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





# The Keep of the Lich-Lord, laid out from the book's own words: Siltport on the west coast; the road north to Menela with the crags
# on its right and the tomb of Mortis up a ravine beyond; south from Siltport and east over a pass between two peaks to the old quarry
# and the three-way crossroads at the Dead Men Inn, which overlooks the cemetery; from there northeast to the gibbet, where the road forks
# south to Benari and on to Port Borgos, and the River Scort up into the hills to Bloodrise Keep and the dam above it; south through
# Shamdabag Wood to Keladon and its cove, with Whistlestone Tor a short way west of the clearing. Places with rooms of their own are plans.
TITLE='The Keep of the Lich-Lord'
FLOURISH=False
STYLE='island'
LANDLOCK=False
GRID_PRE=('b_',)
U=46
PAD=0.6
REACH_LIM=9
P={}
P['o_siltport']=('Siltport',3.52,11.44,'village',['start', '1', '41', '121', '81', '21', '101', '3'])
P['o_northroad']=('The road below Menela',4.84,7.7,'road',['132'])
P['o_menela']=('Menela',5.72,3.96,'village',['181', '221', '281', '321', '12', '361', '52', '332', '392', '92', '232'])
P['o_trail']=("The Thrasher's mountain trail",8.8,1.98,'hills',['192', '152'])
P['o_tomb']=('The tomb of Mortis',11.22,4.18,'cave',['352', '212', '292', '312', '372', '272', '252', '32'])
P['o_hills']=('The crags',8.14,6.6,'hills',['112', '72'])
P['o_pass']=('The pass between two peaks',5.72,14.74,'pass',['61', '201', '261', '301', '341', '381', '241', '161'])
P['o_quarry']=('The old quarry',7.92,15.62,'rocks',['141'])
P['o_gibbet']=('The crossroads and the gibbet',15.62,13.2,'cross',['46', '142', '237', '117', '322', '202'])
P['o_battle']=('The old battle-site',20.9,16.94,'grass',['370'])
P['o_keep']=('Bloodrise Keep',23.1,10.56,'tower',['2', '126', '22', '396'])
P['o_dam']=('The dam of bones',24.86,8.36,'skull',['358', '250', '145', '4', '234', '88', '338'])
P['o_wood']=('Shamdabag Wood',11.88,20.24,'woods',['325', '353'])
P['o_clearing']=('The clearing in the wood',14.74,20.68,'glen',['168', '105', '73', '153', '243', '333', '127', '43', '218', '268', '280', '300', '320', '340', '380', '134'])
P['o_westwood']=('The wood’s western edge',9.02,21.12,'woods',['19', '95', '196', '55', '136'])
P['o_tor']=('Whistlestone Tor',6.38,22.66,'rocks',['75'])
P['o_kroad']=('The Keladon road',12.76,23.54,'road',['186', '13', '102', '263', '27', '65', '165'])
P['o_borgos']=('The outskirts of Port Borgos',18.48,9.68,'village',['85', '329'])
P['t_cave']=('The cave mouth',74.79,9.7,'cave',['17'])
P['t_left']=('The left colonnade',71.04,6.45,'hall',['74', '8', '39'])
P['t_mid']=('The pit trap',74.79,6.45,'pit',['103', '207', '238'])
P['t_right']=('The right colonnade',78.54,6.45,'hall',['138', '189', '166'])
P['t_altar']=('The altar of Lhyss',74.79,3.2,'temple',['303', '334', '368', '382', '96'])
P['n_out']=('The crossroads by the inn',59.24,3.2,'cross',['339', '94', '107', '229', '386', '93'])
P['n_common']=('The common room',62.74,3.2,'inn',['5', '34', '360', '390', '64', '135', '183', '213', '156', '273', '235', '298', '327'])
P['n_room']=('Your room upstairs',66.24,3.2,'bed',['367', '169', '40', '18', '70', '395', '23', '47', '108', '214', '129', '244'])
P['n_cmid']=('Among the graves',62.24,8.2,'bones',['198', '170', '190', '220', '399', '309', '257', '296', '326'])
P['n_cnw']=('The northwest graves',59.24,6.45,'bones',['113', '185', '269'])
P['n_csw']=('The southwest graves',59.24,10.2,'bones',['20', '249', '359'])
P['n_cse']=('The southeast graves',65.24,10.2,'bones',['209', '289', '374'])
P['n_cne']=('Lady Lotmora’s crypt',65.24,6.45,'necro',['60', '149', '150', '120', '363'])
P['b_village']=('The burnt village',59.24,16.4,'village',['223', '369', '205', '335', '116'])
P['b_cellar']=("The alchemist's cellar",62.74,18.65,'dark',['80', '25', '16', '173', '130', '87', '225', '307', '200', '63'])
P['b_left']=('The left tunnel',59.74,21.9,'shaft',['143', '162'])
P['b_mid']=('The middle tunnel',62.74,22.65,'shaft',['323', '260', '295'])
P['b_right']=('The right tunnel',65.74,21.9,'shaft',['287', '299', '259'])
P['p_gate']=('The shattered gates',72.34,18.65,'gate',['30'])
P['p_house']=('A house for the night',74.84,16.4,'house',['242', '310', '373'])
P['p_well']=('The courtyard with the well',77.34,18.65,'well',['337', '265', '10', '342', '160', '50', '115', '182', '389', '267', '33', '350', '217'])
P['l_gate']=('The village gate',33.36,30.9,'gate',['11'])
P['l_streets']=('The village streets',33.36,34.12,'plaza',['211', '51', '131', '171', '311', '91'])
P['l_hall']=('The village hall',36.58,35.96,'hall',['37', '67', '97', '137', '277', '167', '227', '347', '248', '387', '328', '297', '197'])
P['l_temple']=('The White Queen’s temple',30.6,35.96,'temple',['38', '118', '158', '215', '58', '305', '356', '78', '255'])
P['l_bungalow']=('The bungalow',30.6,38.72,'house',['71'])
P['l_house']=('The brick house',33.36,39.41,'house',['251', '331', '191', '86', '36', '351', '371', '271', '151', '231'])
P['l_stables']=('The smithy',36.58,38.72,'house',['291', '206', '111', '6', '62'])
P['l_cove']=('The quay',40.26,32.97,'jetty',['383', '391', '15', '45', '90', '59', '26', '348', '398', '394'])
P['g_sand']=('The black sands beyond the tor',59.64,28.05,'sand',['216', '276', '236', '256', '316'])
P['f_moat']=('The moat',39.52,24.24,'water',['228', '285', '317', '180', '258', '155', '177', '139', '110', '346', '270', '304', '319', '344'])
P['f_gatehouse']=('The gatehouse',39.52,23.16,'gate',['366', '246', '388', '144'])
P['f_stables']=('The stables',33.76,21.72,'house',['9', '24', '122', '49', '210', '68'])
P['f_barracks']=('The barracks',46.24,21.72,'hall',['42', '178', '148', '364', '226', '284', '219', '262', '282'])
P['f_entrance']=('The inner keep door',39.52,17.64,'gate',['379', '188', '384', '313'])
P['f_inner']=('The inner courtyard',39.52,14.76,'plaza',['286'])
P['f_wcorr']=('The west corridor',35.92,17.16,'hall',['128'])
P['f_armory']=('The armory',32.8,15.96,'room',['203'])
P['f_wstair']=('The west tower stairs',32.8,12.84,'stair',['362', '83'])
P['f_guard']=('The guardroom',32.8,9.72,'room',['245', '66', '175', '106', '195', '69'])
P['f_wroof']=('The west tower roof',32.8,6.6,'top',['279'])
P['f_ecorr']=('The torch-lit corridor',42.88,17.16,'hall',['230'])
P['f_store']=('The storeroom',42.88,14.76,'room',['176', '318'])
P['f_gateroom']=('The room over the gate',42.88,19.32,'room',['199', '147', '397', '365', '247'])
P['f_bend']=('The dark bend',45.76,17.16,'hall',['140', '164', '288', '306', '349'])
P['f_chapeldoor']=('The chapel door',48.16,15.48,'hall',['324'])
P['f_chapel']=('The White Queen’s chapel',51.04,15.48,'temple',['266', '123'])
P['f_vest']=('The vestibule',48.16,13.08,'room',['31', '77', '233', '172', '376', '100'])
P['f_estair']=('The east tower stairs',48.16,10.68,'stair',['330', '290', '293', '355', '104', '159', '84'])
P['f_cell']=('Braxis’s cell',51.04,10.68,'pit',['343', '264', '278', '336', '146'])
P['f_landing']=('The landing',45.28,9.72,'stair',['163', '239', '222'])
P['f_gallery']=('The gallery',42.16,9.72,'hall',['133', '29', '44', '204', '98', '385'])
P['f_dark']=('The dark passage',39.04,9.72,'hall',['184'])
P['f_batt']=('The battlements',36.16,8.04,'wall',['302', '124'])
P['f_top']=('Mortis’s door',48.16,7.32,'stair',['377', '76', '315', '378'])
P['f_apart']=('Mortis’s apartment',51.04,7.32,'necro',['48', '56', '208', '28'])
P['p_beach']=('The beach below Borgos',70.34,21.4,'shore',['193', '57', '82', '89', '109', '179', '157', '283', '375', '357', '393'])
P['l_chain']=('The anchor-chain',48.54,36.88,'water',['274'])
P['l_poop']=('The poop deck',48.54,32.97,'floor',['7', '119', '224'])
P['l_cabin']=('Jarmesh’s cabin',48.54,30.44,'room',['14', '187', '294', '54', '345', '240', '125', '99', '254', '194'])
P['l_deck']=('The main deck',45.78,32.97,'floor',['79'])
P['l_hold']=("The prisoners' hold",45.78,35.5,'room',['314', '354', '114'])
P['l_store']=('The storeroom',43.02,35.5,'room',['174'])
P['l_gangway']=('The gangway',43.02,32.97,'floor',['53'])
POINTS={'kb': (39.52, 21.72), 'lsw': (42.1, 38.03), 'bh': (57.74, 23.4)}
ROADS=[('', ['o_siltport', 'o_northroad'], 'path'), ('', ['o_northroad', 'o_menela'], 'path'), ('', ['o_menela', 'o_trail'], 'path'), ('', ['o_menela', 'o_tomb'], 'path'), ('', ['o_menela', 'o_hills'], 'path'), ('', ['o_hills', 'o_northroad'], 'path'), ('', ['o_tomb', 'o_hills'], 'path'), ('', ['o_siltport', 'o_pass'], 'path'), ('', ['o_pass', 'o_quarry'], 'path'), ('', ['o_wood', 'o_clearing'], 'path'), ('', ['o_wood', 'o_westwood'], 'path'), ('', ['o_westwood', 'o_tor'], 'path'), ('', ['o_wood', 'o_kroad'], 'path'), ('', ['o_clearing', 'o_kroad'], 'path'), ('', ['o_wood', 'o_gibbet'], 'path'), ('', ['o_gibbet', 'o_borgos'], 'path'), ('', ['o_borgos', 'o_keep'], 'path'), ('', ['o_battle', 'o_borgos'], 'path'), ('', ['o_battle', 'o_keep'], 'path'), ('', ['o_keep', 'o_dam'], 'path'), ('', ['f_moat', 'f_gatehouse'], 'lane'), ('', ['f_gatehouse', 'kb'], 'lane'), ('', ['kb', 'f_stables'], 'lane'), ('', ['kb', 'f_barracks'], 'lane'), ('', ['kb', 'f_entrance'], 'lane'), ('', ['f_entrance', 'f_inner'], 'lane'), ('', ['f_entrance', 'f_wcorr'], 'lane'), ('', ['f_wcorr', 'f_armory'], 'lane'), ('', ['f_armory', 'f_wstair'], 'lane'), ('', ['f_wstair', 'f_guard'], 'lane'), ('', ['f_guard', 'f_wroof'], 'lane'), ('', ['f_wstair', 'f_batt'], 'lane'), ('', ['f_entrance', 'f_ecorr'], 'lane'), ('', ['f_ecorr', 'f_store'], 'lane'), ('', ['f_ecorr', 'f_gateroom'], 'lane'), ('', ['f_ecorr', 'f_bend'], 'lane'), ('', ['f_bend', 'f_chapeldoor'], 'lane'), ('', ['f_chapeldoor', 'f_chapel'], 'lane'), ('', ['f_chapeldoor', 'f_vest'], 'lane'), ('', ['f_vest', 'f_estair'], 'lane'), ('', ['f_estair', 'f_cell'], 'lane'), ('', ['f_estair', 'f_landing'], 'lane'), ('', ['f_landing', 'f_gallery'], 'lane'), ('', ['f_gallery', 'f_dark'], 'lane'), ('', ['f_dark', 'f_batt'], 'lane'), ('', ['f_landing', 'f_top'], 'lane'), ('', ['f_top', 'f_apart'], 'lane'), ('', ['f_batt', 'f_top'], 'lane'), ('', ['l_gate', 'l_streets'], 'lane'), ('', ['l_streets', 'l_hall'], 'lane'), ('', ['l_streets', 'l_temple'], 'lane'), ('', ['l_streets', 'l_bungalow'], 'lane'), ('', ['l_streets', 'l_house'], 'lane'), ('', ['l_streets', 'l_stables'], 'lane'), ('', ['l_gate', 'l_cove'], 'lane'), ('', ['l_cove', 'l_gangway'], 'lane'), ('', ['l_gangway', 'l_deck'], 'lane'), ('', ['l_gangway', 'l_store'], 'lane'), ('', ['l_store', 'l_hold'], 'lane'), ('', ['l_deck', 'l_hold'], 'lane'), ('', ['l_deck', 'l_poop'], 'lane'), ('', ['l_poop', 'l_cabin'], 'lane'), ('', ['l_cove', 'lsw'], 'lane'), ('', ['lsw', 'l_chain'], 'lane'), ('', ['l_chain', 'l_poop'], 'lane'), ('', ['n_out', 'n_common'], 'lane'), ('', ['n_common', 'n_room'], 'lane'), ('', ['n_out', 'n_cmid'], 'lane'), ('', ['n_room', 'n_cmid'], 'lane'), ('', ['n_cmid', 'n_cnw'], 'lane'), ('', ['n_cmid', 'n_cne'], 'lane'), ('', ['n_cmid', 'n_csw'], 'lane'), ('', ['n_cmid', 'n_cse'], 'lane'), ('', ['t_cave', 't_left'], 'lane'), ('', ['t_cave', 't_mid'], 'lane'), ('', ['t_cave', 't_right'], 'lane'), ('', ['t_left', 't_altar'], 'lane'), ('', ['t_mid', 't_altar'], 'lane'), ('', ['t_right', 't_altar'], 'lane'), ('', ['b_village', 'b_cellar'], 'lane'), ('', ['b_cellar', 'b_left'], 'lane'), ('', ['b_cellar', 'b_mid'], 'lane'), ('', ['b_cellar', 'b_right'], 'lane'), ('', ['b_left', 'bh'], 'lane'), ('', ['b_mid', 'bh'], 'lane'), ('', ['bh', 'b_village'], 'lane'), ('', ['p_beach', 'p_gate'], 'lane'), ('', ['p_gate', 'p_house'], 'lane'), ('', ['p_gate', 'p_well'], 'lane')]
WALK_EXITS=[['f_moat', 'o_keep'], ['n_out', 't_cave'], ['l_cove', 'o_kroad'], ['b_village', 'o_gibbet'], ['o_borgos', 'p_gate'], ['o_borgos', 'p_beach'], ['n_out', 'o_gibbet'], ['n_out', 'o_wood'], ['b_village', 'o_borgos'], ['b_village', 'o_battle'], ['f_batt', 'o_dam'], ['o_quarry', 't_cave'], ['n_out', 'o_quarry'], ['f_cell', 'o_keep'], ['l_gate', 'o_kroad'], ['o_borgos', 'p_well'], ['f_top', 'o_keep'], ['o_keep', 'p_well'], ['o_keep', 'p_house'], ['n_out', 't_altar']]
LABEL_OFF=22
LABEL_POS={'f_ecorr': (-20, -18, 'end'), 'f_bend': (0, 34, 'middle'), 'f_store': (16, 6, 'start'), 'f_chapeldoor': (0, 42, 'middle'), 'f_estair': (-16, 24, 'end'), 'f_cell': (0, 48, 'middle'), 'n_out': (0, -22, 'middle'), 'n_room': (0, 50, 'middle'), 'n_cnw': (0, -40, 'middle'), 'n_cne': (0, -40, 'middle'), 'n_csw': (0, 50, 'middle'), 'n_cse': (0, 50, 'middle'), 'n_cmid': (0, 50, 'middle'), 't_left': (0, 36, 'middle'), 't_mid': (0, 56, 'middle'), 't_right': (0, 36, 'middle'), 'p_house': (0, -30, 'middle'), 'p_well': (0, 50, 'middle'), 'p_gate': (-14, 30, 'end'), 'l_gangway': (0, -22, 'middle'), 'l_deck': (0, 30, 'middle'), 'l_poop': (20, 26, 'start'), 'l_store': (-16, 26, 'end'), 'l_hold': (16, 26, 'start'), 'f_chapel': (0, -30, 'middle')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALL=[]
GATES=[]
COAST=[(2.42, 3.52), (4.4, 1.98), (7.48, 1.1), (11.0, 0.88), (14.52, 1.54), (16.72, 3.52), (18.04, 5.72), (19.8, 6.38), (22.44, 5.94), (25.08, 5.5), (26.62, 7.04), (26.4, 10.12), (25.52, 12.76), (24.64, 15.62), (23.32, 18.48), (21.12, 20.46), (18.48, 21.78), (16.72, 23.76), (15.4, 25.74), (14.08, 27.5), (11.44, 27.94), (9.24, 26.62), (7.04, 25.08), (4.4, 23.98), (2.64, 21.56), (1.98, 18.26), (2.2, 15.18), (2.09, 12.76), (1.54, 10.12), (1.76, 6.6)]
ISLES=[]
LAKES=[]
RIVERS=[([(25.08, 7.04), (23.1, 8.8), (20.9, 8.58), (19.58, 7.92), (19.36, 6.38)], 0.2)]
REGIONS=[('hills', [(6.6, 1.98), (10.78, 1.76), (12.98, 3.08), (13.64, 5.72), (11.88, 7.92), (9.24, 8.58), (6.6, 7.26)]), ('hills', [(4.18, 13.2), (7.26, 12.98), (7.92, 14.3), (6.6, 16.28), (4.4, 16.06)]), ('hills', [(21.56, 6.6), (25.96, 6.6), (25.96, 9.68), (23.76, 8.8), (21.56, 8.14)]), ('woods', [(7.92, 18.92), (13.2, 18.48), (16.28, 19.58), (15.84, 22.0), (11.0, 22.44), (7.92, 22.22)]), ('grass', [(19.36, 14.96), (22.88, 14.96), (22.88, 18.48), (19.36, 18.48)])]
REGION_LABELS=[('Stayng Island', 11.0, 11.66, 0, 'o_siltport'), ('River Scort', 21.12, 7.37, 0, 'o_borgos'), ('The Inland Hills', 10.12, 5.72, 0, 'o_hills'), ('Keladon', 11.0, 26.4, 0, 'l_cove'), ('Port Borgos', 19.14, 5.28, 0, 'o_borgos'), ('Benari', 18.26, 17.82, 0, 'b_village')]
CITY_ICONS=[(11.88, 16.06, 'n_', 'house'), (8.69, 17.05, 't_', 'cave'), (16.72, 17.38, 'b_', 'village'), (18.04, 7.92, 'p_', 'village'), (12.32, 25.52, 'l_', 'village')]
INSETS=[(28.4, 0.2, 55.44, 26.84, 'Bloodrise Keep', 'f_'), (29.0, 27.44, 50.14, 40.81, 'Keladon, its cove and the Merciless', 'l_'), (57.44, -0.4, 68.04, 12.4, 'The Dead Men Inn and the cemetery', 'n_'), (69.44, 0.2, 80.14, 11.1, 'The Temple of Lhyss in the quarry', 't_'), (57.64, 13.4, 67.34, 24.05, 'Benari and the tunnels beneath', 'b_'), (68.74, 13.4, 78.94, 22.8, 'Port Borgos', 'p_'), (57.24, 25.05, 64.04, 29.65, 'Beyond the tor', 'g_')]
INSET_SHAPES={'f_': [('moat', 29.32, 3.12, 54.52, 24.24), ('wall', 30.04, 3.84, 53.8, 23.16), ('keep', 31.12, 4.92, 52.72, 20.64)], 'l_': [('ring', 28.99, 29.75, 38.19, 41.02), ('water', 41.41, 28.83, 50.61, 38.95), ('room', 42.1, 29.41, 49.69, 36.3, 'the Merciless')], 'n_': [('box', 57.74, 5.33, 66.74, 11.45)], 'p_': [('blocks', 71.34, 14.9, 78.84, 20.4)], 'b_': []}
EXTENT=[(-0.4,-0.6),(80.94,41.61)]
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






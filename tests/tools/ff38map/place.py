# Vault of the Vampire, laid out from the book's own directions. Leverhelven lies to the south-west; the forest trail
# runs north-east past the archer and her bear to the Gnome's ferry, across the river to the forester's cottage, and up
# the night road to Castle Heydrich on its hill. The coach road runs straight to the Castle above the precipice.
# The ground floor, the upper floor and the Crypt are plans beside the map, laid out from the book's directions.
TITLE='Vault of the Vampire'
STYLE='island'
LANDLOCK=True
GRID_PRE=('g_','u_','v_')
U=56
PAD=0.6
P={}
P['o_inn']=("The Heart's Blood tavern in Leverhelven",1.6,15.2,'tavern',['start', '1'])
P['o_coach']=('The black coach on the castle road',5.6,12.0,'cart',['174', '223', '321', '272', '201'])
P['o_cliff']=('The rocky precipice beside the road',10.4,12.0,'rocks',['24', '370'])
P['o_path']=('The trail into the forest',3.2,16.8,'mark',['148'])
P['o_ambush']=('The archer and her bear',5.6,19.2,'copse',['246', '295', '344', '393', '197', '197b'])
P['o_ferry']=("The Gnome's hut by the river",9.6,17.6,'hut',['13', '13b', '64', '113', '113w', '211', '309', '260', '358', '40', '40b', '40w', '89', '89y', '162'])
P['o_boat']=("The Gnome's magic boat",11.2,18.4,'boat',['138'])
P['o_ford']=('The shallow river crossing',11.2,20.0,'shore',['187', '236', '285', '334'])
P['o_cottage']=("The forester's cottage",13.6,17.6,'hut',['383', '27', '126', '77', '77w', '177'])
P['o_wolves']=('The wolves on the night road',13.6,12.0,'beast',['73', '121', '121b', '170', '218', '266', '314'])
P['o_trail']=('The trail up to the Castle',16.0,14.4,'mark',['228', '277'])
P['o_base']=("The foot of Castle Heydrich's hill",14.4,10.4,'tower',['362'])
P['o_walls']=('Round the Castle walls',19.2,8.0,'ruin',['50', '99'])
P['g_gate']=('The Castle gates',31.4,21.2,'gate',['326'])
P['g_court']=('The courtyard and the Crypt gates',30.2,18.8,'court',['204', '380', '90', '141', '192', '243', '292', '340', '388', '388w'])
P['g_south']=('The storeroom',33.8,20.0,'roomx',['18'])
P['g_rats']=('The rat-infested store door',29.0,21.2,'roomx',['67', '163'])
P['g_swbase']=('The foot of the south-west tower',27.8,22.4,'roomx',['115', '217', '265'])
P['g_swdoor']=('The talking door',25.4,22.4,'roomx',['311', '342'])
P['g_belfry']=('The bell tower',24.2,21.2,'bell',['33', '86', '133', '179', '233', '280', '337'])
P['g_stable']=('The stabling room',26.6,15.2,'kennel',['377', '5', '5w'])
P['g_wolves']=('The wolf pen',26.6,18.8,'kennel',['54', '103', '103w', '152', '250', '299', '349', '398', '39'])
P['g_hall']=('The entrance hall',33.8,14.0,'hallx',['2'])
P['g_store']=('The lumber room',33.8,10.4,'roomx',['60', '110', '156', '214'])
P['g_corrE']=('The eastern passage',35.0,11.6,'hallx',['256'])
P['g_lounge']=('The portrait lounge',37.4,8.0,'roomx',['305', '49', '95', '144', '193', '249', '300', '355'])
P['g_lab']=("The alchemist's laboratory",37.4,10.4,'roomx',['351', '9', '366', '57'])
P['g_corrS']=('The corridor running south',39.8,11.6,'hallx',['166', '373'])
P['g_alch']=('Karl-Heinz the Alchemist',38.6,14.0,'roomx',['118', '205', '318', '36', '134', '183', '79', '79c', '251'])
P['g_wilhelm']=("Wilhelm's rooms",36.2,12.8,'roomx',['240', '288', '151', '202', '322', '21', '78', '360', '379'])
P['g_setower']=('The foot of the south-east tower',39.8,16.4,'roomx',['252', '330', '44', '124', '83', '129', '200', '200b', '231', '290'])
P['g_setop']=('The top of the south-east tower',41.0,18.8,'roomx',['316', '390', '30', '70', '70b', '107', '159', '225', '269', '301', '327', '368', '62', '16', '150', '195', '207', '263', '324', '7', '386', '51'])
P['g_corrN']=('The corridor north of the hall',31.4,8.0,'hallx',['101'])
P['g_kitchen']=('The kitchens',35.0,6.8,'roomx',['172', '238', '275', '347', '396', '190', '81', '81b', '105', '11', '282', '169'])
P['g_dining']=('The dining-room and the snug',29.0,6.8,'roomx',['221', '364', '364b'])
P['g_silver']=('The library behind the silver lock',33.8,3.2,'roomx',['332', '378'])
P['g_sidepass']=("Gunthar's shrine off the side-passage",35.0,4.4,'roomx',['353', '307'])
P['g_sage']=('Doktor Adenauer the Sage',37.4,3.2,'roomx',['258', '75', '146', '254', '209', '185', '303', '394', '242', '181', '136', '97'])
P['g_zombies']=('The Zombie chamber and its stairs',36.2,2.0,'roomx',['47', '348', '297'])
P['u_landing']=('The bare chamber at the top of the stairs',58.2,3.2,'hallx',['154'])
P['u_gunthar']=("Gunthar Heydrich's lounge",58.2,5.6,'roomx',['131', '15', '48', '92', '317', '375', '235', '188'])
P['u_corr']=('The carpeted west corridor',54.6,2.0,'hallx',['294'])
P['u_trap']=('The trapped room',53.4,4.4,'roomx',['182', '52', '52w', '139', '352'])
P['u_coffin']=('The coffin room',51.0,3.2,'roomx',['267', '42', '6', '100', '165', '245', '10', '10b'])
P['u_katarina']=("Katarina Heydrich's rooms",49.8,2.0,'roomx',['34', '71', '199', '143', '226', '286', '331', '363', '329', '281', '399', '119', '376', '248', '80', '68', '198', '41'])
P['u_corrS']=('The corridor turning south',49.8,5.6,'hallx',['31', '320', '58'])
P['u_objets']=("The room of objets d'art",46.2,8.0,'roomx',['114', '168', '385', '270'])
P['u_lothar']=('Lothar the Castellan',51.0,8.0,'roomx',['227', '369', '397', '345', '291', '247', '196', '116', '234', '84', '25'])
P['u_door']=('The locked door to the balcony',48.6,10.4,'roomx',['319'])
P['u_balcony']=('The balcony over the courtyard',48.6,14.0,'hallx',['87'])
P['u_armour']=('The armor room',46.2,14.0,'roomx',['128', '153', '153w', '215', '283'])
P['u_organ']=('The music room',51.0,15.2,'roomx',['302', '391', '37', '65', '149', '175', '203', '261', '335', '171'])
P['u_jeweller']=("The jeweller's workroom",49.8,16.4,'roomx',['361', '289', '312'])
P['u_reception']=('The reception room',48.6,17.6,'roomx',['244', '137', '53', '4'])
P['u_living']=("The Count's living-room",47.4,18.8,'roomx',['45', '85', '186', '206', '135', '253', '315'])
P['u_bedroom']=("The Count's bedroom",49.8,18.8,'roomx',['382', '271', '392', '336', '219', '130', '387', '98', '3', '117', '173', '46', '208', '298', '298b', '298w', '310', '365', '354'])
P['u_ecorr']=('The corridor back to the landing',59.4,9.2,'hallx',['389', '296', '241', '55', '333', '123', '350', '191'])
P['v_gate']=('The Crypt gates and steps',46.2,26.0,'hallx',['43', '91', '147'])
P['v_tombs']=('The tombs of Boris and the Chancellor',49.8,26.0,'roomx',['157', '210', '262', '306', '359', '122', '88', '180', '127'])
P['v_tjunc']=('The black door at the T-junction',54.6,24.8,'hallx',['230'])
P['v_faustus']=("Doktor Faustus's mausoleum",55.8,26.0,'roomx',['255', '313', '367', '308', '278', '239', '184', '142', '96', '38'])
P['v_jandor']=("The plain tombs and Jandor's ghost",54.6,28.4,'roomx',['8', '102', '59', '232', '160', '273', '323', '222', '120'])
P['v_thass']=('The dank corridor of the Major Thassaloss',59.4,24.8,'hallx',['371', '22', '93', '125', '109', '194'])
P['v_junction']=('The head of the three stairs',64.2,24.8,'hallx',['224'])
P['v_siegfried']=("Siegfried's tomb and the Undertomb",63.0,23.6,'roomx',['257', '338', '384', '287', '229', '304', '189', '220', '104', '12', '56', '35', '14', '94', '74', '328', '328b', '374', '259', '82'])
P['v_adolf']=('The tomb of Adolf',63.0,26.0,'roomx',['108', '213', '61'])
P['v_ante']=('The antechamber of carved beasts',64.2,29.6,'roomx',['161', '279', '325', '356'])
P['v_count']=("The Count's palatial chamber",64.2,32.0,'roomx',['341', '274', '167', '72', '140', '216', '158', '76', '17', '346', '26', '284', '372', '28', '111', '63', '178', '212', '268', '339', '19', '32', '69', '357', '132', '176', '66', '20', '276', '293', '264', '343', '381', '106', '106f', '164', '29', '23', '145', '155', '112', '395', '237', '400'])
POINTS={}
ROADS=[('', ['o_coach', 'o_inn'], 'path'), ('', ['o_inn', 'o_path'], 'path'), ('', ['g_corrN', 'g_hall'], 'lane'), ('', ['g_corrE', 'g_hall'], 'lane'), ('', ['g_hall', 'g_store'], 'lane'), ('', ['u_living', 'u_reception'], 'lane'), ('', ['g_alch', 'g_corrS'], 'lane'), ('', ['g_corrS', 'g_lab'], 'lane'), ('', ['g_kitchen', 'g_corrN'], 'lane'), ('', ['g_corrN', 'g_silver'], 'lane'), ('', ['g_dining', 'g_corrN'], 'lane'), ('', ['g_corrN', 'g_sidepass'], 'lane'), ('', ['v_adolf', 'v_junction'], 'lane'), ('', ['v_junction', 'v_siegfried'], 'lane'), ('', ['u_corr', 'u_gunthar'], 'lane'), ('', ['g_rats', 'g_court'], 'lane'), ('', ['g_court', 'g_south'], 'lane'), ('', ['g_hall', 'g_court'], 'lane'), ('', ['g_corrS', 'g_wilhelm'], 'lane'), ('', ['g_setower', 'g_corrS'], 'lane'), ('', ['g_hall', 'g_wilhelm'], 'lane'), ('', ['v_junction', 'v_thass'], 'lane'), ('', ['o_base', 'o_cliff'], 'path'), ('', ['o_cliff', 'o_wolves'], 'path'), ('', ['u_katarina', 'u_corrS'], 'lane'), ('', ['u_corrS', 'u_lothar'], 'lane'), ('', ['u_door', 'u_corrS'], 'lane'), ('', ['u_corrS', 'u_objets'], 'lane'), ('', ['v_faustus', 'v_jandor'], 'lane'), ('', ['v_faustus', 'v_thass'], 'lane'), ('', ['g_court', 'g_wolves'], 'lane'), ('', ['g_setop', 'g_setower'], 'lane'), ('', ['g_hall', 'g_setower'], 'lane'), ('', ['g_hall', 'g_setop'], 'lane'), ('', ['v_jandor', 'v_thass'], 'lane'), ('', ['g_corrE', 'g_store'], 'lane'), ('', ['o_cottage', 'o_ferry'], 'path'), ('', ['g_rats', 'g_swbase'], 'lane'), ('', ['g_sage', 'g_silver'], 'lane'), ('', ['g_sage', 'g_zombies'], 'lane'), ('', ['v_siegfried', 'v_thass'], 'lane'), ('', ['v_ante', 'v_junction'], 'lane'), ('', ['u_armour', 'u_balcony'], 'lane'), ('', ['u_balcony', 'u_organ'], 'lane'), ('', ['u_balcony', 'u_reception'], 'lane'), ('', ['v_gate', 'v_tombs'], 'lane'), ('', ['g_lab', 'g_lounge'], 'lane'), ('', ['g_corrS', 'g_lounge'], 'lane'), ('', ['v_adolf', 'v_thass'], 'lane'), ('', ['o_cottage', 'o_trail'], 'path'), ('', ['g_belfry', 'g_court'], 'lane'), ('', ['o_boat', 'o_ford'], 'path'), ('', ['u_corrS', 'u_trap'], 'lane'), ('', ['o_ambush', 'o_path'], 'path'), ('', ['u_corr', 'u_landing'], 'lane'), ('', ['u_gunthar', 'u_landing'], 'lane'), ('', ['v_tjunc', 'v_tombs'], 'lane'), ('', ['o_base', 'o_coach'], 'path'), ('', ['g_alch', 'g_hall'], 'lane'), ('', ['o_ambush', 'o_ferry'], 'path'), ('', ['o_coach', 'o_path'], 'path'), ('', ['u_jeweller', 'u_organ'], 'lane'), ('', ['g_swbase', 'g_swdoor'], 'lane'), ('', ['o_base', 'o_trail'], 'path'), ('', ['v_faustus', 'v_tjunc'], 'lane'), ('', ['v_thass', 'v_tjunc'], 'lane'), ('', ['v_jandor', 'v_tjunc'], 'lane'), ('', ['o_cottage', 'o_ford'], 'path'), ('', ['u_bedroom', 'u_living'], 'lane'), ('', ['g_corrE', 'g_lounge'], 'lane'), ('', ['g_corrE', 'g_lab'], 'lane'), ('', ['g_corrE', 'g_corrS'], 'lane'), ('', ['o_cliff', 'o_coach'], 'path'), ('', ['v_ante', 'v_count'], 'lane'), ('', ['u_jeweller', 'u_reception'], 'lane'), ('', ['u_corr', 'u_trap'], 'lane'), ('', ['u_coffin', 'u_corr'], 'lane'), ('', ['u_corr', 'u_katarina'], 'lane'), ('', ['u_corr', 'u_corrS'], 'lane'), ('', ['g_sage', 'g_sidepass'], 'lane'), ('', ['o_boat', 'o_ferry'], 'path'), ('', ['o_ferry', 'o_ford'], 'path'), ('', ['g_court', 'g_swdoor'], 'lane'), ('', ['o_base', 'o_wolves'], 'path'), ('', ['u_balcony', 'u_door'], 'lane'), ('', ['u_coffin', 'u_corrS'], 'lane'), ('', ['g_gate', 'g_court'], 'lane'), ('', ['g_court', 'g_stable'], 'lane'), ('', ['g_belfry', 'g_swdoor'], 'lane'), ('', ['u_bedroom', 'u_ecorr'], 'lane'), ('', ['o_base', 'o_walls'], 'path'), ('', ['g_silver', 'g_zombies'], 'lane')]
WALK_EXITS=[['g_gate', 'o_walls'], ['g_court', 'u_ecorr'], ['u_ecorr', 'v_gate'], ['g_zombies', 'u_landing'], ['g_gate', 'o_base']]
LABEL_OFF=24
LABEL_POS={'g_gate': (26, 6, 'start'), 'g_corrE': (26, 6, 'start'), 'u_objets': (26, 6, 'start'), 'v_gate': (0, -30, 'middle'), 'v_tjunc': (0, 40, 'middle'), 'v_thass': (0, -30, 'middle'), 'v_adolf': (0, 40, 'middle'), 'v_faustus': (26, 6, 'start')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALL=[]
GATES=[]
LANDW=21.6; LANDH=22.4
COAST=[(-0.6,5.2),(LANDW,5.2),(LANDW,LANDH),(-0.6,LANDH)]
LAKES=[]
RIVERS=[([(11.3, 5.3), (11.2, 9.6), (11.4, 13.0), (11.2, 16.4), (11.3, 19.0), (11.2, 22.3)], 0.34)]
REGIONS=[('woods',[(-0.5,14.2),(9.2,14.6),(10.8,15.6),(10.6,22.3),(-0.5,22.3)]),
 ('woods',[(11.8,13.6),(17.6,13.6),(18.4,22.3),(11.8,22.3)]),
 ('hills',[(12.6,5.3),(21.5,5.3),(21.5,12.0),(16.4,12.8),(12.6,11.4)])]
REGION_LABELS=[('Leverhelven',1.4,13.4,0,'o_inn'),('The forest',4.2,21.6,0,'o_ambush'),('The river',12.0,21.2,0,'o_ford'),('Castle Heydrich',16.4,6.4,0,'o_base')]
INSETS=[(22.6, 0.2, 42.6, 23.8, 'Castle Heydrich: the ground floor', 'g_'), (44.6, 0.2, 61.0, 20.2, 'Castle Heydrich: the upper floor', 'u_'), (44.6, 21.8, 65.8, 33.4, 'The Crypt', 'v_')]
EXTENT=[(-1.2,-0.4),(66.60,34.20)]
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



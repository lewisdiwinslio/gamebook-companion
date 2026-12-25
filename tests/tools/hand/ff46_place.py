# Tower of Destruction. The overland journey is laid out from the book's words: the burned village in the south, the trail of the Sphere north
# through the pines, Tasrin's log house in the valley to the east, the smoky valley where the Sphere lies, then north-east over the Icefinger
# Mountains and the ice tundra to the plateau of the Ice Palace. The Palace is a rectangle with the gatehouse in the middle of one long wall,
# a tower at each corner and the Great Tower in the middle of the other long wall; facing the gatehouse, the Tower of Shielding is to the right.
TITLE='Tower of Destruction'
FLOURISH=False
STYLE='island'
LANDLOCK=True
GRID_PRE=('s_','t_','c_','h_','r_','b_','a_','g_','k_','w_','x_')
U=46
PAD=0.6
REACH_LIM=9
P={}
P['o_village']=('Your burned village',13.2,47.96,'village',['1', '41', '366', '268', '86', '188', '111'])
P['o_snow']=('The snowfield of the Polar Worm',14.08,44.88,'rocks',['224', '20', '382', '73'])
P['o_fork']=('Pines on either side of the trail',14.52,43.56,'cross',['282'])
P['o_leftpines']=('The pines to the left of the trail',10.12,41.36,'copse',['216', '340', '50', '393', '96', '244'])
P['o_owlpines']=('The Snow Owl’s pines',18.48,41.36,'copse',['299', '125'])
P['o_trail']=('The trail of the Sphere',14.08,38.72,'cross',['289'])
P['o_cabin']=('Tasrin the Sage’s log house',25.52,39.6,'hut',['314', '258', '206', '13', '154', '233', '129'])
P['o_flats']=('The flat country north-west of the valley',21.12,36.96,'cross',['354', '61'])
P['o_peak']=('The steep peak above the smoky valley',13.64,36.08,'hill',['378'])
P['o_scrub']=('The pine scrub below the slope',9.68,35.2,'rocks',['31', '322', '172', '190', '248', '117', '90'])
P['o_camp']=('The Bloodied Eagle camp',5.28,32.12,'tent',['66', '262', '7', '146', '369', '280'])
P['o_cave']=('The cave with the dry wood',16.28,33.44,'cave',['235', '308', '387'])
P['o_dragon']=('Where the White Dragon lands',18.92,30.8,'beast',['212', '250', '276', '362', '318', '122', '225'])
P['o_burnt']=('The burned barbarian camp',16.72,27.72,'ruin',['331'])
P['o_vale']=('The smoky valley before the Sphere',12.76,27.28,'glen',['53', '106', '165'])
P['o_spherefield']=('The burned ground around the Sphere',14.08,24.64,'pit',['297', '344', '398', '205'])
P['o_rocks']=('The rocks where you hide',19.36,24.2,'rocks',['114', '386', '121', '184', '321', '68', '335'])
P['o_mtn']=('The foot of the Icefinger Mountains',22.88,22.44,'hill',['246'])
P['o_highpath']=('The high mountain path',26.4,20.24,'hill',['16', '132', '345', '203'])
P['o_valley']=('The broad mountain valley',22.88,19.36,'glen',['40', '226', '174', '373', '60', '155'])
P['o_moose']=('Where the moose grazes',21.56,16.72,'glen',['113', '34', '311', '76', '329'])
P['o_drycave']=('The small dry cave',24.64,14.96,'cave',['291'])
P['o_tundra']=('The ice tundra',27.72,12.32,'rocks',['27', '152', '177', '240'])
P['o_bear']=('The trapper’s last stand',30.8,10.56,'beast',['361', '396'])
P['o_icedemon']=('Where the Ice Demon forms',25.96,9.68,'whirl',['105'])
P['o_plateau']=('The descent to the plateau of ice',29.92,7.04,'cross',['306'])
P['o_wall']=('Outside the walls of the Ice Palace',32.12,5.28,'arch',['265', '138'])
P['o_gates']=('Outside the gates of the Ice Palace',34.32,3.52,'arch',['309'])
P['o_sky']=('The sky around the Tower of Destruction',36.52,0.88,'fly',['290', '328', '51', '391', '307', '78', '95', '215'])
P['o_crash']=('Where the Tower falls',38.72,4.4,'rocks',['330', '204', '181', '151', '400'])
P['x_study']=('Aliades’ study',47.0,47.68,'chamber',['294', '273'])
P['s_junc']=('The three-way junction',53.0,17.2,'hub',['379'])
P['s_sphch']=('The spherical chamber',48.2,14.8,'chamber',['37', '237', '71', '18'])
P['s_slabs']=('The room of marble slabs',47.6,10.6,'casket',['365', '135', '108', '390', '254'])
P['s_throne']=('The chamber of thrones',50.0,7.0,'chamber',['79', '149', '8', '208', '350', '133', '267', '220', '199', '168', '89'])
P['s_cell']=('The cell behind the heavy door',47.0,4.0,'jail',['48', '358'])
P['s_golem']=('The Brimstone Golem’s room',58.4,14.8,'chamber',['118', '219', '55'])
P['s_round']=('The round chamber of black rock',53.0,13.6,'stairs',['279'])
P['s_landing']=('The landing with the heavy door',52.4,10.0,'stairs',['183', '313', '39', '162'])
P['s_demon']=('The control room',54.8,6.4,'chamber',['286', '375', '232'])
P['s_hot']=('The hot chamber below',57.2,11.2,'chamber',['116', '324', '303', '349', '93', '104'])
P['s_gallery']=('The gallery of fiery rock spheres',60.8,8.8,'pit',['26', '194', '81'])
P['p_gate']=('The gatehouse',80.2,22.72,'arch',['4', '160', '292'])
P['p_court']=('The courtyard of the Ice Palace',80.2,19.36,'court',['23'])
P['p_shield']=('The Tower of Shielding',89.8,22.72,'tower',['84', '47', '256', '316', '338', '63', '144'])
P['p_rainbow']=('The Tower of Rainbow Ice',70.6,22.72,'tower',['320', '333', '368', '10', '58', '157', '260'])
P['p_black']=('The Tower of Black Ice',70.6,4.96,'tower',['287', '317'])
P['p_airy']=('The Tower of Airy Light',89.8,4.96,'tower',['381', '397', '252', '274'])
P['p_great']=('The Great Tower',80.2,4.0,'tower',['278', '124'])
P['p_cath']=('The doors of the Ice Cathedral',80.2,12.16,'temple',['5'])
P['p_works']=('The workshops',86.44,15.52,'shop',['2'])
P['p_homes']=('The homes of the Ice Elves',73.96,15.52,'whitehouse',['371', '123', '263', '357', '222'])
P['p_stores']=('The stores and the ice gates',87.88,12.16,'store',['163', '187', '131', '347', '98'])
P['h_stair']=('The stairs to the trapdoor',99.6,6.24,'stairs',['196'])
P['h_rooms']=('The looted rooms',102.96,4.0,'chamber',['229'])
P['h_tomb']=('The mausoleum',106.32,6.24,'casket',['277', '214'])
P['r_land']=('The landing',102.96,16.56,'stairs',['57'])
P['r_left']=('The empty chamber',99.6,14.32,'chamber',['351', '170', '54'])
P['r_right']=('The chamber of the Ice Bird',106.32,14.32,'chamber',['200', '374'])
P['r_top']=('The airy dome at the top',102.96,12.64,'chamber',['242', '22', '394', '249'])
P['b_cellar']=('The cellars and tombs',99.6,26.32,'casket',['127', '97', '77', '52'])
P['b_dome']=('The domed chamber above',103.52,22.96,'chamber',['82', '32', '180'])
P['a_base']=('The dim basement',116.68,10.72,'chamber',['15', '167', '211', '109'])
P['a_mid']=('The middle floor',120.04,8.48,'light',['364'])
P['a_herb']=('The herbalist’s rooms',123.96,8.48,'chamber',['92'])
P['a_top']=('The chamber at the top',120.04,5.12,'light',['72', '300'])
P['a_gallery']=('The gallery of sculptures',123.96,4.0,'statue',['150', '14', '238', '80'])
P['g_base']=('The basement',116.68,22.16,'chamber',['102', '45', '380', '120', '110'])
P['g_mid']=('The room of the ice organ',120.32,19.64,'chamber',['295', '156', '326', '336', '59', '202', '9', '186', '348', '272', '384', '356', '310', '392', '234'])
P['g_top']=('The library of the top floor',123.96,17.12,'chamber',['164', '360', '36', '176', '301', '377', '209', '323', '231', '69', '255', '298', '355', '159', '169'])
P['k_nave']=('The nave',99.6,36.08,'temple',['140', '33', '195', '288', '383', '56'])
P['k_organ']=('The ice organ',103.24,32.72,'chamber',['11', '83', '137'])
P['k_tombs']=('The four tombs',106.88,34.4,'casket',['101', '201', '228', '337', '112'])
P['w_armor']=('The armorer’s workshop',116.68,28.56,'shop',['30', '352'])
P['w_jewel']=('The jeweler’s workshop',121.72,31.08,'shop',['218', '389', '245', '35', '70'])
P['w_weapon']=('The weaponmaker’s workshop',116.68,33.6,'shop',['342', '304', '284'])
P['w_dark']=('The dark chamber',121.72,36.12,'chamber',['49', '142', '192'])
P['c_ramp']=('The ramp of sheer ice',75.08,43.68,'slide',['44', '395', '261', '315'])
P['c_tunnel']=('The tunnel and the old guardian',75.08,40.32,'cross',['370', '74', '46', '341', '166', '17'])
P['c_cross']=('The crossroads',75.08,36.96,'hub',['3'])
P['c_steps']=('The arched gates down the steps',75.08,33.6,'stairs',['64'])
P['c_elok']=('Elokinan’s chamber',75.08,30.24,'light',['100', '119', '327', '251', '207', '343', '128', '145', '175', '264', '257', '285', '42'])
P['c_left']=('The passage of carved bowmen',71.16,35.28,'cross',['148', '281', '161'])
P['c_ante']=('The antechamber',70.6,32.2,'chamber',['385', '332', '115', '198', '239', '253', '359', '305'])
P['c_anvil']=('The chamber of the anvil',70.6,29.12,'chamber',['197', '217', '6', '24', '173', '136', '94', '43'])
P['c_path']=('The passage to the right',79.0,35.84,'cross',['189', '270'])
P['c_haunt']=('The chamber of ice sculptures',82.92,33.04,'chamber',['221'])
P['c_grave']=('The ravaged graveyard',79.56,31.92,'skull',['88', '67', '213', '179', '21'])
P['t_door']=('The entrance of the Tower',50.12,41.28,'arch',['182', '153'])
P['t_pass']=('The passage of black stone',50.12,38.68,'cross',['266', '143', '25'])
P['t_guard']=('The guardroom',47.0,37.12,'chamber',['171'])
P['t_open']=('The bare chamber',53.24,37.12,'chamber',['376'])
P['t_steps']=('The steps up and down',50.12,35.04,'stairs',['107', '126'])
P['t_golem']=('The Great Golem’s chamber',50.12,32.44,'chamber',['388', '296', '241', '353', '227', '367'])
P['t_steep']=('The steep steps and the darkness',50.12,29.84,'stairs',['87', '319', '103', '191', '210'])
P['t_webs']=('The webs',47.0,28.02,'chamber',['12', '99', '185'])
P['t_heart']=('The heart of the Tower',50.12,25.68,'pit',['334', '65', '399', '28', '85', '139', '178', '283', '339', '75', '372', '271', '325', '158', '302', '223', '236', '130', '147', '269', '243', '141', '275', '312', '193', '346', '247', '293'])
P['t_golemway']=('The passage back to the Golem room',53.24,28.28,'cross',['19'])
P['t_race']=('The long passage',54.8,25.16,'cross',['38', '62', '91'])
P['t_harness']=('The chamber of harnesses',57.4,23.6,'chamber',['29', '134', '230', '363', '259'])
POINTS={}
ROADS=[('', ['o_village', 'o_snow'], 'path'), ('', ['o_snow', 'o_fork'], 'path'), ('', ['o_fork', 'o_leftpines'], 'path'), ('', ['o_fork', 'o_owlpines'], 'path'), ('', ['o_leftpines', 'o_owlpines'], 'path'), ('', ['o_leftpines', 'o_trail'], 'path'), ('', ['o_owlpines', 'o_trail'], 'path'), ('', ['o_owlpines', 'o_cabin'], 'path'), ('', ['o_cabin', 'o_trail'], 'path'), ('', ['o_cabin', 'o_flats'], 'path'), ('', ['o_flats', 'o_peak'], 'path'), ('', ['o_trail', 'o_peak'], 'path'), ('', ['o_peak', 'o_scrub'], 'path'), ('', ['o_peak', 'o_cave'], 'path'), ('', ['o_scrub', 'o_cave'], 'path'), ('', ['o_scrub', 'o_camp'], 'path'), ('', ['o_camp', 'o_cave'], 'path'), ('', ['o_cave', 'o_dragon'], 'path'), ('', ['o_dragon', 'o_burnt'], 'path'), ('', ['o_dragon', 'o_vale'], 'path'), ('', ['o_burnt', 'o_vale'], 'path'), ('', ['o_vale', 'o_spherefield'], 'path'), ('', ['o_rocks', 'o_mtn'], 'path'), ('', ['o_mtn', 'o_valley'], 'path'), ('', ['o_mtn', 'o_highpath'], 'path'), ('', ['o_highpath', 'o_valley'], 'path'), ('', ['o_highpath', 'o_moose'], 'path'), ('', ['o_valley', 'o_moose'], 'path'), ('', ['o_moose', 'o_drycave'], 'path'), ('', ['o_drycave', 'o_tundra'], 'path'), ('', ['o_tundra', 'o_bear'], 'path'), ('', ['o_tundra', 'o_icedemon'], 'path'), ('', ['o_icedemon', 'o_plateau'], 'path'), ('', ['o_bear', 'o_plateau'], 'path'), ('', ['o_plateau', 'o_wall'], 'path'), ('', ['o_wall', 'o_gates'], 'path'), ('', ['o_gates', 'o_sky'], 'path'), ('', ['o_spherefield', 'o_rocks'], 'path'), ('', ['s_junc', 's_sphch'], 'lane'), ('', ['s_junc', 's_golem'], 'lane'), ('', ['s_junc', 's_round'], 'lane'), ('', ['s_round', 's_landing'], 'lane'), ('', ['s_round', 's_hot'], 'lane'), ('', ['s_landing', 's_demon'], 'lane'), ('', ['s_sphch', 's_slabs'], 'lane'), ('', ['s_slabs', 's_throne'], 'lane'), ('', ['s_throne', 's_cell'], 'lane'), ('', ['s_hot', 's_gallery'], 'lane'), ('', ['p_court', 'p_gate'], 'lane'), ('', ['p_court', 'p_shield'], 'lane'), ('', ['p_court', 'p_rainbow'], 'lane'), ('', ['p_court', 'p_black'], 'lane'), ('', ['p_court', 'p_airy'], 'lane'), ('', ['p_court', 'p_cath'], 'lane'), ('', ['p_cath', 'p_great'], 'lane'), ('', ['p_court', 'p_works'], 'lane'), ('', ['p_court', 'p_homes'], 'lane'), ('', ['p_court', 'p_stores'], 'lane'), ('', ['h_stair', 'h_rooms'], 'lane'), ('', ['h_rooms', 'h_tomb'], 'lane'), ('', ['r_land', 'r_left'], 'lane'), ('', ['r_land', 'r_right'], 'lane'), ('', ['r_land', 'r_top'], 'lane'), ('', ['b_cellar', 'b_dome'], 'lane'), ('', ['a_mid', 'a_herb'], 'lane'), ('', ['a_top', 'a_gallery'], 'lane'), ('', ['g_base', 'g_mid'], 'lane'), ('', ['g_mid', 'g_top'], 'lane'), ('', ['k_nave', 'k_organ'], 'lane'), ('', ['k_nave', 'k_tombs'], 'lane'), ('', ['k_organ', 'k_tombs'], 'lane'), ('', ['w_armor', 'w_jewel'], 'lane'), ('', ['w_jewel', 'w_weapon'], 'lane'), ('', ['w_weapon', 'w_dark'], 'lane'), ('', ['c_ramp', 'c_tunnel'], 'lane'), ('', ['c_tunnel', 'c_cross'], 'lane'), ('', ['c_cross', 'c_steps'], 'lane'), ('', ['c_steps', 'c_elok'], 'lane'), ('', ['c_cross', 'c_left'], 'lane'), ('', ['c_left', 'c_ante'], 'lane'), ('', ['c_ante', 'c_anvil'], 'lane'), ('', ['c_cross', 'c_path'], 'lane'), ('', ['c_path', 'c_haunt'], 'lane'), ('', ['c_path', 'c_grave'], 'lane'), ('', ['c_haunt', 'c_grave'], 'lane'), ('', ['t_door', 't_pass'], 'lane'), ('', ['t_pass', 't_guard'], 'lane'), ('', ['t_pass', 't_open'], 'lane'), ('', ['t_pass', 't_steps'], 'lane'), ('', ['t_guard', 't_steps'], 'lane'), ('', ['t_open', 't_steps'], 'lane'), ('', ['t_steps', 't_golem'], 'lane'), ('', ['t_golem', 't_steep'], 'lane'), ('', ['t_steep', 't_webs'], 'lane'), ('', ['t_webs', 't_heart'], 'lane'), ('', ['t_heart', 't_golemway'], 'lane'), ('', ['t_golemway', 't_race'], 'lane'), ('', ['t_heart', 't_race'], 'lane'), ('', ['t_race', 't_harness'], 'lane')]
WALK_EXITS=[['p_works', 'w_armor'], ['p_works', 'w_jewel'], ['p_works', 'w_weapon'], ['c_cross', 'o_gates'], ['k_organ', 'p_court'], ['o_gates', 'p_court'], ['p_court', 'w_armor'], ['b_dome', 'p_court'], ['k_nave', 'p_court'], ['h_stair', 'p_shield'], ['o_rocks', 's_cell'], ['p_court', 'w_dark'], ['o_sky', 't_pass'], ['b_cellar', 'p_court'], ['p_court', 'r_left'], ['p_court', 'r_land'], ['c_grave', 'p_court'], ['p_court', 'w_jewel'], ['o_sky', 't_door'], ['o_rocks', 's_throne'], ['g_base', 'p_court'], ['g_base', 'p_great'], ['g_mid', 'p_great'], ['o_wall', 'p_gate'], ['p_court', 'r_right'], ['h_tomb', 'p_court'], ['h_rooms', 'p_court'], ['h_tomb', 'p_shield'], ['p_court', 'w_weapon'], ['b_cellar', 'p_black'], ['p_rainbow', 'r_left'], ['p_rainbow', 'r_right'], ['p_rainbow', 'r_top'], ['g_mid', 'p_court'], ['k_tombs', 'p_homes'], ['c_elok', 'o_gates'], ['o_spherefield', 's_junc'], ['g_top', 'p_court']]
LABEL_OFF=22
LABEL_POS={'o_sky': (-22, 8, 'end'), 's_landing': (22, 8, 'start'), 's_slabs': (-22, 8, 'end')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
WALL=[]
GATES=[]
COAST=[(1.32, -1.32), (41.36, -1.32), (41.36, 50.6), (1.32, 50.6)]
ISLES=[]
LAKES=[]
RIVERS=[]
REGIONS=[('woods', [(7.48, 40.04), (21.12, 40.04), (21.12, 43.12), (7.48, 43.12)]), ('hills', [(2.64, 30.36), (21.56, 30.36), (21.56, 37.84), (2.64, 37.84)]), ('peaks', [(20.68, 13.64), (28.6, 13.64), (28.6, 23.76), (20.68, 23.76)]), ('ice', [(23.32, -0.88), (40.92, -0.88), (40.92, 12.76), (23.32, 12.76)])]
REGION_LABELS=[('The Icefinger Mountains', 28.6, 17.16, 0, 'o_highpath'), ('The ice tundra', 34.76, 11.88, 0, 'o_bear'), ('The pine woods', 7.92, 43.56, 0, 'o_fork'), ('The Frozen Plateau', 35.2, 7.92, 0, 'o_crash'), ('The smoky valley', 8.8, 25.52, 0, 'o_vale')]
CITY_ICONS=[(31.68, 3.74, 'p_', 'village'), (14.08, 23.1, 's_', 'village'), (37.84, -0.88, 't_', 'village')]
INSETS=[(43.0, 0.8, 65.2, 19.6, 'Inside the Sphere', 's_'), (43.0, 20.4, 61.8, 43.68, 'The Tower of Destruction', 't_'), (43.0, 44.48, 53.0, 50.08, 'Aliades’ study', 'x_'), (66.6, 0.8, 94.2, 25.12, 'The Ice Palace', 'p_'), (66.6, 25.92, 87.32, 46.08, 'The Ice Crypts', 'c_'), (95.6, 0.8, 110.72, 8.64, 'The Tower of Shielding', 'h_'), (95.6, 9.44, 110.72, 18.96, 'The Tower of Rainbow Ice', 'r_'), (95.6, 19.76, 107.92, 28.72, 'The Tower of Black Ice', 'b_'), (95.6, 29.52, 111.28, 38.48, 'The Ice Cathedral', 'k_'), (112.68, 0.8, 128.36, 13.12, 'The Tower of Airy Light', 'a_'), (112.68, 13.92, 128.36, 24.56, 'The Great Tower', 'g_'), (112.68, 25.36, 126.12, 38.52, 'The workshops', 'w_')]
INSET_SHAPES={}
EXTENT=[(-0.4,-0.6),(129.16,51.40)]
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






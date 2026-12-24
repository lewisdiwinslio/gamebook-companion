# The War-Torn Kingdom (Fabled Lands 1): the land of Sokara, from the Spine of Harkun to the southern sea, with the Isle of
# Druids out in the Sea of Whispers. Laid out from the book's own map of Sokara and its directions; Marlock City, Yellowport,
# the sewers under Yellowport and Caran Baru are plans along the bottom. Moves into and out of the plans are dotted jumps.
TITLE='The War-Torn Kingdom'
STYLE='island'
FLOURISH=False
GRID_PRE=('w_',)
U=40
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('beach','The beach where you are cast ashore',48.4,34.8,'shore',[1, 20])
pl('gates','The Gates of the World',46.0,33.8,'stones',[11, 65, 192, 8, 180, 330])
pl('icoast','The coast of the Isle of Druids',43.4,32.2,'shore',[128])
pl('oldforest','The Old Forest',46.4,36.2,'copse',[257, 36, 678, 679])
pl('treegate','The tree guard and the thorn hedge',45.6,38.0,'bigtree',[630, 148, 237, 391, 410, 570, 594])
pl('cityoftrees','The City of Trees',44.8,39.6,'bigtree',[358, 248, 319, 645])
pl('tradingpost','The Trading Post',43.2,35.0,'village',[195, 181, 74, 155, 332, 452, 544, 52, 369, 334, 618, 471, 549, 612, 436, 675])
pl('citadel','The Pass of Eagles and the Citadel of Velis Corin',10.6,8.6,'battlem',[271])
pl('westfoot','The western foothills of the Spine',6.6,10.6,'hill',[3])
pl('wolfcave','The cave of the wolves',4.6,8.2,'cave',[665, 280, 516])
pl('eastfoot','The eastern foothills of the Spine',16.6,11.0,'hill',[244, 438])
pl('damorpath','The cursed path up the mountain',18.6,8.2,'rocks',[536, 562, 628, 374, 643, 78, 524, 415])
pl('damor','The cave of Damor the Hermit',20.6,6.0,'cave',[232, 151, 285, 480])
pl('disasterbay','Disaster Bay',27.6,13.2,'hut',[495])
pl('northroad','The road between the citadel and Fort Mereth',23.0,14.8,'sign',[518])
pl('newild','The wild country of north-east Sokara',21.2,16.6,'bush',[60])
pl('citadelroad','The road between the citadel and Caran Baru',14.8,15.6,'sign',[201])
pl('nwwild','The wilderness of north-western Sokara',10.4,18.0,'bush',[276])
pl('dragoncastle','The Castle of the Dragon Knights',8.2,20.2,'battlem',[611, 297, 19, 370, 130, 521, 321, 417])
pl('fortmereth','Fort Mereth',32.2,13.6,'battlem',[299])
pl('fortestgard','Fort Estgard',35.4,15.8,'battlem',[472, 667, 660])
pl('fortbrilon','Fort Brilon',38.2,18.4,'battlem',[259])
pl('merethroad','The road between Caran Baru and Fort Mereth',26.4,18.2,'sign',[458])
pl('grimmnorth','The ford on the River Grimm',6.8,14.6,'bridge',[123])
pl('grimmmid','The east bank of the River Grimm',5.6,25.6,'mark',[333])
pl('grimmeast','The lower River Grimm',4.6,39.0,'mark',[99])
pl('delta','The delta of the River Grimm',3.6,49.6,'pondsm',[579, 453])
pl('bronzehills','The Bronze Hills and the silver mine',14.4,22.0,'hutsmine',[110, 668])
pl('mines','The slave mines',15.8,20.2,'hutsmine',[118, 351, 376, 565, 654, 662])
pl('larun','The Forest of Larun',11.4,28.4,'copse',[47, 653, 7])
pl('tomb','The Tomb of the Wizard King',8.8,25.8,'ruin',[596, 160, 461, 309, 43, 260, 490, 606, 661, 674])
pl('willow',"The Willow Druid's grove",14.6,31.0,'bigtree',[217, 356, 646])
pl('westwild','The western wilderness',9.8,36.6,'bush',[560])
pl('peakfoot',"The foot of Devil's Peak",7.6,35.4,'rocks',[658, 340, 34])
pl('peaktop',"The top of Devil's Peak",7.2,32.8,'spire',[239, 126, 199, 210, 421, 54, 365, 634])
pl('curstmoor','The Curstmoor',11.2,41.2,'bush',[175, 673, 66, 28, 390])
pl('faery','The faery mound',13.6,38.4,'hill',[17, 626, 268])
pl('roadtrefcb','The road between Trefoille and Caran Baru',19.6,38.4,'sign',[558])
pl('wearypilgrim','The Weary Pilgrim Tavern',20.4,31.4,'tavern',[387, 666])
pl('roadsouthcb','The road south of Caran Baru',20.4,26.6,'sign',[347])
pl('coldbleak','The Coldbleak Mountains',24.4,25.0,'rocks',[474, 5, 529])
pl('rebels',"The rebels' mountain track",27.4,24.0,'rocks',[652, 557, 664, 49, 631, 353, 167, 179, 2, 98])
pl('stockade',"King Nergan's stockade",29.6,23.4,'camp',[25, 399, 385, 581, 230, 256, 629, 676])
pl('farmlands','The farmlands',30.6,20.8,'barn',[548])
pl('cadmium','Cadmium',23.8,30.0,'village',[135, 292, 382, 203, 637])
pl('lake','Fishing on the Lake of the Sea Dragon',26.0,31.2,'boat',[267, 505, 561, 582, 477])
pl('dragoncave',"The sea dragon's cave",27.6,30.4,'cave',[362, 16, 274, 298, 212, 251, 622, 648])
pl('stinkup','Up the Stinking River',25.6,34.8,'mark',[576])
pl('hightherys','High Therys',25.0,38.6,'village',[310, 614, 283, 590, 231, 357, 23, 479, 520, 541, 326, 245, 171, 671])
pl('stinklow','The lower Stinking River',24.0,43.2,'mark',[82])
pl('flint','The flinty uplands',28.2,35.8,'hill',[278])
pl('blessed','Blessed Springs',36.4,26.8,'village',[510, 483, 323, 342])
pl('springs','The holy waters of Blessed Springs',34.4,26.4,'poolx',[450, 378, 354, 556, 426, 593, 598, 31])
pl('gorlock',"The gorlock's cave on the hill",37.0,28.8,'cave',[398, 225, 463, 577, 486, 174, 287, 315])
pl('roadbsbrilon','The road between Blessed Springs and Fort Brilon',37.4,22.6,'sign',[466])
pl('pilgrims',"The pilgrims' road",34.6,32.0,'sign',[87])
pl('venefax','Venefax',30.4,38.2,'village',[427, 152, 338, 497, 525, 63, 578, 623, 600, 414, 527])
pl('farm','The old farm and the Gob-gobbler',32.8,37.6,'barn',[383, 263, 72, 491, 371, 422, 585, 236])
pl('coastroad','The coast road between Yellowport and Venefax',29.0,43.6,'sign',[621, 193])
pl('scorptrack','The track to Scorpion Bight',32.4,40.6,'sign',[492])
pl('scorplands','Scorpion Bight',34.2,44.6,'rocks',[318, 657, 32, 591])
pl('scorpmound','The mound of the scorpion men',35.8,42.2,'den',[406, 449, 139, 295, 663, 503, 105, 532])
pl('yptref','The road between Yellowport and Trefoille',21.0,45.8,'sign',[233, 412, 146, 567])
pl('trefoille','Trefoille',18.0,44.2,'ruin',[250, 656, 431, 672, 670])
pl('tortref','The road between the Shadar Tor and Trefoille',16.2,47.0,'sign',[602])
pl('marltref','The road between Marlock City and Trefoille',11.8,46.2,'sign',[377])
pl('torroad',"The refugees' road",9.4,50.0,'tent',[166])
pl('shadartor','The Shadar Tor',14.0,49.6,'stones',[35, 515, 205, 314, 447])
pl('torbeach','The beach below the tor',15.0,51.4,'shore',[97, 584, 254, 12, 281, 159])
pl('undersea','Under the sea off the Shadar Tor',14.6,53.8,'whirl',[493, 116, 238, 322, 53])
pl('sunken','The Sunken City of Ziusudra',12.0,55.4,'ruin',[547, 41, 111, 121, 189, 213, 348, 487, 592, 638])
pl('ypwaters','The coastal waters beside Yellowport',27.0,53.6,'sail',[29, 439, 613, 70, 485, 165, 552, 401, 311, 335, 185, 444, 51, 153, 242, 62, 402])
pl('torwaters','The coastal waters off the Shadar Tor',18.2,56.8,'sail',[120, 559, 324, 83, 607, 207, 293, 464, 137])
pl('marlwaters','The coastal waters near Marlock City',6.4,56.4,'sail',[222, 420, 124, 583, 346, 169, 286, 394, 443, 103])
pl('brilonwaters','The coast off Blessed Springs and Fort Brilon',43.0,22.8,'sail',[190, 209, 38, 397, 325, 173, 504, 39, 194, 465, 389, 214, 519, 345])
pl('scorpwaters','The waters around Scorpion Bight',33.8,51.0,'sail',[430, 85, 586, 530, 182, 56, 496, 317, 264, 537, 106, 306, 489, 131, 176, 364])
pl('whispers','The Sea of Whispers',39.8,41.2,'sail',[136, 507, 639, 67, 219, 337, 522, 604, 513, 429, 89, 363, 616, 408, 37, 108, 132, 413, 307, 457, 206])
pl('lost','Lost at sea',51.0,49.0,'whirl',[90, 633, 484])
pl('violet','The way into the Violet Ocean',22.0,59.4,'sail',[13, 366, 416, 502])
pl('nerech','Off the coast of Nerech',45.4,12.2,'sail',[249, 312])
pl('y_center','Brimstone Plaza: the city center',29.4,68.2,'plaza',[10, 50, 273, 359, 627, 302, 442])
pl('y_market','The market',32.0,65.8,'shop',[30, 200])
pl('y_harbor','The harbor of Yellowport',30.8,75.6,'anchor',[555, 499, 150, 301, 234, 424, 26, 140, 587, 308])
pl('y_guild',"The merchants' guild",30.6,71.8,'guild',[405, 46, 355, 605, 122, 384, 543, 501, 288])
pl('y_poor','The poor quarter',35.4,72.2,'hutr',[93, 227, 632, 392, 125, 21])
pl('y_palace',"The provost marshal's palace",22.8,67.0,'bighouse',[277, 221, 57, 252, 538, 18, 157, 523, 27, 95, 456, 191, 375, 344, 161, 216, 407, 566, 255])
pl('y_wealthy',"The wealthy area and Master Talanexor's house",26.2,70.0,'whitehouse',[178, 635, 80, 470, 198, 425, 534, 270, 59, 243, 386, 119, 96, 432, 218, 588])
pl('y_store',"The merchants' storehouses",25.6,74.2,'store',[265, 361, 55, 404, 508, 320, 61, 101, 204])
pl('y_maka','The temple of Maka',34.2,63.4,'temple',[141, 77, 368, 261, 481])
pl('y_elnir','The temple of Elnir',37.4,63.6,'temple',[316, 291, 143, 388])
pl('y_twins','The temple of Alvir and Valmir',37.8,67.8,'temple',[220, 294, 624, 448, 411, 531, 462, 4])
pl('y_tyrnai','The temple of Tyrnai',34.8,67.8,'temple',[526, 435, 69, 373, 599, 500])
pl('y_tavern','The Gold Dust Tavern',24.4,63.4,'tavern',[506, 331, 40])
pl('y_house','Your town house',38.2,70.6,'redhouse',[300])
pl('y_cells','The dungeons of Yellowport',21.4,70.2,'jail',[454, 188])
pl('w_well','The old well',43.2,63.6,'well',[460, 327])
pl('w_cavern','The rough-hewn cavern',46.2,66.4,'den',[164, 247, 42, 183, 269, 79, 381, 224, 296, 494, 352, 127])
pl('w_doors','The two rotten doors',50.2,67.6,'roomx',[423, 580])
pl('w_kitchen','The ‘kitchuns’',53.8,64.6,'table',[572])
pl('w_throne',"The ‘thrown rum’: King Skabb's hall",53.8,69.8,'chair',[202, 595, 608, 336, 475, 24, 644, 208, 145, 428, 554, 6, 64])
pl('m_center','The city center and the eagle-headed gates',8.4,68.0,'plaza',[100, 138, 226, 115, 328, 360, 511, 446, 650])
pl('m_tavern','The Three Rings Tavern',5.2,67.2,'tavern',[158, 147, 469])
pl('m_twins','The temple of Alvir and Valmir',14.6,75.0,'temple',[154, 343, 68, 275])
pl('m_nagil','The temple of Nagil',4.4,73.8,'temple',[71, 409, 187, 478, 48, 517, 597, 156, 350])
pl('m_sig','The temple of Sig',12.0,73.4,'temple',[235, 113, 75, 550, 380, 134, 564, 437, 563, 197])
pl('m_elnir','The temple of Elnir',15.6,67.2,'temple',[568, 440, 241, 73])
pl('m_market','The market square',11.0,70.6,'shop',[396])
pl('m_harbor','The harbor of Marlock City',8.4,75.2,'anchor',[142, 84, 372, 455, 240])
pl('m_guild',"The merchants' guild",14.8,70.4,'guild',[571, 290, 104, 88, 403, 229, 512, 163])
pl('m_barracks','The barracks area',3.2,64.8,'bighouse',[15, 44, 266, 76, 498, 542, 620])
pl('m_street',"The Street of Entertainers and the Gambler's Den",6.2,71.0,'tavern',[129, 641, 91, 109, 540, 433, 172, 379])
pl('m_resid','The residential quarter',2.4,69.6,'hutr',[619, 262, 546, 133, 339])
pl('m_priests','The House of Priests',12.6,65.2,'whitehouse',[535, 9, 272, 649, 114])
pl('m_palace',"The general's palace",8.4,63.6,'bighouse',[601, 669, 102, 655, 574, 677])
pl('m_house','Your town house',16.4,73.0,'redhouse',[434])
pl('m_cemetery','The old cemetery',1.2,73.2,'skull',[419, 553, 45, 144, 223, 289, 617, 196, 303])
pl('c_center','The town center',48.4,78.4,'plaza',[400, 418, 349, 395])
pl('c_market','The market arcades',45.6,76.0,'shop',[215])
pl('c_guild',"The merchants' guild",51.2,76.0,'guild',[112])
pl('c_slaves','The slave market',44.4,81.0,'tent',[473, 459, 186, 659, 610, 545, 642, 651])
pl('c_tyrnai','The temple of Tyrnai',54.2,81.4,'temple',[282, 246, 636, 514, 107, 33, 640, 467, 305, 609, 528, 441, 22, 539, 647, 81, 94, 162, 445, 569, 284, 168, 509, 228, 625, 279, 367, 488, 551])
pl('c_lacuna','The temple of Lacuna',42.8,77.8,'temple',[615, 170, 253, 313, 482])
pl('c_fortunes','The temple of the Three Fortunes',52.0,79.6,'temple',[86, 258, 573, 603])
pl('c_house','Your town house',54.2,75.8,'redhouse',[177])
pl('c_tavern','The Blue Griffon Tavern',47.4,81.8,'tavern',[184, 451, 575, 329, 341])
pl('c_streets',"The backstreets and the Witches' Cauldron",50.4,82.2,'hutr',[117, 149, 468, 533, 589, 211, 58, 304, 92, 393, 14, 476])
POINTS={'ypt': (26.0, 48.2), 'mct': (5.6, 50.6), 'cbt': (19.8, 22.6), 'ip1': (47.8, 32.6), 'ip2': (45.6, 31.6)}
ROADS=[('', ['beach', 'gates'], 'path'), ('', ['beach', 'ip1', 'ip2', 'icoast'], 'path'), ('', ['gates', 'icoast'], 'path'), ('', ['icoast', 'tradingpost'], 'path'), ('', ['gates', 'tradingpost'], 'path'), ('', ['gates', 'oldforest'], 'path'), ('', ['tradingpost', 'oldforest'], 'path'), ('', ['oldforest', 'treegate'], 'path'), ('', ['treegate', 'cityoftrees'], 'path'), ('', ['citadel', 'westfoot'], 'path'), ('', ['westfoot', 'wolfcave'], 'path'), ('', ['citadel', 'eastfoot'], 'road'), ('', ['eastfoot', 'northroad'], 'road'), ('', ['eastfoot', 'damorpath'], 'path'), ('', ['damorpath', 'damor'], 'path'), ('', ['eastfoot', 'disasterbay'], 'path'), ('', ['disasterbay', 'northroad'], 'path'), ('', ['disasterbay', 'fortmereth'], 'path'), ('', ['northroad', 'fortmereth'], 'road'), ('', ['northroad', 'newild'], 'path'), ('', ['newild', 'merethroad'], 'path'), ('', ['newild', 'citadelroad'], 'path'), ('', ['citadel', 'citadelroad'], 'road'), ('', ['citadelroad', 'cbt'], 'road'), ('', ['citadelroad', 'nwwild'], 'path'), ('', ['westfoot', 'nwwild'], 'path'), ('', ['westfoot', 'grimmnorth'], 'path'), ('', ['nwwild', 'dragoncastle'], 'path'), ('', ['nwwild', 'grimmnorth'], 'path'), ('', ['nwwild', 'bronzehills'], 'path'), ('', ['nwwild', 'larun'], 'path'), ('', ['grimmnorth', 'grimmmid'], 'path'), ('', ['grimmmid', 'grimmeast'], 'path'), ('', ['grimmeast', 'delta'], 'path'), ('', ['grimmmid', 'larun'], 'path'), ('', ['bronzehills', 'cbt'], 'road'), ('', ['bronzehills', 'larun'], 'path'), ('', ['bronzehills', 'mines'], 'path'), ('', ['larun', 'tomb'], 'path'), ('', ['larun', 'willow'], 'path'), ('', ['larun', 'westwild'], 'path'), ('', ['larun', 'wearypilgrim'], 'path'), ('', ['larun', 'roadsouthcb'], 'path'), ('', ['grimmeast', 'westwild'], 'path'), ('', ['grimmeast', 'curstmoor'], 'path'), ('', ['grimmeast', 'mct'], 'road'), ('', ['delta', 'mct'], 'path'), ('', ['westwild', 'peakfoot'], 'path'), ('', ['peakfoot', 'peaktop'], 'stair'), ('', ['westwild', 'curstmoor'], 'path'), ('', ['westwild', 'roadtrefcb'], 'path'), ('', ['curstmoor', 'faery'], 'path'), ('', ['curstmoor', 'roadtrefcb'], 'path'), ('', ['curstmoor', 'trefoille'], 'path'), ('', ['curstmoor', 'marltref'], 'path'), ('', ['curstmoor', 'mct'], 'path'), ('', ['trefoille', 'roadtrefcb'], 'road'), ('', ['roadtrefcb', 'wearypilgrim'], 'road'), ('', ['wearypilgrim', 'roadsouthcb'], 'road'), ('', ['roadsouthcb', 'cbt'], 'road'), ('', ['roadtrefcb', 'hightherys'], 'path'), ('', ['roadtrefcb', 'stinkup'], 'path'), ('', ['roadtrefcb', 'stinklow'], 'path'), ('', ['roadtrefcb', 'ypt'], 'path'), ('', ['wearypilgrim', 'cadmium'], 'road'), ('', ['roadsouthcb', 'coldbleak'], 'path'), ('', ['coldbleak', 'cbt'], 'path'), ('', ['coldbleak', 'cadmium'], 'path'), ('', ['coldbleak', 'farmlands'], 'path'), ('', ['coldbleak', 'rebels'], 'path'), ('', ['rebels', 'stockade'], 'path'), ('', ['merethroad', 'cbt'], 'road'), ('', ['merethroad', 'fortmereth'], 'road'), ('', ['merethroad', 'farmlands'], 'path'), ('', ['fortmereth', 'fortestgard'], 'road'), ('', ['fortestgard', 'fortbrilon'], 'road'), ('', ['farmlands', 'fortmereth'], 'path'), ('', ['farmlands', 'fortestgard'], 'path'), ('', ['farmlands', 'fortbrilon'], 'path'), ('', ['farmlands', 'roadbsbrilon'], 'path'), ('', ['farmlands', 'blessed'], 'path'), ('', ['fortbrilon', 'roadbsbrilon'], 'road'), ('', ['roadbsbrilon', 'blessed'], 'road'), ('', ['blessed', 'springs'], 'lane'), ('', ['blessed', 'gorlock'], 'path'), ('', ['blessed', 'pilgrims'], 'road'), ('', ['pilgrims', 'venefax'], 'road'), ('', ['blessed', 'flint'], 'path'), ('', ['pilgrims', 'flint'], 'path'), ('', ['cadmium', 'lake'], 'sail'), ('', ['lake', 'dragoncave'], 'sail'), ('', ['cadmium', 'stinkup'], 'path'), ('', ['cadmium', 'flint'], 'path'), ('', ['stinkup', 'hightherys'], 'path'), ('', ['stinkup', 'flint'], 'path'), ('', ['hightherys', 'stinklow'], 'path'), ('', ['hightherys', 'flint'], 'path'), ('', ['stinklow', 'ypt'], 'path'), ('', ['stinklow', 'flint'], 'path'), ('', ['flint', 'venefax'], 'path'), ('', ['venefax', 'farm'], 'path'), ('', ['venefax', 'scorptrack'], 'path'), ('', ['scorptrack', 'scorplands'], 'path'), ('', ['scorplands', 'scorpmound'], 'path'), ('', ['venefax', 'coastroad'], 'road'), ('', ['coastroad', 'ypt'], 'road'), ('', ['ypt', 'yptref'], 'road'), ('', ['yptref', 'trefoille'], 'road'), ('', ['trefoille', 'tortref'], 'road'), ('', ['tortref', 'shadartor'], 'road'), ('', ['trefoille', 'marltref'], 'road'), ('', ['marltref', 'mct'], 'road'), ('', ['shadartor', 'torroad'], 'road'), ('', ['torroad', 'mct'], 'road'), ('', ['shadartor', 'torbeach'], 'path'), ('', ['torbeach', 'undersea'], 'bore'), ('', ['undersea', 'sunken'], 'bore'), ('', ['mct', 'marlwaters'], 'sail'), ('', ['ypt', 'ypwaters'], 'sail'), ('', ['marlwaters', 'torwaters'], 'sail'), ('', ['torwaters', 'ypwaters'], 'sail'), ('', ['ypwaters', 'scorpwaters'], 'sail'), ('', ['scorpwaters', 'scorplands'], 'sail'), ('', ['scorpwaters', 'brilonwaters'], 'sail'), ('', ['scorpwaters', 'whispers'], 'sail'), ('', ['brilonwaters', 'whispers'], 'sail'), ('', ['whispers', 'tradingpost'], 'sail'), ('', ['brilonwaters', 'nerech'], 'sail'), ('', ['torwaters', 'violet'], 'sail'), ('', ['ypwaters', 'violet'], 'sail'), ('', ['marlwaters', 'violet'], 'sail'), ('', ['scorpwaters', 'violet'], 'sail'), ('', ['m_center', 'm_palace'], 'lane'), ('', ['m_center', 'm_priests'], 'lane'), ('', ['m_center', 'm_barracks'], 'lane'), ('', ['m_center', 'm_tavern'], 'lane'), ('', ['m_center', 'm_resid'], 'lane'), ('', ['m_center', 'm_street'], 'lane'), ('', ['m_center', 'm_market'], 'lane'), ('', ['m_center', 'm_guild'], 'lane'), ('', ['m_center', 'm_elnir'], 'lane'), ('', ['m_center', 'm_harbor'], 'lane'), ('', ['m_harbor', 'm_twins'], 'lane'), ('', ['m_market', 'm_sig'], 'lane'), ('', ['m_street', 'm_nagil'], 'lane'), ('', ['m_nagil', 'm_cemetery'], 'lane'), ('', ['m_guild', 'm_house'], 'lane'), ('', ['y_center', 'y_tavern'], 'lane'), ('', ['y_center', 'y_palace'], 'lane'), ('', ['y_palace', 'y_cells'], 'lane'), ('', ['y_center', 'y_wealthy'], 'lane'), ('', ['y_center', 'y_market'], 'lane'), ('', ['y_center', 'y_tyrnai'], 'lane'), ('', ['y_tyrnai', 'y_maka'], 'lane'), ('', ['y_tyrnai', 'y_elnir'], 'lane'), ('', ['y_tyrnai', 'y_twins'], 'lane'), ('', ['y_center', 'y_guild'], 'lane'), ('', ['y_guild', 'y_harbor'], 'lane'), ('', ['y_harbor', 'y_store'], 'lane'), ('', ['y_guild', 'y_poor'], 'lane'), ('', ['y_poor', 'y_house'], 'lane'), ('', ['w_well', 'w_cavern'], 'bore'), ('', ['w_cavern', 'w_doors'], 'bore'), ('', ['w_doors', 'w_kitchen'], 'bore'), ('', ['w_doors', 'w_throne'], 'bore'), ('', ['c_center', 'c_market'], 'lane'), ('', ['c_center', 'c_guild'], 'lane'), ('', ['c_market', 'c_lacuna'], 'lane'), ('', ['c_guild', 'c_house'], 'lane'), ('', ['c_center', 'c_slaves'], 'lane'), ('', ['c_center', 'c_tavern'], 'lane'), ('', ['c_tavern', 'c_streets'], 'lane'), ('', ['c_center', 'c_fortunes'], 'lane'), ('', ['c_fortunes', 'c_tyrnai'], 'lane')]
LABEL_OFF=24
LABEL_POS={'merethroad': (14, 5, 'start'), 'roadtrefcb': (14, 5, 'start'), 'scorpmound': (14, 5, 'start'), 'y_center': (0, 28, 'middle'), 'y_twins': (0, 30, 'middle'), 'y_tyrnai': (-16, -22, 'end')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
import sys
sys.path.insert(0,'/tmp/fl1/map')
# Sokara's coast: the land runs off the map to the west (Golnir) and the north (the Great Steppes)
COAST=[(-1.4,-1.4),(24.2,-1.4),(23.8,3.8),(24.2,8.4),(25.4,11.6),(28.0,12.4),(30.8,11.6),(32.6,9.6),(33.4,6.4),(33.2,3.2),(34.6,1.8),(37.2,2.4),(40.4,4.4),
 (42.2,7.8),(42.4,12.6),(41.4,16.4),(40.0,19.8),(39.0,23.6),(38.6,27.4),(37.8,31.6),(37.2,35.8),(37.0,39.6),(37.6,42.2),(36.8,45.0),(35.2,46.8),(33.4,47.8),
 (31.8,46.8),(30.4,45.8),(29.6,47.8),(28.4,49.8),(26.4,50.4),(24.0,50.9),(22.6,50.6),(21.0,50.6),(18.4,51.0),(16.4,52.4),(13.6,52.2),(11.6,52.6),
 (9.2,53.2),(6.4,52.8),(4.0,52.6),(1.6,52.8),(-1.4,52.4)]
ISLES=[[(42.6,33.4),(44.0,31.2),(46.6,30.8),(48.6,31.8),(49.6,34.6),(49.2,37.8),(47.6,40.6),(45.2,41.2),(43.2,40.0),(42.4,37.2)]]
LAKES=[[(24.8,29.0),(27.0,28.6),(28.8,29.6),(28.8,31.6),(27.4,32.6),(25.6,32.4),(24.6,31.2)]]
RIVERS=[([(7.8,11.4),(6.6,13.6),(5.6,16.4),(4.8,19.6),(4.6,22.8),(4.4,26.2),(4.0,29.8),(3.6,33.4),(3.2,37.0),(2.9,40.6),(2.6,44.2),(2.4,47.4),(2.2,50.4),(1.8,53.2)],0.2),
 ([(25.6,32.4),(25.0,34.6),(24.6,36.8),(24.0,38.8),(23.4,41.2),(23.0,43.6),(22.6,46.0),(22.4,48.4),(22.2,50.8)],0.14)]
REGIONS=[('peaks',[(-1.4,2.6),(23.4,1.6),(23.6,6.4),(17.2,6.8),(13.6,7.0),(8.8,7.2),(4.4,6.6),(-1.4,6.8)]),
 ('peaks',[(22.8,23.8),(26.2,22.6),(31.4,22.8),(32.0,25.2),(29.6,27.0),(25.6,27.2),(22.6,26.4)]),
 ('grass',[(-1.4,-1.4),(24.0,-1.4),(23.6,1.4),(-1.4,2.4)]),
 ('woods',[(7.0,24.2),(10.4,23.6),(15.6,24.6),(17.4,27.6),(16.8,31.6),(14.6,33.0),(10.6,32.8),(7.6,30.6)]),
 ('hills',[(11.4,19.6),(16.6,19.8),(17.0,23.2),(12.0,23.4)]),
 ('scrub',[(6.4,15.6),(17.6,14.4),(18.0,18.6),(8.4,19.0)]),
 ('scrub',[(5.6,37.8),(18.0,37.4),(18.4,42.2),(13.0,43.6),(6.0,42.6)]),
 ('valley',[(26.0,17.8),(34.6,17.0),(36.4,21.2),(33.4,23.0),(26.2,21.6)]),
 ('sand',[(31.0,39.6),(36.8,39.0),(37.0,43.6),(34.6,46.6),(32.0,46.0)]),
 ('marsh',[(1.0,48.0),(5.0,47.6),(5.4,51.8),(1.4,52.2)]),
 ('slope',[(31.6,11.8),(33.0,6.4),(34.4,2.4),(40.4,4.6),(42.2,8.4),(42.2,12.8),(40.8,17.6),(39.4,20.0)]),
 ('woods',[(44.6,34.6),(47.8,34.4),(48.4,37.4),(46.2,39.0),(44.4,37.6)])]
WALL_SEGS=[[(31.4,12.6),(34.0,14.8),(36.8,17.0),(39.6,19.6)]]
REGION_LABELS=[('The Great Steppes',8.0,0.4,0,'citadel'),('The Spine of Harkun',13.6,4.8,0,'citadel'),('Disaster Bay',29.2,8.6,0,'disasterbay'),
 ('Nerech',38.0,9.6,0,'fortmereth'),('Western Wilderness',9.6,16.2,0,'nwwild'),('The Bronze Hills',14.6,24.2,0,'bronzehills'),
 ('The Forest of Larun',12.0,30.0,0,'larun'),('The Curstmoor',9.6,43.4,0,'curstmoor'),
 ('The Coldbleak Mountains',27.4,27.6,0,'coldbleak'),('The farmlands',30.8,18.8,0,'farmlands'),('Lake of the Sea Dragon',26.8,33.6,0,'lake'),
 ('Stinking River',21.9,42.6,-80,'stinkup'),('River Grimm',3.6,31.4,-82,'grimmmid'),('Scorpion Bight',32.4,48.6,0,'scorplands'),
 ('The Sea of Whispers',40.2,45.2,0,'whispers'),('Isle of Druids',46.0,29.8,0,'tradingpost'),
 ('Yellowport (see the plan)',26.2,49.6,0,'y_center'),('Marlock City (see the plan)',7.6,51.9,0,'m_center'),('Caran Baru (see the plan)',22.6,21.4,0,'c_center'),
]
INSETS=[(-1.0,61.0,18.0,77.0,'Marlock City','m_'),(19.0,61.0,40.4,78.0,'Yellowport','y_'),(41.0,61.0,56.0,72.4,'The sewers under Yellowport','w_'),(41.0,73.0,56.0,84.0,'Caran Baru','c_')]
from coords import SHAPES as INSET_SHAPES
INSET_WATER={'y_':[('river',[(19.9,62.2),(20.1,64.0),(19.9,68.0),(20.2,72.0),(19.9,76.8)],0.5)]}
CITY_ICONS=[(26.0,48.2,'y_'),(5.6,50.6,'m_'),(19.8,22.6,'c_')]
EXTENT=[(-1.4,-1.6),(56.4,84.4)]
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


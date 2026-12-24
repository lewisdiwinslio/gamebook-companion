# Bloodfeud of Altheus (Cretan Chronicles 1): Altheus' journey from Troezen through the Argolid, Corinth, Megara and
# Eleusis (or north by Delphi and Thebes) to Athens, then by sea past Ceos, Cythnos, Melos or Delos, Thera and Cythera
# to the coast of Crete. Laid out from the book's own directions on the real lands. The city of Athens, the palace of
# Aegeus with the plain outside the walls, and Hecate's chamber are plans beside the map; moves into and out of the plans
# are dotted jumps.
COAST=[(-1.0,-1.0),(44.6,-1.0),(44.6,5.4),(42.4,8.0),(41.6,11.4),(38.6,14.2),(35.0,16.4),(31.8,18.6),(29.4,21.2),(26.4,22.2),
 (24.0,19.8),(21.6,18.2),(19.6,19.0),(19.0,22.0),(16.8,21.6),(14.8,21.2),(13.4,22.6),(13.6,25.0),(13.4,27.6),(12.0,30.6),
 (11.4,34.0),(10.6,37.4),(9.8,40.6),(8.2,42.6),(5.0,42.2),(2.0,41.0),(-1.0,40.8)]
# the Gulf of Corinth runs in from the west between Phocis and the Isthmus
LAKES=[[(-1.0,9.6),(2.6,9.8),(6.0,10.0),(7.4,10.6),(7.6,12.0),(6.4,13.4),(4.0,13.6),(1.6,13.8),(-1.0,13.8)]]
ISLES=[[(31.0,21.8),(32.6,21.2),(34.0,21.8),(33.8,23.4),(32.0,23.6),(31.0,22.8)],
 [(29.0,25.0),(31.4,24.6),(33.8,25.0),(36.4,27.0),(37.0,29.2),(35.6,30.0),(33.6,28.6),(31.6,27.4),(29.2,27.0)],
 [(39.4,25.6),(41.4,25.4),(42.0,26.8),(40.8,27.8),(39.4,27.2)],
 [(27.8,31.0),(29.4,30.4),(31.4,31.0),(31.6,32.6),(29.8,33.2),(28.2,32.6)],
 [(35.8,34.4),(37.6,34.0),(38.8,35.2),(38.4,36.8),(36.6,37.0),(35.6,35.8)],
 [(11.0,42.2),(13.0,41.0),(15.4,40.2),(17.4,41.0),(17.0,43.0),(15.0,44.6),(12.6,45.0),(11.0,44.0)],
 [(26.8,45.0),(30.0,44.2),(34.0,44.0),(38.0,44.4),(42.0,45.0),(44.6,45.4),(44.6,48.0),(26.4,48.0),(26.0,46.4)]]
RIVERS=[([(-1.0,23.2),(2.0,23.3),(4.2,23.5),(6.0,23.6),(8.4,23.1),(10.6,22.7),(13.6,22.6)],0.2)]
REGIONS=[('peaks',[(-1.0,-1.0),(12.0,-1.0),(12.0,4.2),(8.0,4.4),(4.0,4.8),(-1.0,5.0)]),('hills',[(-1.0,24.0),(13.0,24.0),(13.0,40.8),(-1.0,40.8)]),
 ('woods',[(13.0,-1.0),(21.0,-1.0),(21.0,8.4),(13.0,8.4)]),('grass',[(21.0,-1.0),(44.6,-1.0),(44.6,22.0),(21.0,22.0)])]
REGION_LABELS=[('Phocis',3.2,9.0,0,'cirrha'),('Boeotia',21.4,8.4,0,'thebes'),('Attica',24.6,17.6,0,'olive'),('The Argolid',4.4,39.6,0,'path'),
 ('The Gulf of Corinth',2.2,11.2,0,'pagae'),('The Saronic Gulf',20.0,26.0,0,'storm1'),('The Aegean Sea',39.6,20.0,0,'ceos'),
 ('The Sea of Crete',28.0,39.4,0,'thera'),('Crete',38.4,46.8,0,'crete'),('Athens',32.6,15.6,0,'a_gate')]
CITY_ICONS=[(32.6,13.8,'a_'),(32.6,13.8,'p_')]
INSETS=[(45.0,0.0,69.0,24.8,'The city of Athens','a_'),(45.0,25.4,62.8,47.4,'The palace of Aegeus, and beyond the walls','p_'),
 (63.4,25.4,69.0,37.4,'Hecate\u2019s chamber','d_')]
INSET_SHAPES={'p_':[('hline',45.4,37.6,62.4,37.6,'the palace','outside the walls')],'a_':[('wall',46.0,1.4,68.0,23.0),('blocks',46.4,1.8,67.6,22.6)]}
EXTENT=[(-1.0,-1.6)]
TITLE='Bloodfeud of Altheus'
STYLE='island'
FLOURISH=False
GRID_PRE=('p_','d_')
U=40
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('troezen','Troezen: the temple of the High Priest',7.0,40.0,'temple',[1, 71, 117, 168, 203, 352])
pl('path','The rocky mountain path',3.6,37.8,'cross',[2, 22, 42, 30, 107, 135, 103, 237, 66])
pl('wolf','The right-hand path and the wolf',8.6,34.4,'beast',[410, 208, 400, 420, 499])
pl('tiryns','High-walled Tiryns',4.8,35.0,'village',[309, 45, 65])
pl('procr','The house of Procrustes',4.4,32.4,'inn',[200, 55, 500, 118, 220, 272, 21, 41, 61, 81, 315, 571, 591])
pl('aphhouse','Aphrodite’s mansion in Tiryns',1.2,34.4,'whitehouse',[154, 223])
pl('junct','Where the track joins the road',1.8,30.8,'sign',[263])
pl('skel','The skeleton by the track',3.6,28.6,'skull',[324, 344])
pl('epid','Epidaurus',6.2,30.4,'village',[277, 341, 255])
pl('tavern','The scruffy tavern of Epidaurus',8.8,28.6,'tavern',[36, 199, 446, 6, 157, 228, 333, 171, 403, 110, 130, 347, 553, 374])
pl('ambush','The tree-lined road to the temple',8.8,25.2,'copse',[508, 20, 528, 221, 462, 600, 620])
pl('asclep','The temple of Asclepius',11.4,24.8,'temple',[216, 145, 388, 163, 183, 422, 114, 144, 537, 250])
pl('mycenae','Mycenae, the lion city',2.0,26.0,'village',[503, 12, 73, 93, 233, 193])
pl('ford','The ford of the River Cleonae',6.0,23.6,'pondsm',[536, 444, 76, 509, 316, 584, 60, 46, 146, 261, 294, 314, 406])
pl('cleonae','The inn at Cleonae',2.4,21.6,'inn',[417, 437, 285, 304, 23, 192, 127, 401, 290, 564, 266])
pl('crest','The crest above Corinth',5.4,20.2,'sunrise',[3])
pl('corinth','Corinth',4.4,16.6,'village',[152, 172, 211, 204])
pl('alley','The dark alley in Corinth',7.4,15.0,'house',[16, 224, 331])
pl('cenchr','Cenchraea harbor',9.4,21.0,'boat',[589, 609, 68, 88])
pl('beach','The beach past Cenchraea',12.6,21.0,'shore',[455, 67, 196, 541])
pl('storm1','The storm off the headland',15.6,24.0,'whirl',[348, 338, 393, 53, 425, 194])
pl('washed','The shore where you are washed up',18.0,20.8,'shore',[247])
pl('cart','The cheese-farmer’s cart',9.6,17.8,'cart',[189, 555, 268])
pl('crommyon','Crommyon and its sow',13.6,18.4,'pig',[100, 493, 176, 615, 378])
pl('pagae','Pagae, the plague town',8.8,12.4,'village',[302, 490, 156, 206, 187, 369, 451, 377, 98, 213])
pl('hecate','The statue of Hecate at the fork',12.6,10.8,'stones',[51])
pl('megara','Megara market',14.2,13.8,'village',[161, 470, 287, 414, 63, 438, 149, 522, 219, 239, 5, 38, 346, 594, 460])
pl('heratemp','The temple of Hera at Megara',16.8,16.0,'temple',[539, 559, 398, 133, 148])
pl('eleusis','Eleusis: the temple of Demeter',18.4,12.8,'temple',[86, 416, 436, 248, 182, 202, 19, 212, 356, 607, 101, 58, 435, 306, 89, 269, 404, 4, 32, 300, 27, 120])
pl('olive','The olive-lined road from Eleusis',21.8,14.8,'cross',[138])
pl('track','The track by the stream',22.6,11.6,'path',[531, 551])
pl('acharnae','Acharnae crossroads',26.2,10.4,'village',[116, 576])
pl('races','The inn and chariot races of Acharnae',30.2,10.6,'arena',[188, 423, 513, 207, 113, 610, 246, 288, 481, 391, 427, 447, 9, 618, 169, 14, 271, 321, 99])
pl('athroad','The pleasant road to Athens',27.6,14.6,'road',[474])
pl('pilgrims','The pilgrims on the Delphi road',9.4,9.6,'tent',[478, 260, 483, 57])
pl('cirrha','Cirrha and the sacred plain',5.4,7.6,'glen',[339, 359, 11, 105, 215, 264, 413])
pl('hostel','The pilgrims’ hostel',9.0,5.4,'inn',[92, 112])
pl('delphi','Delphi below Parnassus',6.4,3.0,'ruin',[511])
pl('oracle','The temple of Apollo at Delphi',2.6,1.6,'temple',[466, 486, 297, 317, 554, 574, 308, 480, 115, 43, 126, 181, 72, 521, 56, 39, 442, 18, 284, 299])
pl('hillside','The hillside below the temple',10.6,1.4,'sign',[191])
pl('roadfork','The tree-lined road forks',14.6,2.6,'cross',[392, 412, 111, 131])
pl('revels','The moonlit clearing of the revels',18.2,0.9,'glen',[467, 10, 232])
pl('bear','The bear in the dark forest',17.8,6.8,'beast',[616, 210, 526, 362])
pl('deadbear','The glade with the dead bear',18.4,4.6,'bush',[251, 265])
pl('thebes','Thebes',22.2,3.4,'village',[13])
pl('thinn','The hostelry of Thebes',25.0,1.2,'inn',[238, 258, 70, 64, 84, 240, 354, 37, 69, 197, 217, 140, 560, 351, 450, 301, 429, 177, 184, 415, 372, 542])
pl('thpalace','The palace of the Theban kings',28.2,2.6,'fortbattle',[281, 24, 472, 249, 267, 518, 538, 313, 274, 566, 75, 433, 17, 310, 330, 506])
pl('thbroad','The road out of Thebes',25.4,6.0,'path',[134])
pl('marathon','Marathon',35.4,7.0,'village',[96, 201, 47, 225, 515, 245])
pl('bullplain','The plain where the bull roams',38.8,9.6,'beast',[397, 160, 488, 307, 136, 335, 282])
pl('furies','The dark road to the Piraeus',29.8,17.6,'bigtree',[379, 399, 419, 439, 231, 153, 83, 303, 463, 501, 520, 473])
pl('piraeus','The Piraeus, harbor of Athens',27.0,20.2,'ship',[167, 142, 327])
pl('ceos','The sea-serpent off Ceos',30.0,23.4,'whirl',[448, 468, 599, 179, 547, 567, 34, 577, 562, 533, 298, 453, 477, 318, 361, 322, 579, 381, 498, 504, 484, 29, 523, 582, 602, 371])
pl('cythnos','Cythnos harbor',33.2,26.6,'boat',[349, 408, 611, 475, 279, 545])
pl('cyinn','The inn of Cythnos',30.2,26.0,'inn',[243, 173, 368, 614, 122, 575, 326, 428, 380, 106])
pl('cyinner','The interior of Cythnos',35.6,28.8,'village',[432, 525])
pl('melos','Melos, the honey-isle',29.6,31.8,'pig',[358, 586, 276, 59, 79, 535, 565, 487, 595, 323])
pl('delos','Delos and the shrine of Apollo',40.6,26.6,'temple',[452, 296, 465, 485, 570, 121, 387, 596, 519, 254, 305, 552, 360, 449, 593, 95, 492])
pl('thera','Thera beneath the black cliff',37.2,35.6,'rocks',[295, 26, 139, 543, 532, 390, 143, 495, 568, 125, 424, 619, 33, 257, 342, 524, 319, 363])
pl('cythera','Cythera, Aphrodite’s isle',15.6,41.0,'shore',[578, 31, 587, 395, 409, 278, 35, 598, 557, 141, 608, 601, 430, 530, 418, 340, 479, 292, 253, 583, 603])
pl('aphpal','Aphrodite’s palace on Cythera',12.6,43.4,'whitehouse',[235])
pl('talos','Off the coast of Crete: Talos',24.6,43.4,'boulder',[158, 471, 28, 48, 365, 540, 469, 178, 549, 162, 464, 617, 443, 174, 384])
pl('crete','Crete fills the horizon',33.4,45.0,'fortbattle',[336])
pl('a_gate','The gate of Athens',56.0,23.0,'arch',[40])
pl('a_stone','The road where foreigners are stoned',48.2,20.2,'cross',[90, 489, 502, 62, 312, 332, 214, 82])
pl('a_storm','The street in the thunderstorm',51.0,13.4,'mudhut',[394, 94, 186])
pl('a_cross','The crossroads',53.4,8.4,'cross',[198])
pl('a_dog','The grand houses and the chained dog',60.6,3.4,'kennel',[109, 15, 129])
pl('a_deep','Deep in the city: the players',57.4,9.6,'plaza',[440])
pl('a_athena','The side-street of Athena',55.8,12.8,'cross',[592, 91, 325, 345, 405])
pl('a_oldman','The old man on the flat stone',56.0,20.4,'boulder',[426, 514, 534, 104, 77])
pl('a_bard','The colonnade of the bard',65.4,20.2,'plaza',[580, 434, 137])
pl('a_sty','The royal pigsty',52.2,17.6,'pig',[334, 209, 229, 588])
pl('a_slope','The slope to the Acropolis',59.6,12.8,'cross',[244, 494, 407, 151, 556, 78])
pl('a_acrop','The Acropolis',61.4,9.4,'ruin',[230, 49])
pl('a_gatep','The palace gate',61.2,14.8,'arch',[236, 256, 164, 226, 328, 87])
pl('p_kitch','The palace kitchen',46.4,28.4,'hkitchen',[7, 604, 234, 270, 382, 402, 280, 119, 166, 289, 457])
pl('p_cells','The cells of the palace',46.4,35.4,'hcells',[459, 185, 205, 491, 590, 54, 74, 569, 241])
pl('p_hall','The great hall of Aegeus',49.0,30.6,'hhall',[350, 85, 561, 581, 286, 132, 227, 482, 170, 389, 546, 190, 505, 50, 383, 441, 461, 456, 283, 25, 370])
pl('p_study','Aegeus’ study',54.2,33.8,'hbooks',[364, 123, 155])
pl('p_bed','Your bed-chamber in the palace',59.4,30.6,'hbed',[52, 497, 411, 548, 386, 373, 108, 128, 476, 496, 337, 357])
pl('p_camp','The Amazon camp',54.2,40.6,'tent',[175, 431, 195, 222, 544, 242, 613, 259, 343, 273, 293, 507, 516, 573, 563, 329, 445, 517, 606, 159, 252, 80, 550, 8, 367, 320, 165])
pl('p_field','The battlefield before Athens',54.2,46.4,'fortbattle',[102, 353, 291, 124, 572, 97, 150, 396, 510, 597, 366, 529, 454, 218, 385, 262, 375, 527, 355, 180, 275, 376])
pl('d_cham','The circular chamber of Hecate',66.4,30.2,'circle',[585, 605, 458, 512, 558, 147])
pl('d_corr','The endless dark corridor',66.4,34.8,'hdark',[612])
POINTS={'afork': (63.0, 16.0), 'ab1': (64.4, 8.0)}
ROADS=[('', ['a_acrop', 'a_athena'], 'lane'), ('', ['a_acrop', 'a_gatep'], 'lane'), ('', ['a_acrop', 'a_slope'], 'lane'), ('', ['a_athena', 'a_deep'], 'lane'), ('', ['a_athena', 'a_slope'], 'lane'), ('', ['a_bard', 'afork', 'ab1', 'a_dog'], 'lane'), ('', ['a_bard', 'a_gate'], 'lane'), ('', ['a_bard', 'a_oldman'], 'lane'), ('', ['a_bard', 'afork', 'a_storm'], 'lane'), ('', ['a_cross', 'a_deep'], 'lane'), ('', ['a_cross', 'a_dog'], 'lane'), ('', ['a_cross', 'a_storm'], 'lane'), ('', ['a_deep', 'a_dog'], 'lane'), ('', ['a_gate', 'a_oldman'], 'lane'), ('', ['a_gate', 'a_stone'], 'lane'), ('', ['a_oldman', 'a_stone'], 'lane'), ('', ['a_oldman', 'a_sty'], 'lane'), ('', ['a_stone', 'a_storm'], 'lane'), ('', ['a_stone', 'a_sty'], 'lane'), ('', ['acharnae', 'races'], 'path'), ('', ['acharnae', 'thbroad'], 'path'), ('', ['acharnae', 'track'], 'path'), ('', ['alley', 'cart'], 'path'), ('', ['alley', 'corinth'], 'path'), ('', ['alley', 'pagae'], 'path'), ('', ['ambush', 'asclep'], 'path'), ('', ['ambush', 'ford'], 'path'), ('', ['ambush', 'tavern'], 'path'), ('', ['aphhouse', 'junct'], 'path'), ('', ['aphhouse', 'path'], 'path'), ('', ['aphpal', 'cythera'], 'path'), ('', ['asclep', 'ford'], 'path'), ('', ['asclep', 'tavern'], 'path'), ('', ['athroad', 'olive'], 'path'), ('', ['athroad', 'races'], 'path'), ('', ['beach', 'cenchr'], 'path'), ('', ['beach', 'crommyon'], 'path'), ('', ['bear', 'roadfork'], 'path'), ('', ['bear', 'thebes'], 'path'), ('', ['bullplain', 'marathon'], 'path'), ('', ['cart', 'corinth'], 'path'), ('', ['cart', 'crommyon'], 'path'), ('', ['cenchr', 'crest'], 'path'), ('', ['cenchr', 'storm1'], 'sail'), ('', ['ceos', 'cythnos'], 'sail'), ('', ['ceos', 'piraeus'], 'sail'), ('', ['cirrha', 'hostel'], 'path'), ('', ['cirrha', 'pilgrims'], 'path'), ('', ['cleonae', 'crest'], 'path'), ('', ['cleonae', 'ford'], 'path'), ('', ['corinth', 'crest'], 'path'), ('', ['corinth', 'pagae'], 'path'), ('', ['crest', 'ford'], 'path'), ('', ['crete', 'talos'], 'sail'), ('', ['crommyon', 'megara'], 'path'), ('', ['crommyon', 'pagae'], 'path'), ('', ['crommyon', 'storm1'], 'sail'), ('', ['crommyon', 'washed'], 'path'), ('', ['cyinn', 'cythnos'], 'path'), ('', ['cyinner', 'cythnos'], 'path'), ('', ['cythera', 'talos'], 'sail'), ('', ['cythera', 'thera'], 'sail'), ('', ['cythnos', 'delos'], 'sail'), ('', ['cythnos', 'melos'], 'sail'), ('', ['deadbear', 'roadfork'], 'path'), ('', ['deadbear', 'thebes'], 'path'), ('', ['delos', 'thera'], 'sail'), ('', ['delphi', 'hostel'], 'path'), ('', ['delphi', 'oracle'], 'path'), ('', ['eleusis', 'hecate'], 'path'), ('', ['eleusis', 'heratemp'], 'path'), ('', ['eleusis', 'megara'], 'path'), ('', ['eleusis', 'olive'], 'path'), ('', ['epid', 'ford'], 'path'), ('', ['epid', 'skel'], 'path'), ('', ['epid', 'tavern'], 'path'), ('', ['epid', 'wolf'], 'path'), ('', ['ford', 'mycenae'], 'path'), ('', ['ford', 'tavern'], 'path'), ('', ['furies', 'piraeus'], 'path'), ('', ['hecate', 'pagae'], 'path'), ('', ['hecate', 'pilgrims'], 'path'), ('', ['heratemp', 'megara'], 'path'), ('', ['hillside', 'oracle'], 'path'), ('', ['hillside', 'roadfork'], 'path'), ('', ['junct', 'mycenae'], 'path'), ('', ['junct', 'procr'], 'path'), ('', ['junct', 'skel'], 'path'), ('', ['melos', 'thera'], 'sail'), ('', ['olive', 'track'], 'path'), ('', ['p_bed', 'p_camp'], 'lane'), ('', ['p_bed', 'p_field'], 'lane'), ('', ['p_bed', 'p_hall'], 'lane'), ('', ['p_bed', 'p_study'], 'lane'), ('', ['p_camp', 'p_field'], 'lane'), ('', ['p_camp', 'p_hall'], 'lane'), ('', ['p_camp', 'p_study'], 'lane'), ('', ['p_cells', 'p_hall'], 'lane'), ('', ['p_cells', 'p_kitch'], 'lane'), ('', ['p_field', 'p_hall'], 'lane'), ('', ['p_hall', 'p_kitch'], 'lane'), ('', ['p_hall', 'p_study'], 'lane'), ('', ['path', 'tiryns'], 'path'), ('', ['path', 'troezen'], 'path'), ('', ['path', 'wolf'], 'path'), ('', ['procr', 'tiryns'], 'path'), ('', ['revels', 'roadfork'], 'path'), ('', ['revels', 'thebes'], 'path'), ('', ['roadfork', 'thebes'], 'path'), ('', ['storm1', 'washed'], 'sail'), ('', ['thbroad', 'thebes'], 'path'), ('', ['thbroad', 'thinn'], 'path'), ('', ['thbroad', 'thpalace'], 'path'), ('', ['thebes', 'thinn'], 'path'), ('', ['thinn', 'thpalace'], 'path'), ('', ['tiryns', 'wolf'], 'path')]
LABEL_OFF=24
LABEL_POS={'path': (22, 5, 'start'), 'aphhouse': (-14, -22, 'start'), 'procr': (20, 5, 'start'), 'tiryns': (0, 26, 'middle'), 'cleonae': (20, 6, 'start'), 'storm1': (24, 5, 'start'), 'olive': (-10, 26, 'end'), 'revels': (-22, 5, 'end'), 'a_athena': (-16, 6, 'end'), 'delos': (-20, 6, 'end'), 'asclep': (22, 6, 'start'), 'beach': (16, 24, 'start'), 'cythera': (0, 28, 'middle')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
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


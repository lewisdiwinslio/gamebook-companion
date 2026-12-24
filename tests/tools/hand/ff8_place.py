# Scorpion Swamp: laid out from the book's own directions. Every path keeps its general direction (the book's mapping
# rules), so leaving a clearing by its south path enters the next from the north. North of the Foulbrood River: the
# Brigands, the Slime, the Will-o'-the-wisp, the crossing of paths, the Ranger, the Master of Gardens and the Antherica
# bush to his east, the Giant, the Quicksand, the Eagle's nest and the Giant Scorpion, with Willowbend beyond. The great
# stone bridge crosses the river; south of it lie the cliff, the river bank, the Thief, the Scorpions, the clearings of
# the battle, the Crab Grass and the Orcs, the Master of Frogs, the Spiders, the hollow log, the Pool Beast, the Unicorn,
# the Fear Flowers, the Mistress of Birds, the Sword Trees, the Dire Beast, the stream and the Master of Wolves; and the
# first clearing on the southern edge, with Fenmarge and Grimslade's tower to the south.
TITLE='Scorpion Swamp'
STYLE='island'
LANDLOCK=True
U=56
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('c1','The first clearing, where three trails meet',8.68,17.4,'cross',['58', '91', '195'])
pl('c3','A clearing where three paths meet',14.28,10.2,'cross',['47'])
pl('c4',"The Master of Wolves' log house",5.88,17.4,'hut',['46', '64', '93', '120', '154', '172', '191', '224', '239', '271', '294', '314', '398', '398a'])
pl('c5','The clearing of the old battle',8.68,12.0,'skull',['10', '59', '142', '227'])
pl('c6','The Dire Beast',3.08,13.8,'beast',['11', '60', '102', '125', '143', '160', '176', '210', '228', '243', '299', '374', '11a'])
pl('c7',"The Giant's clearing",14.28,3.8,'beast',['12', '61', '103', '126', '145', '161', '177', '197', '211', '229', '244', '252', '275', '286', '300', '317', '328', '342', '366', '275a'])
pl('c8','The Master of Frogs',14.28,13.8,'pondsm',['13', '15', '16', '53', '62', '63', '104', '127', '146', '162', '178', '198', '212', '230', '245', '258', '276', '287', '329', '352', '359', '376'])
pl('c9',"The Thief's glade",8.68,10.2,'bigtree',['17', '66', '106', '147', '179', '192', '213', '267', '386'])
pl('c10',"The Brigands' meeting-place",3.08,5.6,'camp',['18', '19', '65', '67', '79', '107', '128', '148', '163', '199', '214', '231', '235', '246', '259', '278', '301', '318', '343', '353', '360', '387', '65a', '180'])
pl('c11','The Antherica bush',14.28,2.2,'bush',['20', '68', '92', '108', '215', '232', '247', '302', '344', '389'])
pl('c12','The hollow log',11.48,15.6,'log',['21', '55', '69', '105', '129', '181', '200', '268', '330', '390'])
pl('c13','The Scorpions',11.48,10.2,'crab',['70', '110', '118', '182', '216', '303', '319', '377'])
pl('c14','The Mistress of Birds',3.08,10.2,'fly',['23', '71', '111', '130', '131', '149', '164', '184', '201', '217', '248', '260', '288', '304', '391'])
pl('c15',"The Will-o'-the-wisp",5.88,3.8,'light',['218'])
pl('c16',"The Eagle's nest",11.48,5.6,'bigtree',['25', '73', '112', '132', '202', '233', '331', '350', '392'])
pl('c17','The Master of Spiders',11.48,13.8,'tent',['26', '74', '113', '144', '165', '261', '332', '345', '354', '361', '144a'])
pl('c18','The Sword Trees',5.88,13.8,'copse',['22', '28', '75', '114', '157', '203', '279', '362', '393'])
pl('c19','The Ranger',8.68,2.2,'rocks',['29', '76', '115', '133', '166', '170', '185', '219', '234', '262', '306', '333', '363', '378'])
pl('c20','The cliff over the river',8.68,8.6,'hill',['183', '30', '321'])
pl('c21','The healing pool',17.08,10.2,'pond',['31', '77', '364', '394'])
pl('c23','The Fear Flowers',3.08,12.0,'garden',['32', '80', '196', '204', '250', '269', '307', '367', '204a'])
pl('c24','The Crab Grass',11.48,12.0,'bush',['33', '81', '134', '167', '187', '263', '310', '322', '388'])
pl('c25','The Pool Beast',14.28,15.6,'poolx',['34', '82', '168', '209', '237', '291', '308', '356', '397', '209a'])
pl('c26','The Swamp Orcs',14.28,12.0,'camp',['35', '83', '135', '151', '169', '281', '290', '309', '323', '346', '357', '399'])
pl('c27','The Master of Gardens',11.48,2.2,'garden',['36', '37', '84', '117', '136', '152', '220', '238', '251', '264', '283', '292', '305', '334', '347', '379', '396'])
pl('c28','The Slime',5.88,5.6,'slime',['38', '85', '137', '153', '171', '188', '257', '282', '311', '336', '380', '400', '153a', '336a'])
pl('c29','The Unicorn',5.88,12.0,'beast',['39', '86', '119', '189', '221', '265', '277', '293', '320', '337', '348', '368', '381', '320a'])
pl('c30','The Quicksand',14.28,5.6,'quick',['41', '87', '190', '223', '270', '382'])
pl('c32','The Giant Scorpion and the Dwarf',8.68,5.6,'crab',['14', '42', '88', '253', '312', '324', '338', '383'])
pl('c33','The bank of the Foulbrood River',5.88,8.6,'shore',['43', '89', '295', '313', '325', '339', '369', '384'])
pl('c34','The deep stream',5.88,15.6,'water',['44', '90', '254', '370'])
pl('c35','The great stone bridge',11.48,7.6,'bridge',['45', '101', '138'])
pl('x_cross','A crossing of paths',8.68,3.8,'cross',['121'])
pl('x_mist','The swamp mist',5.88,10.4,'whirl',['94'])
pl('x_wisp',"Following the Will-o'-the-wisp",4.2,3.0,'light',['72', '24', '249'])
pl('x_will','Willowbend',3.08,0.6,'village',['280', '355', '395', '78', '289', '116', '236', '150', '186'])
pl('x_edge','The southern edge of the swamp',8.68,19.0,'sign',['9', '208', '159', '3', '296'])
pl('x_tav','The tavern in Fenmarge',8.68,20.8,'tavern',['1', '48', '95', '122', '240', '205', '155', '272'])
pl('x_sel',"Selator's house",5.88,21.8,'hut',['335', '96', '371', '6', '52', '175'])
pl('x_poom',"Poomchukker's house",11.48,21.8,'bighouse',['27', '2', '49', '173', '56', '8', '141', '158', '316', '341', '327', '372', '100'])
pl('x_grim',"Grimslade's tower",14.84,19.2,'tower',['255', '40', '50', '4', '97', '123', '284', '156', '241', '193', '326', '98', '225', '140', '315', '51', '222', '174', '206', '226', '54', '109', '285', '7', '266', '207', '194', '99', '242', '124', '256', '57', '274', '351', '365', '385', '375', '298', '340', '349', '358', '373', '5', '297', '273', '139'])
pl('x_road','The highway from the east',15.4,21.6,'cross',['start'])
ROADS=[
 ('',['c1','c4'],'path'),('',['c1','c12'],'path'),('',['c1','x_edge'],'path'),('',['c4','c34','c18','c29','x_mist','c33','c20','c9','c5','c29'],'path'),
 ('',['c18','c6'],'path'),('',['c29','c23','c14'],'path'),('',['c9','c13','c35','c16'],'path'),('',['c13','c3','c21'],'path'),
 ('',['c3','c26','c8'],'path'),('',['c26','c24','c5'],'path'),('',['c24','c17','c12','c25'],'path'),
 ('',['c16','c32','x_cross','c19','c27'],'path'),('',['c16','c30','c7','c11'],'path'),('',['c7','x_cross','c15','c28','c10','x_will'],'path'),('',['c15','x_wisp'],'path'),
 ('',['x_edge','x_tav','x_sel'],'road'),('',['x_tav','x_poom'],'road'),('',['x_road','x_tav'],'road'),('',['x_edge','x_grim'],'path'),
]
POINTS={}
LABEL_OFF=26
LABEL_POS={'x_road':(0,-20,'middle'),'x_wisp':(0,-18,'middle'),'c19':(-18,5,'end'),'c10':(0,32,'middle'),'c28':(0,-18,'middle'),'c32':(0,32,'middle'),'c29':(14,-16,'start'),'c17':(-20,5,'end'),'x_edge':(-16,8,'end')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
LANDW=18.4; LANDH=22.8
COAST=[(-0.4,-0.4),(LANDW,-0.4),(LANDW,LANDH),(-0.4,LANDH)]
RIVERS=[([(-0.3,7.5),(2.2,7.7),(4.8,7.5),(7.3,7.7),(9.8,7.6),(12.3,7.5),(14.8,7.7),(18.3,7.6)],0.3)]
REGIONS=[('woods',[(-0.3,-0.3),(18.3,-0.3),(18.3,1.4),(-0.3,1.4)]),('marsh',[(-0.3,1.4),(18.3,1.4),(18.3,19.6),(-0.3,19.6)]),('grass',[(-0.3,19.6),(18.3,19.6),(18.3,22.7),(-0.3,22.7)])]
REGION_LABELS=[('Scorpion Swamp',15.8,18.2,0,'c25'),('Foulbrood River',15.6,6.9,0,'c21'),('Fenmarge',8.6,22.3,0,'x_tav')]
EXTENT=[(-0.6,23.0),(18.6,-0.6)]
INSETS=[]
def build_secs(key):
    import json
    S=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4]] for k,v in P.items()}
    seen={}
    for k,ss in secs.items():
        for s in ss:
            if s in seen: print('TWICE',s,seen[s],k)
            seen[s]=k
    miss=[s for s in S['sections'] if s not in seen]
    if miss: print('UNPLACED',miss)
    return secs

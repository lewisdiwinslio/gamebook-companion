# Crypt of the Vampire (Golden Dragon 1): Wistren Wood, the walled grounds of Tenebron Hall, the house and the crypt below it.
# Laid out from the book's own directions. The house and the crypt are plans beside the map; moves into and out of the plans,
# the Moebius Ring's magic and the sapphire's are dotted jumps.
COAST=[(-0.6,-0.6),(42.0,-0.6),(42.0,57.6),(-0.6,57.6)]
RIVERS=[]
REGIONS=[('woods',[(-0.6,-0.6),(24.4,-0.6),(24.4,24.4),(-0.6,24.4)]),('grass',[(4.6,4.2),(16.4,4.2),(17.0,15.8),(11.4,22.2),(4.6,18.6)])]
REGION_LABELS=[('Wistren Wood',20.0,20.8,0,'wood'),('The grounds of Tenebron Hall',10.4,15.4,0,'garden')]
INSETS=[(25.0,0.0,41.4,24.0,'Tenebron Hall','h_'),(0.0,25.0,41.4,57.0,'The crypt below','c_')]
INSET_SHAPES={'h_':[('wall',26.0,1.6,40.4,21.0)],'c_':[]}
INSET_WATER={'c_':[('poly',[(26.8,26.4),(30.4,26.4),(30.6,28.8),(26.8,28.8)],0)]}
EXTENT=[(-0.6,-0.9)]
TITLE='Crypt of the Vampire'
STYLE='island'
FLOURISH=False
GRID_PRE=('c_',)
U=40
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('wood','The path through Wistren Wood',3.6,20.6,'sign',[1])
pl('wall','The vines on the wall',9.4,21.8,'copse',[277])
pl('gate','The iron gate',6.0,17.4,'arch',[69, 95, 250])
pl('garden','The ornamental pond',9.0,13.2,'pond',[112, 190, 9, 153, 37, 231])
pl('statue','The pond with the statue',12.6,9.6,'statue',[99, 86, 3, 61, 168])
pl('house','Tenebron Hall',13.6,6.4,'bighouse',[80])
pl('kiln','The old brick kiln',19.4,3.6,'ruin',[49])
pl('mush','The mushrooms of the wood',21.6,8.4,'fungus',[103, 234, 14, 220, 41])
pl('arch','The ruined stone arch',19.6,13.0,'arch',[140, 245, 127, 214, 269])
pl('h_hall','The great hall',33.0,17.6,'hhall',[129, 51])
pl('h_lib','The library',38.0,17.6,'hbooks',[15, 178, 79])
pl('h_up','The bedrooms upstairs',28.0,15.0,'hbed',[154, 252])
pl('h_pass','The splintered passage',33.0,12.0,'hdark',[36, 104])
pl('h_closet','The cluttered closet',37.6,10.6,'hstore',[56, 198, 45, 40, 53])
pl('h_monk','Father Harkas’s workroom',33.0,7.0,'hfire',[29, 89, 215])
pl('h_steps','The cellar steps',28.4,7.0,'hdark',[105])
pl('h_wine','The wine cellar',28.4,3.6,'hpantry',[82, 30])
pl('c_78','The corridor from the cellar',4.8,51.0,'hdark',[78])
pl('c_witch','The Witch’s bedroom',9.36,52.0,'hbed',[148, 163, 114, 201, 141, 268, 65, 93, 233, 171, 254, 156, 278, 21])
pl('c_chim','The chimney',12.48,52.2,'shaft',[192, 74, 181, 68])
pl('c_219','The archway',4.8,48.4,'hdark',[219])
pl('c_chapel','The evil chapel',1.68,48.4,'haltar',[276, 57, 54, 77, 185, 97, 244, 7, 35, 217, 113, 48])
pl('c_gall','The portrait gallery',4.8,45.2,'hhall',[210, 75])
pl('c_dine','The dining hall',4.8,41.8,'htable',[251, 253, 131, 142, 83, 197, 170, 108])
pl('c_34','The twisting passage',1.92,39.6,'hdark',[34])
pl('c_barb','The Barbarian’s room',9.6,38.8,'hbed',[237, 229, 202])
pl('c_186','The corridor of torch brackets',1.92,36.6,'hdark',[186])
pl('c_chess','The chess room',1.92,33.4,'htable',[130, 70, 42, 67, 243, 128, 63])
pl('c_242','The vaulted room with the armor',6.24,35.0,'statue',[242, 76])
pl('c_120','The room of the black rope',10.32,32.8,'hbox',[120, 11, 96, 117, 43, 16, 159, 248, 119, 98, 179])
pl('c_38','The door of strange music',10.32,29.8,'hdark',[38, 137, 166, 183, 6, 279])
pl('c_music','The music chamber',13.92,27.6,'hhall',[164, 110, 239, 195, 88, 287])
pl('c_33','The Hobgoblin’s room',18.0,27.6,'hstore',[33, 60, 262, 174, 144, 160, 249, 226, 213, 19, 72, 46, 123, 194, 274, 288])
pl('c_steps','The steps in the tunnel',21.6,27.6,'hdark',[124, 18])
pl('c_44','The low portal',24.96,27.6,'hdark',[44])
pl('c_tomb','The tomb of Ganelon',24.96,25.6,'haltar',[100, 165, 282, 258, 187, 138, 150])
pl('c_pool','The green pool',28.56,27.6,'water',[223, 247, 196, 121, 84, 230, 272])
pl('c_180','The three doors',31.68,30.0,'hdark',[180, 149, 259, 260, 173, 227])
pl('c_cauld','The Witch’s cauldron',28.32,32.8,'hlab',[200, 203, 188, 12, 39, 66, 94, 115, 289, 209, 224, 158, 212, 284, 125, 238])
pl('c_gems','The room of the five gems',35.28,32.8,'hbox',[101, 240, 175, 275, 205, 145, 85])
pl('c_bats','The cavern of the bats',31.68,33.4,'dark',[182, 206, 176, 25, 122, 135])
pl('c_store','The storeroom and the spinning wheel',35.28,36.6,'hstore',[264, 5, 59, 286, 161, 265, 241, 87])
pl('c_x4','The four-way crossing',30.0,39.6,'cross',[52, 32, 189])
pl('c_255','The room with the creaking floor',14.64,32.8,'bones',[255, 31, 58, 147, 221, 102, 20, 235, 143, 280, 208, 162, 172, 73, 47, 191, 270, 28, 55, 256])
pl('c_4','The oil-lamp in the corridor',18.0,34.2,'hdark',[4, 81])
pl('c_bow','The bend of the two bowmen',18.0,37.8,'hdark',[2, 139, 222, 157, 257, 136, 246])
pl('c_285','The tripwire',22.8,39.2,'hdark',[285])
pl('c_door','The door at the end of the passage',20.64,32.2,'hdark',[107, 236, 211, 281, 271, 71])
pl('c_126','The landing and the hole in the wall',21.12,29.8,'hdark',[126, 225, 204, 261, 273])
pl('c_193','The two doors, copper and pewter',30.0,42.6,'hdark',[193, 146])
pl('c_132','The room of the chest',27.12,45.0,'hbox',[132, 17, 177, 152, 169, 26])
pl('c_idol','The cobra idol',33.12,45.0,'statue',[263, 216, 207, 116, 64])
pl('c_win','The hall of false windows',27.12,48.0,'hhall',[24, 92, 151, 90, 118])
pl('c_hound','The Hellhound’s room',27.12,51.4,'hdogs',[50, 27, 106, 23, 155, 134, 267, 167, 109])
pl('c_283','Lord Tenebron’s drawing room',31.44,51.4,'hbooks',[283, 133, 184, 91, 218, 228, 62, 8, 13, 22, 111, 266, 232])
pl('c_coffin','The Vampire’s coffin',35.52,51.4,'haltar',[199, 290])
POINTS={'cx4b': (18.0, 39.2)}
ROADS=[('', ['arch', 'mush'], 'path'), ('', ['c_120', 'c_242'], 'bore'), ('', ['c_120', 'c_255'], 'bore'), ('', ['c_120', 'c_38'], 'bore'), ('', ['c_126', 'c_door'], 'bore'), ('', ['c_126', 'c_steps'], 'bore'), ('', ['c_132', 'c_193'], 'bore'), ('', ['c_132', 'c_win'], 'bore'), ('', ['c_180', 'c_bats'], 'bore'), ('', ['c_180', 'c_cauld'], 'bore'), ('', ['c_180', 'c_pool'], 'bore'), ('', ['c_186', 'c_242'], 'bore'), ('', ['c_186', 'c_34'], 'bore'), ('', ['c_186', 'c_chess'], 'bore'), ('', ['c_193', 'c_idol'], 'bore'), ('', ['c_193', 'c_x4'], 'bore'), ('', ['c_219', 'c_78'], 'bore'), ('', ['c_219', 'c_chapel'], 'bore'), ('', ['c_219', 'c_gall'], 'bore'), ('', ['c_255', 'c_4'], 'bore'), ('', ['c_283', 'c_coffin'], 'bore'), ('', ['c_283', 'c_hound'], 'bore'), ('', ['c_285', 'c_x4'], 'bore'), ('', ['c_33', 'c_music'], 'bore'), ('', ['c_33', 'c_steps'], 'bore'), ('', ['c_34', 'c_dine'], 'bore'), ('', ['c_38', 'c_music'], 'bore'), ('', ['c_4', 'c_bow'], 'bore'), ('', ['c_4', 'c_door'], 'bore'), ('', ['c_44', 'c_pool'], 'bore'), ('', ['c_44', 'c_steps'], 'bore'), ('', ['c_44', 'c_tomb'], 'bore'), ('', ['c_78', 'c_witch'], 'bore'), ('', ['c_barb', 'c_dine'], 'bore'), ('', ['c_bats', 'c_x4'], 'bore'), ('', ['c_chim', 'c_witch'], 'bore'), ('', ['c_dine', 'c_gall'], 'bore'), ('', ['c_gems', 'c_store'], 'bore'), ('', ['c_hound', 'c_win'], 'bore'), ('', ['c_pool', 'c_tomb'], 'bore'), ('', ['c_store', 'c_x4'], 'bore'), ('', ['garden', 'gate'], 'path'), ('', ['garden', 'house'], 'path'), ('', ['garden', 'wall'], 'path'), ('', ['gate', 'wood'], 'path'), ('', ['h_closet', 'h_pass'], 'lane'), ('', ['h_hall', 'h_lib'], 'lane'), ('', ['h_hall', 'h_pass'], 'lane'), ('', ['h_hall', 'h_up'], 'lane'), ('', ['h_monk', 'h_pass'], 'lane'), ('', ['h_monk', 'h_steps'], 'lane'), ('', ['h_steps', 'h_wine'], 'lane'), ('', ['house', 'statue'], 'path'), ('', ['kiln', 'mush'], 'path'), ('', ['wall', 'wood'], 'path'), ('', ['c_barb', 'c_186'], 'bore'), ('', ['c_180', 'c_gems'], 'bore'), ('', ['h_pass', 'h_monk', 'h_steps'], 'lane'), ('', ['c_bow', 'cx4b', 'c_285'], 'bore')]
LABEL_OFF=24
LABEL_POS={'c_283': (0, -40, 'middle'), 'c_chim': (24, 8, 'start'), 'c_132': (-34, 8, 'end')}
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


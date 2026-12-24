# The Castle of Darkness (GrailQuest 1): from Pip's farm and Merlin's log castle through the forest to the Wizard Ansalom's
# Dark Castle. Laid out from the book's own directions. The courtyards, the caves and lake below them, Ansalom's lair and the
# Dreamtime are plans beside the map; falls through trapdoors, the Lady of the Lake's magic and moves into and out of the plans
# are dotted jumps.
COAST=[(-0.6,-0.6),(62.8,-0.6),(62.8,50.6),(-0.6,50.6)]
RIVERS=[]
REGIONS=[('woods',[(5.0,7.4),(24.4,7.4),(24.4,22.6),(9.4,22.6),(9.0,16.0),(5.0,11.0)]),('grass',[(-0.6,14.6),(9.0,14.6),(9.4,24.6),(-0.6,24.6)])]
REGION_LABELS=[('Avalon',3.0,24.2,0,'farm'),('The forest',20.6,21.4,0,'fork'),('Ansalom\u2019s demesne',19.4,1.6,0,'castle')]
INSETS=[(25.0,0.0,46.6,23.6,'The courtyards of the Dark Castle','f_'),(0.0,25.0,24.0,50.0,'The caves and the lake below','u_'),
 (25.0,25.0,48.0,50.0,'Ansalom\u2019s lair','a_'),(47.6,0.0,62.2,50.0,'The Dreamtime','d_')]
INSET_WATER={'u_':[('poly',[(1.8,27.4),(22.0,27.4),(22.4,30.2),(16.6,30.6),(8.0,31.0),(1.6,30.8)],0)]}
INSET_SHAPES={'u_':[('isle',[(8.6,27.4),(14.8,27.0),(17.2,28.4),(15.0,30.0),(9.6,30.2)])]}
FORT=(27.0,1.2,42.8,21.0)
FORT_INNER=[(27.0,11.2,42.8,11.2,(35.0,1.2))]
EXTENT=[(-0.6,-0.9)]
TITLE='The Castle of Darkness'
STYLE='island'
FLOURISH=False
GRID_PRE=('u_','a_')
U=40
PAD=0.7
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
pl('farm','The farm where Pip grew up',3.4,21.6,'village',['start', 1, 2, 3, 5])
pl('merlin','Merlin’s log castle',6.6,17.4,'tower',[4, 6, 7])
pl('fork','The fork in the forest',12.0,19.6,'sign',[8, 'forest'])
pl('clear','The clearing of the Wolf',17.0,15.0,'glen',[9, 21, 31, 11])
pl('abbey','The ruined abbey',7.0,13.6,'ruin',[20, 17, 25])
pl('boar','The path of the Boar',19.0,9.8,'beast',[10])
pl('p22','The junction of the paths',12.0,9.4,'cross',[22])
pl('castle','The Dark Castle across the moat',12.0,4.6,'fortbattle',[19])
pl('f_gate','The archway tunnel',35.0,20.6,'arch',[23, 30, 13])
pl('f_court','The first courtyard',35.0,16.0,'court',[32, 15, 27])
pl('f_carts','The carts and barrels',30.6,17.6,'cart',[18, 12, 16])
pl('f_walls','The battlements',27.0,13.2,'battlem',[29])
pl('f_c2','The second courtyard',35.0,8.6,'court',[33])
pl('f_post','The whipping post',35.0,5.2,'skull',[24, 47, 52, 131, 139])
pl('f_stab','The stables',31.0,3.6,'hhay',[26, 41])
pl('f_hound','The barred building',29.6,7.4,'hdogs',[28, 141, 146, 153, 156])
pl('f_watch','The old Watchman’s house',40.2,8.2,'house',[50, 155])
pl('u_36','The corridor below the trapdoor',5.4,48.6,'hdark',[36])
pl('u_53','The pit trap',8.2,47.4,'pit',[53])
pl('u_40','The cave of bones',11.6,46.2,'bones',[40, 51])
pl('u_54','The cave of the Compost Heap',15.6,48.2,'dark',[54, 35, 48, 39])
pl('u_37','The stout wooden door',14.0,43.4,'hdark',[37, 38, 34])
pl('u_45','The lighted chamber',10.4,43.0,'hhall',[45, 55])
pl('u_46','The Spider’s pit',10.4,40.4,'pit',[46, 43, 64, 66, 68, 70, 73, 79, 80, 69, 91, 94, 118, 82])
pl('u_44','The marble hall of the Zombies',5.6,44.4,'stars',[44, 42])
pl('u_49','The torchlit corridor',3.4,41.0,'hdark',[49])
pl('u_75','The junction',3.4,38.0,'cross',[75])
pl('u_71','The revolving room',1.0,35.6,'statue',[71, 61, 56, 59, 154, 151, 152, 65])
pl('u_76','The splintered door',8.4,38.0,'hdark',[76, 77])
pl('u_67','The room of magical darkness',12.6,37.4,'dark',[72, 67, 90, 92, 97, 115, 120, 114, 110, 113, 88, 83, 106, 93, 98])
pl('u_74','The dead end',3.4,34.6,'hdark',[74, 58, 78])
pl('u_63','The shore of the underground lake',3.4,32.4,'boat',[63])
pl('u_57','The island beach',11.0,29.7,'shore',[57])
pl('u_60','The rocky island',14.2,28.9,'rocks',[60])
pl('u_62','The temple of the Lady of the Lake',11.0,28.2,'temple',[62, 103, 108])
pl('u_100','The cave of the signpost',16.4,28.0,'cave',[100])
pl('u_101','The Crypt of the Fiend',19.6,28.0,'bones',[101, 84, 104, 109, 102, 111, 87, 112, 117, 81, 116])
pl('a_86','The anteroom',31.0,47.0,'hdark',[86])
pl('a_107','The T-junction',31.0,40.5,'cross',[107, 99, 150, 134])
pl('a_143','Ansalom’s treasure room',31.0,34.6,'coins',[143])
pl('a_105','The west corridor',28.2,40.5,'hdark',[105])
pl('a_89','The crowded Guard Room',28.2,35.4,'hhall',[89, 140, 145])
pl('a_85','The kitchens',25.9,40.5,'hkitchen',[85])
pl('a_96','The corridor crossroads',38.0,40.5,'cross',[96, 95])
pl('a_138','Ansalom’s workroom',38.0,45.6,'hlab',[138, 128, 148, 123, 133, 144, 121, 129])
pl('a_130','The sleeping Guard',42.0,40.5,'hdark',[130, 124, 142, 126])
pl('a_125','The torture chamber',45.6,40.5,'htort',[125])
pl('a_149','The empty Guard Room',38.0,35.0,'hhall',[149, 122, 132, 147])
pl('a_136','The dormitory',42.4,35.0,'hbed',[136])
pl('a_127','The throne room of Ansalom',38.0,29.8,'haltar',[127, 137, 135])
pl('d_2','The Brain Teaser',51.4,4.0,'whirl',['d2'])
pl('d_3','The Vampire’s chase',58.2,4.0,'skull',['d3'])
pl('d_4','The two chalices',51.4,11.0,'circle',['d4'])
pl('d_5','The high ledge',58.2,11.0,'tower',['d5'])
pl('d_6','The bees',51.4,18.0,'bush',['d6'])
pl('d_7','The goat',58.2,18.0,'beast',['d7'])
pl('d_8','The joust',51.4,25.0,'arena',['d8'])
pl('d_9','The caskets',58.2,25.0,'chest',['d9'])
pl('d_10','The Ogre',51.4,32.0,'boulder',['d10'])
pl('d_11','The dungeon',58.2,32.0,'jail',['d11'])
pl('d_12','The duel of blue fire',54.8,39.6,'crystal',['d12'])
POINTS={'fw1': (27.0, 15.4), 'fe1': (42.8, 5.6), 'fe2': (42.8, 1.2), 'fw2': (27.0, 1.2), 'u37a': (17.4, 46.6), 'u37b': (17.4, 43.4), 'ucur': (3.4, 43.6)}
ROADS=[('', ['a_105', 'a_107'], 'bore'), ('', ['a_105', 'a_85'], 'bore'), ('', ['a_105', 'a_89'], 'bore'), ('', ['a_107', 'a_143'], 'bore'), ('', ['a_107', 'a_86'], 'bore'), ('', ['a_107', 'a_96'], 'bore'), ('', ['a_125', 'a_130'], 'bore'), ('', ['a_127', 'a_149'], 'bore'), ('', ['a_130', 'a_96'], 'bore'), ('', ['a_136', 'a_149'], 'bore'), ('', ['a_138', 'a_96'], 'bore'), ('', ['a_149', 'a_96'], 'bore'), ('', ['abbey', 'p22'], 'path'), ('', ['boar', 'clear'], 'path'), ('', ['boar', 'p22'], 'path'), ('', ['castle', 'p22'], 'path'), ('', ['clear', 'p22'], 'path'), ('', ['f_c2', 'f_hound'], 'lane'), ('', ['f_c2', 'f_post'], 'lane'), ('', ['f_c2', 'f_stab'], 'lane'), ('', ['f_c2', 'f_watch'], 'lane'), ('', ['f_carts', 'f_court'], 'lane'), ('', ['f_court', 'f_gate'], 'lane'), ('', ['farm', 'merlin'], 'path'), ('', ['fork', 'merlin'], 'path'), ('', ['u_100', 'u_101'], 'bore'), ('', ['u_100', 'u_60'], 'bore'), ('', ['u_100', 'u_62'], 'bore'), ('', ['u_36', 'u_53'], 'bore'), ('', ['u_37', 'u_45'], 'bore'), ('', ['u_40', 'u_53'], 'bore'), ('', ['u_40', 'u_54'], 'bore'), ('', ['u_44', 'u_45'], 'bore'), ('', ['u_49', 'u_75'], 'bore'), ('', ['u_63', 'u_74'], 'bore'), ('', ['u_67', 'u_76'], 'bore'), ('', ['u_71', 'u_75'], 'bore'), ('', ['u_74', 'u_75'], 'bore'), ('', ['u_75', 'u_76'], 'bore'), ('', ['fork', 'clear'], 'path'), ('', ['fork', 'abbey'], 'path'), ('', ['f_court', 'fw1', 'f_walls'], 'lane'), ('', ['f_carts', 'fw1'], 'lane'), ('', ['f_court', 'f_c2'], 'lane'), ('', ['f_c2', 'fe1', 'fe2', 'fw2', 'f_walls'], 'lane'), ('', ['u_54', 'u37a', 'u37b', 'u_37'], 'bore'), ('', ['u_44', 'ucur', 'u_49'], 'bore'), ('', ['u_45', 'u_46'], 'bore'), ('', ['u_63', 'u_57'], 'sail'), ('', ['u_57', 'u_60'], 'path'), ('', ['u_60', 'u_62'], 'path')]
LABEL_OFF=24
LABEL_POS={'u_71': (0, 52, 'middle'), 'u_37': (34, -26, 'start'), 'a_143': (0, -46, 'middle'), 'a_130': (0, -34, 'middle'), 'f_gate': (44, 8, 'start'), 'a_85': (0, -34, 'middle'), 'a_105': (0, 36, 'middle')}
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


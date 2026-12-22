# Creature of Havoc: the lands round Coven and Knot Oak Wood, with plans of Zharradan Marr's dungeons and the Galleykeep,
# drawn from the book's own directions.
# The dungeon. You wake at the dead end of a passage and go north to the Dwarf; from there passages run west to the
# adventurers' camp-fire and east (then north, through a stout door) to the Clawbeast's cave, whose northern cave meets
# an east-west tunnel (rope to the west, flat stones and the sack to the east) and whose western passage bends back south
# to the camp. West of the camp a passage turns north to the door of the room of vanishing bodies (the purple-gas casket);
# its west door leads to Strongarm's party and a ledge with stairs down into the river cavern (the deep caverns, drawn as
# their own plan); its east door to a junction: north past the Hellhound's remains to the junction by the stream bridge
# (west, then north to the workroom) or east round a bend to the creaking sign that points to the Yellowstone Mines; and
# east to the Hobbits' chamber, the slime passage (north to the Manic Beast's door, east to the dark room of Blinding
# Beetles). The sign's passage runs east to the two doors (the parchment room north, the Manic Beast east); beyond lie
# the door of voices, the round room of six arches and the black circle. The north door of the round room and the secret
# door east of the parchment room both open on the cobbled passage with the portcullis, which ends at the crossroads:
# west to the dead end with the secret green-lit passage to Darramouss's room of faces, east to the furnace room, north
# to the orb and the long passage to the dead end with the hidden treasure room. Darramouss's secret passages lead west
# (the junction by the sign, the Carrion Bugs to the south, the bridge over the chasm, the Black Elf's door, steps down
# to the mine tracks) and north (over the Bilgewater to the scarred guard's door and the stairs up and out).
# The upper passages: the stairs from the deep caverns reach a junction from which a corridor runs east (then south to
# the workroom's door and the Blood Orcs' room); the other stairs from the deep caverns climb to a junction with a long
# passage east to the crossroads in the dark. The workroom's east door gives on to the room of four doors, then east over
# the rocky bridge to the two doors.
# The surface. The dungeon stairs come up beside a graveyard. To one side is the old building of the Women of Dree, to the
# other a path into Knot Oak Wood. Coven lies a short way south of the building and graveyard. West of the building is the
# crossroads (Rosina's hillock and the caves west, the night's rest and the fork north, Coven south). North of the building
# lie the Chubbley tree and the hillock above Dree; north-west the reeds and sinkpits of Bu Fon Fen. East of the building,
# over a stile, the peasants' field and Knot Oak Wood: the signpost junction, north to Thugruff's Testing Grounds, east
# over a hill to the valley of the Bilgewater (upstream the river's cave, downstream the Ophidiotaur's pool and the
# waterfall). North of the Testing Grounds: the clearing of the Brigands, the forks to the pond and the Forest of Spiders,
# and the ruins and the tunnel of Gluevines.
TITLE='Creature of Havoc'
STYLE='island'
LANDLOCK=True
GRID_PRE=('m_','n_')
U=56
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
# ---------------- the surface
pl('l_gy','The graveyard',10.2,12.3,'stones',[442,198,411,226,67,321,454,413])
pl('l_wb','The old building',8.6,12.1,'ruin',[123,324,44,253])
pl('l_299','The Jabberwing',7.2,11.2,'boulder',[299])
pl('l_X','The crossroads',5.6,11.0,'cross',[96,107,55,203])
pl('l_hill',"Rosina's hillock",3.4,11.0,'hut',[177,252,'11b',151,264,386,340,451,355,125])
pl('l_coven','Coven',8.8,14.6,'village',[95,32,131,146,410,211,316,195,426,188,456,374,91,330])
pl('l_cw','The street west',6.8,15.0,'person',[274,291,251,438,367,395])
pl('l_301','The Chubbley tree',8.8,9.9,'bigtree',[301])
pl('l_hk','The hillock',7.8,7.7,'hill',[45,433])
pl('l_f130','The fork',5.6,8.6,'sign',[130])
pl('l_dree','Dree',7.8,6.1,'village',[134,210,224,196,294,35])
pl('l_92','The spreading tree',4.3,7.5,'bigtree',[92,119,141,173,222])
pl('l_190','Bulrushes',4.2,6.3,'cross',[190])
pl('l_307','The clearing of webbed prints',3.1,5.3,'quick',[307,255,132,163,23,83])
pl('l_267','The reeds',2.1,4.2,'cross',[267,215,53,68])
pl('l_380','The river-bank plants',0.8,3.4,'bush',[380,325,106,181])
pl('l_315',"The Toadmen's clearing",3.7,2.9,'person',[18,114,315,145,287,235])
pl('l_pf',"The peasants' field",11.8,11.1,'garden',[304,270,421,87])
pl('l_261','Edge of the wood',12.1,12.8,'cross',[261,362,162])
pl('l_244','The signpost',14.0,11.0,'sign',[244])
pl('l_191','The northward trail',14.0,9.6,'cross',[191,368])
pl('l_tg','The Testing Grounds',14.0,7.8,'tower',[229,352,118,431,216,157,377,124,284,103,27,243,348,455,385,43,82,305,271,406,449,335])
pl('l_12','The Woodcutter',15.9,11.3,'person',[12])
pl('l_17','The river valley',17.4,12.0,'cross',[17])
pl('l_427',"The river's cave",17.6,10.4,'cave',[427,345])
pl('l_423','The Ophidiotaur',18.6,13.4,'beast',[423,120,238,416,127,5])
pl('l_388','The waterfall',19.6,14.6,'water',[388])
pl('l_57','The snare',16.2,13.8,'mark',[57,175])
pl('l_10',"The old Rhino-Man's cry",15.0,6.4,'mark',[10,11,174])
pl('l_366','The clearing of the Brigands',16.4,5.4,'person',[366,429,448,295,58,269,167,8,117,219])
pl('l_414','The forked path',16.4,4.3,'cross',[414])
pl('l_272','The pond',18.1,3.8,'pondsm',[272,176,453,391,26])
pl('l_52','The hanging Hobbit',19.3,3.0,'person',[52,206,70])
pl('l_351','The dark thicket',18.4,1.9,'copse',[351,381])
pl('l_183','The knotted tree',20.5,1.9,'bigtree',[183,76,102,434])
pl('l_139','The ruins',14.4,3.8,'ruin',[139,400,328])
pl('l_126','The overgrown path',13.2,3.2,'cross',[126])
pl('l_343','The tunnel of Gluevines',12.1,2.6,'hole',[343,4,278,214,36])
pl('l_189','The Whipwood trap',16.9,1.4,'bigtree',[189,376,336])
# ---------------- the Galleykeep (plan)
def S_(x,y): return (round(26.8+x*1.05,3),round(4.8+y*1.05,3))
for k,nm,(x,y),kd,ss in [
 ('s_deck','The deck',(0,1.9),'ship',[341]),
 ('s_hall','The round hallway',(0,0),'hub',[312,459,302]),
 ('s_jug',"The captain's cabin (jug)",(-3,-1.3),'mirror',[346,59,422,246,370,225,329,121,199,133,417,16,74,28,152,361,460]),
 ('s_fire','The Master of Hellfire (fire)',(-2.4,-2.5),'chamber',[29,113,143,266,194,105]),
 ('s_crown','The Blood Orc (crown)',(0,-3.3),'chair',[129,452,64,347,207,21,109]),
 ('s_snow','The Weather Mage (snowflake)',(2.4,-2.5),'chamber',[158,303,254,47]),
 ('s_swords','Quimmel Bone (swords)',(3,-1.3),'table',[111,69,236,97,31,297,228,359,178,407])]:
    pl(k,nm,*S_(x,y),kd,ss)
# ---------------- the deep caverns (plan)
def N_(x,y): return (round(0.6+x*0.62,3),round(19.6+y*0.95,3))
for k,nm,(x,y),kd,ss in [
 ('n_hornet','The cavern of the Hornet',(4.6,0.4),'chamber',[144,24,180,332,239]),
 ('n_298j','',(8.6,0.6),'cross',[314]),
 ('n_rhino',"The Rhino-Man's guardroom",(8.6,3.2),'chamber',[357,250,415,394,116]),
 ('n_door204','The door with the knocker',(6.6,3.2),'cross',[204,435,62]),
 ('n_j144','',(4.6,3.2),'cross',[371,137,403]),
 ('n_j309','',(4.6,5.6),'cross',[309]),
 ('n_humans','The two adventurers',(2.0,5.6),'chamber',[280,342,258,13,223,187,147,283,432]),
 ('n_torch','The torch-lit room',(8.8,7.0),'chamber',[61,334,34,379,135]),
 ('n_j257','A glowstone junction',(6.8,7.0),'cross',[257,242,444]),
 ('n_straw','The straw cavern',(6.8,9.0),'chamber',[358,237]),
 ('n_secret','The hidden chamber',(8.8,9.0),'casket',[458,197,110]),
 ('n_river','The river cavern',(6.8,11.4),'chamber',[166]),
 ('n_caves','The Devourer\'s caves',(3.6,11.4),'cave',[77,88,430])]:
    pl(k,nm,*N_(x,y),kd,ss)
# ---------------- Marr's dungeons (plan)
def M_(x,y): return (round(7.6+(x-11)*0.88,3),round(18.6+(y+3)*0.82,3))
for k,nm,(x,y),kd,ss in [
 ('m_guard','The scarred guard',(24.5,-2.3),'chamber',[184,3,169,73,98,349,437,38,54,387,22,112,128,150,398]),
 ('m_darr','The room of faces',(24.5,0.6),'chamber',[369,247,9,90,402,286,384,140]),
 ('m_213','',(27.4,1.6),'mark',[213,233,37]),
 ('m_xr','The crossroads',(29.6,1.6),'cross',[300,365]),
 ('m_443','',(29.6,0.2),'cross',[443]),
 ('m_orb','The orb',(28.1,0.2),'crystal',[155,428]),
 ('m_81','',(31.2,0.2),'cross',[81,279]),
 ('m_20','The secret treasure room',(31.2,-1.6),'casket',[20,40,296]),
 ('m_50','The furnace',(31.3,1.6),'chamber',[50,202,339]),
 ('m_j79','The sign to the mines',(21.8,0.6),'sign',[79,227]),
 ('m_bugs','The Carrion Bugs',(21.8,2.6),'bones',[273,356,375,240]),
 ('m_142','The bridge over the chasm',(19.8,-0.6),'chasm',[142,193]),
 ('m_221','Steps down the chasm',(17.8,-0.6),'cross',[221,313,338]),
 ('m_425',"The Black Elf's door",(15.8,-0.6),'chamber',[425,275,256,39,397,46]),
 ('m_65','The mine tracks',(17.8,-2.1),'cross',[65]),
 ('m_182','The Yellowstone Mines',(16.2,-2.9),'chamber',[182,78,94]),
 ('m_424','A dark tunnel',(19.5,-2.9),'dark',[424,108]),
 ('m_s41','Top of the stairs',(12.0,4.5),'stairs',[41,401]),
 ('m_J','',(14.0,2.5),'cross',[136,298]),
 ('m_top','Top of the staircase',(14.0,1.1),'stairs',[404]),
 ('m_x156','Crossroads in the dark',(14.5,5.6),'cross',[156]),
 ('m_354','',(14.5,4.5),'mark',[354,179]),
 ('m_212','',(14.5,6.8),'mark',[212,245]),
 ('m_310','',(16.3,5.6),'mark',[310,171,290,331]),
 ('m_373','The corridor turns south',(18.0,2.5),'cross',[373]),
 ('m_15','The workroom',(18.0,4.6),'chamber',[15,319,322,217]),
 ('m_241','The Blood Orcs\' room',(19.8,3.4),'chamber',[241,7,420,25,289,200,159,360,138]),
 ('m_436','The room of four doors',(20.3,5.4),'chamber',[436,409,262,201]),
 ('m_49','The rocky bridge',(22.2,5.4),'chasm',[49,60,457]),
 ('m_122','Two doors',(25.0,5.4),'cross',[122]),
 ('m_396','The parchment room',(25.0,3.6),'chamber',[154,396,100,192,327,450]),
 ('m_263','The Manic Beast',(26.8,5.4),'chamber',[263,209,231,249,318,350,293]),
 ('m_276','The door of voices',(28.3,5.9),'cross',[276,66]),
 ('m_161','The round room of arches',(29.8,5.9),'chamber',[161,104,323,439,220,56,85,405,393]),
 ('m_circle','The black circle',(28.3,8.2),'pit',[6,445,30,164,285]),
 ('m_268','The dark room',(27.5,10.0),'chamber',[268,383,80,317]),
 ('m_441','The creaking sign',(23.5,6.8),'sign',[441,326]),
 ('m_208','The bridge over the river',(22.0,6.8),'chasm',[208,265,418]),
 ('m_75','',(20.3,7.6),'cross',[75]),
 ('m_353','The bridge over the stream',(18.0,7.6),'cross',[353,172]),
 ('m_149','A pitfall',(16.6,7.6),'pit',[149]),
 ('m_311','The Hellhound\'s remains',(20.3,9.2),'bones',[311,363]),
 ('m_33','',(20.3,10.8),'cross',[33]),
 ('m_hob','The Hobbits\' chamber',(22.2,10.2),'chamber',[390,288,42,378,2]),
 ('m_153','The slime',(24.3,10.2),'slime',[153,232,19]),
 ('m_84','',(25.9,10.2),'cross',[84]),
 ('m_bodies','The room of vanishing bodies',(17.8,10.8),'chamber',[101,234,168,447,89,382]),
 ('m_strong',"Strongarm's party",(15.0,10.8),'chamber',[51,320,281,306,259,412]),
 ('m_ledge','The ledge',(12.6,10.8),'stairs',[115,71]),
 ('m_door277','',(17.8,12.6),'cross',[277]),
 ('m_camp','The camp-fire',(17.8,14.4),'camp',[308,205,160,86,48,292,392,446,344]),
 ('m_dwarf','The Dwarf',(21.8,17.6),'person',['start',1,93,364,185,218,248,399,337]),
 ('m_door148','A stout door',(23.6,14.6),'cross',[148,72,419]),
 ('m_claw',"The Clawbeast's cave",(23.6,13.0),'cave',[170,389,230,165]),
 ('m_408','',(23.6,11.9),'cross',[408]),
 ('m_rope','A rope',(21.9,11.9),'mark',[282,99]),
 ('m_sack','The sack',(25.6,11.9),'sack',[372,186,440,63,14,260])]:
    pl(k,nm,*M_(x,y),kd,ss)
POINTS={}
def pt(k,f,x,y): POINTS[k]=f(x,y)
pt('mp399',M_,21.8,15.8); pt('mp308',M_,19.5,15.8); pt('mp148',M_,23.6,15.8); pt('mp344',M_,21.5,13.4)
pt('mps1',M_,24.3,7.6); pt('mps2',M_,26.0,7.6); pt('mps3',M_,26.0,6.0); pt('mp326',M_,23.5,7.6); pt('mp441',M_,25.0,6.8)
pt('mp268',M_,27.5,8.8); pt('mp6',M_,29.8,8.2); pt('mp3',M_,29.7,3.6); pt('mp365',M_,27.5,3.6)
pt('mpdg',M_,24.5,-0.8); pt('mpfork',M_,17.8,-2.6); pt('mp41a',M_,12.0,3.4); pt('mp41b',M_,13.0,2.6); pt('mp156',M_,12.0,5.6)
pt('mp373',M_,18.0,3.3); pt('mp33',M_,21.2,10.8); pt('mp457',M_,24.2,5.4); pt('mp213',M_,25.9,0.7)
pt('np309',N_,4.6,7.0); pt('np280',N_,2.0,3.2); pt('np116a',N_,4.6,1.8); pt('np116b',N_,7.2,1.8)
pt('lp1',lambda x,y:(x,y),6.4,13.2)
ROADS=[
 # surface
 ('',['l_gy','l_wb','l_299','l_X','l_hill'],'path'), ('',['l_wb','l_coven','l_cw'],'path'), ('',['l_X','lp1','l_coven'],'path'),
 ('',['l_X','l_f130','l_190','l_307','l_267','l_380'],'path'), ('',['l_267','l_315'],'path'), ('',['l_307','l_315'],'path'),
 ('',['l_315','l_92','l_hk'],'path'), ('',['l_f130','l_hk','l_dree'],'path'), ('',['l_wb','l_301','l_hk'],'path'), ('',['l_299','l_hk'],'path'),
 ('',['l_wb','l_pf','l_244'],'path'), ('',['l_gy','l_261','l_244'],'path'),
 ('',['l_244','l_191','l_tg'],'path'), ('',['l_244','l_12','l_17','l_427'],'path'), ('',['l_17','l_423','l_388','l_57'],'path'), ('',['l_17','l_57'],'path'),
 ('',['l_244','l_57'],'path'),
 ('',['l_tg','l_10','l_366','l_414','l_272','l_52','l_351'],'path'), ('',['l_52','l_183'],'path'), ('',['l_351','l_183'],'path'),
 ('',['l_414','l_139','l_126','l_343'],'path'), ('',['l_366','l_189'],'path'),
 # the Galleykeep
 ('',['s_deck','s_hall'],'lane'), ('',['s_hall','s_jug'],'door'), ('',['s_hall','s_fire'],'door'), ('',['s_hall','s_crown'],'door'), ('',['s_hall','s_snow'],'door'), ('',['s_hall','s_swords'],'door'),
 # deep caverns
 ('',['n_hornet','np116a','n_j144','n_j309','np309','n_j257','n_straw','n_river','n_caves'],'lane'), ('',['n_j257','n_torch'],'lane'), ('',['n_straw','n_secret'],'door'),
 ('',['n_hornet','n_298j','n_rhino','n_door204','n_j144'],'lane'),
 ('',['n_j309','n_humans','np280','n_j144'],'lane'),
 # Marr's dungeons
 ('',['m_dwarf','mp399','mp308','m_camp','m_door277','m_bodies','m_strong','m_ledge'],'lane'), ('',['mp399','mp148','m_door148','m_claw','m_408','m_rope'],'lane'), ('',['m_408','m_sack'],'lane'),
 ('',['m_claw','mp344','m_camp'],'lane'),
 ('',['m_bodies','m_33','m_311','m_75','m_353','m_149'],'lane'), ('',['m_353','m_15'],'lane'), ('',['m_33','mp33','m_hob','m_153','m_84','m_268','mp268','m_circle','m_276','m_263','m_122','mp457','m_49','m_436','m_15','m_310','m_x156','m_354'],'lane'),
 ('',['m_x156','m_212'],'lane'), ('',['m_x156','mp156','m_s41','mp41a','mp41b','m_J','m_top'],'lane'), ('',['m_J','m_373','mp373','m_15'],'lane'), ('',['m_373','m_241','m_15'],'lane'),
 ('',['m_153','mps1','mps2','mps3','m_263'],'lane'), ('',['m_75','mp326','m_441','mp441','m_122'],'lane'), ('',['m_441','m_208'],'lane'),
 ('',['m_122','m_396','mp365','mp3','m_xr'],'lane'), ('',['m_276','m_161','mp3'],'lane'), ('',['m_161','mp6','m_circle'],'lane'),
 ('',['m_xr','m_443','m_orb'],'lane'), ('',['m_443','m_81','m_20'],'lane'), ('',['m_xr','m_50'],'lane'), ('',['m_xr','m_213','mp213','m_darr','m_j79','m_142','m_221','m_425'],'lane'),
 ('',['m_j79','m_bugs'],'lane'), ('',['m_221','m_65','mpfork','m_182'],'lane'), ('',['mpfork','m_424'],'lane'), ('',['m_424','m_182'],'lane'), ('',['m_darr','mpdg','m_guard'],'lane'),
]
LABEL_OFF=22
LABEL_POS={'l_190':(14,5,'start'),'l_gy':(0,30,'middle'),'l_wb':(-6,30,'end'),'l_351':(-16,-8,'end'),'l_183':(0,-24,'middle'),'l_52':(-14,5,'end'),'s_jug':(0,36,'middle'),'s_fire':(0,-24,'middle'),'s_snow':(0,32,'middle'),'s_swords':(0,30,'middle'),'s_hall':(70,30,'start'),'s_crown':(0,-18,'middle'),'l_414':(16,20,'start'),'l_272':(14,-10,'start'),'l_X':(0,-16,'middle'),'m_hob':(0,32,'middle'),'m_49':(0,-24,'middle'),'m_436':(0,32,'middle'),'m_441':(14,26,'start'),'m_149':(-28,5,'end'),'m_353':(14,24,'start'),'m_311':(-34,5,'end'),'m_j79':(14,24,'start'),'m_122':(12,26,'start'),'n_door204':(0,-22,'middle'),'n_rhino':(0,32,'middle'),'m_strong':(0,-26,'middle'),'m_bodies':(0,32,'middle'),'m_ledge':(-20,5,'end'),'m_153':(12,-26,'start'),'m_darr':(22,-22,'start')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
LANDW=21.4; LANDH=16.2
COAST=[(-0.4,-0.4),(LANDW,-0.4),(LANDW,LANDH),(-0.4,LANDH)]
RIVERS=[([(17.6,10.2),(17.5,11.2),(17.7,12.4),(18.4,13.6),(19.4,14.5),(20.2,15.4),(21.2,16.0)],0.26),([(-0.3,2.0),(0.6,3.0),(1.2,4.4),(1.0,5.8),(0.4,7.0)],0.22)]
REGIONS=[
 ('woods',[(11.2,-0.3),(21.3,-0.3),(21.3,16.1),(10.6,16.1),(10.6,13.6),(12.8,12.2),(12.6,9.4),(11.2,8.6)]),
 ('marsh',[(-0.3,1.6),(5.0,1.6),(5.0,6.9),(3.2,7.0),(-0.3,7.6)]),
 ('grass',[(-0.3,7.6),(3.2,7.0),(5.0,6.9),(5.0,13.6),(-0.3,13.6)]),
 ('hills',[(5.0,4.6),(10.6,4.6),(10.6,8.6),(5.0,8.6)]),
 ('scrub',[(5.0,8.6),(10.6,8.6),(10.6,16.1),(5.0,16.1)]),
 ('grass',[(-0.3,13.6),(5.0,13.6),(5.0,16.1),(-0.3,16.1)]),
 ('slope',[(5.0,-0.3),(11.2,-0.3),(11.2,4.6),(5.0,4.6)]),
 ('marsh',[(-0.3,-0.3),(5.0,-0.3),(5.0,1.6),(-0.3,1.6)]),
]
REGION_LABELS=[('Knot Oak Wood',15.0,8.9,0,'l_244'),('Bu Fon Fen',1.6,6.6,0,'l_307'),('Windward Plain',1.7,9.6,0,'l_hill'),('Forest of Spiders',18.6,0.35,0,'l_183')]
EXTENT=[(-0.6,36.6),(32.0,0)]
INSETS=[(0.2,18.8,7.2,31.6,'The Deep Caverns','n_'),(7.4,17.7,31.8,36.3,"Plan of Zharradan Marr's Dungeons",'m_'),(21.8,0.2,31.8,8.0,'The Galleykeep','s_')]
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

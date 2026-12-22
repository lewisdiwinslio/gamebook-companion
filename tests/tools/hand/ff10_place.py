# House of Hell: the grounds and the three plans of the House of Drumer, drawn from the book's own directions.
# Outside: your car in the ditch by the road; the drive up to the front door; the barred windows along the side wall;
# the lit kitchen window and back door at the rear.
# Ground floor: the front door opens into the reception hall at the foot of the main staircase, with the drawing-room
# on one side and the dining-room's locked door across the hall. The hallway runs back from the stairs, narrows and widens:
# to one side it reaches the kitchen door, with the dining-room's other door (locked, cast-iron key 27) facing it; to the
# other it turns into a passage of three doors: the reception room with the strange mirror, the cellar door, and the study
# at the end, which also opens into the drawing-room. Behind the mirror lies a small chamber with two doors: the dusty room
# (Golden Key) and a dark landing on the hidden stairs.
# First floor: a landing round the stairwell. Down one side the Mephisto room, the room where you wake, and the corner by
# the Balthus room and the passage to the Diabolus room and the window; along the top the Azazel laboratory, the Erasmus
# room (yours) and the stout door of the Apollyon room; along the bottom the storeroom and the unmarked door by the stairs;
# round the far corner the Tuttivillus room and the passage of the Belial and Abaddon rooms, ending at an unmarked bedroom;
# and off the far corner a corridor past the Asmodeus and Eblis rooms to the hallway of the Shaitan and Mammon rooms
# (which the storeroom's back door also reaches); a cupboard in the Shaitan room hides the secret passage to the stairs.
# Cellars: the hay cellar under the drawing-room trap-door and the passage past Shekou's door, the cells and the torture
# room to the bats' chamber at the foot of the cellar stairs, with the secret chambers under the stairs and the lever
# tunnel to the dressing-room; below, the hidden stairs split for the food store, the bolted room and the ceremony
# chamber, beyond which lie the pitch-black room and the passage of the Great Danes.
TITLE='House of Hell'
STYLE='island'
LANDLOCK=True
GRID_PRE=('g_','f_','c_')
U=56
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
# ---------------- outside
pl('o_car','Your car in the ditch',1.2,6.4,'cart',['start'])
pl('o_porch','The front door',4.6,4.3,'bighouse',[1,275,357])
pl('o_side','The barred side windows',7.6,3.6,'hwin',[289,137])
pl('o_back','The kitchen window and back door',5.6,1.4,'light',[345,68,207,190,306,95,267])
# ---------------- ground floor
def G_(x,y): return (round(0.4+x*0.8,3),round(10.0+y*0.8,3))
for k,nm,(x,y),kd,ss in [
 ('g_recep','The reception hall',(6.0,12.0),'hhall',[8,277,304,37,151,250,238,391,132,222,251]),
 ('g_285','A locked door',(3.6,12.0),'mark',[285,97]),
 ('g_dine','The red dining-room',(1.6,10.4),'htable',[309,395,196,115,28,224,74,319,244,96,269,296,185,206,379,318,351,30,336,288,104,180,181,109,52,400]),
 ('g_draw','The drawing-room',(10.6,12.0),'hfire',[353,119,292,303,364,85,9,145,169,64,375,392,218,394,111,192]),
 ('g_42','Where the hallway narrows',(6.0,9.6),'cross',[42]),
 ('g_108','Where the hallway widens',(6.0,8.0),'cross',[108]),
 ('g_end','The kitchen and dining-room doors',(3.4,8.0),'cross',[316,205,58,323,21,259]),
 ('g_kitch','The kitchen',(1.4,6.6),'hkitchen',[118,327,148,29,254]),
 ('g_pantry','The pantry',(1.4,4.6),'hpantry',[126,'126b',186,'126c']),
 ('g_pass','Three doors',(8.0,8.0),'cross',[49,247,131,211]),
 ('g_recrm','The reception room',(8.0,5.8),'hmirror',[113,307,324,147,184,17,215,273,100,349]),
 ('g_mirror','Behind the mirror',(8.0,3.6),'hrooms',[160,3,24,204,294]),
 ('g_dusty','The dusty little room',(10.4,3.6),'hbox',[10]),
 ('g_92','The dark landing',(5.6,3.6),'stairs',[92]),
 ('g_cdoor','The cellar door',(8.0,10.0),'stairs',[293,260,370]),
 ('g_study','The study',(10.6,8.0),'hbooks',[195,62,156,286,311,225,384,39,331,54])]:
    pl(k,nm,*G_(x,y),kd,ss)
# ---------------- first floor
def F_(x,y): return (round(11.4+x*0.8,3),round(0.9+y*0.8,3))
for k,nm,(x,y),kd,ss in [
 ('f_33','The Azazel door',(4.0,2.6),'cross',[33,257]),
 ('f_azazel','The Azazel laboratory',(4.0,0.6),'hlab',[358,117,81,341,149,274,256,161,371,385,11]),
 ('f_350','Outside the Erasmus room',(7.6,2.6),'cross',[350,229,140]),
 ('f_erasmus','The Erasmus room',(7.6,0.6),'hbed',[5,59,79,106,128,23,45,63,158,179,373,399,220,234,308,325]),
 ('f_332','The stout door',(11.2,2.6),'cross',[332,279,142]),
 ('f_apol','The Apollyon room',(11.2,0.6),'hbed',[73,346]),
 ('f_26','The Mephisto door',(4.0,4.8),'cross',[26,298]),
 ('f_meph','The Mephisto room',(2.0,4.8),'hwin',[390]),
 ('f_wake','The room where you wake',(2.0,7.0),'hrooms',[173,136,360,317]),
 ('f_287','The corner of the landing',(4.0,9.2),'cross',[287]),
 ('f_balthus','The Balthus room',(4.0,11.2),'hsheet',[299,249,197,152,236,114,77,40]),
 ('f_86','The narrow passage',(2.0,9.2),'cross',[86,382]),
 ('f_window','The window',(0.2,9.2),'hwin',[110]),
 ('f_diab','The Diabolus room',(2.0,11.2),'hbed',[13,372,107,168,124]),
 ('f_top','Top of the main staircase',(7.6,9.2),'stairs',[193,159]),
 ('f_store','The storeroom',(7.6,11.2),'hstore',[377,83,362]),
 ('f_282','Two unmarked doors',(9.8,9.2),'cross',[282,233,258]),
 ('f_body','The unmarked door',(9.8,11.2),'mark',[98]),
 ('f_374','The landing turns',(12.2,9.2),'cross',[374]),
 ('f_272','',(12.2,7.0),'cross',[272]),
 ('f_tutti','The Tuttivillus room',(14.4,7.0),'hbed',[155,231,348,171,27,121]),
 ('f_175','The Belial and Abaddon doors',(9.8,5.6),'cross',[175,243,329]),
 ('f_belial','The Belial room',(9.8,7.0),'hsheet',[312,261,167,380,70]),
 ('f_abaddon','The Abaddon room',(9.8,4.2),'hplants',[335,139,354,246,170,19,283,321,388,88,65,295,55]),
 ('f_103','The unmarked bedroom',(7.6,5.6),'hbed',[103,163,226,41,43,338,368]),
 ('f_339','The Asmodeus and Eblis doors',(12.2,11.2),'cross',[339,378]),
 ('f_asmo','The Asmodeus room',(14.4,11.2),'hcrate',[154,162,313,34,22,271,300,177,75,105,213,134]),
 ('f_eblis','The Eblis room',(14.4,13.2),'hbed',[125,239,281,203,376,369,262]),
 ('f_252','The Shaitan hallway',(9.8,13.2),'cross',[252,47,255,389]),
 ('f_15','The nameless door',(11.2,14.6),'mark',[15,212]),
 ('f_mammon','The Mammon room',(9.8,15.2),'hbed',[123,386,337,242,199,290,150,101,53,2]),
 ('f_shaitan','The Shaitan room',(5.4,13.2),'hbed',[200,69,120,291,228,32,46,361,135,326,90,189,20,270]),
 ('f_102','The secret passage',(3.4,13.2),'stairs',[102])]:
    pl(k,nm,*F_(x,y),kd,ss)
# ---------------- cellars
def C_(x,y): return (round(11.4+x*0.8,3),round(16.6+y*0.8,3))
for k,nm,(x,y),kd,ss in [
 ('c_hay','The hay cellar',(1.4,0.8),'hhay',[397,6,25,355,50,340,263,183,56,72,138,164,367]),
 ('c_116','The cellar passage',(1.4,2.8),'cross',[116,166,210,230,302]),
 ('c_221','A door with gruff noises',(3.6,2.8),'mark',[221,344]),
 ('c_cells','The cells',(3.6,4.6),'hcells',[209,322,266,182,363,143,301]),
 ('c_241','The stone passage from the study',(1.4,5.6),'stairs',[241]),
 ('c_hunch',"Shekou's door",(5.8,2.8),'mark',[198,18,191,284,93,347]),
 ('c_91','A door in the right-hand wall',(7.8,2.8),'cross',[91]),
 ('c_tort','The torture room',(7.8,4.6),'htort',[112,4,396,201,16,381,38,352,57,333,76,315,235,194,130,297,141,280,176,157,265,248]),
 ('c_bats',"The bats' chamber",(10.4,2.8),'stairs',[393,217,320,343,165,61,356,330,253,276,237,51,310]),
 ('c_kris','The chamber of the Kris knife',(12.6,1.0),'hbox',[174,48,35,12]),
 ('c_trap','The chamber with the duelling case',(14.6,1.0),'hbox',[146,188,223,133,99,82,67]),
 ('c_dress','The dressing-room',(12.6,4.4),'hdress',[387,219]),
 ('c_cere','The ceremony chamber',(10.4,7.8),'haltar',[122,264,314,80,187,328,365,66,129]),
 ('c_232','The pitch-black room',(13.6,7.8),'hdark',[232]),
 ('c_278','A passage with two doors',(13.6,9.8),'cross',[278,60,7]),
 ('c_dogs','The room of the Great Danes',(15.4,9.8),'hdogs',[342,14,94,78,31,240,383]),
 ('c_71','The man in the white robe',(13.6,11.6),'hrooms',[144,71,214,245,202,334]),
 ('c_216','The stairway splits',(3.6,7.8),'stairs',[216]),
 ('c_398','The dark left-hand stairs',(6.8,7.8),'stairs',[398]),
 ('c_89','Foot of the right-hand stairs',(3.6,11.0),'cross',[89]),
 ('c_366','A small flight of steps',(6.8,9.6),'stairs',[366]),
 ('c_food','The food store',(5.8,12.6),'hfood',[44,227,84,172,36]),
 ('c_white','The bolted room',(1.4,12.6),'hrooms',[305,127,153,268,208,359,87,178])]:
    pl(k,nm,*C_(x,y),kd,ss)
POINTS={}
def pt(k,f,x,y): POINTS[k]=f(x,y)
pt('fw1',F_,4.0,7.0); pt('fw2',F_,12.2,5.6); pt('fsc',F_,7.6,13.2)
pt('gp1',G_,3.4,6.6); pt('gpm',G_,8.0,4.6)
pt('cp1',C_,3.6,2.8); pt('cp2',C_,5.8,2.8); pt('cp3',C_,8.6,7.8); pt('cp4',C_,12.6,2.8); pt('cp5',C_,3.6,11.6)
pt('op1',lambda x,y:(x,y),2.6,5.6)
ROADS=[
 # outside
 ('',['o_car','op1','o_porch'],'path'), ('',['o_porch','o_side','o_back'],'path'),
 # ground floor
 ('',['g_285','g_recep','g_draw'],'lane'), ('',['g_dine','g_285'],'lane'),
 ('',['g_recep','g_42','g_108','g_end','g_dine'],'lane'), ('',['g_end','g_kitch','g_pantry'],'lane'),
 ('',['g_108','g_pass','g_study','g_draw'],'lane'), ('',['g_pass','g_recrm','gpm','g_mirror','g_dusty'],'lane'), ('',['g_pass','g_cdoor'],'lane'),
 ('',['g_mirror','g_92'],'lane'), ('',['g_recrm','gp1','g_end'],'lane'), ('',['g_42','g_cdoor'],'lane'),
 # first floor
 ('',['f_azazel','f_33','f_350','f_332','f_apol'],'lane'), ('',['f_erasmus','f_350'],'lane'),
 ('',['f_33','f_26','fw1','f_287','f_top','f_282','f_374','f_272','fw2','f_175','f_103'],'lane'),
 ('',['f_26','f_meph'],'lane'), ('',['f_287','fw1','f_wake'],'lane'), ('',['f_287','f_balthus'],'lane'), ('',['f_287','f_86','f_window'],'lane'), ('',['f_86','f_diab'],'lane'),
 ('',['f_top','f_store','fsc','f_252'],'lane'), ('',['f_store','fsc','f_shaitan','f_102'],'lane'), ('',['f_282','f_body'],'lane'), ('',['f_272','f_tutti'],'lane'),
 ('',['f_175','f_belial'],'lane'), ('',['f_175','f_abaddon'],'lane'),
 ('',['f_374','f_339','f_asmo'],'lane'), ('',['f_339','f_eblis'],'lane'), ('',['f_339','f_252','f_mammon'],'lane'), ('',['f_252','f_15'],'lane'),
 # cellars
 ('',['c_hay','c_116','c_221','c_hunch','c_91','c_bats','cp4','c_dress'],'lane'), ('',['c_221','c_cells','c_241'],'lane'),
 ('',['c_91','c_tort'],'lane'), ('',['c_bats','c_kris','c_trap'],'lane'),
 ('',['c_216','c_398','cp3','c_cere'],'lane'), ('',['c_216','c_89'],'lane'), ('',['c_white','c_89','c_food'],'lane'), ('',['c_89','c_366','c_cere'],'lane'),
 ('',['c_dress','c_cere'],'lane'), ('',['c_cere','c_232','c_278','c_dogs'],'lane'), ('',['c_278','c_71'],'lane'),
]
LABEL_OFF=26
LABEL_POS={'g_pass':(12,24,'start'),'g_study':(36,5,'start'),'g_42':(-14,5,'end'),'f_350':(0,-12,'middle'),'f_abaddon':(36,5,'start'),'f_175':(14,20,'start'),'f_252':(-14,22,'end'),'f_shaitan':(0,-28,'middle'),'c_398':(0,-16,'middle'),'f_body':(0,26,'middle'),'c_221':(0,-14,'middle'),'c_hunch':(0,24,'middle'),'c_91':(12,-14,'start'),'f_balthus':(0,34,'middle'),'f_store':(-34,5,'end')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
LANDW=9.6; LANDH=7.6
COAST=[(-0.4,-0.4),(LANDW,-0.4),(LANDW,LANDH),(-0.4,LANDH)]
RIVERS=[]
REGIONS=[('grass',[(-0.3,-0.3),(9.5,-0.3),(9.5,7.5),(-0.3,7.5)])]
REGION_LABELS=[]
EXTENT=[(-0.6,27.0),(24.4,-0.4)]
INSETS=[(0.0,9.2,10.6,22.6,'The Ground Floor','g_'),(10.8,0.0,24.4,14.4,'The First Floor','f_'),(10.8,15.2,24.4,27.0,'The Cellars','c_')]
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

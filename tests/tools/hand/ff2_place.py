# The Citadel of Chaos: Craggen Rock, the walled courtyard of the Citadel, and plans of the Black Tower, drawn from the
# book's own directions.
# Outside: the climb up the hill to the main gate, where the Ape-Dog and the Dog-Ape stand guard. Inside the gate lies
# the courtyard: along the left-hand wall the moaning man, the loose stone at the edge of the pit and, in the far corner,
# the twisted bush; in the centre the monument, with the temple of the three chalices beside it and the mound that runs
# from the temple to the Black Tower; to the right the shadows, the two men under the torch on the wall and the group
# round the fire; the Whirlwind waits on the way to the Black Tower's main entrance.
# Ground floor: the narrow hallway with steps leading down; the door with the bell for the butler, then the fork where
# the Wheelies come: left to the Gark's room, its two far doors (the games room; the paved passage to the library, with
# the waist-high side door); right past the door of strange scrawlings to another fork (the dead end; the pantry), the
# food store, the kitchen and the room of the four small Scouts; every way ends in the great dining hall, with its
# staircases up to the balcony.
# Under the tower: the locked door at the foot of the steps, which the passage up from the prison also reaches; the round
# room of O'Seamus and the dark room beyond his three doors; from the dark room the sewer, the passage to the river and
# the Wine Cellar, all meeting at the four-way junction before the rock giant's room, whose far passage climbs to the hall.
# Upper tower: the balcony's three doors (the sorceress's bedchamber, the middle room, the Gargoyle's studio), the
# spiral staircase to the landing (the trench room; the room of the Miks), the stairs to the Ganjees' room, the Hydra,
# the belfry door and Balthus Dire's headquarters.
TITLE='The Citadel of Chaos'
STYLE='island'
LANDLOCK=True
GRID_PRE=('g_','u_','t_')
U=60
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
# ---------------- Craggen Rock and the courtyard
pl('o_climb','The climb up Craggen Rock',1.4,11.4,'hill',['start',1])
pl('o_gate','The main gate',3.0,8.9,'gate',[20,230,261,81,175,110,394,288,162,86,96,32])
pl('c_in','Inside the gate',3.0,7.1,'path',[251])
pl('c_man','The moaning man',1.3,6.0,'person',[222,137,383,189,319,130,43,333])
pl('c_pit','The edge of the pit',1.3,4.3,'pit',[14,100,276,165,398,202])
pl('c_bush','The twisted bush',1.3,2.5,'bush',[79])
pl('c_arrows','Arrows from nowhere',3.8,5.6,'mark',[179,378,125,341])
pl('c_mon','The monument',4.9,4.3,'statue',[209])
pl('c_temple','The temple of the chalices',3.0,3.5,'temple',[362,58,298,141,267,92])
pl('c_mound','The mound',4.9,2.9,'hole',[156,71,284,114])
pl('c_shadows','The shadows',6.4,6.4,'mark',[321])
pl('c_torch','Two men by the torch',8.5,6.6,'light',[269,205,186,225,309,368,15,83])
pl('c_fire','The group round the fire',7.7,4.6,'camp',[339,134,149,380,60,33,295,213,235])
pl('c_whirl','The Whirlwind',7.4,2.9,'whirl',[245,161,390,47,8,173,259,122,350,106])
pl('o_door','The main entrance of the Black Tower',5.0,2.0,'arch',[218,118,94,198,255,290,70,307,325,264,273,371,49])
# ---------------- ground floor
def G_(x,y): return (round(11.2+x*0.8,3),round(0.9+y*0.8,3))
for k,nm,(x,y),kd,ss in [
 ('g_hall','The great dining hall',(7.0,0.4),'htable',[169,151,317]),
 ('g_up','The staircases',(9.4,0.4),'stairs',[19,254,197]),
 ('g_31','The library door',(4.8,0.4),'cross',[31]),
 ('g_lib','The library',(2.6,1.8),'hbooks',[132,18,238,375,263,135,63,84,326]),
 ('g_38','The paved passage',(2.6,3.6),'cross',[38]),
 ('g_306','The waist-high door',(0.6,3.6),'mark',[306]),
 ('g_games','The games room',(0.6,5.4),'hrooms',[52,385,365,278,171,9,227]),
 ('g_99','Two doors',(2.6,5.4),'cross',[99]),
 ('g_gark',"The Gark's room",(2.6,7.2),'hbed',[352,203,16,216,294,391,36,11,262,128,152,336,180]),
 ('g_243','A door and heavy breathing',(2.6,8.8),'mark',[243]),
 ('g_fork','The fork in the corridor',(6.0,8.8),'cross',[297,75,126,316,139,300,220,346,244,28]),
 ('g_door','The butler\'s door',(6.0,10.6),'mark',[5,40,361]),
 ('g_177','The narrow hallway',(6.0,12.2),'hhall',[177]),
 ('g_344','Steps leading down',(3.6,12.2),'stairs',[344]),
 ('g_2','The door of strange scrawlings',(8.6,8.8),'mark',[2]),
 ('g_142','The room with the candlestick',(8.6,10.6),'hrooms',[142]),
 ('g_343','Another fork',(10.4,8.8),'cross',[343]),
 ('g_55','A dead end',(10.4,10.6),'mark',[55,10]),
 ('g_249','The pantry door',(12.4,8.8),'mark',[249,231,392]),
 ('g_food','The food store',(12.4,7.0),'hfood',[196,45,166,313,253,97]),
 ('g_scouts','The room of the four Scouts',(12.4,5.2),'hrooms',[281,382,285,356,146,247,201,102,183,396,66,270]),
 ('g_185','A narrow corridor',(11.2,3.8),'cross',[185]),
 ('g_kitch','The kitchen',(9.8,5.2),'hkitchen',[13,302,215,136,17,93,167,224,331,389,61,178,311,41]),
 ('g_265','A short corridor',(9.8,2.2),'cross',[265]),
 ('g_23','A long passage',(12.4,2.2),'cross',[23])]:
    pl(k,nm,*G_(x,y),kd,ss)
# ---------------- under the tower
def U_(x,y): return (round(11.2+x*0.8,3),round(12.6+y*0.8,3))
for k,nm,(x,y),kd,ss in [
 ('u_door','The locked door',(0.8,0.6),'mark',[7,268,116]),
 ('u_174','Up from the prison',(0.8,2.6),'stairs',[174]),
 ('u_jail','The prison cell',(0.8,4.8),'hcells',[234,397,69,193,211,123,35,364,246,283]),
 ('u_oseam',"O'Seamus's round room",(3.6,0.6),'hrooms',[210,192,359,29,271,131,348,68]),
 ('u_dark','The dark room',(6.4,0.6),'hdark',[207,22,354,188,301,159,51,280,323]),
 ('u_338','The rock passage',(4.4,2.6),'cross',[338]),
 ('u_river','By the river',(4.4,4.8),'river',[90,176,21,329,127,53,387,240,194,221,6]),
 ('u_sewer','The open sewer',(6.4,2.6),'water',[386,204,108,73,282]),
 ('u_112','A junction',(6.4,4.4),'cross',[112]),
 ('u_212','The left fork',(5.5,4.4),'cross',[212]),
 ('u_wine','The Wine Cellar',(9.2,0.6),'hstore',[144,154,56,120,163,334,275,399,272,242,24,105,372,219,95]),
 ('u_367','The four-way junction',(6.4,6.4),'cross',[367]),
 ('u_giant',"The rock giant's room",(6.4,8.4),'hbox',[308,121,257,357,200,98,303,4,190,147,260,129,370,34,89,299]),
 ('u_237','The passage to the stairs',(9.2,8.4),'stairs',[237])]:
    pl(k,nm,*U_(x,y),kd,ss)
# ---------------- the upper tower
def T_(x,y): return (round(0.6+x*0.8,3),round(18.4+y*0.8,3))
for k,nm,(x,y),kd,ss in [
 ('t_bal','The balcony',(6.0,10.0),'cross',[363]),
 ('t_oak','The oak door',(2.4,10.0),'mark',[228,88,170,296]),
 ('t_bed',"The sorceress's bedchamber",(2.4,8.0),'hbed',[292,376,42,138,91,223]),
 ('t_64','The middle room',(6.0,8.0),'hrooms',[64,286,3,327,59,236,366,258]),
 ('t_garg',"The Gargoyle's studio",(9.6,10.0),'hrooms',[304,172,26,87,345,101,62,289,340,214,305]),
 ('t_140','The spiral staircase',(6.0,6.0),'stairs',[140]),
 ('t_trench','The room of the trench',(3.4,4.0),'hrooms',[25,133,239,379,82]),
 ('t_miks','The room of the Miks',(8.6,4.0),'hrooms',[104,266,310,181,250,393,54,287,160,27]),
 ('t_206','The stairs up the tower',(6.0,2.4),'stairs',[206]),
 ('t_ganj',"The Ganjees' room",(6.0,0.6),'hdark',[182,85,395,322,39,208,248,103,168,291]),
 ('t_hydra',"The Hydra's room",(6.0,-1.2),'hrooms',[328,67,143,360,226,312,37,384,107,252,184]),
 ('t_belfry','The belfry door',(6.0,-3.0),'stairs',[229,50,164]),
 ('t_hq',"Balthus Dire's headquarters",(6.0,-4.8),'htable',[217,293,57,150,233,374,30,241,109,158,77,187,46,349,355,351,157,199,232,111,347,72,153,12,274,335,342,78,324,124,369,279,44,353,318,381,117,337,277,330,315,76,191,119,314,115,373,148,256,65,155,358,195,74,377,113,388,145,80,332,48,320,400])]:
    pl(k,nm,*T_(x,y),kd,ss)
POINTS={}
def pt(k,f,x,y): POINTS[k]=f(x,y)
pt('cp1',lambda x,y:(x,y),2.2,10.2)
pt('gp1',G_,0.6,7.2)
pt('up1',U_,4.4,6.4); pt('up2',U_,9.2,6.4)
pt('tp1',T_,2.4,6.0); pt('tp2',T_,9.6,6.0)
ROADS=[
 ('',['o_climb','cp1','o_gate','c_in'],'path'),
 ('',['c_in','c_man','c_pit','c_bush','o_door'],'path'), ('',['c_in','c_arrows','c_mon','c_temple'],'path'), ('',['c_mon','c_mound','o_door'],'path'),
 ('',['c_in','c_shadows','c_torch','c_whirl','o_door'],'path'), ('',['c_shadows','c_fire','c_whirl'],'path'), ('',['c_fire','c_mon'],'path'), ('',['c_whirl','c_mon'],'path'),
 # ground floor
 ('',['g_344','g_177','g_door','g_fork','g_2','g_343','g_249','g_food','g_scouts','g_23','g_hall'],'lane'),
 ('',['g_fork','g_243','g_gark','g_99','g_38','g_lib','g_31','g_hall','g_up'],'lane'),
 ('',['g_99','g_games'],'lane'), ('',['g_38','g_306','g_games'],'lane'),
 ('',['g_2','g_142'],'lane'), ('',['g_343','g_55'],'lane'), ('',['g_55','g_249'],'lane'),
 ('',['g_food','g_kitch','g_265','g_hall'],'lane'), ('',['g_scouts','g_185','g_kitch'],'lane'),
 # under the tower
 ('',['u_jail','u_174','u_door','u_oseam','u_dark','u_wine'],'lane'),
 ('',['u_dark','u_sewer','u_112','u_367','u_giant','u_237'],'lane'), ('',['u_dark','u_338','u_river','up1','u_367'],'lane'),
 ('',['u_112','u_212','u_river'],'lane'), ('',['u_wine','up2','u_367'],'lane'),
 # upper tower
 ('',['t_oak','t_bal','t_garg'],'lane'), ('',['t_oak','t_bed','tp1','t_140'],'lane'), ('',['t_bal','t_64','t_140'],'lane'), ('',['t_garg','tp2','t_140'],'lane'),
 ('',['t_bed','t_64'],'lane'),
 ('',['t_140','t_trench','t_206'],'lane'), ('',['t_140','t_miks','t_206'],'lane'), ('',['t_206','t_ganj','t_hydra','t_belfry','t_hq'],'lane'),
]
LABEL_OFF=26
LABEL_POS={'g_306':(0,-16,'middle'),'u_door':(0,-16,'middle'),'u_174':(14,5,'start'),'o_door':(34,-12,'start'),'g_scouts':(0,34,'middle'),'g_185':(16,-10,'start'),'c_man':(16,5,'start'),'c_bush':(16,5,'start'),'c_shadows':(0,-16,'middle'),'g_55':(34,5,'start'),'t_bed':(0,-30,'middle'),'u_giant':(-34,5,'end'),'u_237':(0,-18,'middle'),'u_212':(0,-14,'middle'),'t_oak':(-16,5,'end'),'t_bal':(-14,-12,'end'),'t_garg':(30,-22,'end')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
LANDW=10.2; LANDH=12.4
COAST=[(-0.4,-0.6),(LANDW,-0.6),(LANDW,LANDH),(-0.4,LANDH)]
WALL=[(0.5,1.5),(9.5,1.5),(9.5,8.0),(0.5,8.0)]
GATES=[(3.0,8.0)]
TOWER=(5.0,-0.5,1.3,1.6)
RIVERS=[]
REGIONS=[('slope',[(-0.3,8.2),(10.1,8.2),(10.1,12.3),(-0.3,12.3)]),('grass',[(-0.3,-0.5),(10.1,-0.5),(10.1,8.2),(-0.3,8.2)])]
REGION_LABELS=[('Craggen Rock',7.2,10.6,0,'o_climb')]
EXTENT=[(-0.6,27.3),(22.6,-0.6)]
INSETS=[(10.8,-0.4,22.6,11.5,'The Black Tower: Ground Floor','g_'),(10.8,12.0,22.6,20.0,'Under the Tower','u_'),(-0.4,13.2,10.2,27.3,'The Black Tower: Upper Floors','t_')]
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

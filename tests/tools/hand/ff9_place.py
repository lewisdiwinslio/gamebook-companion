# Caverns of the Snow Witch: the Icefinger Mountains, the Crystal Caves (drawn as their own plan), and the long road
# south across the River Kok and the Pagan Plain to Stonebridge, east along the Red River into the Moonstone Hills, and
# north to the summit of Firetop Mountain, laid out from the book's own directions.
# The mountains: from the ruined outpost you climb to the crevasse, cross by the ice bridge or walk round it (the
# Mammoth), meet the Snow Wolves, shelter from the blizzard, reach the trapper's hut under its overhang and follow the
# footprints to the Yeti; then up past the avalanche to the glacier wall that hides the caves.
# The caves: the ice tunnel's T-junction (the bowl cavern right, the Mountain Elf left); the fork with the ice pit and the
# pools cave down its left branch and the Goblins down the right; the Gnome's kitchen; the hall of worship; the T-junction
# by the Dwarf's pit; the skull cavern of the Illusionist with its three exits (the grille tunnels left and right, the
# Frost Giant's lair through the skull); the crossroads of the Crystal Warrior; the Zombie's storeroom; the sarcophagus
# chamber and the treasure in its ice wall; then the escape tunnel past the orb and the painted footprints, the casket,
# the Cave-man's T-junction, the Brain Slayer, the dagger door, the shield, the parchment door, the acid shower and the
# chamber of the Snow Witch's globe.
# The road south: down to the River Kok (the sleeping boatman, the Dark Elf's boat), south across the Pagan Plain (the
# Centaurs, the old man, the Bird-men, the poisoned water-hole, Morri's body, the night camp) to Stonebridge; east along
# the Red River to the tree stump, the herbalist's footpath, the stepping-stones and the Wild Hill Man's clearing, Ash
# and the rope bridge, the hill of the Death Hawk, the gorge (the tree-house, the Barbarian, the carved Phoenix rock and
# the Healer's cave, the cave of the Night Stalker, the Rattlesnake, the gorge's end), and north to Firetop Mountain.
TITLE='Caverns of the Snow Witch'
STYLE='island'
LANDLOCK=True
GRID_PRE=('k_',)
U=56
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
# ---------------- Icefinger Mountains (north)
pl('m_out','The ruined outpost',1.0,7.2,'ruin',['start',1])
pl('m_bridge','The ice bridge',2.6,6.0,'bridge',[335,41,389,349,197])
pl('m_round','Round the crevasse',0.8,5.2,'beast',[310,47])
pl('m_wolves','The Snow Wolves',2.6,4.4,'beast',[212,202])
pl('m_bliz','The blizzard',2.6,3.0,'stones',[337,281,229,387,308,225,174])
pl('m_hut',"The trapper's hut",4.4,3.0,'hut',[169,36,118,192,255,263])
pl('m_yeti','The Yeti',6.0,3.0,'beast',[190,77,391,249,157,219,195,378,67])
pl('m_aval','The avalanche slope',6.0,1.6,'rocks',[25,163,109,81,371,257,64])
pl('m_glac','The glacier wall',7.8,1.0,'cave',[363])
# ---------------- the Crystal Caves (plan)
def K_(x,y): return (round(18.8+x*0.7,3),round(0.7+y*0.7,3))
for k,nm,(x,y),kd,ss in [
 ('k_t1','The ice tunnel',(2,1),'cross',[]),
 ('k_bowl','The brass bowl',(2,3.2),'fountain',[215,24]),
 ('k_elf','The Mountain Elf',(4.5,1),'person',[395,56,89,331,103,70,274,22,264,17,305,351,382,208,325,204]),
 ('k_fork','The fork',(7,1),'cross',[241,136]),
 ('k_pit','The ice pit',(7,3.2),'pitx',[321,254,276,314,188,366,86,39,240,386,102,140,330,245,43]),
 ('k_pools','The cave of the two pools',(7,5.4),'pondsm',[88,237,250,354,247]),
 ('k_gob','The Goblins',(10,1),'mark',[145,347,29]),
 ('k_kitch',"The Gnome's kitchen",(13,1),'hutr',[106,95,187,179,194,74,345,317,356,97,327,290,267]),
 ('k_min','The Minstrel',(10,5.4),'person',[221,303,316,80]),
 ('k_wor','The hall of worship',(13,5.4),'idol',[198,384,260,370,31,143,33,226,340,108,177,184,295,283,300,111]),
 ('k_tj','The T-junction',(13,7.6),'cross',[137]),
 ('k_dwarf',"The Dwarf's pit",(10.5,7.6),'pitx',[311,376,57]),
 ('k_skull','The skull cavern',(13,9.8),'skull',[125,299,156,99,307,232,279,127,361,261,72]),
 ('k_grL','The grille tunnel',(10.5,9.8),'gate',[266,214,323,165]),
 ('k_grR','The grille and the knob',(15.5,9.8),'gate',[49,234,132,16,120,153,393]),
 ('k_giant',"The Frost Giant's lair",(13,12),'den',[288,243,112,373,12,352,292,93,357,45,182,65,21,159,130]),
 ('k_cross','The crossroads',(13,14.2),'cross',[338,59,2]),
 ('k_t3','The far T-junction',(13,16.4),'cross',[14,148]),
 ('k_door','The locked door',(15.5,16.4),'mark',[368,83,62]),
 ('k_store','The storeroom',(15.5,18.6),'store',[200]),
 ('k_sarc','The sarcophagus chamber',(10.5,16.4),'chamber',[150,52,223,313,139,297,210,60,8,7,34,4,380,123,114,134,116,10,121]),
 ('k_treas',"The Snow Witch's treasure",(8,16.4),'chest',[235,171]),
 ('k_esc','The escape tunnel',(5.5,16.4),'cross',[]),
 ('k_orb','The orb',(3,16.4),'crystal',[61,48,275,117,318,248,28,332,155]),
 ('k_foot','The painted footprints',(5.5,18.6),'path',[388,11,87,220,94,326,107,207]),
 ('k_cask','The iron casket',(3,18.6),'chest',[166,259,73,196,353,203,265,379]),
 ('k_cm','The Cave-man',(3,20.8),'person',[20,141]),
 ('k_brain','The Brain Slayer',(5.5,20.8),'chamber',[365,189,126,309,213,101,344,224,147,396]),
 ('k_dag','The dagger in the door',(8,20.8),'mark',[176,55,6,236,35]),
 ('k_t2','A T-junction',(10.5,20.8),'cross',[285]),
 ('k_shield','The ornate shield',(10.5,23),'mark',[298,183,253,66,294,160,372]),
 ('k_parch','The parchment door',(13,20.8),'mark',[135,230,79,383]),
 ('k_globe',"The Snow Witch's globe",(15.5,20.8),'crystal',[339,216,282,193,84,44,51,336,375,322,304,186,98,262,23,113,15,152,270,291,138,392,40,244,358,3,90,122])]:
    pl(k,nm,*K_(x,y),kd,ss)
# ---------------- the road south
pl('r_kok','The River Kok',3.0,9.4,'river',[104,315,131,289,158])
pl('r_boat',"The Dark Elf's boat",4.8,10.2,'boat',[26,9,227,32,239,173])
pl('r_plain','The Pagan Plain',3.0,11.6,'tent',[180,329,144,272,76,362,233,58])
pl('r_oldman','The old man with the sack',4.8,11.8,'person',[278,69])
pl('r_birds','The Bird-men',3.0,13.4,'fly',[348,256,369])
pl('r_water','The water-hole',4.8,13.6,'pondsm',[18,301,63])
pl('r_morri',"Morri's body",6.6,13.6,'mark',[96])
pl('r_camp','The night camp',6.6,12.0,'camp',[110,399,251,199])
pl('r_stone','Stonebridge',6.6,15.0,'village',[13,211])
pl('r_trolls','The Hill Trolls by the river',8.4,15.0,'beast',[218,296,164])
pl('r_red','The Red River bank',10.0,15.0,'mark',[38,30,367])
pl('r_stump','The hollow tree stump',11.6,14.2,'log',[46,312,394,191,222,242])
pl('r_foot','The footpath into the trees',11.6,12.8,'cross',[119])
pl('r_herb',"The herbalist's hut",10.0,12.0,'hut',[168,341,71,149,209,27,334,390,346])
pl('r_rocks','The stepping-stones',13.2,13.0,'rocks',[205,268,124,381,287,151,360,42,201,280,82,162,364])
pl('r_clear',"The Wild Hill Man's clearing",13.2,14.6,'camp',[50,320])
pl('r_ash','The Elf carving arrows',14.8,12.8,'person',[115,397,100])
pl('r_rope','The rope bridge',14.8,11.2,'bridge',[181,273,142,277])
pl('r_hill','The hill of the Death Hawk',13.2,10.0,'hill',[85,175,238,105,231])
pl('r_bridge2','The rope bridge south',11.6,15.8,'bridge',[385])
pl('r_gorgeW','The mouth of the gorge',11.6,8.8,'cross',[355,377,350,167])
pl('r_tree','The tree-house',10.4,7.6,'bigtree',[252,398,342])
pl('r_barb','The Barbarian',12.0,7.0,'camp',[92,128,374,286,293])
pl('r_cave1','A dark cave',13.6,8.6,'cave',[170,53,246,133,178,324,129,37,306])
pl('r_phoenix','The carved Phoenix rock',13.6,6.6,'statue',[319,269])
pl('r_healer',"The Healer's cave",14.8,5.6,'cave',[75,258,54,343,91,78,359,271,154,5,68,185,333,19,328,206])
pl('r_gend','The end of the gorge',15.6,7.4,'cross',[161,302])
pl('r_fire','Firetop Mountain',16.4,3.2,'hill',[172,284])
pl('r_summit','The summit',16.4,1.8,'sunrise',[217,146,228,400])
POINTS={}
def pt(k,f,x,y): POINTS[k]=f(x,y)
pt('kpL',K_,10.5,14.2); pt('kpR',K_,15.5,14.2)
ROADS=[
 ('',['m_out','m_bridge','m_wolves'],'path'), ('',['m_out','m_round','m_wolves'],'path'), ('',['m_wolves','m_bliz','m_hut','m_yeti','m_aval','m_glac'],'path'),
 # caves
 ('',['k_bowl','k_t1','k_elf','k_fork','k_gob','k_kitch','k_wor','k_tj','k_skull'],'lane'),
 ('',['k_fork','k_pit','k_pools','k_min','k_wor'],'lane'), ('',['k_tj','k_dwarf'],'lane'),
 ('',['k_skull','k_grL','kpL','k_cross'],'lane'), ('',['k_skull','k_giant','k_cross'],'lane'), ('',['k_skull','k_grR','kpR','k_cross'],'lane'),
 ('',['k_cross','k_t3','k_door','k_store'],'lane'), ('',['k_t3','k_sarc','k_treas','k_esc','k_orb','k_cask','k_cm','k_brain','k_dag','k_t2','k_parch','k_globe'],'lane'),
 ('',['k_esc','k_foot','k_cask'],'lane'), ('',['k_t2','k_shield'],'lane'),
 # the road south
 ('',['r_kok','r_boat','r_plain'],'path'), ('',['r_kok','r_plain','r_oldman','r_birds','r_water','r_morri','r_camp','r_stone'],'path'),
 ('',['r_stone','r_trolls','r_red','r_stump','r_rocks','r_ash','r_rope','r_hill','r_gorgeW'],'path'),
 ('',['r_stump','r_foot','r_herb'],'path'), ('',['r_foot','r_rocks'],'path'), ('',['r_rocks','r_clear','r_hill'],'path'), ('',['r_red','r_bridge2','r_gorgeW'],'path'),
 ('',['r_gorgeW','r_tree','r_barb','r_phoenix','r_gend'],'path'), ('',['r_gorgeW','r_cave1'],'path'), ('',['r_phoenix','r_healer'],'path'), ('',['r_healer','r_fire','r_summit'],'path'),
]
LABEL_OFF=26
LABEL_POS={'k_cm':(-16,5,'end'),'k_dag':(0,-18,'middle'),'k_globe':(-30,32,'middle'),'k_brain':(0,32,'middle'),'k_parch':(0,-18,'middle'),'k_treas':(0,-20,'middle'),'r_cave1':(0,32,'middle'),'r_birds':(-16,5,'end'),'r_trolls':(0,-18,'middle'),'k_bowl':(16,5,'start')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
LANDW=17.6; LANDH=16.8
COAST=[(-0.4,-0.4),(LANDW,-0.4),(LANDW,LANDH),(-0.4,LANDH)]
RIVERS=[([(-0.3,8.6),(2.0,8.8),(4.0,9.0),(6.0,9.4),(7.6,10.4)],0.3),([(6.0,16.4),(8.0,15.8),(10.0,15.6),(12.4,15.4),(14.8,15.2),(17.5,15.0)],0.26)]
REGIONS=[('slope',[(-0.3,-0.3),(9.4,-0.3),(9.4,8.4),(-0.3,8.4)]),('grass',[(-0.3,8.4),(9.4,8.4),(9.4,16.7),(-0.3,16.7)]),('hills',[(9.4,5.0),(17.5,5.0),(17.5,16.7),(9.4,16.7)]),('slope',[(15.2,-0.3),(17.5,-0.3),(17.5,5.0),(15.2,5.0)]),('scrub',[(9.4,-0.3),(15.2,-0.3),(15.2,5.0),(9.4,5.0)])]
REGION_LABELS=[('Icefinger Mountains',4.6,0.4,0,'m_out'),('Pagan Plain',2.4,14.8,0,'r_plain'),('Moonstone Hills',16.0,12.4,0,'r_hill')]
EXTENT=[(-0.6,17.9),(31.0,-0.9)]
INSETS=[(18.2,0.1,31.0,17.9,'The Crystal Caves','k_')]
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

# Deathtrap Dungeon: Baron Sukumvit's labyrinth under the hill at Fang, drawn from the book's own directions.
# "The Walk" runs north from the entrance. The first junction sends three sets of footprints west and one east;
# both ways come round to the idol cavern. North of it the tunnel passes the shouting room, the blue light and the
# worm cavern to the junction by the pit; east of the pit a tunnel turns north past the old man's statues and the
# skeleton's room, from which a tunnel runs west to the Goblins' trapdoor, the skull room and the Mirror Demon.
# Stairs climb to the Barbarian's junction; the pit west of it drops to a lower tunnel where Throm walks with you to
# the Cave Trolls, the stalactites and the Dwarf's chamber. From the Dwarf's hidden door the tunnel divides: north
# past the cobwebs and the fountains to the slime and the double door; west past the giant insects and the crippled
# servant to the Medusa, the Leprechauns, the tightrope, the demon-bird chair and the deep pool. Beyond the pool lie
# the Troglodytes' cavern and its river, the old man's basket up to Poison Ivy, the guard dogs, the Pit Fiend, the
# Ninja's marble hall, and the chutes that all drop into the Bloodbeast's room; then the Manticore and the Gnome's door.
TITLE='Deathtrap Dungeon'
STYLE='dungeon'
U=66
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
# --- the entrance and the first level
pl('gate','The entrance',0,20,'gate',['start'])
pl('boxes','The six boxes',0,18.8,'table',[1,270])
pl('j66','The white arrow',0,17.6,'cross',[66])
pl('spore','The spore ball',2.2,17.6,'blob',[119,56,373,215])
pl('bamboo','The bamboo pipe',4.0,16.4,'mark',[13,147])
pl('heat','The burning heat',4.0,15.2,'mark',[182,25,242,48,366])
pl('j197','',4.0,14.0,'cross',[197])
pl('pitrm','The pit behind the door',3.0,14.0,'roomx',[171,156,208])
pl('orcs','The two Orcs',4.0,12.6,'person',[326,91,189,380,257])
pl('c164','The iron door',2.4,12.6,'cross',[164])
pl('spikes','The impaled Barbarian',2.4,11.6,'roomx',[299,126,41,98,105,235,73,226])
pl('j293','',-2.0,17.6,'cross',[293])
pl('bell','The iron bell',-3.6,17.6,'bell',[137,220,61,346])
pl('hob','The fighting Hobgoblins',-5.2,16.0,'person',[362,264,130,51,355,9,158,375,275,231,309,193])
pl('poles','The twelve poles',-3.6,14.6,'poles',[110,58,223,80,246])
pl('cave','The Caveman',-2.0,16.4,'person',[387,114,336])
pl('pack','The spider in the backpack',-2.0,15.5,'mark',[298,304,20])
pl('j279','',-2.0,14.6,'cross',[279,313])
pl('j32','',-2.0,12.6,'cross',[32,83])
pl('idol','The jeweled idol',-2.0,10.8,'idol',[37,351,396,186,260,151,166,240,11,34,140,89,54,261,358,46])
pl('c239','',-2.0,9.2,'cross',[239])
pl('shout','The shouting room',-3.1,9.2,'roomx',[102,133,178,17,251])
pl('blue','The blue light',-2.0,8.1,'light',[344,229])
pl('c107','',-2.0,7.0,'cross',[107])
pl('worms','The worm cavern',-0.9,7.0,'blob',[168,94,174,39,350,111])
pl('j267','',-2.0,5.8,'cross',[267])
pl('grub','The Rock Grub',-3.8,5.8,'person',[352,254,76,317,135])
pl('mirror','The evil mirror',-5.6,5.8,'mirror',[117,329])
pl('pit68','The pit',0.0,5.8,'pitx',[68,271,30,212,160,319,285])
pl('c237','',1.6,5.8,'cross',[237])
pl('statues','The stone garden',0.6,4.7,'roomx',[12,382,144,227,391,195,250,44,85])
pl('c100','The door marked X',1.6,3.6,'mark',[100])
pl('boulder','The rolling boulder',1.6,1.4,'mark',[217,36,7,340])
pl('skel','The skeleton\'s room',0.4,2.5,'roomx',[87,381,331,71,128,233])
pl('trap','The trapdoor',-2.4,2.5,'mark',[35,333])
pl('gobs','The Goblins\' room',-2.4,1.5,'roomx',[124,81,307])
pl('c263','',-4.4,1.5,'cross',[263])
pl('skull','The jeweled skull',-4.4,0.5,'roomx',[153,390,371,273,113,15,204,131,199])
pl('demon','The Mirror Demon',-6.2,1.0,'mirror',[74,265,300,141,72,96,327,8,92])
pl('stairs','The rat-skull stairs',-6.2,-0.4,'stairs',[122,176,384])
pl('hand','The withered hand',-2.4,0.3,'mark',[136])
pl('cell','The one-handed prisoner',-1.4,0.3,'roomx',[210,27])
pl('pipe','The iron pipe',-2.4,-0.7,'mark',[78,301,162,4])
pl('c142','',-2.4,-1.6,'cross',[142,277])
pl('bodies','The two dead Orcs',-2.4,-2.5,'person',[338,123])
pl('barb','The Barbarian',-2.4,-3.4,'person',[282])
pl('paper','The warning paper',-0.6,-3.4,'mark',[388,23,154])
pl('pit22','The deep pit',-4.4,-3.4,'pitx',[22,184,311,149,63,323])
pl('dead','The chamber of the dead',-6.6,-3.4,'roomx',[70,353,325])
# --- with Throm, below the pit
pl('books','The two books',-4.4,-4.6,'mark',[194,52,138,75,397])
pl('trolls','The Cave Trolls',-4.4,-5.8,'person',[369,288,64,115,190,50])
pl('stal','The stalactite cavern',-2.6,-5.8,'blob',[221,374,118,295,206])
pl('dwarf','The Dwarf\'s chamber',-0.8,-5.8,'roomx',[60,179,365,290,191,84,152,121,26,354,55,18,42,202,379,145])
pl('arena','The Arena of Death',0.6,-5.8,'arena',[143,40,347,163,302,363,2,28])
# --- north from the Dwarf's hidden door
pl('j213','',-0.8,-7.0,'cross',[213])
pl('insects','The giant insects',-2.4,-7.0,'roomx',[108,394])
pl('servant','The crippled servant',-4.0,-7.0,'person',[59,341,367,244,38,169,283])
pl('j109','',-5.6,-7.0,'cross',[109])
pl('cobweb','The cobwebbed chamber',-0.8,-8.2,'blob',[14,157,310])
pl('imit','The Imitator door',-1.5,-8.9,'mark',[339,303,236,314])
pl('fount','The cherub fountains',-0.4,-9.4,'fountain',[262,337,173])
pl('stilts','The bamboo stilts',-0.4,-10.4,'mark',[368,165])
pl('slime','The green slime',-0.4,-11.6,'slime',[234,183,207])
pl('j280','',-0.4,-13.0,'cross',[280,386])
pl('c218','The double door',-0.4,-13.9,'mark',[218,345])
pl('warrior','The dead warrior',-1.5,-13.9,'roomx',[65,372])
pl('chute252','A chute',-0.4,-15.0,'chute',[252])
pl('c43','',-7.2,-7.0,'cross',[43])
pl('medusa','The Medusa\'s cage',-8.2,-7.9,'roomx',[200,321,289,216,19,308])
pl('j316','',-7.2,-8.8,'cross',[316])
pl('lep','The Leprechauns',-9.0,-8.8,'person',[296,49,205,306,161])
pl('chute29','A chute',-10.2,-8.8,'chute',[29])
pl('c241','The velvet curtain',-7.2,-10.0,'mark',[241])
pl('rope','The tightrope',-8.4,-10.0,'chasm',[393,274,238,359])
pl('chute291','A chute',-7.2,-11.4,'chute',[291])
pl('chair','The demon-bird chair',-5.6,-8.2,'chair',[24,324,79,106,383,256])
pl('pool','The deep pool',-5.6,-9.4,'poolx',[188,155,224,322])
pl('wet','Beyond the pool',-5.6,-10.4,'mark',[378,112,209])
pl('girl','The crying girl',-5.6,-11.3,'person',[356,170,281,399])
pl('grille','The iron grille',-5.6,-12.2,'mark',[192,120,228,150,33])
pl('chest','The chest on the shelf',-4.6,-13.0,'roomx',[292,93,284,57,198,398])
pl('trogs','The Troglodytes',-5.6,-13.9,'blob',[230,88,343,268,5,185,395,259,385])
pl('river','The underground river',-5.6,-15.0,'river',[318,47,335,67,146,219,101,10])
pl('door86','The locked door',-5.6,-16.0,'mark',[276,86])
pl('basket','The old man\'s basket',-4.2,-16.0,'mark',[187])
pl('ivy','Poison Ivy\'s room',-4.2,-17.1,'roomx',[360,297,328,125,69,139,211,99,266,201])
pl('dogs','The guard dogs',-2.8,-17.1,'person',[305,148,253,175])
pl('wall','The high wall',-1.6,-17.1,'mark',[315])
pl('fiend','The Pit Fiend',-1.6,-18.4,'arena',[129,245,349,167,203,361,82,377,258,95])
pl('nowep','No weapons beyond this point',-1.6,-19.7,'mark',[248,214,389])
pl('ninja','The marble hall',-1.6,-21.0,'hallx',[181,312,45,232,286,320,330,269,127])
pl('blood','The Bloodbeast',-4.4,-22.2,'poolx',[90,172,357,180,53,272,255,370,104,342,159,294,334,348,225,21,97,116,332,278])
pl('manti','The Manticore',-4.4,-23.6,'hallx',[134,222,247,196,6])
pl('gnome','Igbut the Gnome',-4.4,-24.8,'roomx',[364,31,376,3,62,16,392,177,287,132,249,243,103,77])
pl('exit','Daylight: Baron Sukumvit',-4.4,-26.0,'mark',[400])
ROADS=[
 ('',['gate','boxes','j66'],'lane'),
 ('',['j66','spore','sp1','bamboo','heat','j197','orcs','c164','j32'],'lane'),
 ('',['j197','pitrm'],'door'), ('',['c164','spikes'],'door'),
 ('',['j66','j293','bell','be1','hob','ho1','poles','j279'],'lane'),
 ('',['j293','cave','pack','j279','j32','idol','c239','blue','c107','j267'],'lane'),
 ('',['c239','shout'],'door'), ('',['c107','worms'],'door'),
 ('',['j267','grub','mirror'],'lane'),
 ('',['j267','pit68','c237','c100','boulder'],'lane'),
 ('',['c237','st1','statues'],'door'), ('',['c100','skel'],'door'), ('',['boulder','skel'],'door'),
 ('',['skel','trap'],'lane'), ('',['trap','gobs'],'door'),
 ('',['gobs','c263','skull'],'lane'), ('',['c263','de1','demon'],'lane'),
 ('',['demon','stairs','sw1','c142'],'lane'),
 ('',['gobs','hand','pipe','c142','bodies','barb'],'lane'), ('',['hand','cell'],'door'),
 ('',['barb','paper'],'lane'), ('',['barb','pit22','dead'],'lane'),
 ('',['pit22','books','trolls','stal','dwarf','arena'],'lane'),
 ('',['dwarf','j213','cobweb'],'lane'),
 ('',['j213','insects','servant','j109','c43'],'lane'),
 ('',['cobweb','imit'],'door'), ('',['cobweb','fount','stilts','slime','j280','c218','chute252'],'lane'), ('',['c218','warrior'],'door'), ('',['imit','fount'],'door'),
 ('',['c43','medusa'],'door'), ('',['c43','j316','lep','chute29'],'lane'), ('',['j316','c241','chute291'],'lane'), ('',['c241','rope'],'door'),
 ('',['j109','chair','pool'],'lane'), ('',['pool','wet','girl','grille','gr1','trogs','river','door86'],'lane'), ('',['gr1','chest'],'door'),
 ('',['door86','basket','b1','j280'],'lane'), ('',['basket','ivy'],'stair'),
 ('',['ivy','dogs','wall','fiend','nowep','ninja'],'lane'),
 ('',['blood','manti','gnome','exit'],'lane'),
]
POINTS={'sp1':(4.0,17.6),'be1':(-5.2,17.6),'ho1':(-5.2,14.6),'st1':(1.6,4.7),'de1':(-6.2,1.5),'sw1':(-6.2,-1.6),'gr1':(-5.6,-13.0),'b1':(-0.4,-16.0)}
LABEL_OFF=26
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
    miss=[s for s in S['sections'] if s not in seen]
    if miss: print('UNPLACED',miss)
    return secs

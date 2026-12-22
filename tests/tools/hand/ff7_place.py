# Island of the Lizard King: Fire Island, drawn from the book's own directions.
# Mungo's boat puts in at a small inlet at the island's eastern tip, between two coves (left: the beach with the
# ruined stone hut; right: the Pirates' beach). Goat-tracks climb the cliffs; from the top you head west into the
# jungle (Headhunters, the old thief's tree platform, the glowing crystal, the Pygmies; smoke and drums to the
# south-west, the volcano far to the north-west), then the black marsh, the gorge running west between two hills,
# a grassy plain with a pond, and a river running south-east. Upriver (north-west) are the mud huts on the left bank
# and, a hundred metres beyond, the slave mines. Further up, the river narrows; from the right bank you walk north-west
# to the sleeping volcano and its Shaman. From the volcano the prison colony lies south-east: a ravine you follow east
# to a stone arch, sand and rock, scrubland, and a green valley with the stone fort. The old thief's charcoal map
# (volcano, prison colony, gold mine, "you are here" in that order from west to east) agrees.
# The mines and the fort's insides are drawn as two plans below the island.
TITLE='Fire Island'
STYLE='island'
U=58
PAD=0.6
P={}
def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)
# --- the eastern tip and its coves
pl('boat',"Mungo's boat",42.15,7.4,'boat',['start',1])
pl('coveR',"The Pirates' beach",39.6,5.2,'chest',[33,340,61,165,398])
pl('covel',"The crab's beach",39.6,9.7,'crab',[24,211,182,366])
pl('quick','Quicksand',38.9,10.9,'quick',[307])
pl('hutb','The ruined stone hut',38.1,10.1,'ruin',[198,267,354,238])
pl('cliff','The cliff top',37.0,7.3,'camp',[152,200])
# --- the jungle
pl('jung1','Edge of the jungle',35.8,6.9,'cross',[391])
pl('gtree','The great tree',35.0,5.7,'bigtree',[53,256,132])
pl('hh1','Three Headhunters',34.5,7.6,'person',[81])
pl('tall','The tall tree',33.6,8.1,'bigtree',[177])
pl('skel','A skeleton',33.1,5.6,'skull',[12])
pl('plat',"The old thief's platform",32.1,4.9,'platform',[105,286,117,46,149,90,69,349])
pl('dfly','The Giant Dragonfly',31.2,5.8,'fly',[375])
pl('fung','The fungus',30.5,6.6,'fungus',[221,385,290,143,110])
pl('cryst','The glowing crystal',29.8,7.3,'crystal',[224,232,370])
pl('pyg','The Pygmies',28.9,7.9,'person',[71,276,243,206,327,126,137,359,373,86,18,295,96])
pl('drums','Drums',32.5,8.9,'cross',[229])
pl('vill',"The Headhunters' village",31.8,11.1,'village',[337,171,215,302,331,76,66,250])
pl('log','The hollow log',32.9,10.1,'log',[102,16,380,313])
pl('chase','The narrow path',31.6,9.5,'person',[169,261,187,377,174])
pl('sama',"Sama's charm",30.4,10.2,'mark',[323])
pl('jw','Hacking west',29.6,9.1,'cross',[113])
# --- the marsh
pl('marsh0','Edge of the marsh',27.8,8.4,'cross',[7])
pl('hopper','The Marsh Hopper',26.8,7.8,'person',[317])
pl('hop2','Turning south',26.6,9.1,'cross',[58])
pl('hydra','The Hydra',25.8,9.9,'beast',[235,272,29,209,344])
pl('wsnake','The Water-Snake',24.8,9.6,'beast',[389])
pl('slime','The Slime Sucker',25.8,7.5,'beast',[158,394,191,202,122])
pl('leech','Giant Leeches',24.8,8.1,'mark',[37])
pl('mudp','The muddy plain',24.0,8.85,'cross',[280,49])
# --- the hills and the gorge
pl('gmouth','Into the gorge',23.0,9.1,'cross',[362])
pl('slide','Landslide',21.9,9.25,'slide',[40,107,210,336,245,253])
pl('words','Carved boulder',20.75,9.25,'boulder',[382,35])
pl('foot','Footprints',19.6,9.25,'mark',[119,41,281])
pl('glz','Giant Lizard',18.45,9.25,'beast',[325])
pl('gend','Gorge widens',17.3,9.2,'cross',[196])
pl('hill','The hillside',22.4,8.1,'cross',[194])
pl('hill2','The scree slope',21.2,7.85,'cross',[83])
pl('hollow',"The Rattlesnake's hollow",20.05,8.2,'hole',[334,145,55,264,124,156,364,357,5,292])
# --- the grassy plain and the river
pl('pond','The pond',16.8,10.6,'pond',[128,248,351,339,73,217,396,134,21,92,259,26,94,297,311])
pl('pig','The wild pig',16.0,9.6,'pig',[222,342,115,219,167])
pl('r170','The river bank',14.9,10.0,'raft',[170,88,179,305,99,288])
pl('croc','The Crocodile',13.7,9.7,'croc',[387,9,204,31])
pl('pris','The delirious prisoner',12.7,9.1,'person',[390,87,130])
pl('huts','The mud huts and the mines',10.6,9.1,'hutsmine',[14,63,270,329,241,43,309,163,368,189,284,201])
pl('landing','The raft',11.8,8.4,'raftm',[363])
pl('rocks','Rocks in the river',11.0,7.6,'rocks',[228,236,103,15,316])
pl('elem','The Water Elemental',10.3,6.7,'whirl',[379,181,230,257,300,234])
pl('bank150','Ashore, exhausted',11.2,6.1,'shore',[150,104,159])
pl('camp','Camp between two rocks',12.2,5.4,'camp',[197,186,148,80,13,381,118])
pl('rbank','The right bank',12.8,7.8,'cross',[376])
pl('bush','The raspberry bush',14.1,6.9,'bush',[100,352,160,52,141])
pl('sack','The sack in the tree',14.6,5.6,'sack',[399,282,116,247])
pl('bushes','Night among bushes',14.3,4.4,'camp',[27])
pl('dawn','Morning',13.1,4.6,'sunrise',[388,348])
pl('pool212','The rain-water pool',12.2,3.9,'pondsm',[212,72])
# --- the volcano
pl('troll','The Hill Troll',11.0,3.5,'beast',[30])
pl('gull','The dead seagull',9.8,3.2,'gull',[65,89,365])
pl('p269','The painted rocks',8.6,2.95,'cross',[269])
pl('cave',"The Cave Woman's cave",8.3,4.2,'cave',[59,108,255,79,332,97,17])
pl('foot303','Foot of the volcano',7.4,3.1,'cross',[303])
pl('sulph','The sulphur pool',6.6,1.5,'sulph',[355,48,56,304,20])
pl('circle','The stone circle',5.6,3.0,'stones',[178,306,277,263,233])
pl('shaman','The Shaman',4.3,4.0,'shaman',[249,176,129,157,324,225,208,301,199,397,237,2,358,326,75,155,131,151,67,125,183,64,283,220,98,369,335,93,320,214])
# --- south-east to the prison colony
pl('arch','The stone arch',6.4,5.75,'arch',[168,127,193,120,62,240,287,328,338,374,252])
pl('styr','The Styracosaurus',7.2,6.9,'beast',[139,95,133])
pl('bush218','The thorny bush',7.6,7.9,'bush',[218,146,258])
pl('seaman','The dead seaman',7.9,8.9,'skull',[291,330])
pl('overlook','The girl and her Tiger',8.0,9.9,'tiger',[350,106,190,242,142,205,343])
pl('copse','The copse',8.2,10.8,'copse',[279])
pl('battle','The battle before the fort',8.4,11.9,'fortbattle',[185,308,42,341,254])
# --- plan of the slave mines (below the island)
MY=16.3
pl('m_j1','Entrance junction',3.0,MY+1.6,'cross',[147,44])
pl('m_274','Ladder shaft',1.3,MY+1.6,'shaft',[274,47])
pl('m_j2','A junction',4.7,MY+1.6,'cross',[28,4])
pl('m_cart','Hand-cart, bore-hole',6.4,MY+1.6,'cart',[101,10,34,361])
pl('m_j3','Far junction',8.1,MY+1.6,'cross',[321,135,57])
pl('m_19','Shaft without a ladder',8.1,MY+0.55,'shaft',[19,392,246])
pl('m_gran','The Grannits',8.1,MY+2.7,'beast',[39,25,85,60,239,112,207,371,192])
pl('m_j4','Old workings',4.7,MY,'cross',[226,213,172,378])
pl('m_j5','Narrow junction',3.0,MY,'cross',[68])
pl('m_278','A dead end',1.5,MY,'mark',[278])
pl('m_coll','Fallen ceiling',3.0,MY+0.75,'slide',[70,345,175])
pl('m_383','A narrow tunnel',6.0,MY,'mark',[383,140,310])
pl('m_bore','The bore-hole',6.9,MY-0.55,'mark',[298])
pl('m_bot','Foot of the ladder',1.3,MY+3.3,'shaft',[315])
pl('m_tun','Footsteps behind you',2.9,MY+3.3,'person',[78,347,154,184,38,319,51,23])
pl('m_ch','The Dwarfs\' chamber',4.6,MY+3.3,'chamber',[223,3])
pl('m_dis','In disguise',6.2,MY+3.3,'person',[161,74,262,386])
pl('m_orc','Orc Guards',7.9,MY+3.3,'chamber',[114,265,138,11,121,251,293,32])
# --- plan of the prison fort
FX=11.4
pl('f_court','Inner courtyard',FX+2.6,MY+3.1,'court',[109,299])
pl('f_268','Corridor of cells',FX+0.9,MY+2.2,'cross',[268])
pl('f_cell','The old man\'s cell',FX+0.9,MY+1.2,'cellx',[166,294,318,372])
pl('f_door','Locked wooden door',FX+2.0,MY+1.6,'doorx',[227,273,162,50,356,266])
pl('f_tort','The torture chamber',FX+2.0,MY+0.6,'tortx',[395,136,275])
pl('f_store','The storeroom',FX+3.1,MY+0.0,'storex',[312,231,6])
pl('f_lab','The laboratory',FX+4.3,MY+0.0,'labx',[353,360,77,289,144,45,91,173,393,216])
pl('f_180','A corridor',FX+5.3,MY+0.6,'cross',[180])
pl('f_84','Corridor',FX+4.2,MY+2.2,'cross',[84])
pl('f_jail','The Jailer\'s room',FX+4.2,MY+1.3,'jailx',[195,333,164,285,322,367])
pl('f_stair','Spiral staircase',FX+5.3,MY+1.7,'stairs',[8])
pl('f_top','The battlements',FX+6.4,MY+1.7,'battlem',[82,203,314,36,111,296,271,22,123,346,153,188,384,54,244,260,400])
ROADS=[
 ('',['coveR','boat','covel'],'path'), ('',['covel','quick'],'path'),
 ('',['covel','hutb','cliff'],'path'), ('',['coveR','cliff'],'path'),
 ('',['cliff','jung1','hh1','tall','skel','plat','dfly','fung','cryst','pyg','marsh0'],'path'),
 ('',['jung1','gtree','hh1'],'path'),
 ('',['tall','drums','chase','jw','marsh0'],'path'), ('',['drums','vill'],'path'), ('',['vill','log','chase'],'path'), ('',['vill','sama','jw'],'path'),
 ('',['marsh0','hopper','hop2','hydra','wsnake','mudp'],'path'), ('',['marsh0','slime','leech','mudp'],'path'), ('',['hopper','slime'],'path'), ('',['hop2','leech'],'path'),
 ('',['mudp','gmouth','slide','words','foot','glz','gend','pig','r170'],'path'),
 ('',['gmouth','hill','hill2','hollow','foot'],'path'), ('',['hill','words'],'path'),
 ('',['gend','pond','pig'],'path'),
 ('',['r170','croc','pris','landing'],'raft'), ('',['landing','huts'],'path'),
 ('',['landing','rocks','elem'],'raft'), ('',['elem','bank150','camp','dawn','pool212'],'path'),
 ('',['landing','rbank','bush','sack','bushes','dawn'],'path'),
 ('',['pool212','troll','gull','p269','foot303','circle','shaman'],'path'), ('',['p269','cave'],'path'), ('',['foot303','sulph','circle'],'path'),
 ('',['shaman','arch','styr','bush218','seaman','overlook','copse','battle'],'path'),
 # the mines
 ('',['m_274','m_j1','m_j2','m_cart','m_j3'],'lane'), ('',['m_j1','mouth'],'lane'), ('',['m_j3','m_19'],'lane'), ('',['m_j3','m_gran'],'lane'),
 ('',['m_j2','m_j4'],'lane'), ('',['m_j4','m_j5','m_278'],'lane'), ('',['m_j5','m_coll'],'lane'), ('',['m_j4','m_383'],'lane'),
 ('',['m_cart','bh4','bh3','m_bore'],'bore'),
 ('',['m_274','m_bot'],'stair'), ('',['m_bot','m_tun','m_ch','m_dis','m_orc'],'lane'),
 # the fort
 ('',['f_court','f_268','f_cell'],'lane'), ('',['f_268','f_door','f_tort','f_store','f_lab','f_180','f_stair'],'lane'),
 ('',['f_court','f_84','f_jail'],'lane'), ('',['f_84','f_stair'],'lane'), ('',['f_stair','f_top'],'stair'),
]
POINTS={'mouth':(3.0,MY+2.45),'bh3':(7.3,MY-0.2),'bh4':(7.25,MY+0.9)}
LABEL_OFF=24
LABEL_POS={'glz':(0,28,'middle'),'foot':(0,-20,'middle'),'words':(0,30,'middle'),'slide':(0,-22,'middle'),'gend':(-12,-20,'end'),'gmouth':(4,30,'middle'),'f_court':(0,-28,'middle'),'f_cell':(0,36,'middle'),'f_268':(0,26,'middle'),'f_door':(18,6,'start'),'f_tort':(0,-24,'middle'),'f_store':(0,34,'middle'),'f_lab':(0,-24,'middle'),'f_180':(14,-8,'start'),'f_84':(14,20,'start'),'f_jail':(0,-26,'middle'),'f_stair':(0,30,'middle'),'f_top':(0,-48,'middle'),'camp':(18,8,'start'),'dawn':(16,-10,'start'),'bank150':(16,16,'start'),'pris':(18,16,'start'),'landing':(-16,-8,'end'),'huts':(-18,42,'middle'),'croc':(20,14,'start'),'r170':(8,32,'middle'),'m_bot':(16,24,'start'),'m_tun':(0,-12,'middle'),'m_j5':(-10,-12,'end'),'m_j4':(12,-12,'start'),'m_278':(0,26,'middle')}
def _mx(x): return round(1.0+(x-1.0)*1.6,3)
def _my(y): return round(MY+(y-MY)*1.3,3)
def _fx(x): return round(FX0+(x-FX)*1.55,3)
FX0=16.0
for k,v in list(P.items()):
    if k.startswith('m_'): P[k]=(v[0],_mx(v[1]),_my(v[2]),v[3],v[4])
    if k.startswith('f_'): P[k]=(v[0],_fx(v[1]),_my(v[2]),v[3],v[4])
POINTS={k:(_mx(x),_my(y)) for k,(x,y) in POINTS.items()}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
# the coast, west to east along the north shore and back along the south
COAST=[(0.9,3.4),(1.4,1.8),(2.6,0.8),(4.4,0.45),(6.4,0.8),(8.4,0.55),(10.4,1.1),(12.6,0.85),(14.8,1.5),(17.0,1.2),(19.4,1.9),(21.8,1.6),
 (25.4,2.3),(27.8,2.1),(30.2,2.8),(32.6,2.7),(34.800000000000004,3.4),(36.6,3.6),(38.0,4.15),(38.800000000000004,4.45),(40.2,4.35),(41.2,4.9),(40.800000000000004,5.9),(41.6,6.6),(42.9,6.85),(41.25,7.2),(41.25,7.6),
 (42.9,7.95),(41.6,8.6),(40.900000000000006,9.3),(41.2,10.3),(40.400000000000006,10.9),(39.1,11.4),(37.6,11.8),(35.800000000000004,12.4),(34.0,12.2),(32.1,12.8),(30.099999999999998,12.6),
 (28.0,13.1),(25.8,12.7),(23.599999999999998,13.1),(20.2,12.7),(18.2,13.1),(16.4,13.6),(15.4,13.1),(13.6,12.8),(11.6,13.2),(9.4,13.0),(7.2,13.4),(5.0,12.8),(3.2,12.9),(2.0,11.8),
 (1.3,10.2),(1.0,8.5),(0.6,6.8),(0.95,5.0)]
RIVERS=[([(9.0,4.85),(9.7,5.8),(10.3,6.7),(11.0,7.6),(11.8,8.4),(12.7,9.1),(13.7,9.7),(14.7,10.35),(15.3,11.3),(15.6,12.4),(15.8,13.7)],0.24)]
RAVINES=[[(3.5,5.75),(4.3,5.65),(5.0,5.85),(5.7,5.7),(6.4,5.8),(7.1,5.7),(7.8,5.9)]]
VOLCANO=(3.3,2.3,1.45)
HOME=(43.15,6.3)
SERPENT=(34.0,16.6)
REGIONS=[
 ('sand',[(38.2,4.6),(40.800000000000004,5.0),(40.400000000000006,6.1),(38.2,6.0)]),
 ('sand',[(37.400000000000006,9.4),(40.800000000000004,9.4),(40.800000000000004,10.6),(38.6,11.4),(37.2,10.9)]),
 ('marsh',[(23.8,7.0),(28.099999999999998,6.9),(28.4,10.4),(24.2,10.6),(23.599999999999998,9.4)]),
 ('hills',[(17.0,6.8),(23.599999999999998,6.8),(23.599999999999998,8.75),(17.0,8.75)]),
 ('hills',[(17.0,9.7),(23.599999999999998,9.7),(23.599999999999998,11.4),(17.0,11.4)]),
 ('grass',[(14.6,8.7),(17.0,8.7),(17.0,12.2),(14.8,12.2)]),
 ('jungle',[(28.2,3.0),(36.6,4.0),(36.400000000000006,6.5),(37.2,8.2),(36.800000000000004,11.6),(28.4,12.6),(28.2,9.0)]),
 ('valley',[(5.6,9.4),(9.8,9.4),(10.0,12.8),(5.4,12.8)]),
 ('scrub',[(3.6,5.3),(9.0,5.3),(9.4,9.4),(3.8,9.4)]),
 ('slope',[(1.2,0.6),(8.0,0.6),(8.2,5.2),(1.2,5.2)]),
 ('hills',[(0.9,5.2),(3.8,5.3),(5.4,12.8),(1.0,12.0)]),
 ('woods',[(8.4,0.8),(28.2,2.4),(28.2,6.9),(23.599999999999998,6.9),(17.0,6.8),(14.6,8.6),(11.0,7.1),(9.2,4.6)]),
 ('grass',[(10.0,9.4),(14.6,10.4),(14.8,13.2),(10.0,13.2)]),
 ('jungle',[(17.0,11.5),(28.4,10.6),(28.4,13.2),(17.0,13.2)]),
]
REGION_LABELS=[('The Jungle',33.6,3.75,-3,'jung1'),('The Black Marsh',26.0,10.95,0,'marsh0'),('The Hills',19.4,7.2,0,'gmouth'),('The Grassy Plain',15.6,11.9,-82,'gend'),
 ('The Sleeping Volcano',3.4,5.2,0,'foot303'),('Green Valley',6.2,11.5,0,'overlook'),('Sand and Rock',4.6,8.2,-74,'styr'),('Wooded Hills',18.0,4.0,0,'sack')]
EXTENT=[(0.5,MY+5.9)]
INSETS=[(0.5,MY-1.9,14.6,MY+5.15,'Plan of the Slave Mines','m_'),(15.2,MY-1.2,27.6,MY+5.15,'Plan of the Prison Fort','f_')]
FORT=(16.5,MY-0.45,25.9,MY+4.75)
MINE_MOUTH='mouth'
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

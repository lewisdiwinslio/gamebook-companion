# the roads, streets, sea lanes and passages of Avenger!
ROADS=[
 # the Endless Sea and the coast
 ('',['temple','pirates'],'sail'),('',['pirates','grave'],'path'),('',['pirates','oars'],'path'),('',['grave','oars'],'path'),('',['oars','doom'],'sail'),
 # the road from Doomover to Mortavalon, and the wilderness north of it
 ('',['doom','feet'],'road'),('',['feet','carav'],'road'),('',['carav','cobra'],'road'),('',['cobra','mort'],'road'),
 ('',['carav','river'],'path'),('',['river','cobra'],'path'),('',['cobra','cave'],'path'),('',['master','cave'],'bore'),
 ('',['feet','wild'],'path'),('',['wild','cobra'],'path'),('',['wild','w1','w2','swales'],'path'),
 # Mortavalon's streets; the track north to the Causeway; the wastelands to Fiendil
 ('',['mort','master'],'lane'),('',['mort','kwon'],'lane'),('',['kwon','causew'],'road'),('',['kwon','fgate'],'road'),
 ('',['swales','blind'],'path'),('',['blind','fgate'],'path'),
 # Fiendil: Dreamer's Saunter, Wheel Way, the alley and the north gate; the river path outside the walls
 ('',['fgate','volunt'],'lane'),('',['volunt','wheel'],'lane'),('',['volunt','alley'],'lane'),('',['alley','fnorth'],'lane'),('',['wheel','fnorth'],'lane'),
 ('',['fnorth','efreet'],'road'),('',['fgate','r1','efreet'],'path'),
 # the Mountains of Vision
 ('',['efreet','causew'],'path'),('',['efreet','pass'],'path'),('',['pass','gwal'],'path'),('',['gwal','togawa'],'path'),('',['pass','hut'],'path'),('',['pass','fiendil_road'],'path'),
 # beyond the mountains
 ('',['hut','fens'],'path'),('',['fens','ional'],'path'),('',['ional','porp'],'sail'),('',['porp','shack'],'sail'),
 ('',['hut','s1','s2','druath'],'path'),('',['hut','n1','farsnow'],'path'),
 # Doomover
 ('',['d_obs','d_sanct'],'lane'),('',['d_sanct','d_beatan'],'lane'),('',['d_beatan','d_seer'],'lane'),('',['d_obs','d_barr'],'lane'),
 ('',['d_obs','d_market'],'lane'),('',['d_market','d_tav'],'lane'),('',['d_market','d_mon'],'lane'),('',['d_mon','d_webs'],'lane'),('',['d_barr','d_gate'],'lane'),('',['d_tav','d_gate'],'lane'),
 # the arena of Mortavalon
 ('',['a_plat','a_grass'],'path'),('',['a_plat','a_ice'],'path'),('',['a_grass','a_ice'],'path'),('',['a_grass','a_swamp'],'path'),('',['a_swamp','a_desert'],'path'),
 ('',['a_swamp','a_moat'],'path'),('',['a_desert','a_moat'],'path'),('',['a_moat','a_castle'],'path'),('',['a_ice','a_castle'],'path'),('',['a_castle','a_tower'],'stair'),
 # Quench-heart Keep
 ('',['q_gate','q_bail'],'lane'),('',['q_gate','q_hide'],'path'),('',['q_grille','q_hide'],'path'),('',['q_hide','q_moat'],'path'),('',['q_moat','q_bail'],'path'),('',['q_moat','q_derel'],'path'),
 ('',['q_bail','q_parl'],'door'),('',['q_bail','q_inner'],'door'),('',['q_derel','q_inner'],'stair'),('',['q_inner','q_hall'],'door'),('',['q_inner','q_stair'],'door'),('',['q_hall','q_stair'],'lane'),
 ('',['q_grille','q_cavern'],'bore'),('',['q_cavern','q_tort'],'bore'),('',['q_tort','q_hall'],'stair'),
 ('',['q_stair','q_roof'],'stair'),('',['q_inner','q_roof'],'stair'),('',['q_roof','q_doom'],'lane'),('',['q_roof','q_mantis'],'lane'),('',['q_roof','q_whirl'],'lane'),
]
# the Keep's roof is a box of its own: its stairs and walls are reached from the Keep, so those moves are dotted
JUMP=[{'a_castle','wheel'}]
# the only crossing the book makes: the wilderness route north of Mortavalon crosses the track north to the Causeway (341)
CROSS_OK=[(('w2','swales'),('kwon','causew'))]

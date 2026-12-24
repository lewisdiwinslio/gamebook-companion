# Assassin!: the western Manmarch from Ulrik's Haven to Tor, the Sea of the Star and the Goblin's Teeth Mountains, and
# the Island of Plenty and the Island of Tranquil Dreams in the Endless Sea. Laid out from the book's own directions:
# Quench-heart Keep beneath the Goblin's Teeth (Avenger! places it north of the Sea of the Star); the sea to the south of
# the Keep, Druath Glennan round the Keep from it; the far side of the mountains looks west to the valley of the Crow;
# the barrow-hill above the River Flatwater, which runs up from the sea; the rough way south-west and the open way west
# both come to Harith on the Crow, which flows west to the Endless Sea; Ulrik's Haven north-west on the coast, Wargrave
# Abbas west; the Winged Serpent runs south past Doomover and up the River Greybones to Tor, then over the sea to Lemné
# on the Island of Plenty, where the road forks to the palace in the mountains and the village; Jikkyu's army masses in
# the south beyond Kanokura, and Iga, the southern port, faces the Island of Tranquil Dreams.
QO=(51.4,-13.4)   # Quench-heart Keep (as in Avenger!)
GO=(51.4,6.2)     # the goblin caves
HO=(75.0,-13.4)   # Harith
DO=(75.0,-3.0)    # Druath Glennan
SO=(75.0,6.2)     # beneath the Sea of the Star
PO=(75.0,15.4)    # Kiyamo's guest house
_Q={'q_roof':(12.2,5.0),'q_stair':(12.2,7.8),'q_hall':(10.4,9.6),'q_wall':(16.6,6.6),'q_tort':(5.6,15.4),'q_cavern':(2.0,16.6),'q_grille':(8.2,15.6),'q_moat':(19.8,9.0)}
_G={'g_drop':(1.8,1.6),'g_hall':(6.6,1.4),'g_rock':(3.6,5.0),'g_door':(9.4,6.2),'g_main':(9.4,9.6),'g_riders':(3.4,11.2),'g_ooze':(13.4,9.4),
    'g_king':(19.0,12.0),'g_flight':(14.6,4.6),'g_terror':(19.0,3.8),'g_out':(21.4,1.0)}
_H={'h_gate':(2.0,6.8),'h_witch':(6.4,4.0),'h_cellar':(11.2,4.4),'h_nil':(14.0,7.2)}
_D={'d_inn':(3.0,4.2),'d_road':(8.4,3.4),'d_wall':(8.4,1.0),'d_harb':(13.4,6.4)}
_S={'s_coral':(3.8,5.4),'s_whale':(8.6,2.6),'s_clam':(13.2,5.6)}
_P={'p_dine':(2.6,2.0),'p_bed':(3.0,6.2),'p_first':(7.4,4.6),'p_roof':(12.4,2.0),'p_front':(15.6,5.0),'p_duel':(12.6,8.2),'p_court':(7.6,9.2)}
C={
 'mount':(35.0,-11.0),'g_out_m':(0,0),
 'knoll':(35.4,-4.4),'whirl':(38.6,1.6),'shore':(33.2,5.8),'flat':(31.4,0.6),
 'barrow':(26.4,1.8),'wood':(24.4,4.4),'brig':(21.6,8.8),'grass':(20.4,1.2),
 'ulrik':(12.8,-6.4),'sack':(5.6,17.2),'wgate':(11.4,10.0),'torre':(12.8,11.4),
 'tor':(16.8,21.0),'lemne':(13.2,29.6),'village':(12.6,32.2),'glade':(10.6,33.8),'cave':(9.4,35.0),'palace':(15.6,33.0),'camp':(18.2,35.6),
 'home':(5.0,41.0),
}
del C['g_out_m']
for O,M in ((QO,_Q),(GO,_G),(HO,_H),(DO,_D),(SO,_S),(PO,_P)):
    for k,(x,y) in M.items(): C[k]=(round(x+O[0],2),round(y+O[1],2))
POINTS={}
def L(o,*pts): return tuple(round(v+(o[0] if i%2==0 else o[1]),2) for i,v in enumerate(pts))
SHAPES={
 'q_':[('moat',)+L(QO,4.6,0.6,20.0,14.2),('wall',)+L(QO,5.4,1.4,19.2,13.4),('wall',)+L(QO,7.4,2.2,17.6,11.2),('keep',)+L(QO,8.6,2.4,15.8,10.6),
       ('hline',)+L(QO,8.6,6.6,15.8,6.6),('box',)+L(QO,0.6,14.2,7.4,17.6)],
}

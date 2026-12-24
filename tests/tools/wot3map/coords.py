# Usurper!: the Manmarch from Doomover and Tor east to Irsmuncast nigh Edge on the Rift, laid out from the book's own map of
# Orb and its directions: you swim ashore a few miles south of Doomover; Aiguchi heads off towards Doomover and the Ring of
# Vasch-Ro lies beyond the next rise; the downs south of Mortavalon; south-east along the Barrow Swales within sight of the
# Spires of Foreshadowing on the Greenblood; the hills; east to the Fortune river; the cairn above the Greenblood valley;
# the Mountains of Horn to the south; the Rift, the Bowels of Orb, to the east, with Irsmuncast at its edge. From Tor up
# the Greybones: the highway east into the Valley of the Lich-Kings; north to the Forest of Arkadan; out to the river and
# the Palisade of Thorns; the corn and the Slave Fields, with the Walls of Shadow to the south; north to the canyon below
# the mountains; past Greydawn and north by the Mountains of Horn to the Rift. The Island of Plenty and the Island of
# Tranquil Dreams lie far to the south-west. Plans beside the map: the Ring of Vasch-Ro, Irsmuncast, beneath the Palace,
# and the spirit plane.
RO=(46.4,-1.6)   # the Ring of Vasch-Ro
IO=(68.4,-1.6)   # Irsmuncast nigh Edge
DO=(68.4,14.2)   # beneath the Palace, and the Palace
SO=(46.4,14.2)   # the spirit plane
_R={'r_vic':(1.8,7.0),'r_north':(5.6,1.8),'r_ne':(7.6,4.4),'r_cross':(10.0,7.0),'r_se':(6.6,10.4),'r_mound':(11.4,11.6),'r_tomb':(16.0,12.4),
    'r_quarry':(12.4,2.0),'r_victor':(18.4,7.0)}
_I={'i_green':(3.6,7.0),'i_north':(5.0,2.6),'i_cross':(5.0,11.4),'i_hostel':(9.0,12.8),'i_kwon':(13.6,7.0),'i_flame':(12.0,1.8),'i_merch':(16.6,2.2),
    'i_time':(19.2,6.8),'i_dama':(17.0,12.0),'i_beasts':(12.6,12.2),'i_cem':(19.4,10.0)}
_D={'d_tomb':(4.0,3.0),'d_trolls':(9.0,3.0),'d_tunnel':(13.4,3.2),'d_pit':(15.6,8.4),'d_circ':(18.4,5.4),'d_study':(9.4,9.6),'d_throne':(9.4,14.0),'d_tower':(16.6,14.0)}
_S={'s_wind':(5.0,5.0),'s_gate':(14.0,3.2),'s_left':(14.0,8.4)}
C={
 'home':(6.0,42.2),'lemne':(8.0,33.0),'kiyamo':(10.6,35.6),
 'shore':(6.8,12.4),'aig':(10.6,11.0),'downs':(15.2,5.0),'swales':(19.4,8.2),'hills':(24.2,7.6),'copse':(26.8,5.0),'fortune':(29.6,3.4),
 'cairn':(32.6,6.2),'mortav':(21.6,3.2),'horn':(31.6,12.6),'foot':(27.0,11.6),'rift':(39.2,9.2),'rider':(37.4,6.2),'basil':(35.0,3.6),'walls':(37.0,1.4),
 'tor':(9.2,24.6),'road':(14.6,22.2),'circle':(31.4,23.6),'aedge':(14.6,17.6),'aclear':(18.2,16.4),'aflight':(21.4,15.0),'crypt':(17.8,13.4),
 'fedge':(24.2,17.0),'corn':(27.6,18.4),'heath':(30.6,20.2),'canyon':(33.6,16.6),'greyd':(35.8,19.6),
}
for O,M in ((RO,_R),(IO,_I),(DO,_D),(SO,_S)):
    for k,(x,y) in M.items(): C[k]=(round(x+O[0],2),round(y+O[1],2))
POINTS={}
def L(o,*pts): return tuple(round(v+(o[0] if i%2==0 else o[1]),2) for i,v in enumerate(pts))
SHAPES={
 'r_':[('stonering',)+L(RO,10.2,7.2)+(9.6,6.2)],
 'i_':[('wall',)+L(IO,1.0,0.6,21.0,13.6),('blocks',)+L(IO,1.6,1.0,20.6,13.4)],
 'd_':[('box',)+L(DO,6.4,12.0,19.8,15.6)],
}

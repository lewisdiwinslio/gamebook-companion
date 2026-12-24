# Overlord!: Irsmuncast nigh Edge on the Rift, east past the Deeping Woods, Segesvar and Pest to the Mountains of Undying
# Solitude and the Valley of Scorpions; down to the Inner Sea, its islands (the Isle of Thieves, the Haven of Tor), the
# Forest of Fables on its south-eastern shore, the Fangs of Nadir and the Elemental Sea beyond. Laid out from the map of
# Orb in Usurper! and the book's own directions. Plans beside the map: Irsmuncast and its Palace, and the Ryu of the Scorpion.
IO=(48.4,-2.0)   # Irsmuncast nigh Edge, and the Palace
RO=(48.4,14.0)   # the Ryu of the Scorpion
_I={'i_bed':(2.4,2.6),'i_throne':(6.4,2.6),'i_star':(13.0,3.6),'i_hall':(17.2,2.4),'i_study':(8.6,6.0),'i_kwon':(6.4,11.6),
    'i_city':(14.2,9.0),'i_wall':(20.0,9.6),'i_hunt':(21.2,5.0)}
_R={'r_door':(2.6,3.4),'r_corr':(7.0,3.4),'r_mirror':(11.6,3.4),'r_shadow':(14.8,7.0)}
C={
 'deep':(10.6,4.2),'foot':(19.2,8.6),'bridge':(21.0,8.0),'cliff':(21.2,5.8),'ledge':(22.6,7.6),'cave':(23.6,9.4),'path':(24.2,5.0),
 'crags':(26.6,5.2),'vista':(28.2,6.2),'valley':(30.0,7.4),
 'westsh':(17.8,13.4),'sloop':(19.8,17.6),'eastsh':(32.6,13.6),'thport':(22.4,21.4),'thtemple':(22.4,23.4),'thelf':(20.8,22.6),
 'tor':(29.6,18.6),'isea':(30.8,23.6),'storm':(35.0,25.2),
 'unicorn':(38.8,24.2),'elves':(40.4,21.6),'eshore':(42.2,19.6),'fangs':(39.2,16.6),'esea':(42.8,15.2),'isle':(44.8,12.6),
}
for O,M in ((IO,_I),(RO,_R)):
    for k,(x,y) in M.items(): C[k]=(round(x+O[0],2),round(y+O[1],2))
POINTS={}
def L(o,*pts): return tuple(round(v+(o[0] if i%2==0 else o[1]),2) for i,v in enumerate(pts))
SHAPES={
 'i_':[('wall',)+L(IO,0.6,1.0,20.0,13.6),('box',)+L(IO,1.2,1.4,18.8,7.4),('blocks',)+L(IO,1.0,7.8,19.6,13.2)],
 'r_':[('box',)+L(RO,1.0,1.8,17.0,8.6)],
}

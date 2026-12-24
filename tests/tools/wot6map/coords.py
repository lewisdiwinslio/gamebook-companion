# Inferno!: Irsmuncast nigh Edge in the west; its farmland, and the narrow valley of a tributary of the River of Beasts where
# the Orcs are camped behind earthworks; the road north-east over the last hills and forests to the northern end of the
# Rift. Plans beside the map: Irsmuncast and its Palace, and the Rift itself, drawn in section: the canyon wall with its
# road, archways and gatecastle, then the first, second, third and fourth tiers below, as the book descends through them.
IO=(1.0,35.0)   # Irsmuncast
RO=(37.0,-1.0)   # the Rift, in section
_I={'i_throne':(3.0,2.6),'i_temple':(8.4,3.4),'i_gate':(5.6,6.4)}
_R={'r_road':(3.0,3.2),'r_arch':(7.0,5.6),'r_bend':(3.0,8.2),'r_stair':(11.6,3.0),'r_gallery':(12.0,8.6),
    'r_tun1':(15.4,11.6),'r_fresco':(9.4,11.2),'r_t2':(11.6,14.6),'r_house':(6.4,16.2),'r_fork':(13.2,17.2),'r_rails':(17.4,17.6),
    'r_sile':(21.4,19.4),'r_stair2':(10.4,19.2),'r_vault':(6.8,21.2),'r_stair3':(9.4,23.8),'r_t3':(12.6,26.4),'r_landing':(17.0,23.4),
    'r_fire':(19.4,26.8),'r_etch':(16.8,28.6),'r_arches':(8.2,28.8),'r_way4':(14.0,31.8),'r_plaza':(11.0,34.8),'r_giants':(6.6,36.4),
    'r_secret':(15.2,36.2),'r_samovar':(19.0,37.6),'r_hall':(15.6,39.8),'r_thrones':(11.2,41.4),'r_narrow':(19.8,41.4),
    'r_room':(22.2,44.0),'r_worm':(17.6,46.0)}
C={
 'w_head':(3.0,26.0),'w_pinn':(4.8,28.4),'w_camp':(7.4,26.0),'w_scree':(8.0,23.2),'w_mouth':(11.0,26.2),'w_fields':(15.4,29.2),
 'w_camps':(24.4,15.6),'w_edge':(30.2,5.6),
}
for O,M in ((IO,_I),(RO,_R)):
    for k,(x,y) in M.items(): C[k]=(round(x+O[0],2),round(y+O[1],2))
POINTS={}
def L(o,*pts): return tuple(round(v+(o[0] if i%2==0 else o[1]),2) for i,v in enumerate(pts))
J=lambda o,x,y:(round(o[0]+x,2),round(o[1]+y,2))
SHAPES={
 'i_':[('box',)+L(IO,1.0,1.0,10.4,4.8),('blocks',)+L(IO,0.8,5.0,10.8,8.2)],
 'r_':[('void',[J(RO,26.4,0.9),J(RO,24.21,0.9),J(RO,24.23,2.5),J(RO,23.99,4.1),J(RO,23.83,5.7),J(RO,23.65,7.3),J(RO,24.51,8.9),J(RO,24.38,10.5),J(RO,24.58,12.1),J(RO,24.31,13.7),J(RO,24.59,15.3),J(RO,24.24,16.9),J(RO,24.61,18.5),J(RO,24.16,20.1),J(RO,23.94,21.7),J(RO,24.03,23.3),J(RO,24.13,24.9),J(RO,23.79,26.5),J(RO,24.04,28.1),J(RO,24.21,29.7),J(RO,23.84,31.3),J(RO,24.21,32.9),J(RO,24.13,34.5),J(RO,24.24,36.1),J(RO,23.88,37.7),J(RO,23.72,39.3),J(RO,24.21,40.9),J(RO,24.21,42.5),J(RO,23.96,44.1),J(RO,23.72,45.7),J(RO,23.79,47.3),J(RO,24.09,48.9),J(RO,26.4,48.9)],'The chasm',0.86),
       ('hline',)+L(RO,0.8,7.2,22.6,7.2)+('The canyon wall','The first tier'),
       ('hline',)+L(RO,0.8,13.4,22.6,13.4)+('','The second tier'),
       ('hline',)+L(RO,0.8,24.9,22.6,24.9)+('','The third tier'),
       ('hline',)+L(RO,0.8,30.6,22.6,30.6)+('','The fourth tier')],
}

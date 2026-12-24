# Warbringer!: Irsmuncast nigh Edge west of the Rift; north to the smaller force from the Rift and the Mountains of Vision;
# west to the Spires of Foreshadowing and the march to meet Honoric; past the southern tip of the Rift to the plain of the
# Inner Sea and Serakub, or south through the Forests of Passing to Greydawn. Laid out from the map of Orb in this book and
# the book's own directions. Plans beside the map: Irsmuncast and its Palace, and the battlefield in the valley of the River
# of Beasts, drawn from the book's map at 342.
PO=(40.0,-2.0)   # Irsmuncast and the Palace
BO=(40.0,14.6)   # the battlefield
_P={'p_throne':(11.0,2.0),'p_star':(21.0,3.0),'p_bed':(16.0,4.2),'p_vault':(3.6,2.2),'p_dung':(1.6,8.0),'p_mill':(3.4,12.8),
    'p_sky':(5.0,4.4),'p_roof':(9.0,4.6),'p_garden':(8.2,7.2),'p_hall':(11.8,5.6),'p_gate':(10.2,9.6),'p_avenue':(14.6,8.2),
    'p_barr':(16.6,11.8),'p_square':(19.6,12.8)}
# the battlefield
# the battlefield, north up: places from the map at 342 (Manor House to the west, Tallhill and the Greenridge to the east)
s=0.019
_B0={'b_camp':(100,470),'b_mound':(450,225),'b_tall':(670,330),'b_green':(700,610),'b_farm':(530,490),
     'b_ditch':(330,330),'b_ford':(380,722),'b_copse':(500,700),'b_vill':(360,1000)}
_B={k:(round(1.2+(x-60)*s,2),round(1.5+(y-100)*s,2)) for k,(x,y) in _B0.items()}
C={
 'w_irs':(20.0,10.0),'w_north':(20.4,3.4),'w_wargr':(15.6,0.6),'w_spires':(6.6,8.4),'w_march':(11.6,15.6),
 'w_rift':(24.8,17.6),'w_burnt':(27.6,19.8),'w_wild':(27.2,23.0),'w_plain':(31.6,21.6),'w_serak':(34.6,24.4),
 'w_pass':(22.6,26.0),'w_horn':(21.0,29.4),'w_grey':(16.8,30.4),
}
for O,M in ((PO,_P),(BO,_B)):
    for k,(x,y) in M.items(): C[k]=(round(x+O[0],2),round(y+O[1],2))
POINTS={}
def L(o,*pts): return tuple(round(v+(o[0] if i%2==0 else o[1]),2) for i,v in enumerate(pts))
B=lambda x,y:(round(BO[0]+1.2+(x-60)*s,2),round(BO[1]+1.5+(y-100)*s,2))
SHAPES={
 'p_':[('box',)+L(PO,0.8,0.8,21.0,8.8),('blocks',)+L(PO,0.8,9.4,21.6,13.4)],
 'b_':[('woods',[B(280,70),B(335,85),B(365,200),B(330,250),B(265,250),B(245,165)]),
        ('woods',[B(330,445),B(415,450),B(412,545),B(338,540)]),
        ('woods',[B(455,665),B(535,660),B(540,742),B(462,748)]),
        ('woods',[B(75,1065),B(330,1065),B(330,1240),B(75,1240)]),
        ('hillx',)+B(150,220)+(0.55,0.45),('hillx',)+B(212,340)+(0.75,0.4),('hillx',)+B(450,222)+(0.45,0.42),
        ('hillx',)+B(670,330)+(1.25,1.0),('hillx',)+B(700,610)+(0.85,1.8),
        ('box',)+B(340,95)+B(440,185)+('The Old Farm',),('box',)+B(120,700)+B(230,800)+('Sawdon Freeman\'s Farm',),
        ('box',)+B(500,450)+B(600,560)],
}

# Avenger!: the western Manmarch from the Endless Sea to the Sea of the Star; Doomover, the arena of Mortavalon and
# Quench-heart Keep as plans beside it. Laid out from the book's own directions: Doomover on the west coast; Mortavalon two
# days on; Fiendil four days north-east across the wastelands, where the river Fortune comes down from Fortune Pass; the
# Mountains of Vision to the north, crossed by the Storm Giant's Causeway due north of Mortavalon or by Fortune Pass to the
# north-east; the Trollfens east of the pass, Ionalbion on the southern shore of the Sea of the Star, Druath Glennan on its
# northern coast, the City of Far Snows far to the north, and Quench-heart Keep north-west across the Wold.
DO=(42.0,-10.6)   # the Doomover plan
AO=(42.0,4.2)     # the arena of Mortavalon
QO=(57.0,-10.6)   # Quench-heart Keep (the Keep drawn with its ground floor below and its roof above; the vaults outside)
_D={'d_obs':(4.0,9.2),'d_sanct':(8.6,9.2),'d_beatan':(9.8,6.6),'d_seer':(12.2,8.4),'d_barr':(1.4,7.2),'d_market':(5.0,6.2),
 'd_tav':(2.8,3.8),'d_mon':(7.4,3.4),'d_webs':(10.6,2.0),'d_gate':(1.2,1.0)}
_A={'a_plat':(6.4,12.4),'a_grass':(3.4,9.8),'a_ice':(9.4,9.8),'a_swamp':(3.4,3.4),'a_desert':(9.4,3.4),'a_moat':(6.4,4.6),
 'a_castle':(6.4,6.8),'a_tower':(5.2,7.8)}
_Q={'q_cavern':(2.0,16.6),'q_tort':(5.6,15.4),'q_grille':(8.2,15.6),'q_gate':(12.0,13.4),'q_hide':(20.2,16.4),
 'q_moat':(19.8,9.0),'q_derel':(18.0,1.8),'q_bail':(17.8,12.2),'q_inner':(16.6,6.6),
 'q_hall':(10.4,9.6),'q_parl':(14.0,9.6),'q_stair':(12.2,7.8),'q_roof':(12.2,5.0),'q_doom':(9.8,3.8),'q_mantis':(12.2,3.0),'q_whirl':(14.6,3.8)}
C={
 'temple':(3.0,27.0),'pirates':(6.6,25.2),'grave':(4.6,23.6),'oars':(8.4,23.4),'doom':(11.8,21.6),
 'feet':(13.6,19.8),'carav':(15.4,18.4),'cobra':(17.6,17.4),'river':(16.6,19.4),'cave':(18.6,16.0),'wild':(12.8,16.4),
 'mort':(21.0,15.4),'master':(19.8,14.0),'kwon':(22.4,14.2),'swales':(23.4,11.2),'blind':(25.4,12.2),
 'fgate':(27.2,13.2),'volunt':(29.0,13.4),'wheel':(31.0,12.0),'alley':(28.0,11.4),'fnorth':(29.4,10.0),'efreet':(27.6,9.0),
 'causew':(20.0,8.2),'pass':(28.6,6.8),'gwal':(30.6,5.8),'togawa':(32.2,6.6),'hut':(27.6,3.4),'fiendil_road':(31.6,9.4),
 'farsnow':(20.0,-8.0),'fens':(34.2,3.2),'ional':(34.0,-0.2),'porp':(32.6,-4.0),'druath':(30.6,-9.0),'shack':(31.8,-8.0),
}
for k,(x,y) in _D.items(): C[k]=(round(x+DO[0],2),round(y+DO[1],2))
for k,(x,y) in _A.items(): C[k]=(round(x+AO[0],2),round(y+AO[1],2))
for k,(x,y) in _Q.items(): C[k]=(round(x+QO[0],2),round(y+QO[1],2))
_PTS={'w1':(15.0,13.0),'w2':(19.6,11.4),'r1':(26.6,11.4),'s1':(29.0,0.2),'s2':(29.8,-3.6),'n1':(24.0,-2.0),'qm1':(20.4,13.6)}
POINTS={k:v for k,v in _PTS.items() if not k.startswith('q')}
POINTS.update({k:(round(x+QO[0],2),round(y+QO[1],2)) for k,(x,y) in _PTS.items() if k.startswith('q')})
def L(o,*pts): return tuple(round(v+(o[0] if i%2==0 else o[1]),2) for i,v in enumerate(pts))
SHAPES={
 'd_':[('wall',)+L(DO,0.4,0.2,13.4,10.6),('water',)+L(DO,-0.2,10.6,14.2,11.6)],
 'a_':[('circle',)+L(AO,6.4,7.0)+(5.9,),('fence',)+L(AO,6.4,8.9,6.4,12.9),('fence',)+L(AO,4.5,7.0,0.5,7.0),('fence',)+L(AO,6.4,5.1,6.4,1.1),('fence',)+L(AO,8.3,7.0,12.3,7.0)],
 'q_':[('moat',)+L(QO,4.6,0.6,20.0,14.2),('wall',)+L(QO,5.4,1.4,19.2,13.4),('wall',)+L(QO,7.4,2.2,17.6,11.2),('keep',)+L(QO,8.6,2.4,15.8,10.6),
       ('hline',)+L(QO,8.6,6.6,15.8,6.6),('box',)+L(QO,0.6,14.2,7.4,17.6)],
}

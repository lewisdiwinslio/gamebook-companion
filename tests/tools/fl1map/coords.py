# The War-Torn Kingdom: Sokara, laid out from the book's own map of Sokara (page 8) and its directions. North is up.
# The Spine of Harkun across the north with the Pass of Eagles and the Citadel of Velis Corin; Disaster Bay and Nerech in the
# north-east behind the wall of forts; the River Grimm down the west to its delta by Marlock City; the Forest of Larun, Devil's
# Peak and the Curstmoor in the west; Caran Baru, the Coldbleak Mountains, the farmlands and the Lake of the Sea Dragon in the
# middle; the Stinking River south from the lake to Yellowport; Blessed Springs, Venefax and Scorpion Bight on the east coast;
# the Isle of Druids out in the Sea of Whispers. The three cities and the sewers of Yellowport are plans along the bottom.
MO=(-1.0,61.0)   # Marlock City
YO=(19.0,61.0)   # Yellowport
WO=(41.0,61.0)   # the sewers of Yellowport
CO=(41.0,73.0)   # Caran Baru
C={
 # the Isle of Druids
 'beach':(48.4,34.8),'gates':(46.0,33.8),'icoast':(43.4,32.2),'tradingpost':(43.2,35.0),'oldforest':(46.4,36.2),'treegate':(45.6,38.0),'cityoftrees':(44.8,39.6),
 # the north-west
 'citadel':(10.6,8.6),'westfoot':(6.6,10.6),'wolfcave':(4.6,8.2),'eastfoot':(16.6,11.0),'damorpath':(18.6,8.2),'damor':(20.6,6.0),
 'northroad':(23.0,14.8),'disasterbay':(27.6,13.2),'newild':(21.2,16.6),'citadelroad':(14.8,15.6),'nwwild':(10.4,18.0),'dragoncastle':(8.2,20.2),
 # Nerech's wall
 'fortmereth':(32.2,13.6),'fortestgard':(35.4,15.8),'fortbrilon':(38.2,18.4),'merethroad':(26.4,18.2),
 # the River Grimm
 'grimmnorth':(6.8,14.6),'grimmmid':(5.6,25.6),'grimmeast':(4.6,39.0),'delta':(3.6,49.6),
 # the middle lands
 'bronzehills':(14.4,22.0),'mines':(15.8,20.2),'larun':(11.4,28.4),'tomb':(8.8,25.8),'willow':(14.6,31.0),
 'westwild':(9.8,36.6),'peakfoot':(7.6,35.4),'peaktop':(7.2,32.8),'curstmoor':(11.2,41.2),'faery':(13.6,38.4),
 'roadtrefcb':(19.6,38.4),'wearypilgrim':(20.4,31.4),'roadsouthcb':(20.4,26.6),
 'coldbleak':(24.4,25.0),'rebels':(27.4,24.0),'stockade':(29.6,23.4),'farmlands':(30.6,20.8),
 'cadmium':(23.8,30.0),'lake':(26.0,31.2),'dragoncave':(27.6,30.4),
 'stinkup':(25.6,34.8),'hightherys':(25.0,38.6),'stinklow':(24.0,43.2),'flint':(28.2,35.8),
 'blessed':(36.4,26.8),'springs':(34.4,26.4),'gorlock':(37.0,28.8),'roadbsbrilon':(37.4,22.6),'pilgrims':(34.6,32.0),
 'venefax':(30.4,38.2),'farm':(32.8,37.6),'coastroad':(29.0,43.6),'scorptrack':(32.4,40.6),'scorplands':(34.2,44.6),'scorpmound':(35.8,42.2),
 'yptref':(21.0,45.8),'trefoille':(18.0,44.2),'tortref':(16.2,47.0),'marltref':(11.8,46.2),'torroad':(9.4,50.0),
 'shadartor':(14.0,49.6),'torbeach':(15.0,51.4),'undersea':(14.6,53.8),'sunken':(12.0,55.4),
 # the seas
 'marlwaters':(6.4,56.4),'torwaters':(18.2,56.8),'ypwaters':(27.0,53.6),'scorpwaters':(33.8,51.0),'violet':(22.0,59.4),
 'brilonwaters':(43.0,22.8),'whispers':(39.8,41.2),'nerech':(45.4,12.2),'lost':(51.0,49.0),
}
_M={'m_palace':(9.4,2.6),'m_priests':(13.6,4.2),'m_barracks':(4.2,3.8),'m_elnir':(16.6,6.2),'m_center':(9.4,7.0),'m_tavern':(6.2,6.2),
 'm_resid':(3.4,8.6),'m_street':(7.2,10.0),'m_market':(12.0,9.6),'m_guild':(15.8,9.4),'m_house':(17.4,12.0),'m_cemetery':(2.2,12.2),
 'm_nagil':(5.4,12.8),'m_sig':(13.0,12.4),'m_twins':(15.6,14.0),'m_harbor':(9.4,14.2)}
_Y={'y_tavern':(5.4,2.4),'y_palace':(3.8,6.0),'y_cells':(2.4,9.2),'y_wealthy':(7.2,9.0),'y_center':(10.4,7.2),'y_market':(13.0,4.8),
 'y_maka':(15.2,2.4),'y_elnir':(18.4,2.6),'y_tyrnai':(15.8,6.8),'y_twins':(18.8,6.8),'y_guild':(11.6,10.8),'y_store':(6.6,13.2),
 'y_harbor':(11.8,14.6),'y_poor':(16.4,11.2),'y_house':(19.2,9.6)}
_W={'w_well':(2.2,2.6),'w_cavern':(5.2,5.4),'w_doors':(9.2,6.6),'w_kitchen':(12.8,3.6),'w_throne':(12.8,8.8)}
_C={'c_center':(7.4,5.4),'c_market':(4.6,3.0),'c_guild':(10.2,3.0),'c_lacuna':(1.8,4.8),'c_house':(13.2,2.8),'c_slaves':(3.4,8.0),
 'c_tavern':(6.4,8.8),'c_streets':(9.4,9.2),'c_fortunes':(11.0,6.6),'c_tyrnai':(13.2,8.4)}
for D,O in ((_M,MO),(_Y,YO),(_W,WO),(_C,CO)):
    for k,(x,y) in D.items(): C[k]=(round(x+O[0],2),round(y+O[1],2))
POINTS={'ypt':(26.0,48.2),'mct':(5.6,50.6),'cbt':(19.8,22.6),'ip1':(47.8,32.6),'ip2':(45.6,31.6)}
def L(o,*pts): return tuple(round(v+(o[0] if i%2==0 else o[1]),2) for i,v in enumerate(pts))
SHAPES={
 'm_':[('wall',)+L(MO,0.8,1.4,18.4,15.0),('blocks',)+L(MO,1.0,1.6,18.2,14.8),('water',)+L(MO,0.2,15.2,18.8,15.8)],
 'y_':[('wall',)+L(YO,1.6,1.4,20.4,15.6),('blocks',)+L(YO,1.8,1.6,20.2,15.4),('water',)+L(YO,0.2,15.8,20.8,16.6)],
 'c_':[('wall',)+L(CO,0.6,1.4,14.4,10.4),('blocks',)+L(CO,0.8,1.6,14.2,10.2)],
}

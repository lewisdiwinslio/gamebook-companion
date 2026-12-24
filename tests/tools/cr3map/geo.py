# real places (longitude, latitude) for Return of the Wanderer; the map is x=(lon-8)*2.5, y=(45-lat)*2.5 units
LL={
 'naxos':(25.4,37.1),'storm':(24.75,37.5),'adrift':(23.0,37.15),'markos_isle':(25.5,38.55),
 'pelion_shore':(23.5,39.05),'pelion':(23.25,39.4),'chiron':(23.55,39.6),'flowers':(23.85,39.75),'pelion_path':(22.8,39.6),'demetrias':(22.93,39.3),'phthia':(22.66,38.9),
 'aegean':(24.3,39.35),'lemnos':(25.25,39.9),'thrace':(25.6,40.85),'symplegades':(29.1,41.3),'chalcedon':(29.0,40.95),'troad_sea':(25.75,39.6),
 'aea_voyage':(20.0,37.8),'ogygia':(14.3,36.0),'paphos':(32.4,34.75),'paphos_temple':(32.8,35.0),
 'italy':(15.5,40.15),'sirens':(14.6,40.45),'liguria':(8.9,44.2),'olbia':(9.6,40.9),'aea':(12.9,41.2),'circe':(13.1,41.55),
 'purged_sea':(11.3,41.6),'lotus':(11.0,33.75),'althenesos':(17.6,34.3),'furies':(19.6,33.6),'africa_shore':(21.6,32.7),
 'desert':(24.0,28.0),'riverbank':(33.1,24.6),'latopolis':(32.3,25.25),'cataract':(32.9,23.85),'nile_boat':(32.9,26.5),'memphis':(31.25,29.85),
 'egypt_thebes':(32.7,25.8),'hermopolis':(30.8,27.8),'caravan':(28.2,28.4),'oasis':(25.5,29.2),'west_sea':(24.5,34.5),'taenarum':(22.48,36.39),
 'cumae':(14.05,40.85),'djinn':(14.9,39.4),'scylla':(15.6,38.25),'african_town':(20.0,32.25),'homeward':(19.5,37.4),
 'piraeus':(23.45,37.8),'athens':(23.8,38.0),'road':(23.65,38.25),'thebes':(23.32,38.38),'snow':(23.35,38.62),
 'phytalidae':(23.05,38.72),'troezen':(23.25,37.45),
}

import math
S=3.0; FC=(23.6,38.6); FR=14.0; FP=0.72
def XY(lon,lat):
    x,y=(lon-8)*S,(45-lat)*S; cx,cy=(FC[0]-8)*S,(45-FC[1])*S; dx,dy=x-cx,y-cy; r=math.hypot(dx,dy)
    if 0<r<FR: k=FR*(r/FR)**FP/r; x,y=cx+dx*k,cy+dy*k
    return (round(x,2),round(y,2))

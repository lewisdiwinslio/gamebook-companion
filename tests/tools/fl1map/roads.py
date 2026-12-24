# the roads, tracks, river banks, sea lanes, city streets and sewer tunnels of The War-Torn Kingdom
ROADS=[
 # the Isle of Druids
 ('',['beach','gates'],'path'),('',['beach','ip1','ip2','icoast'],'path'),('',['gates','icoast'],'path'),('',['icoast','tradingpost'],'path'),
 ('',['gates','tradingpost'],'path'),('',['gates','oldforest'],'path'),('',['tradingpost','oldforest'],'path'),('',['oldforest','treegate'],'path'),('',['treegate','cityoftrees'],'path'),
 # the Spine of Harkun
 ('',['citadel','westfoot'],'path'),('',['westfoot','wolfcave'],'path'),('',['citadel','eastfoot'],'road'),('',['eastfoot','northroad'],'road'),
 ('',['eastfoot','damorpath'],'path'),('',['damorpath','damor'],'path'),('',['eastfoot','disasterbay'],'path'),('',['disasterbay','northroad'],'path'),('',['disasterbay','fortmereth'],'path'),
 ('',['northroad','fortmereth'],'road'),('',['northroad','newild'],'path'),('',['newild','merethroad'],'path'),('',['newild','citadelroad'],'path'),
 ('',['citadel','citadelroad'],'road'),('',['citadelroad','cbt'],'road'),('',['citadelroad','nwwild'],'path'),
 ('',['westfoot','nwwild'],'path'),('',['westfoot','grimmnorth'],'path'),('',['nwwild','dragoncastle'],'path'),('',['nwwild','grimmnorth'],'path'),('',['nwwild','bronzehills'],'path'),('',['nwwild','larun'],'path'),
 # the River Grimm
 ('',['grimmnorth','grimmmid'],'path'),('',['grimmmid','grimmeast'],'path'),('',['grimmeast','delta'],'path'),
 ('',['grimmmid','larun'],'path'),
 # the Bronze Hills, the Forest of Larun, Devil's Peak and the Curstmoor
 ('',['bronzehills','cbt'],'road'),('',['bronzehills','larun'],'path'),('',['bronzehills','mines'],'path'),
 ('',['larun','tomb'],'path'),('',['larun','willow'],'path'),('',['larun','westwild'],'path'),('',['larun','wearypilgrim'],'path'),('',['larun','roadsouthcb'],'path'),
 ('',['grimmeast','westwild'],'path'),('',['grimmeast','curstmoor'],'path'),('',['grimmeast','mct'],'road'),('',['delta','mct'],'path'),
 ('',['westwild','peakfoot'],'path'),('',['peakfoot','peaktop'],'stair'),('',['westwild','curstmoor'],'path'),('',['westwild','roadtrefcb'],'path'),
 ('',['curstmoor','faery'],'path'),('',['curstmoor','roadtrefcb'],'path'),('',['curstmoor','trefoille'],'path'),('',['curstmoor','marltref'],'path'),('',['curstmoor','mct'],'path'),
 # the road from Trefoille to Caran Baru, and the lands east of it
 ('',['trefoille','roadtrefcb'],'road'),('',['roadtrefcb','wearypilgrim'],'road'),('',['wearypilgrim','roadsouthcb'],'road'),('',['roadsouthcb','cbt'],'road'),
 ('',['roadtrefcb','hightherys'],'path'),('',['roadtrefcb','stinkup'],'path'),('',['roadtrefcb','stinklow'],'path'),('',['roadtrefcb','ypt'],'path'),
 ('',['wearypilgrim','cadmium'],'road'),('',['roadsouthcb','coldbleak'],'path'),
 ('',['coldbleak','cbt'],'path'),('',['coldbleak','cadmium'],'path'),('',['coldbleak','farmlands'],'path'),('',['coldbleak','rebels'],'path'),('',['rebels','stockade'],'path'),
 ('',['merethroad','cbt'],'road'),('',['merethroad','fortmereth'],'road'),('',['merethroad','farmlands'],'path'),
 ('',['fortmereth','fortestgard'],'road'),('',['fortestgard','fortbrilon'],'road'),
 ('',['farmlands','fortmereth'],'path'),('',['farmlands','fortestgard'],'path'),('',['farmlands','fortbrilon'],'path'),('',['farmlands','roadbsbrilon'],'path'),
 ('',['farmlands','blessed'],'path'),
 ('',['fortbrilon','roadbsbrilon'],'road'),('',['roadbsbrilon','blessed'],'road'),
 ('',['blessed','springs'],'lane'),('',['blessed','gorlock'],'path'),('',['blessed','pilgrims'],'road'),('',['pilgrims','venefax'],'road'),
 ('',['blessed','flint'],'path'),('',['pilgrims','flint'],'path'),
 ('',['cadmium','lake'],'sail'),('',['lake','dragoncave'],'sail'),('',['cadmium','stinkup'],'path'),('',['cadmium','flint'],'path'),
 ('',['stinkup','hightherys'],'path'),('',['stinkup','flint'],'path'),('',['hightherys','stinklow'],'path'),('',['hightherys','flint'],'path'),
 ('',['stinklow','ypt'],'path'),('',['stinklow','flint'],'path'),('',['flint','venefax'],'path'),
 ('',['venefax','farm'],'path'),('',['venefax','scorptrack'],'path'),('',['scorptrack','scorplands'],'path'),('',['scorplands','scorpmound'],'path'),
 ('',['venefax','coastroad'],'road'),('',['coastroad','ypt'],'road'),
 ('',['ypt','yptref'],'road'),('',['yptref','trefoille'],'road'),
 ('',['trefoille','tortref'],'road'),('',['tortref','shadartor'],'road'),('',['trefoille','marltref'],'road'),('',['marltref','mct'],'road'),
 ('',['shadartor','torroad'],'road'),('',['torroad','mct'],'road'),('',['shadartor','torbeach'],'path'),('',['torbeach','undersea'],'bore'),('',['undersea','sunken'],'bore'),
 # the seas
 ('',['mct','marlwaters'],'sail'),('',['ypt','ypwaters'],'sail'),('',['marlwaters','torwaters'],'sail'),('',['torwaters','ypwaters'],'sail'),
 ('',['ypwaters','scorpwaters'],'sail'),('',['scorpwaters','scorplands'],'sail'),('',['scorpwaters','brilonwaters'],'sail'),('',['scorpwaters','whispers'],'sail'),
 ('',['brilonwaters','whispers'],'sail'),('',['whispers','tradingpost'],'sail'),('',['brilonwaters','nerech'],'sail'),
 ('',['torwaters','violet'],'sail'),('',['ypwaters','violet'],'sail'),('',['marlwaters','violet'],'sail'),('',['scorpwaters','violet'],'sail'),
 # Marlock City
 ('',['m_center','m_palace'],'lane'),('',['m_center','m_priests'],'lane'),('',['m_center','m_barracks'],'lane'),('',['m_center','m_tavern'],'lane'),('',['m_center','m_resid'],'lane'),
 ('',['m_center','m_street'],'lane'),('',['m_center','m_market'],'lane'),('',['m_center','m_guild'],'lane'),('',['m_center','m_elnir'],'lane'),('',['m_center','m_harbor'],'lane'),
 ('',['m_harbor','m_twins'],'lane'),('',['m_market','m_sig'],'lane'),('',['m_street','m_nagil'],'lane'),('',['m_nagil','m_cemetery'],'lane'),('',['m_guild','m_house'],'lane'),
 # Yellowport
 ('',['y_center','y_tavern'],'lane'),('',['y_center','y_palace'],'lane'),('',['y_palace','y_cells'],'lane'),('',['y_center','y_wealthy'],'lane'),('',['y_center','y_market'],'lane'),
 ('',['y_center','y_tyrnai'],'lane'),('',['y_tyrnai','y_maka'],'lane'),('',['y_tyrnai','y_elnir'],'lane'),('',['y_tyrnai','y_twins'],'lane'),
 ('',['y_center','y_guild'],'lane'),('',['y_guild','y_harbor'],'lane'),('',['y_harbor','y_store'],'lane'),('',['y_guild','y_poor'],'lane'),('',['y_poor','y_house'],'lane'),
 # the sewers of Yellowport
 ('',['w_well','w_cavern'],'bore'),('',['w_cavern','w_doors'],'bore'),('',['w_doors','w_kitchen'],'bore'),('',['w_doors','w_throne'],'bore'),
 # Caran Baru
 ('',['c_center','c_market'],'lane'),('',['c_center','c_guild'],'lane'),('',['c_market','c_lacuna'],'lane'),('',['c_guild','c_house'],'lane'),('',['c_center','c_slaves'],'lane'),
 ('',['c_center','c_tavern'],'lane'),('',['c_tavern','c_streets'],'lane'),('',['c_center','c_fortunes'],'lane'),('',['c_fortunes','c_tyrnai'],'lane'),
]
JUMP=[]
CROSS_OK=[]

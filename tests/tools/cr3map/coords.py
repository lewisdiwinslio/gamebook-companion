# Return of the Wanderer: where each place sits. Main map: north up, one unit = 40 px; the lands are drawn from their real
# longitude and latitude (geo.py), Greece and the Aegean enlarged a little so its many places can be read. Plans of the
# black-sailed ship, Troy, Scione, the way to the underworld and Illyria, the underworld, Nubia, Pharos and the birdmen's
# compound near Thebes lie in the empty Libyan desert and below the map.
import sys; sys.path.insert(0,'/tmp/cr3/map')
from geo import LL, XY
C={k:XY(*v) for k,v in LL.items()}
NUDGE={'chalcedon':(0.0,0.7),'symplegades':(-0.2,-0.5),'circe':(0.5,-0.3),'aea':(-0.4,0.3),'road':(-0.6,-0.5),'troezen':(-0.6,0.7),
 'paphos_temple':(0.6,-0.4),'flowers':(0.5,-0.3),'snow':(0.4,-0.3),'phytalidae':(-0.5,-0.4)}
for k,(dx,dy) in NUDGE.items(): C[k]=(round(C[k][0]+dx,2),round(C[k][1]+dy,2))
# the Nile: places set by hand along the river, alternating banks so the voyages up and down it stay clear
C.update({'memphis':(68.0,45.0),'hermopolis':(66.0,51.0),'nile_boat':(74.0,53.0),'egypt_thebes':(70.0,57.0),'latopolis':(67.0,59.5),'riverbank':(70.0,62.0),'cataract':(73.0,59.8)})
SO=(3.0,40.0); TO=(14.0,40.0); CO=(23.0,67.0); NO=(42.0,67.0); IO=(3.0,54.0); UO=(24.0,54.0); BO=(45.0,56.0); PO=(3.0,66.0)
_S={'s_deck':(1.2,1.2),'s_below':(3.2,4.6),'s_hold':(1.2,8.0)}
_T={'t_harbor':(1.6,2.0),'t_streets':(6.0,2.4),'t_portico':(10.6,2.4),'t_cell':(15.6,1.2),'t_house':(15.6,5.4),
    't_shore':(12.0,10.6),'t_arena':(8.0,8.6),'t_athena':(3.6,8.0),'t_sibyl':(5.4,12.4)}
_C={'c_quay':(1.4,6.4),'c_streets':(5.2,2.4),'c_temple':(9.6,4.4),'c_corn':(14.6,1.2),'c_fire':(15.2,4.4),'c_water':(14.6,7.6)}
_N={'n_hut':(1.6,1.6),'n_king':(11.6,1.6),'n_ring':(6.6,9.0),'n_hunt':(6.6,4.6),'n_plains':(1.8,8.6)}
_I={'i_tunnel':(1.4,8.6),'i_steps':(4.6,5.4),'i_ring':(8.6,2.0),'i_meadow':(15.8,1.4),'i_stream':(15.0,8.4),'i_village':(12.0,4.8)}
_U={'u_styx':(1.4,1.6),'u_far':(1.6,6.0),'u_dog':(4.8,9.0),'u_fork':(9.2,9.0),'u_aeacus':(13.4,8.6),'u_ways':(12.8,3.8),'u_ariadne':(17.6,1.4),'u_elysium':(17.8,6.4)}
_B={'b_granary':(1.4,1.4),'b_barn':(6.6,1.4),'b_wood':(4.0,5.6)}
_P={'p_beach':(1.6,5.4),'p_cliff':(6.6,1.4),'p_plain':(15.6,1.6),'p_village':(11.8,5.4),'p_seals':(15.6,9.4),'p_bush':(7.0,10.2)}
POINTS={}
for D_,O in ((_S,SO),(_T,TO),(_C,CO),(_N,NO),(_I,IO),(_U,UO),(_B,BO),(_P,PO)):
    for k,(x,y) in D_.items(): C[k]=(round(x+O[0],2),round(y+O[1],2))
_BASE=dict(C)
import json as _j, os as _o
if _o.path.exists('/tmp/cr3/map/override.json'):
    for _k,_v in _j.load(open('/tmp/cr3/map/override.json')).items(): C[_k]=tuple(_v)

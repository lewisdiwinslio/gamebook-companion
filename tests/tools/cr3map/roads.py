# the roads, paths and sea lanes of Return of the Wanderer, one per pair of places the book joins; long voyages go by
# waypoints (in longitude and latitude) round the lands and clear of the other lanes
import json, sys
sys.path.insert(0,'/tmp/cr3/map')
import coords
from geo import XY
pre=lambda k:k[:2] if len(k)>2 and k[1]=='_' else ''
LAND={frozenset(p) for p in [('pelion','pelion_shore'),('pelion','chiron'),('chiron','flowers'),('chiron','pelion_path'),('pelion','pelion_path'),
 ('demetrias','pelion_path'),('athens','piraeus'),('athens','road'),('road','thebes'),('snow','thebes'),('phytalidae','snow'),('phytalidae','troezen'),
 ('africa_shore','desert'),('caravan','hermopolis'),('caravan','oasis'),('paphos','paphos_temple'),('aea','circe'),('egypt_thebes','oasis')]}
RIVER={frozenset(p) for p in [('cataract','egypt_thebes'),('cataract','riverbank'),('egypt_thebes','hermopolis'),('egypt_thebes','latopolis'),
 ('latopolis','riverbank'),('memphis','nile_boat'),('nile_boat','riverbank'),('egypt_thebes','riverbank')]}
NILEVIA={('nile_boat','riverbank'):[(76.0,57.0),(75.0,64.5)]}
import os
VIA=json.load(open('/tmp/cr3/map/via.json')) if os.path.exists('/tmp/cr3/map/via.json') else {}
# voyages the book leaves unknown (swept overboard, carried by storms, weeks lost at sea) are dotted jumps, not lanes
JUMPPAIR={frozenset(p) for p in [('aea_voyage','ogygia'),('aea_voyage','paphos'),('italy','ogygia'),('italy','paphos')]}
# where the book lands you at a harbor and you walk up into the city, the voyage is drawn to the harbor and the walk on the road
# (275 and 255: "within striking distance of the Piraeus", "you leave the harbour and race up the hill into the city")
REROUTE={frozenset(('adrift','athens')):'piraeus',frozenset(('athens','homeward')):'piraeus'}
# 478: from the oasis you go twelve days to Memphis, then build a raft and sail down the Nile to the sea: drawn by Memphis
VIAPLACE={frozenset(('oasis','west_sea')):'memphis'}
ROADS=[]; n=0
for a,b in json.load(open('/tmp/cr3/map/pedges.json')):
    if pre(a)!=pre(b): continue
    f=frozenset((a,b))
    if f in JUMPPAIR: continue
    if f in REROUTE:
        h=REROUTE[f]; o=a if b=='athens' else b; a,b=sorted((o,h)); f=frozenset((a,b))
        if any(set(r[1][::len(r[1])-1])==set(f) for r in ROADS): continue
    if f in VIAPLACE:
        m=VIAPLACE[f]
        if not any(set(r[1][::len(r[1])-1])=={'oasis',m} for r in ROADS): ROADS.append(('',['oasis',m],'path'))
        a,b=sorted((m,'west_sea')); f=frozenset((a,b))
    k='lane' if pre(a) else 'path' if f in LAND or f in RIVER else 'sail'
    if frozenset((a,b))==frozenset(('i_ring','i_tunnel')): ROADS.append(('',['i_ring','i_steps','i_tunnel'],'lane')); continue
    seq=[a]
    nv=NILEVIA.get((a,b)) or (NILEVIA.get((b,a)) or [])[::-1]
    for p in nv: n+=1; nm=f'w{n}'; coords.POINTS[nm]=tuple(p); seq.append(nm)
    for p in ([] if nv else VIA.get(a+'|'+b,[])):
        n+=1; nm=f'w{n}'; coords.POINTS[nm]=tuple(p); seq.append(nm)
    seq.append(b)
    ROADS.append(('',seq,k))

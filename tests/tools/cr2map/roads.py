# the passages, roads and sea lanes of At the Court of King Minos, one per pair of places the book joins
import json
SEA={frozenset(p) for p in [('ship','quay'),('harbor','opensea'),('shed','bay'),('bay','harbor'),('bay','shed')]}
pre=lambda k:k[:2] if k[:2] in ('k_','l_','r_') else ''
ROADS=[]
# the palace: rooms open onto the corridor ring (kj1..kj8) round the central court; the great hall opens onto all four sides
RING=['kj1','kj2','kj3','kj4','kj5','kj6','kj7','kj8']
DOOR={'k_window':'kj1','k_top':'kj1','k_frogs':'kj2','k_temple':'kj2','k_ariadne':'kj3','k_hall2':'kj3','k_room':'kj4','k_thaisia':'kj5','k_garden':'kj5',
 'k_gym':'kj5','k_dipthis':'kj6','k_opris':'kj6','k_lactris':'kj7','k_cells':'kj8','k_stairs':'kj1','k_kitchen':'kj3','k_court':'kj7','k_train':'kj5'}
SPOKE={'kj2','kj4','kj6','kj8'}
def ring_path(a,b):
    i,j=RING.index(a),RING.index(b); n=len(RING)
    f=[RING[(i+t)%n] for t in range((j-i)%n+1)]; g=[RING[(i-t)%n] for t in range((i-j)%n+1)]
    return f if len(f)<=len(g) else g
def kroute(a,b):
    if a=='k_throne' and b=='k_throne': return [a,b]
    if a=='k_throne' or b=='k_throne':
        o=b if a=='k_throne' else a; d=DOOR[o]
        best=min(SPOKE,key=lambda s:len(ring_path(s,d))); p=['k_throne']+ring_path(best,d)+[o]
        return p if a=='k_throne' else p[::-1]
    return [a]+ring_path(DOOR[a],DOOR[b])+[b]
WEST={frozenset(('k_walk','k_window')):['k_walk','kw1','kw2','k_window']}
DIRECT={frozenset(p) for p in [('k_cells','k_gallery'),('k_cells','k_walk'),('k_gallery','k_walk'),('k_cells','k_window')]}
for a,b in json.load(open('/tmp/cr2/map/pedges.json')):
    if pre(a)!=pre(b): continue
    f=frozenset((a,b))
    k='sail' if f in SEA else 'lane' if pre(a) in ('k_','l_','r_') else 'path'
    if pre(a)=='k_':
        if f in WEST: ROADS.append(('',WEST[f],k)); continue
        if f in DIRECT: ROADS.append(('',[a,b],k)); continue
        ROADS.append(('',kroute(a,b),k)); continue
    ROADS.append(('',[a,b],k))

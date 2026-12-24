# the roads, paths, sea lanes and passages of Assassin!: one for each pair of places the book joins, with waypoints
# where a way bends round the land, and the kind of way each is
import json,sys
sys.path.insert(0,'/tmp/wot2/map')
import coords
from coords import GO
pre=lambda k:k[:2] if len(k)>2 and k[1]=='_' else ''
KIND={frozenset(p):k for p,k in [
 (('knoll','whirl'),'sail'),(('d_harb','whirl'),'sail'),(('s_coral','shore'),'sail'),(('s_clam','shore'),'sail'),(('flat','s_clam'),'sail'),
 (('sack','ulrik'),'sail'),(('tor','wgate'),'sail'),(('lemne','tor'),'sail'),(('home','palace'),'sail'),
 (('grass','h_gate'),'road'),(('brig','h_gate'),'road'),(('h_gate','ulrik'),'road'),(('h_gate','wgate'),'road'),(('ulrik','wgate'),'path'),
 (('lemne','village'),'road'),(('palace','village'),'road'),(('camp','palace'),'road'),(('brig','ulrik'),'path'),
 (('q_hall','q_stair'),'stair'),(('q_roof','q_stair'),'stair'),(('q_roof','q_wall'),'stair'),(('q_stair','q_wall'),'door'),(('q_hall','q_tort'),'stair'),
 (('q_stair','q_tort'),'stair'),(('q_roof','q_tort'),'stair'),(('q_roof','q_hall'),'stair'),(('q_cavern','q_tort'),'bore'),(('q_grille','q_tort'),'bore'),
 (('q_cavern','q_grille'),'bore'),(('q_moat','q_tort'),'bore'),(('q_moat','q_roof'),'path'),
]}
VIA={  # each list runs from the first place named to the second
 ('sack','ulrik'):[(5.0,9.0),(5.4,-1.0),(8.0,-8.0)],('tor','wgate'):[(14.8,22.6),(12.6,24.0),(9.6,21.6),(7.6,16.4),(8.4,11.8)],
 ('lemne','tor'):[(13.2,27.0),(13.6,24.8),(14.6,22.9)],('home','palace'):[(10.0,40.2),(17.0,39.2)],
 ('brig','ulrik'):[(19.4,3.0),(15.6,-3.4)],('g_king','g_riders'):[(GO[0]+11.4,GO[1]+12.8)],('ulrik','wgate'):[(12.6,-1.0),(12.2,5.4)],
}
# ways not drawn: each of these moves goes by other roads (down the spiral stair to the hallway, through the door to the
# dungeon, out through the grille and the flooded tunnel to the moat); being carried senseless to the torture chamber is a jump
SKIP={frozenset(p) for p in [('q_roof','q_tort'),('q_stair','q_tort'),('q_roof','q_hall'),('q_moat','q_tort')]}
EXTRA=[('q_grille','q_moat','bore')]
ROADS=[]; n=0
for a,b in json.load(open('/tmp/wot2/map/pedges.json')):
    if pre(a)!=pre(b) or frozenset((a,b)) in SKIP: continue
    f=frozenset((a,b)); k=KIND.get(f) or ('lane' if pre(a) else 'path')
    seq=[a]
    for p in VIA.get((a,b),[]) or [q for q in VIA.get((b,a),[])][::-1]:
        n+=1; nm=f'w{n}'; coords.POINTS[nm]=tuple(p); seq.append(nm)
    seq.append(b); ROADS.append(('',seq,k))
for a,b,k in EXTRA: ROADS.append(('',[a,b],k))
